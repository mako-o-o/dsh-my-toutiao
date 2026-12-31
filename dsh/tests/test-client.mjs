import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCopy } from '../src/client/copy.js';
import { parseSseEvents, formatRelativeTime, formatCount } from '../src/client/helpers.js';
import { CSS } from '../src/client/styles.js';
import {
  sanitizePrefs,
  REFRESH_INTERVALS,
  CONTENT_TYPES,
  contentTypeOf,
  filterFeedItems,
  createStore,
} from '../src/client/store.js';

const root = fileURLToPath(new URL('..', import.meta.url));

test('locale copy has identical key sets in Chinese and English', () => {
  const zh = getCopy('zh');
  const en = getCopy('en');
  assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort());
  assert.equal(zh.newsTitle, '实时推荐');
  assert.equal(en.newsTitle, 'Live recommendations');
  assert.equal(zh.brand, 'myTouTiao');
  assert.equal(zh.navLabel, 'myTouTiao');
  assert.equal(en.brand, 'myTouTiao');
  for (const [key, value] of Object.entries(zh)) {
    assert.equal(typeof value, 'string', `zh.${key} should be a string`);
    assert.ok(value.length > 0, `zh.${key} should not be empty`);
  }
});

test('SSE parser handles partial buffers and named events', () => {
  const first = parseSseEvents('event: meta\ndata: {"provider":"p","model":"m"}\n\nevent: delta\ndata: {"text":"hi"}\n\nevent: done\ndata: {"ok":true}\n\n');
  assert.equal(first.rest, '');
  assert.deepEqual(first.events.map((item) => item.event), ['meta', 'delta', 'done']);
  assert.equal(first.events[1].payload.text, 'hi');
  const second = parseSseEvents('event: delta\ndata: {"text":"a"}\n\nevent: delta\ndata: {"text":"b"');
  assert.equal(second.events.length, 1);
  assert.match(second.rest, /"text":"b"/);
});

test('time and count formatting are locale-aware', () => {
  const now = 1_800_000_000_000;
  assert.equal(formatRelativeTime(now - 20_000, now, 'zh'), '刚刚');
  assert.equal(formatRelativeTime(now - 5 * 60_000, now, 'en'), '5m ago');
  assert.equal(formatRelativeTime(0, now, 'zh'), '时间未知');
  assert.equal(formatCount(12_000, 'zh'), '1.2万');
  assert.equal(formatCount(12_000, 'en'), '12K');
});

test('settings preferences sanitize defaults and invalid values', () => {
  const defaults = sanitizePrefs(null);
  assert.equal(defaults.entryPlacement, 'both');
  assert.equal(defaults.autoRefresh, true);
  assert.equal(defaults.refreshInterval, 60);
  assert.equal(defaults.listImageSize, 'medium');
  assert.equal(defaults.articleImageDisplay, 'visible');
  assert.equal(defaults.articleImageSize, 'medium');
  assert.equal(defaults.showDetailCover, true);
  assert.equal(defaults.showAbstract, true);
  assert.equal(defaults.titleSize, 'small');
  assert.equal(defaults.bodySize, 'medium');
  assert.deepEqual(defaults.contentTypes, [...CONTENT_TYPES]);
  assert.deepEqual([...REFRESH_INTERVALS], [30, 60, 120, 300]);
  const custom = sanitizePrefs({
    entryPlacement: 'settings',
    autoRefresh: false,
    refreshInterval: 300,
    listImageSize: 'hidden',
    articleImageDisplay: 'collapsed',
    articleImageSize: 'small',
    showDetailCover: false,
    showAbstract: false,
    titleSize: 'large',
    bodySize: 'small',
    contentTypes: ['video', 'image'],
  });
  assert.equal(custom.entryPlacement, 'settings');
  assert.equal(custom.autoRefresh, false);
  assert.equal(custom.refreshInterval, 300);
  assert.equal(custom.listImageSize, 'hidden');
  assert.equal(custom.articleImageDisplay, 'collapsed');
  assert.equal(custom.articleImageSize, 'small');
  assert.equal(custom.showDetailCover, false);
  assert.equal(custom.showAbstract, false);
  assert.equal(custom.titleSize, 'large');
  assert.equal(custom.bodySize, 'small');
  assert.deepEqual(custom.contentTypes, ['image', 'video']);
  const bad = sanitizePrefs({
    entryPlacement: 'nowhere',
    refreshInterval: 7,
    listImageSize: 'huge',
    articleImageDisplay: 'maybe',
    articleImageSize: 'tiny',
    titleSize: 'huge',
    bodySize: 'giant',
    contentTypes: ['audio'],
  });
  assert.equal(bad.entryPlacement, 'both');
  assert.equal(bad.refreshInterval, 60);
  assert.equal(bad.listImageSize, 'medium');
  assert.equal(bad.articleImageDisplay, 'visible');
  assert.equal(bad.articleImageSize, 'medium');
  assert.equal(bad.titleSize, 'small');
  assert.equal(bad.bodySize, 'medium');
  assert.deepEqual(bad.contentTypes, [...CONTENT_TYPES]);
  assert.deepEqual(sanitizePrefs({ contentTypes: [] }).contentTypes, []);
});

