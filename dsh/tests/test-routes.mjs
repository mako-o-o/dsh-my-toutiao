import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { apply, createRuntime } from '../src/host/index.js';
import { ArticleError } from '../src/host/article.js';

async function withServer(runtime, fn) {
  const server = http.createServer((req, res) => {
    runtime.handle(req, res).catch((error) => {
      res.writeHead(500);
      res.end(String(error));
    });
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  try {
    return await fn(`http://127.0.0.1:${port}/dsh-my-toutiao`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    runtime.close();
  }
}

function fakeAccount() {
  let cleared = false;
  return {
    get cleared() { return cleared; },
    status() {
      return {
        loggedIn: !cleared,
        hasSessionCookie: !cleared,
        cookieCount: cleared ? 0 : 2,
        sessionCookieCount: cleared ? 0 : 1,
        updatedAt: cleared ? 0 : 123,
        loadError: '',
      };
    },
    getCookieHeader() { return cleared ? '' : 'sessionid=secret; ttwid=x'; },
    clear() {
      cleared = true;
      return this.status();
    },
  };
}

function fakeBrowser() {
  return {
    state: 'idle',
    status() { return { ok: true, state: this.state, error: '', openedAt: 0, user: null }; },
    async start() {
      this.state = 'waiting';
      return { ok: true, state: 'waiting', error: '', openedAt: 123, user: null };
    },
    async cancel() {
      this.state = 'idle';
      return { ok: true, state: 'idle', error: '', openedAt: 0, user: null };
    },
    dispose() { this.state = 'idle'; },
  };
}

function fakeFeed(calls) {
  return {
    async getFeed(options) {
      calls.push(options);
      return {
        items: [{
          id: '1',
          title: 'A live recommendation',
          abstract: 'An abstract',
          source: 'Source',
          kind: 'article',
          url: 'https://www.toutiao.com/article/1/',
          rank: 1,
          channelId: 'recommend',
        }],
        count: 1,
        fetchedAt: 123,
        loggedIn: options.loggedIn,
        usedCookies: Boolean(options.cookieHeader),
        guestFallback: false,
        warning: '',
        supplemented: false,
        sources: ['__all__'],
      };
    },
  };
}

function fakeArticle() {
  return {
    async getArticle(id) {
      if (!/^\d+$/.test(String(id))) throw new ArticleError('INVALID_ARTICLE_ID', '文章编号不正确', 400);
      return {
        id: String(id),
        title: 'Article body',
        blocks: [
          { type: 'paragraph', text: 'First paragraph.' },
          { type: 'image', url: 'https://p3-sign.toutiaoimg.com/cover~tplv-tt-large.image' },
        ],
        text: 'First paragraph.',
        textLength: 16,
        cover: 'https://p3-sign.toutiaoimg.com/cover~tplv-tt-large.image',
      };
    },
    async getCover(id) {
      const article = await this.getArticle(id);
      return article.cover;
    },
    async getVideoSource(id) {
      if (!/^\d+$/.test(String(id))) throw new ArticleError('INVALID_ARTICLE_ID', '文章编号不正确', 400);
      return {
        url: 'https://v5-tt.toutiaovod.com/test.mp4',
        videoId: 'v-test',
        duration: 10,
      };
    },
  };
}

function fakeComments() {
  return {
    async fetchComments(id, offset = 0) {
      return {
        itemId: String(id),
        comments: [{
          id: '1001',
          author: 'Reader',
          avatar: '',
          content: 'A comment',
          createdAt: 1798690000000,
          diggCount: 1,
          replyCount: 0,
          uid: '9',
        }],
        total: 1,
        hasMore: false,
        nextOffset: null,
        offset: Number(offset),
      };
    },
    async fetchReplies(commentId) {
      return {
        commentId: String(commentId),
        replies: [{
          id: '2001',
          author: 'Replier',
          avatar: '',
          content: 'A reply',
          createdAt: 1798690000000,
          diggCount: 0,
          replyCount: 0,
          uid: '10',
        }],
        total: 1,
        hasMore: false,
        nextOffset: null,
      };
    },
    async postReply(options) {
      return {
        commentId: String(options.commentId),
        reply: {
          id: '3001',
          author: 'Me',
          avatar: '',
          content: options.content,
          createdAt: 1798690000000,
          diggCount: 0,
          replyCount: 0,
          uid: '11',
        },
      };
    },
    async postComment(options) {
      return {
        comment: {
          id: '4001',
          author: 'Me',
          avatar: '',
          content: options.content,
          createdAt: 1798690000000,
          diggCount: 0,
          replyCount: 0,
          uid: '11',
        },
      };
    },
  };
}

test('routes expose health, account, feed, browser start, and logout', async () => {
  const account = fakeAccount();
  const browserLogin = fakeBrowser();
  const calls = [];
  const runtime = createRuntime({
    account,
    browserLogin,
    feed: fakeFeed(calls),
    article: fakeArticle(),
  });
  await withServer(runtime, async (base) => {
    let response = await fetch(`${base}/health`);
    assert.equal(response.status, 200);
    let json = await response.json();
    assert.equal(json.ok, true);
    assert.equal(json.service, 'dsh-my-toutiao');
    assert.equal(JSON.stringify(json).includes('sessionid=secret'), false);

    response = await fetch(`${base}/account/status`);
    json = await response.json();
    assert.equal(json.loggedIn, true);
    assert.equal(json.cookieCount, 2);
    assert.equal(JSON.stringify(json).includes('secret'), false);

    response = await fetch(`${base}/feed`);
    json = await response.json();
    assert.equal(response.status, 200);
    assert.equal(json.ok, true);
    assert.equal(json.count, 1);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].loggedIn, true);
    assert.match(calls[0].cookieHeader, /sessionid=secret/);

    response = await fetch(`${base}/account/browser/start`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
    json = await response.json();
    assert.equal(json.state, 'waiting');

    response = await fetch(`${base}/account/browser/cancel`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
    json = await response.json();
    assert.equal(json.state, 'idle');

    response = await fetch(`${base}/account/logout`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
    json = await response.json();
    assert.equal(json.loggedIn, false);
    assert.equal(account.cleared, true);
  });
});

test('analyze reports model unavailability as JSON 503', async () => {
  const runtime = createRuntime({
    account: fakeAccount(),
    browserLogin: fakeBrowser(),
    feed: fakeFeed([]),
    article: fakeArticle(),
    getLlm: () => null,
    getDefaultModel: () => null,
  });
  await withServer(runtime, async (base) => {
    const response = await fetch(`${base}/analyze`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ item: { title: 'A story' }, question: 'Summarize it', lang: 'en' }),
    });
    assert.equal(response.status, 503);
    const json = await response.json();
    assert.equal(json.code, 'LLM_UNAVAILABLE');
  });
});

test('analyze streams meta, deltas, and done through the default model', async () => {
  const calls = [];
  const llm = {
    async *stream(options) {
      calls.push(options);
      yield { type: 'text-delta', text: 'First ' };
      yield { type: 'text-delta', text: 'second.' };
      yield { type: 'finish', reason: { kind: 'stop' } };
    },
  };
  const runtime = createRuntime({
    account: fakeAccount(),
    browserLogin: fakeBrowser(),
    feed: fakeFeed([]),
    article: fakeArticle(),
    getLlm: () => llm,
    getDefaultModel: () => ({
      currentSelection: () => ({ provider: 'fake-provider', model: 'fake-model' }),
    }),
  });
  await withServer(runtime, async (base) => {
    const response = await fetch(`${base}/analyze`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        item: { title: 'A story', abstract: 'Abstract', source: 'Source', url: 'https://www.toutiao.com/article/1/' },
        question: 'Why does it matter?',
        lang: 'en',
      }),
    });
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /text\/event-stream/);
    const text = await response.text();
    assert.match(text, /event: meta/);
    assert.match(text, /"provider":"fake-provider"/);
    assert.match(text, /event: delta/);
    assert.match(text, /"text":"First "/);
    assert.match(text, /event: done/);
    assert.match(text, /"text":"First second\."/);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].provider, 'fake-provider');
    assert.equal(calls[0].model, 'fake-model');
    assert.match(calls[0].system, /untrusted data/);
    assert.match(calls[0].messages[0].content[0].text, /Why does it matter\?/);
  });
});

