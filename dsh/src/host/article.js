/**
 * In-app Toutiao article reader.
 *
 * PC article pages are an anti-bot shell, but the mobile article page is
 * server-rendered and includes signed image URLs. The mobile info endpoint is
 * used as a fallback for the body and publication metadata. The service keeps
 * a small in-memory cache so list covers and the selected article share one
 * upstream page fetch.
 */
import { VOD_API_URL, isAllowedVideoHost } from './constants.js';
import { cleanText, decodeEntities, normalizeImageUrl } from './feed.js';

const MOBILE_UA =
  'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 '
  + '(KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const MOBILE_REFERER = 'https://m.toutiao.com/';
const PLACEHOLDER_IMAGE_RE = /toutiaoicon_|app_logo|\/obj\/toutiao-duanwai\//i;
const MAX_BLOCKS = 140;
const MAX_IMAGES = 24;
const MAX_TEXT = 30000;

export class ArticleError extends Error {
  constructor(code, message, status = 502) {
    super(message);
    this.name = 'ArticleError';
    this.code = code;
    this.status = status;
  }
}

function toMs(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return n > 1e12 ? Math.trunc(n) : Math.trunc(n * 1000);
}

function videoTokenFromInfo(info) {
  const direct = typeof info?.play_auth_token_v2 === 'string' ? info.play_auth_token_v2.trim() : '';
  if (direct.length > 20) return direct;
  if (typeof info?.content === 'string') {
    const match = /data-token=["']([^"']+)["']/i.exec(info.content);
    if (match) return decodeEntities(match[1]).trim();
  }
  return '';
}

function decodeVideoQuery(token) {
  let raw = '';
  try {
    raw = Buffer.from(token, 'base64').toString('utf8').trim();
  } catch {
    return '';
  }
  try {
    const decoded = JSON.parse(raw);
    if (typeof decoded?.GetPlayInfoToken === 'string') return decoded.GetPlayInfoToken.trim();
  } catch {
    /* Some tokens may be the query string itself. */
  }
  return /^Action=GetPlayInfo/i.test(raw) ? raw : '';
}

function validVideoUrl(value) {
  try {
    const url = new URL(String(value || '').trim());
    if (url.protocol !== 'https:' || !isAllowedVideoHost(url.hostname)) return '';
    return url.toString();
  } catch {
    return '';
  }
}

/** Pick a browser-friendly MP4 from a ByteDance VOD PlayInfoList. */
export function pickVideoSource(data, info = {}) {
  const list = Array.isArray(data?.PlayInfoList)
    ? data.PlayInfoList
    : Array.isArray(data?.play_info_list)
      ? data.play_info_list
      : Array.isArray(data?.Result?.Data?.PlayInfoList)
        ? data.Result.Data.PlayInfoList
        : [];
  const candidates = [];
  for (const entry of list) {
    if (!entry || typeof entry !== 'object') continue;
    const url = validVideoUrl(entry.MainPlayUrl || entry.BackupPlayUrl || entry.main_play_url || entry.url);
    if (!url) continue;
    candidates.push({
      url,
      definition: cleanText(entry.Definition || '', 20),
      width: Number(entry.Width) || 0,
      height: Number(entry.Height) || 0,
      bitrate: Number(entry.Bitrate) || 0,
      duration: Number(entry.Duration) || 0,
      codec: cleanText(entry.Codec || '', 20),
      format: cleanText(entry.Format || '', 20),
      videoId: cleanText(entry.VideoID || data?.VideoID || info?.video_id || '', 80),
      cover: normalizeImageUrl(entry.CoverUrl || data?.CoverUrl || info?.poster_url || ''),
    });
  }
  if (!candidates.length && Array.isArray(info.play_url_list)) {
    for (const entry of info.play_url_list) {
      const raw = typeof entry === 'string'
        ? entry
        : (entry?.url || entry?.play_url || entry?.main_url || entry?.MainPlayUrl || '');
      const url = validVideoUrl(raw);
      if (!url) continue;
      candidates.push({
        url,
        definition: '',
        width: 0,
        height: 0,
        bitrate: 0,
        duration: Number(info.video_duration) || 0,
        codec: '',
        format: 'mp4',
        videoId: cleanText(info.video_id || '', 80),
        cover: normalizeImageUrl(info.poster_url || ''),
      });
    }
  }
  if (!candidates.length) return null;
  let pool = candidates.filter((item) => item.format.toLowerCase() === 'mp4' || /\.mp4(?:\?|$)/i.test(item.url));
  if (!pool.length) pool = candidates;
  const h264 = pool.filter((item) => !item.codec || item.codec.toLowerCase() === 'h264');
  if (h264.length) pool = h264;
  const capped = pool.filter((item) => !item.height || item.height <= 1080);
  if (capped.length) pool = capped;
  pool.sort((a, b) => (b.height - a.height) || (b.bitrate - a.bitrate));
  return pool[0];
}