test('content type filter keeps only checked types and supports empty selection', () => {
  const items = [
    { id: '1', contentType: 'text' },
    { id: '2', contentType: 'image' },
    { id: '3', contentType: 'video' },
    { id: '4', kind: 'video' },
    { id: '5', images: ['cover', 'one'] },
  ];
  assert.equal(contentTypeOf(items[3]), 'video');
  assert.equal(contentTypeOf(items[4]), 'image');
  assert.deepEqual(filterFeedItems(items, ['video']).map((item) => item.id), ['3', '4']);
  assert.deepEqual(filterFeedItems(items, ['text', 'image']).map((item) => item.id), ['1', '2', '5']);
  assert.deepEqual(filterFeedItems(items, []), []);
  assert.deepEqual(filterFeedItems(items, CONTENT_TYPES).map((item) => item.id), ['1', '2', '3', '4', '5']);
});

test('store appends later feed pages and merges auto-refresh without dropping existing items', async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  const feedPage = (items, nextCursor, hasMore) => ({
    ok: true,
    items,
    fetchedAt: 123,
    hasMore,
    nextCursor,
  });
  globalThis.fetch = async (url) => {
    calls.push(String(url));
    const payload = calls.length === 1
      ? feedPage([{ id: '1', title: 'one' }, { id: '2', title: 'two' }], 123, true)
      : calls.length === 2
        ? feedPage([{ id: '3', title: 'three' }, { id: '4', title: 'four' }], 456, false)
        : feedPage([{ id: '0', title: 'new' }, { id: '1', title: 'one updated' }], 789, true);
    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };
  const store = createStore();
  try {
    await store.refreshFeed();
    assert.deepEqual(store.getState().feed.items.map((item) => item.id), ['1', '2']);
    assert.equal(store.getState().feed.hasMore, true);
    await store.loadMoreFeed();
    assert.deepEqual(store.getState().feed.items.map((item) => item.id), ['1', '2', '3', '4']);
    assert.equal(store.getState().feed.hasMore, false);
    assert.equal(calls[1], '/dsh-my-toutiao/feed?cursor=123');
    await store.refreshFeed({ merge: true });
    assert.deepEqual(store.getState().feed.items.map((item) => item.id), ['1', '2', '3', '4', '0']);
    assert.equal(store.getState().feed.items[0].title, 'one updated');
    assert.equal(store.getState().feed.items.length, 5);
  } finally {
    store.dispose();
    globalThis.fetch = originalFetch;
  }
});

test('store maps the logged-in account profile from status', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({
    ok: true,
    loggedIn: true,
    cookieCount: 3,
    sessionCookieCount: 1,
    updatedAt: 123,
    user: {
      nickname: 'Profile User',
      avatar: 'https://sf6-cdn-tos.toutiaostatic.com/img/user-avatar/test.image',
      uid: '3761371243',
      followingCount: 14,
    },
    browser: { state: 'idle', error: '', openedAt: 0, user: null },
  }), { status: 200, headers: { 'content-type': 'application/json' } });
  const store = createStore();
  try {
    await store.refreshAccount();
    const account = store.getState().account;
    assert.equal(account.loggedIn, true);
    assert.equal(account.user.nickname, 'Profile User');
    assert.equal(account.user.uid, '3761371243');
    assert.equal(account.user.followingCount, 14);
    assert.match(account.user.avatar, /^https:\/\//);
  } finally {
    store.dispose();
    globalThis.fetch = originalFetch;
  }
});

