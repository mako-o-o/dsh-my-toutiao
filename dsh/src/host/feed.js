/**
 * Official Toutiao recommendation feed normalization.
 *
 * The public PC feed endpoint is used as-is; no signature is fabricated. A
 * logged-in request sends the saved cookie jar. If that request fails, the
 * service retries as a guest and reports the fallback instead of hiding it.
 */
import {
  FEED_CATEGORY,
  FEED_PAGE_SIZE,
  FEED_URL,
  HOT_CATEGORY,
  USER_AGENT,
  isAllowedImageHost,
  isToutiaoHost,
} from './constants.js';

export class FeedError extends Error {
  constructor(code, message, status = 502) {
    super(message);
    this.name = 'FeedError';
    this.code = code;
    this.status = status;
  }
}

const NAMED_ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ldquo: '“',
  rdquo: '”',
  lsquo: '‘',
  rsquo: '’',
  hellip: '…',
  mdash: '—',
  ndash: '–',
};

export function decodeEntities(value) {
  return String(value ?? '').replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const hex = code[1]?.toLowerCase() === 'x';
      const number = Number.parseInt(code.slice(hex ? 2 : 1), hex ? 16 : 10);
      if (!Number.isFinite(number) || number <= 0 || number > 0x10ffff) return match;
      try {
        return String.fromCodePoint(number);
      } catch {
        return match;
      }
    }
    return NAMED_ENTITIES[code.toLowerCase()] ?? match;
  });
}

export function cleanText(value, maxLength = 4000) {
  let text = decodeEntities(String(value ?? ''));
  text = text.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  text = text.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  text = text.replace(/<[^>]*>/g, ' ');
  text = decodeEntities(text).replace(/\u0000/g, '').replace(/\s+/g, ' ').trim();
  return text.slice(0, maxLength);
}

function toMs(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return n > 1e12 ? Math.trunc(n) : Math.trunc(n * 1000);
}

function toCount(value) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.trunc(n) : 0;
}

export function normalizeToutiaoUrl(rawUrl, id, kind = 'article') {
  const fallbackPath = kind === 'video' ? `/video/${id}/` : `/article/${id}/`;
  let candidate = String(rawUrl ?? '').trim();
  if (!candidate) candidate = fallbackPath;
  if (candidate.startsWith('//')) candidate = `https:${candidate}`;
  else if (candidate.startsWith('/')) candidate = `https://www.toutiao.com${candidate}`;
  try {
    const url = new URL(candidate);
    if (!isToutiaoHost(url.hostname)) return `https://www.toutiao.com${fallbackPath}`;
    url.protocol = 'https:';
    return url.toString();
  } catch {
    return `https://www.toutiao.com${fallbackPath}`;
  }
}

export function normalizeImageUrl(rawUrl) {
  let candidate = String(rawUrl ?? '').trim();
  if (!candidate) return '';
  if (candidate.startsWith('//')) candidate = `https:${candidate}`;
  try {
    const url = new URL(candidate);
    if (!isAllowedImageHost(url.hostname)) return '';
    url.protocol = 'https:';
    return url.toString();
  } catch {
    return '';
  }
}

export function normalizeFeedItem(raw, options = {}) {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.is_feed_ad === true || raw.is_feed_ad === 1) return null;
  const id = String(raw.group_id ?? raw.item_id ?? raw.group_id_str ?? '').trim();
  if (!id || id.length > 80) return null;
  const title = cleanText(raw.title, 300);
  if (!title) return null;

  const hasVideo = raw.has_video === true || raw.article_genre === 'video';
  const kind = hasVideo ? 'video' : 'article';
  const category = options.category || FEED_CATEGORY;
  const channelId = category === HOT_CATEGORY ? 'hot' : 'recommend';
  const channel = channelId === 'hot' ? '热点' : '推荐';
  const cover = normalizeImageUrl(raw.image_url || raw.middle_image || raw.image_list?.[0]?.url || '');
  const avatar = normalizeImageUrl(raw.media_avatar_url || raw.user_info?.avatar_url || '');
  const rawImageList = Array.isArray(raw.image_list) ? raw.image_list : [];
  const images = [];
  for (const image of rawImageList) {
    const url = normalizeImageUrl(image?.url || image);
    if (url && !images.includes(url)) images.push(url);
    if (images.length >= 3) break;
  }
  if (cover && !images.includes(cover)) images.unshift(cover);
  const contentType = hasVideo ? 'video' : (rawImageList.length > 0 ? 'image' : 'text');

  return {
    id,
    title,
    abstract: cleanText(raw.abstract || raw.summary || raw.description || '', 6000),
    source: cleanText(raw.source || raw.user_info?.name || '今日头条', 80) || '今日头条',
    kind,
    hasVideo,
    genre: cleanText(raw.article_genre || '', 20),
    contentType,
    imageCount: rawImageList.length,
    tag: cleanText(raw.chinese_tag || raw.tag || '', 24),
    channel,
    channelId,
    category,
    url: normalizeToutiaoUrl(raw.source_url || raw.url || raw.media_url, id, kind),
    cover,
    avatar,
    images: images.slice(0, 3),
    rankedAt: toMs(raw.behot_time),
    publishedAt: toMs(raw.publish_time || raw.publishTime),
    commentsCount: toCount(raw.comments_count),
    videoPlayCount: toCount(raw.video_play_count),
    videoDuration: cleanText(raw.video_duration_str || '', 16),
  };
}

