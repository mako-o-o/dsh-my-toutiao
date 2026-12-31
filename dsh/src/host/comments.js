/**
 * Toutiao comment reader and reply client.
 *
 * Comment lists and reply lists are public. Posting a reply reuses the saved
 * account cookie jar and the CSRF token already present in that jar; cookie
 * values never cross to the Client.
 */
import { USER_AGENT } from './constants.js';
import { cleanText, normalizeImageUrl } from './feed.js';

const COMMENT_URL = 'https://www.toutiao.com/article/v4/tab_comments/';
const REPLY_LIST_URL = 'https://www.toutiao.com/2/comment/v4/reply_list/';
const CREATE_REPLY_URL = 'https://www.toutiao.com/browser/2/comment/v3/create_reply/';
const CREATE_COMMENT_URL = 'https://www.toutiao.com/browser/2/data/v5/post_message/';
const MAX_REPLY_LENGTH = 1000;

export class CommentError extends Error {
  constructor(code, message, status = 502) {
    super(message);
    this.name = 'CommentError';
    this.code = code;
    this.status = status;
  }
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

function toOffset(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.trunc(n) : fallback;
}

function toCountParam(value, fallback = 20) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(1, Math.min(50, Math.trunc(n)));
}

function validId(value) {
  const id = String(value ?? '').trim();
  return /^\d{6,30}$/.test(id) ? id : '';
}

export function normalizeComment(raw) {
  const c = raw && typeof raw === 'object' && raw.comment && typeof raw.comment === 'object'
    ? raw.comment
    : raw;
  if (!c || typeof c !== 'object') return null;
  const id = String(c.id_str ?? c.id ?? '').trim();
  if (!id) return null;
  const user = c.user && typeof c.user === 'object' ? c.user : null;
  const author = cleanText(c.user_name || user?.name || user?.screen_name || c.screen_name || '', 80) || '匿名用户';
  const avatar = normalizeImageUrl(c.user_profile_image_url || user?.avatar_url || c.avatar_url || '');
  const content = cleanText(c.text || c.content || '', 2000);
  const uid = String(c.user_id ?? user?.user_id ?? user?.uid ?? '').trim().slice(0, 80);
  return {
    id,
    author,
    avatar,
    content,
    createdAt: toMs(c.create_time),
    diggCount: toCount(c.digg_count),
    replyCount: toCount(c.reply_count),
    uid,
    ipLocation: cleanText(c.ip_location || c.publish_loc_info || '', 40),
    replyToUserName: cleanText(c.reply_to_user_name || c.reply_to_user?.name || '', 80),
  };
}

export function normalizeCommentList(payload, offset = 0, count = 20) {
  const list = Array.isArray(payload?.data) ? payload.data : [];
  const comments = [];
  const seen = new Set();
  for (const entry of list) {
    const comment = normalizeComment(entry);
    if (!comment || seen.has(comment.id)) continue;
    seen.add(comment.id);
    comments.push(comment);
  }
  const total = toCount(payload?.total_number ?? payload?.total);
  const hasMore = payload?.has_more === true;
  const nextOffset = toOffset(payload?.offset, offset + comments.length);
  return {
    comments,
    total,
    hasMore,
    nextOffset: hasMore ? nextOffset : null,
  };
}

export function normalizeReplyList(payload, offset = 0, count = 20) {
  const data = payload?.data && typeof payload.data === 'object' ? payload.data : {};
  const list = Array.isArray(data.data)
    ? data.data
    : Array.isArray(payload?.data)
      ? payload.data
      : [];
  const replies = [];
  const seen = new Set();
  for (const entry of list) {
    const reply = normalizeComment(entry);
    if (!reply || seen.has(reply.id)) continue;
    seen.add(reply.id);
    replies.push(reply);
  }
  const total = toCount(data.total_count ?? data.total ?? payload?.total_count ?? payload?.total);
  const hasMore = data.has_more === true || payload?.has_more === true;
  const nextOffset = toOffset(data.offset, offset + replies.length);
  return {
    replies,
    total,
    hasMore,
    nextOffset: hasMore ? nextOffset : null,
  };
}

export class CommentsService {
  constructor(options = {}) {
    this.account = options.account || null;
    this.fetchImpl = options.fetch || globalThis.fetch;
    this.timeoutMs = Number.isFinite(Number(options.timeoutMs))
      ? Math.max(1000, Number(options.timeoutMs))
      : 12000;
  }

  cookieHeader() {
    try {
      return typeof this.account?.getCookieHeader === 'function' ? this.account.getCookieHeader() : '';
    } catch {
      return '';
    }
  }

  baseHeaders(referer) {
    const headers = {
      'accept': 'application/json, text/plain, */*',
      'accept-language': 'zh-CN,zh;q=0.9,en;q=0.6',
      'referer': referer || 'https://www.toutiao.com/',
      'user-agent': USER_AGENT,
    };
    const cookie = this.cookieHeader();
    if (cookie) headers.cookie = cookie;
    return headers;
  }