test('article and cover routes return in-app reading data and a signed-image redirect', async () => {
  const runtime = createRuntime({
    account: fakeAccount(),
    browserLogin: fakeBrowser(),
    feed: fakeFeed([]),
    article: fakeArticle(),
  });
  await withServer(runtime, async (base) => {
    let response = await fetch(`${base}/article?id=123456`);
    assert.equal(response.status, 200);
    let json = await response.json();
    assert.equal(json.ok, true);
    assert.equal(json.title, 'Article body');
    assert.equal(json.blocks.length, 2);
    assert.equal(json.text, 'First paragraph.');

    response = await fetch(`${base}/cover?id=123456`, { redirect: 'manual' });
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('location'), 'https://p3-sign.toutiaoimg.com/cover~tplv-tt-large.image');

    response = await fetch(`${base}/article?id=bad`);
    assert.equal(response.status, 400);
    json = await response.json();
    assert.equal(json.code, 'INVALID_ARTICLE_ID');
  });
});

test('feed cursor and video route stream range bytes', async () => {
  const calls = [];
  const runtime = createRuntime({
    account: fakeAccount(),
    browserLogin: fakeBrowser(),
    feed: fakeFeed(calls),
    article: fakeArticle(),
    videoFetch: async (url, init) => {
      assert.equal(url, 'https://v5-tt.toutiaovod.com/test.mp4');
      assert.equal(init.headers.range, 'bytes=0-3');
      return new Response(new Uint8Array([0, 1, 2, 3]), {
        status: 206,
        headers: {
          'content-type': 'video/mp4',
          'content-length': '4',
          'content-range': 'bytes 0-3/100',
        },
      });
    },
  });
  await withServer(runtime, async (base) => {
    let response = await fetch(`${base}/feed?cursor=123456`);
    let json = await response.json();
    assert.equal(response.status, 200);
    assert.equal(json.ok, true);
    assert.equal(calls[0].cursor, '123456');

    response = await fetch(`${base}/video?id=123456`, { headers: { range: 'bytes=0-3' } });
    assert.equal(response.status, 206);
    assert.equal(response.headers.get('content-type'), 'video/mp4');
    assert.equal(response.headers.get('content-range'), 'bytes 0-3/100');
    const bytes = Buffer.from(await response.arrayBuffer());
    assert.deepEqual([...bytes], [0, 1, 2, 3]);
  });
});