export function normalizeFeed(payload, options = {}) {
  if (!payload || typeof payload !== 'object' || !Array.isArray(payload.data)) {
    throw new FeedError('FEED_INVALID', '今日头条返回的推荐内容格式不正确');
  }
  const category = options.category || FEED_CATEGORY;
  const fetchedAt = Number.isFinite(Number(options.fetchedAt)) ? Number(options.fetchedAt) : Date.now();
  const seen = new Set();
  const items = [];
  for (const raw of payload.data) {
    const item = normalizeFeedItem(raw, { category });
    if (!item || seen.has(item.id)) continue;
    seen.add(item.id);
    items.push({ ...item, rank: items.length + 1, fetchedAt });
    if (items.length >= FEED_PAGE_SIZE) break;
  }
  const nextCursor = payload?.next?.max_behot_time ?? payload?.next?.maxBehotTime ?? null;
  return {
    items,
    hasMore: payload.has_more === true,
    nextCursor,
    rawCount: payload.data.length,
  };
}

export function mergeFeedItems(primary, supplemental) {
  const seen = new Set();
  const items = [];
  for (const item of [...(primary || []), ...(supplemental || [])]) {
    if (!item || seen.has(item.id)) continue;
    seen.add(item.id);
    items.push({ ...item, rank: items.length + 1 });
    if (items.length >= FEED_PAGE_SIZE) break;
  }
  return items;
}

export class ToutiaoFeed {
  constructor(options = {}) {
    this.fetchImpl = options.fetch || globalThis.fetch;
    this.timeoutMs = Number.isFinite(Number(options.timeoutMs))
      ? Math.max(1000, Number(options.timeoutMs))
      : 15000;
    this.now = typeof options.now === 'function' ? options.now : () => Date.now();
  }

  async fetchCategory(category, cookieHeader = '', cursor = '0') {
    const url = new URL(FEED_URL);
    url.searchParams.set('category', category);
    url.searchParams.set('max_behot_time', String(cursor || '0'));
    url.searchParams.set('utm_source', 'toutiao');
    const headers = {
      'accept': 'application/json, text/plain, */*',
      'accept-language': 'zh-CN,zh;q=0.9,en;q=0.6',
      'cache-control': 'no-cache',
      'referer': 'https://www.toutiao.com/',
      'user-agent': USER_AGENT,
    };
    if (cookieHeader) headers.cookie = cookieHeader;
    let response;
    try {
      response = await this.fetchImpl(url, {
        method: 'GET',
        headers,
        redirect: 'follow',
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch (error) {
      if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
        throw new FeedError('FEED_TIMEOUT', '访问今日头条超时了，稍后再试一次', 504);
      }
      throw new FeedError('FEED_UPSTREAM', '无法连接今日头条推荐服务，请稍后重试');
    }
    const text = await response.text();
    if (!response.ok) {
      throw new FeedError('FEED_HTTP', `今日头条推荐服务返回 ${response.status}，请稍后重试`);
    }
    let payload;
    try {
      payload = JSON.parse(text);
    } catch {
      throw new FeedError('FEED_INVALID', '今日头条返回了无法识别的内容，可能需要稍后再试');
    }
    if (!payload || !Array.isArray(payload.data)) {
      throw new FeedError('FEED_INVALID', '今日头条返回的推荐内容格式不正确');
    }
    const fetchedAt = this.now();
    return { ...normalizeFeed(payload, { category, fetchedAt }), fetchedAt };
  }

  async getFeed(options = {}) {
    const cookieHeader = typeof options.cookieHeader === 'string' ? options.cookieHeader.trim() : '';
    const loggedIn = options.loggedIn === true;
    const rawCursor = String(options.cursor ?? options.maxBehotTime ?? '0').trim();
    const cursor = /^\d{1,20}$/.test(rawCursor) ? rawCursor : '0';
    const firstPage = cursor === '0';
    const fetchedAt = this.now();
    let primary;
    let usedCookieHeader = cookieHeader;
    let guestFallback = false;
    let warning = '';

    try {
      primary = await this.fetchCategory(FEED_CATEGORY, cookieHeader, cursor);
      if (cookieHeader && primary.items.length === 0) throw new FeedError('FEED_EMPTY', '登录态推荐流为空');
    } catch (error) {
      if (!cookieHeader) throw error;
      guestFallback = true;
      usedCookieHeader = '';
      warning = '使用账号 Cookie 拉取推荐失败，已回退到游客推荐。';
      try {
        primary = await this.fetchCategory(FEED_CATEGORY, '', cursor);
      } catch (fallbackError) {
        throw fallbackError;
      }
    }

    const sources = [FEED_CATEGORY];
    let supplemental = [];
    if (firstPage && primary.items.length < 10) {
      try {
        const hot = await this.fetchCategory(HOT_CATEGORY, usedCookieHeader, '0');
        supplemental = hot.items;
        if (supplemental.length) sources.push(HOT_CATEGORY);
      } catch {
        /* Hot-channel supplementation is optional. */
      }
    }

    const items = mergeFeedItems(primary.items, supplemental);
    return {
      items,
      count: items.length,
      fetchedAt,
      category: FEED_CATEGORY,
      channelLabel: '推荐',
      hasMore: primary.hasMore,
      nextCursor: primary.nextCursor,
      rawCount: primary.rawCount,
      loggedIn,
      usedCookies: Boolean(usedCookieHeader) && !guestFallback,
      guestFallback,
      warning,
      supplemented: supplemental.length > 0,
      sources,
      sourceLabel: '今日头条官方推荐流',
    };
  }
}

export function createFeedService(options = {}) {
  return new ToutiaoFeed(options);
}