test('store loads comments, replies, and appends a posted reply', async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    const target = String(url);
    calls.push({ target, init });
    if (target.includes('/comments/post')) {
      return new Response(JSON.stringify({
        ok: true,
        comment: { id: '4001', author: 'Me', content: 'Article comment', createdAt: 1, diggCount: 0, replyCount: 0, uid: '9' },
      }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    if (target.includes('/comments/reply')) {
      return new Response(JSON.stringify({
        ok: true,
        commentId: '1001',
        reply: { id: '3001', author: 'Me', content: 'My reply', createdAt: 1, diggCount: 0, replyCount: 0, uid: '9' },
      }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    if (target.includes('/comments/replies')) {
      return new Response(JSON.stringify({
        ok: true,
        replies: [{ id: '2001', author: 'B', content: 'A reply', createdAt: 1, diggCount: 0, replyCount: 0, uid: '2' }],
        hasMore: false,
        nextOffset: null,
      }), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    return new Response(JSON.stringify({
      ok: true,
      comments: [{ id: '1001', author: 'A', content: 'A comment', createdAt: 1, diggCount: 1, replyCount: 1, uid: '1' }],
      total: 1,
      hasMore: false,
      nextOffset: null,
    }), { status: 200, headers: { 'content-type': 'application/json' } });
  };
  const store = createStore();
  try {
    store.openComments('123456');
    await new Promise((resolve) => setTimeout(resolve, 20));
    assert.equal(store.getState().commentsOpen, true);
    assert.equal(store.getState().comments.items.length, 1);
    await store.loadCommentReplies('1001', 0, false);
    assert.equal(store.getState().commentReplies['1001'].items[0].content, 'A reply');
    await store.replyToComment({ itemId: '123456', commentId: '1001', content: 'My reply' });
    assert.equal(store.getState().commentReplies['1001'].items.length, 2);
    assert.equal(store.getState().comments.items[0].replyCount, 2);
    await store.postComment({ itemId: '123456', content: 'Article comment' });
    assert.equal(store.getState().comments.items[0].id, '4001');
    assert.equal(store.getState().comments.total, 2);
    const postedComment = calls.find((call) => call.target.includes('/comments/post'));
    assert.match(postedComment.init.body, /Article comment/);
    const posted = calls.find((call) => call.target.includes('/comments/reply'));
    assert.match(posted.init.body, /My reply/);
  } finally {
    store.dispose();
    globalThis.fetch = originalFetch;
  }
});

test('manifest, locale metadata, and packaged files are present', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'dsh-my-toutiao');
  assert.equal(pkg.exports['.'], './host/index.js');
  assert.equal(pkg.exports['./client'], './client.js');
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml');
  assert.equal(pkg.dsh.client.platform, 'web');
  assert.ok(pkg.files.includes('client.js'));
  assert.ok(pkg.files.includes('docs/DETAIL.md'));
  assert.ok(pkg.files.includes('docs/DETAIL.en.md'));
  assert.ok(pkg.files.includes('docs/screenshots'));
  assert.ok(pkg.files.includes('screenshots.json'));
  assert.ok(pkg.files.includes('LICENSE'));
  assert.equal(pkg.files.includes('docs'), false);
  assert.equal(pkg.files.includes('docs/VERIFICATION.md'), false);
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.publishConfig.registry, 'https://registry.npmjs.org/');
  assert.equal(pkg.publishConfig.access, 'public');
  assert.match(pkg.repository.url, /mako-o-o\/dsh-my-toutiao/);
  assert.ok(pkg.keywords.includes('dsh-plugin'));
  assert.match(pkg.engines.dsh, /0\.4\.0-rc\.1/);
  assert.ok(fs.existsSync(path.join(root, 'cordis.patch.yml')));
  assert.ok(fs.existsSync(path.join(root, 'LICENSE')));
  assert.ok(fs.existsSync(path.join(root, 'screenshots.json')));
  assert.ok(fs.existsSync(path.join(root, 'icon.svg')));
  assert.ok(fs.statSync(path.join(root, 'icon.svg')).size < 256 * 1024);
  const zh = JSON.parse(fs.readFileSync(path.join(root, 'locale', 'zh.json'), 'utf8'));
  const en = JSON.parse(fs.readFileSync(path.join(root, 'locale', 'en.json'), 'utf8'));
  assert.equal(zh.meta.title, 'myTouTiao');
  assert.equal(en.meta.title, 'myTouTiao');
  assert.ok(zh.meta.detail.endsWith('DETAIL.md'));
  assert.ok(en.meta.detail.endsWith('DETAIL.en.md'));
});

test('built client registers the main panel and sidebar entry', () => {
  const client = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
  assert.match(client, /window\.__ModuleLoader__\.load/);
  assert.match(client, /id: "dsh-my-toutiao"/);
  assert.match(client, /sidebar\.panellist/);
  assert.match(client, /settings\.section/);
  assert.match(client, /settings\.section\.icon/);
  assert.match(client, /"main"/);
  assert.match(client, /"toutiao"/);
  assert.match(client, /\/dsh-my-toutiao\/cover\?id=/);
  assert.match(client, /loadArticle/);
  assert.match(client, /articleImageDisplay/);
  assert.match(client, /listImageSize/);
  assert.match(client, /refreshInterval/);
  assert.match(client, /tt-top-icon/);
  assert.match(client, /tt-icon-dot/);
  assert.match(client, /tt-account-btn/);
  assert.match(client, /tt-account-avatar/);
  assert.match(client, /tt-account-profile/);
  assert.match(client, /accountLogout/);
  assert.doesNotMatch(client, /tt-top-label/);
  assert.match(client, /clearAgent/);
  assert.match(client, /tt-clear-btn/);
  assert.match(client, /tt-image-inline/);
  assert.match(client, /articleImageCollapse/);
  assert.match(client, /4d6bfe/);
  assert.match(client, /order: 9999/);
  assert.match(client, /\/dsh-my-toutiao\/video\?id=/);
  assert.match(client, /loadMoreFeed/);
  assert.match(client, /filterFeedItems/);
  assert.match(client, /contentTypes/);
  assert.match(client, /tt-news-footer/);
  assert.match(client, /tt-video/);
  assert.match(client, /tt-lightbox/);
  assert.match(client, /tt-comments-modal/);
  assert.match(client, /openComments/);
  assert.match(client, /replyToComment/);
  assert.match(client, /commentsReplySubmit/);
  assert.match(client, /commentsWriteTitle/);
  assert.match(client, /postComment/);
  assert.match(client, /tt-comment-form/);
  assert.doesNotMatch(client, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(client, /\binnerHTML\b/);
  assert.doesNotMatch(client, /\beval\s*\(/);
  assert.doesNotMatch(client, /TEMP-VERIFY/);
});

test('built host contains the route prefix and CDP cookie capture', () => {
  const host = fs.readFileSync(path.join(root, 'host', 'index.js'), 'utf8');
  assert.match(host, /\/dsh-my-toutiao/);
  assert.match(host, /Network\.getAllCookies/);
  assert.match(host, /sessionid/);
  assert.match(host, /\/api\/pc\/feed\//);
  assert.match(host, /vod\.bytedanceapi\.com/);
  assert.match(host, /\/video/);
});

test('styles use DSH tokens, responsive layout, and reduced-motion fallback', () => {
  assert.match(CSS, /--dsw-alias-bg-base/);
  assert.match(CSS, /--dsw-alias-label-primary/);
  assert.match(CSS, /\.tt-news/);
  assert.match(CSS, /\.tt-agent/);
  assert.match(CSS, /\.tt-article-body/);
  assert.match(CSS, /\.tt-detail-cover/);
  assert.match(CSS, /\.tt-thumb-fallback/);
  assert.match(CSS, /\.tt-settings-page/);
  assert.match(CSS, /\.tt-set-switch/);
  assert.match(CSS, /\.tt-image-toggle/);
  assert.match(CSS, /\.tt-video/);
  assert.match(CSS, /\.tt-news-footer/);
  assert.match(CSS, /\.tt-set-check/);
  assert.match(CSS, /\.tt-account-btn \.tt-account-avatar\s*\{[^}]*width:\s*24px/);
  assert.match(CSS, /\.tt-lightbox/);
  assert.match(CSS, /\.tt-comments-modal/);
  assert.match(CSS, /\.tt-reply-editor/);
  assert.match(CSS, /\.tt-comment-form/);
  assert.match(CSS, /grid-template-columns/);
  assert.match(CSS, /@media \(max-width: 900px\)/);
  assert.match(CSS, /prefers-reduced-motion/);
});