test('comment routes list comments, replies, and post a reply', async () => {
  const runtime = createRuntime({
    account: fakeAccount(),
    browserLogin: fakeBrowser(),
    feed: fakeFeed([]),
    article: fakeArticle(),
    comments: fakeComments(),
  });
  await withServer(runtime, async (base) => {
    let response = await fetch(`${base}/comments?id=123456&offset=0`);
    let json = await response.json();
    assert.equal(response.status, 200);
    assert.equal(json.ok, true);
    assert.equal(json.comments.length, 1);
    assert.equal(json.comments[0].content, 'A comment');

    response = await fetch(`${base}/comments/replies?commentId=1001&offset=0`);
    json = await response.json();
    assert.equal(response.status, 200);
    assert.equal(json.replies.length, 1);
    assert.equal(json.replies[0].content, 'A reply');

    response = await fetch(`${base}/comments/reply`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        itemId: '123456',
        commentId: '1001',
        content: 'My reply',
      }),
    });
    json = await response.json();
    assert.equal(response.status, 200);
    assert.equal(json.ok, true);
    assert.equal(json.reply.content, 'My reply');

    response = await fetch(`${base}/comments/post`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ itemId: '123456', content: 'Article comment' }),
    });
    json = await response.json();
    assert.equal(response.status, 200);
    assert.equal(json.ok, true);
    assert.equal(json.comment.content, 'Article comment');
  });
});

test('apply registers the prefix route and disposes it', async () => {
  const previous = process.env.DSH_HOME;
  process.env.DSH_HOME = `${process.env.TEMP || process.env.TMP || '.'}\\dsh-my-toutiao-apply-test`;
  try {
    const routes = [];
    const cleanups = [];
    const webScope = {
      effect(fn) {
        const cleanup = fn();
        if (typeof cleanup === 'function') cleanups.push(cleanup);
      },
      webServer: {
        register(route) {
          routes.push(route);
          return () => { routes.push({ disposed: true }); };
        },
      },
    };
    const ctx = {
      inject(names, callback) {
        if (names.includes('webServer')) callback(webScope);
      },
      get() { return undefined; },
    };
    apply(ctx);
    assert.equal(routes.length, 1);
    assert.equal(routes[0].kind, 'prefix');
    assert.equal(routes[0].path, '/dsh-my-toutiao');
    for (const cleanup of cleanups) cleanup();
    assert.equal(routes.length, 2);
    assert.equal(routes[1].disposed, true);
  } finally {
    if (previous === undefined) delete process.env.DSH_HOME;
    else process.env.DSH_HOME = previous;
  }
});