  async fetchJson(url, options = {}) {
    let response;
    try {
      response = await this.fetchImpl(url, {
        ...options,
        redirect: 'follow',
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch (error) {
      if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
        throw new CommentError('COMMENT_TIMEOUT', '读取今日头条评论超时了，稍后再试', 504);
      }
      throw new CommentError('COMMENT_UPSTREAM', '无法连接今日头条评论服务，请稍后重试');
    }
    const text = await response.text();
    if (!response.ok) {
      throw new CommentError('COMMENT_HTTP', `今日头条评论服务返回 ${response.status}`, response.status === 404 ? 404 : 502);
    }
    let payload;
    try {
      payload = JSON.parse(text);
    } catch {
      throw new CommentError('COMMENT_INVALID', '今日头条评论接口返回了无法识别的内容');
    }
    if (payload?.message && payload.message !== 'success') {
      const message = payload?.err_alert?.err_content
        || payload?.data?.description
        || payload.message;
      throw new CommentError('COMMENT_FAILED', String(message || '评论接口返回失败'), 502);
    }
    return payload;
  }

  async fetchComments(itemId, offset = 0, count = 20) {
    const id = validId(itemId);
    if (!id) throw new CommentError('INVALID_ITEM_ID', '新闻编号不正确', 400);
    const off = toOffset(offset, 0);
    const cnt = toCountParam(count);
    const url = new URL(COMMENT_URL);
    url.searchParams.set('aid', '24');
    url.searchParams.set('app_name', 'toutiao_web');
    url.searchParams.set('offset', String(off));
    url.searchParams.set('count', String(cnt));
    url.searchParams.set('group_id', id);
    url.searchParams.set('item_id', id);
    const payload = await this.fetchJson(url, {
      headers: this.baseHeaders(`https://www.toutiao.com/article/${id}/`),
    });
    return { itemId: id, ...normalizeCommentList(payload, off, cnt) };
  }

  async fetchReplies(commentId, offset = 0, count = 20) {
    const id = validId(commentId);
    if (!id) throw new CommentError('INVALID_COMMENT_ID', '评论编号不正确', 400);
    const off = toOffset(offset, 0);
    const cnt = toCountParam(count);
    const url = new URL(REPLY_LIST_URL);
    url.searchParams.set('aid', '24');
    url.searchParams.set('app_name', 'toutiao_web');
    url.searchParams.set('id', id);
    url.searchParams.set('offset', String(off));
    url.searchParams.set('count', String(cnt));
    url.searchParams.set('repost', '0');
    const payload = await this.fetchJson(url, {
      headers: this.baseHeaders('https://www.toutiao.com/'),
    });
    return { commentId: id, ...normalizeReplyList(payload, off, cnt) };
  }

  async postReply(options = {}) {
    const itemId = validId(options.itemId);
    const commentId = validId(options.commentId);
    const content = String(options.content ?? '').trim();
    if (!itemId || !commentId) throw new CommentError('INVALID_TARGET', '要回复的评论不存在', 400);
    if (!content || content.length > MAX_REPLY_LENGTH) {
      throw new CommentError('INVALID_CONTENT', `回复内容需要 1 到 ${MAX_REPLY_LENGTH} 个字`, 400);
    }
    if (!this.account || !this.account.status?.().loggedIn) {
      throw new CommentError('NOT_LOGGED_IN', '请先登录今日头条再回复评论', 401);
    }
    const url = new URL(CREATE_REPLY_URL);
    url.searchParams.set('aid', '24');
    url.searchParams.set('app_name', 'toutiao_web');
    const body = new URLSearchParams();
    body.set('id', commentId);
    body.set('content', content);
    const replyCommentId = validId(options.replyCommentId);
    const replyUserId = String(options.replyUserId ?? '').trim();
    if (replyCommentId) {
      body.set('reply_comment_id', replyCommentId);
      if (replyUserId) body.set('reply_user_id', replyUserId);
    }
    const headers = {
      ...this.baseHeaders(`https://www.toutiao.com/article/${itemId}/`),
      'content-type': 'application/x-www-form-urlencoded',
      'x-requested-with': 'XMLHttpRequest',
      'origin': 'https://www.toutiao.com',
    };
    const csrf = this.account.getCsrfToken?.() || '';
    if (csrf) headers['x-csrftoken'] = csrf;
    const anti = this.account.getAntiToken?.() || '';
    if (anti) headers['tt-anti-token'] = anti;
    const payload = await this.fetchJson(url, {
      method: 'POST',
      headers,
      body: body.toString(),
    });
    const rawReply = payload?.data?.comment || null;
    const reply = rawReply ? normalizeComment(rawReply) : null;
    if (payload?.message !== 'success') {
      throw new CommentError('REPLY_FAILED', '回复失败，请稍后重试', 502);
    }
    return { reply, commentId };
  }

  async postComment(options = {}) {
    const itemId = validId(options.itemId);
    const content = String(options.content ?? '').trim();
    if (!itemId) throw new CommentError('INVALID_ITEM_ID', '新闻编号不正确', 400);
    if (!content || content.length > MAX_REPLY_LENGTH) {
      throw new CommentError('INVALID_CONTENT', `评论内容需要 1 到 ${MAX_REPLY_LENGTH} 个字`, 400);
    }
    if (!this.account || !this.account.status?.().loggedIn) {
      throw new CommentError('NOT_LOGGED_IN', '请先登录今日头条再发表评论', 401);
    }
    const url = new URL(CREATE_COMMENT_URL);
    url.searchParams.set('aid', '24');
    url.searchParams.set('app_name', 'toutiao_web');
    const body = new URLSearchParams();
    body.set('group_id', itemId);
    body.set('item_id', itemId);
    body.set('text', content);
    const headers = {
      ...this.baseHeaders(`https://www.toutiao.com/article/${itemId}/`),
      'content-type': 'application/x-www-form-urlencoded',
      'x-requested-with': 'XMLHttpRequest',
      'origin': 'https://www.toutiao.com',
    };
    const csrf = this.account.getCsrfToken?.() || '';
    if (csrf) headers['x-csrftoken'] = csrf;
    const anti = this.account.getAntiToken?.() || '';
    if (anti) headers['tt-anti-token'] = anti;
    const payload = await this.fetchJson(url, {
      method: 'POST',
      headers,
      body: body.toString(),
    });
    const comment = payload?.data ? normalizeComment(payload.data) : null;
    return { comment };
  }
}

export function createCommentsService(options = {}) {
  return new CommentsService(options);
}