function attrOf(tag, name) {
  const match = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(String(tag || ''));
  return match ? (match[1] ?? match[2] ?? match[3] ?? '') : '';
}

function imageUrlFromTag(tag) {
  const attributes = ['data-src', 'data-original', 'data-lazy-src', 'data-url', 'src'];
  for (const name of attributes) {
    const raw = decodeEntities(attrOf(tag, name)).trim();
    if (!raw || raw.startsWith('data:')) continue;
    const url = normalizeImageUrl(raw);
    if (url && !PLACEHOLDER_IMAGE_RE.test(url)) return url;
  }
  const style = decodeEntities(attrOf(tag, 'style'));
  const match = /url\(\s*(['"]?)(.*?)\1\s*\)/i.exec(style);
  if (match) {
    const url = normalizeImageUrl(match[2]);
    if (url && !PLACEHOLDER_IMAGE_RE.test(url)) return url;
  }
  return '';
}

/** Turn a fragment of Toutiao article HTML into safe paragraph/image blocks. */
export function parseHtmlContent(html) {
  let source = String(html ?? '');
  source = source.replace(/<script[\s\S]*?<\/script>/gi, ' ');
  source = source.replace(/<style[\s\S]*?<\/style>/gi, ' ');
  source = source.replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ');
  source = source.replace(/<!--[\s\S]*?-->/g, ' ');

  const images = [];
  const imageIndex = new Map();
  source = source.replace(/<img\b[^>]*>/gi, (tag) => {
    const url = imageUrlFromTag(tag);
    if (!url) return ' ';
    let index = imageIndex.get(url);
    if (index === undefined) {
      if (images.length >= MAX_IMAGES) return ' ';
      index = images.length;
      images.push(url);
      imageIndex.set(url, index);
    }
    return `\n\n[[TTIMG:${index}]]\n\n`;
  });

  source = source.replace(/<br\s*\/?>/gi, '\n');
  source = source.replace(/<\/(?:p|div|li|h[1-6]|blockquote|section|article)>/gi, '\n\n');
  source = source.replace(/<(?:p|div|li|h[1-6]|blockquote|section|article)\b[^>]*>/gi, '');
  source = source.replace(/<[^>]+>/g, ' ');
  source = decodeEntities(source).replace(/\u00a0/g, ' ');
  source = source.replace(/\r/g, '');
  source = source.replace(/[ \t\f\v]+/g, ' ');
  source = source.replace(/ *\n */g, '\n');
  source = source.replace(/\n{3,}/g, '\n\n').trim();

  const blocks = [];
  let textLength = 0;
  for (const chunk of source.split(/\n{2,}/)) {
    if (blocks.length >= MAX_BLOCKS) break;
    const piece = chunk.trim();
    if (!piece) continue;
    for (const part of piece.split(/(\[\[TTIMG:\d+\]\])/)) {
      if (blocks.length >= MAX_BLOCKS) break;
      const marker = /^\[\[TTIMG:(\d+)\]\]$/.exec(part.trim());
      if (marker) {
        const url = images[Number(marker[1])];
        if (url) blocks.push({ type: 'image', url });
        continue;
      }
      const text = part.replace(/\s+/g, ' ').trim();
      if (!text) continue;
      const room = MAX_TEXT - textLength;
      if (room <= 0) break;
      const clipped = text.length > room ? text.slice(0, room) : text;
      blocks.push({ type: 'paragraph', text: clipped });
      textLength += clipped.length;
    }
  }
  return blocks;
}

function metaContent(html, key) {
  const text = String(html ?? '');
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]*content=["']([^"']*)["'][^>]*>`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*(?:property|name)=["']${key}["'][^>]*>`, 'i'),
  ];
  for (const pattern of patterns) {
    const match = pattern.exec(text);
    if (match) return decodeEntities(match[1]).trim();
  }
  return '';
}

export function extractArticleMeta(html) {
  const text = String(html ?? '');
  let title = metaContent(text, 'og:title') || metaContent(text, 'twitter:title');
  if (!title) {
    const match = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(text);
    if (match) title = cleanText(match[1], 300);
  }
  title = title.replace(/\s*[-_|]\s*今日头条\s*$/i, '').trim();
  const cover = normalizeImageUrl(metaContent(text, 'og:image') || metaContent(text, 'twitter:image'));
  const description = cleanText(metaContent(text, 'og:description') || metaContent(text, 'description'), 1200);
  let author = '';
  const authorMatch = /<[^>]*class=["'][^"']*author-name[^"']*["'][^>]*>([\s\S]*?)<\/[^>]+>/i.exec(text);
  if (authorMatch) author = cleanText(authorMatch[1], 80);
  let publishText = '';
  const publishMatch = /<[^>]*class=["'][^"']*publish-time[^"']*["'][^>]*>([\s\S]*?)<\/[^>]+>/i.exec(text);
  if (publishMatch) publishText = cleanText(publishMatch[1], 40);
  const bodyMatch = /<article\b[^>]*>([\s\S]*?)<\/article>/i.exec(text);
  const bodyHtml = bodyMatch ? bodyMatch[1] : extractClassDiv(text, 'weitoutiao-content');
  return {
    title,
    cover,
    description,
    author,
    publishText,
    bodyHtml,
    blocks: parseHtmlContent(bodyHtml),
  };
}

/** Extract the inner HTML of the first div carrying a class, respecting nested divs. */
function extractClassDiv(html, className) {
  const text = String(html ?? '');
  const opening = new RegExp(
    `<div\\b[^>]*class=["'][^"']*\\b${className}\\b[^"']*["'][^>]*>`,
    'i',
  ).exec(text);
  if (!opening) return '';
  const start = opening.index + opening[0].length;
  const tagRe = /<\/?div\b[^>]*>/gi;
  tagRe.lastIndex = start;
  let depth = 1;
  let match;
  while ((match = tagRe.exec(text))) {
    if (match[0].startsWith('</')) {
      depth -= 1;
      if (depth === 0) return text.slice(start, match.index);
    } else {
      depth += 1;
    }
  }
  return '';
}

function blocksToText(blocks) {
  return (Array.isArray(blocks) ? blocks : [])
    .filter((block) => block?.type === 'paragraph' && typeof block.text === 'string')
    .map((block) => block.text)
    .join('\n\n')
    .slice(0, MAX_TEXT);
}

export class ArticleService {
  constructor(options = {}) {
    this.fetchImpl = options.fetch || globalThis.fetch;
    this.timeoutMs = Number.isFinite(Number(options.timeoutMs))
      ? Math.max(1000, Number(options.timeoutMs))
      : 12000;
    this.cacheTtlMs = Number.isFinite(Number(options.cacheTtlMs))
      ? Math.max(1000, Number(options.cacheTtlMs))
      : 5 * 60 * 1000;
    this.maxCache = Number.isFinite(Number(options.maxCache))
      ? Math.max(8, Number(options.maxCache))
      : 200;
    this.now = typeof options.now === 'function' ? options.now : () => Date.now();
    this.cache = new Map();
    this.inflight = new Map();
    this.videoCache = new Map();
    this.videoInflight = new Map();
    this.videoCacheTtlMs = Number.isFinite(Number(options.videoCacheTtlMs))
      ? Math.max(1000, Number(options.videoCacheTtlMs))
      : 5 * 60 * 1000;
  }

  async fetchText(url, accept) {
    let response;
    try {
      response = await this.fetchImpl(url, {
        method: 'GET',
        headers: {
          'accept': accept,
          'accept-language': 'zh-CN,zh;q=0.9,en;q=0.6',
          'referer': MOBILE_REFERER,
          'user-agent': MOBILE_UA,
        },
        redirect: 'follow',
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch (error) {
      if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
        throw new ArticleError('ARTICLE_TIMEOUT', '读取今日头条原文超时了，稍后再试', 504);
      }
      throw new ArticleError('ARTICLE_UPSTREAM', '无法连接今日头条原文页面，请稍后重试');
    }
    const text = await response.text();
    if (!response.ok) {
      throw new ArticleError('ARTICLE_HTTP', `今日头条原文页面返回 ${response.status}`, response.status === 404 ? 404 : 502);
    }
    return text;
  }

  async fetchInfo(id) {
    const text = await this.fetchText(`https://m.toutiao.com/i${id}/info/`, 'application/json, text/plain, */*');
    let payload;
    try {
      payload = JSON.parse(text);
    } catch {
      throw new ArticleError('ARTICLE_INVALID', '今日头条原文接口返回了无法识别的内容');
    }
    if (!payload || payload.success === false || !payload.data) {
      throw new ArticleError('ARTICLE_INVALID', '今日头条没有返回这篇内容的正文');
    }
    return payload.data;
  }

  async fetchVideoSource(id) {
    const info = await this.fetchInfo(id);
    const token = videoTokenFromInfo(info);
    let data = null;
    if (token) {
      const query = decodeVideoQuery(token);
      if (!query) {
        throw new ArticleError('VIDEO_INVALID', '今日头条没有返回可用的视频播放凭证');
      }
      const text = await this.fetchText(`${VOD_API_URL}?${query}`, 'application/json, text/plain, */*');
      let payload;
      try {
        payload = JSON.parse(text);
      } catch {
        throw new ArticleError('VIDEO_INVALID', '今日头条视频接口返回了无法识别的内容');
      }
      data = payload?.Result?.Data || payload?.data || payload;
    }
    const source = pickVideoSource(data, info);
    if (!source) {
      throw new ArticleError('VIDEO_UNAVAILABLE', '这条视频暂时无法在 DSH 内播放，请打开原文查看', 404);
    }
    return {
      ...source,
      videoId: source.videoId || cleanText(info.video_id || '', 80),
      duration: source.duration || Number(info.video_duration) || 0,
      cover: source.cover || normalizeImageUrl(info.poster_url || ''),
    };
  }

  async fetchArticle(id) {
    let meta = null;
    let weiboMeta = null;
    let info = null;
    const warnings = [];
    try {
      const html = await this.fetchText(`https://m.toutiao.com/article/${id}/`, 'text/html,application/xhtml+xml');
      meta = extractArticleMeta(html);
    } catch (error) {
      warnings.push(error?.message || 'article page unavailable');
    }
    const hasParagraph = (value) => Boolean(
      value && Array.isArray(value.blocks) && value.blocks.some((block) => block.type === 'paragraph'),
    );
    if (!hasParagraph(meta)) {
      try {
        const html = await this.fetchText(`https://m.toutiao.com/w/${id}/`, 'text/html,application/xhtml+xml');
        weiboMeta = extractArticleMeta(html);
      } catch (error) {
        warnings.push(error?.message || 'weitoutiao page unavailable');
      }
    }
    let chosen = hasParagraph(meta) ? meta : (hasParagraph(weiboMeta) ? weiboMeta : (meta || weiboMeta));
    if (!hasParagraph(chosen) || !chosen?.title) {
      try {
        info = await this.fetchInfo(id);
      } catch (error) {
        warnings.push(error?.message || 'article info unavailable');
      }
    }
    if (!chosen && !info) {
      throw new ArticleError(
        'ARTICLE_FETCH_FAILED',
        warnings[0] || '没有读取到这篇内容的正文，请稍后重试或打开原文',
      );
    }

    const infoData = info || {};
    let blocks = chosen?.blocks || [];
    if (!blocks.some((block) => block.type === 'paragraph') && typeof infoData.content === 'string') {
      blocks = parseHtmlContent(infoData.content);
    }
    const title = chosen?.title || cleanText(infoData.title, 300);
    if (!title) {
      throw new ArticleError('ARTICLE_EMPTY', '没有读取到这篇内容的标题');
    }
    const mediaUser = infoData.media_user && typeof infoData.media_user === 'object' ? infoData.media_user : {};
    const author = chosen?.author || cleanText(mediaUser.screen_name || infoData.source, 80);
    const source = cleanText(infoData.source || author, 80);
    const publishedAt = toMs(infoData.publish_time);
    const cover = chosen?.cover || normalizeImageUrl(infoData.poster_url || '');
    const text = blocksToText(blocks);
    const hasImage = blocks.some((block) => block.type === 'image');
    const videoPlaceholder = /^视频加载中(?:\.\.\.|…)?$/.test(text.trim());
    const videoToken = videoTokenFromInfo(infoData);
    const hasPlayList = Array.isArray(infoData.play_url_list) && infoData.play_url_list.length > 0;
    const videoAvailable = Boolean(videoToken || hasPlayList);
    const video = videoAvailable
      ? {
        available: true,
        id: cleanText(infoData.video_id || '', 80),
        duration: Number(infoData.video_duration) || 0,
        poster: normalizeImageUrl(infoData.poster_url || '') || cover,
      }
      : null;
    return {
      id,
      title,
      author,
      source,
      publishedAt,
      cover,
      description: chosen?.description || cleanText(infoData.abstract || '', 1200),
      blocks,
      text,
      textLength: text.length,
      url: `https://www.toutiao.com/article/${id}/`,
      video,
      contentUnavailable: videoAvailable ? false : (videoPlaceholder || (text.length === 0 && !hasImage)),
      ...(warnings.length ? { warnings } : {}),
    };
  }

  async getArticle(id) {
    const articleId = String(id ?? '').trim();
    if (!/^\d{6,30}$/.test(articleId)) {
      throw new ArticleError('INVALID_ARTICLE_ID', '文章编号不正确', 400);
    }
    const now = this.now();
    const cached = this.cache.get(articleId);
    if (cached && now - cached.fetchedAt < this.cacheTtlMs) {
      return { ...cached.article, fromCache: true };
    }
    if (this.inflight.has(articleId)) return this.inflight.get(articleId);
    const pending = this.fetchArticle(articleId)
      .then((article) => {
        this.cache.set(articleId, { article, fetchedAt: this.now() });
        while (this.cache.size > this.maxCache) {
          const oldest = this.cache.keys().next().value;
          if (oldest === undefined) break;
          this.cache.delete(oldest);
        }
        return article;
      })
      .finally(() => {
        this.inflight.delete(articleId);
      });
    this.inflight.set(articleId, pending);
    return pending;
  }

  async getCover(id) {
    const article = await this.getArticle(id);
    if (!article.cover) {
      throw new ArticleError('NO_COVER', '这篇内容没有可用的封面图', 404);
    }
    return article.cover;
  }

  async getVideoSource(id) {
    const articleId = String(id ?? '').trim();
    if (!/^\d{6,30}$/.test(articleId)) {
      throw new ArticleError('INVALID_ARTICLE_ID', '文章编号不正确', 400);
    }
    const now = this.now();
    const cached = this.videoCache.get(articleId);
    if (cached && now - cached.fetchedAt < this.videoCacheTtlMs) {
      return cached.source;
    }
    if (this.videoInflight.has(articleId)) return this.videoInflight.get(articleId);
    const pending = this.fetchVideoSource(articleId)
      .then((source) => {
        this.videoCache.set(articleId, { source, fetchedAt: this.now() });
        while (this.videoCache.size > this.maxCache) {
          const oldest = this.videoCache.keys().next().value;
          if (oldest === undefined) break;
          this.videoCache.delete(oldest);
        }
        return source;
      })
      .finally(() => {
        this.videoInflight.delete(articleId);
      });
    this.videoInflight.set(articleId, pending);
    return pending;
  }
}

export function createArticleService(options = {}) {
  return new ArticleService(options);
}
