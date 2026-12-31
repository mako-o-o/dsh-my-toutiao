/**
 * Local Toutiao account jar.
 *
 * The browser never receives cookie values. The login browser hands the full
 * CDP cookie list to this service, which stores it under the DSH data directory
 * and only exposes boolean/count status to routes.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  DATA_DIR_NAME,
  LOGIN_URL,
  LOGIN_COOKIE_NAMES,
  SESSION_FILE_NAME,
  USER_AGENT,
  isToutiaoHost,
} from './constants.js';
import { decodeEntities, normalizeImageUrl } from './feed.js';

const PROFILE_TTL_MS = 10 * 60 * 1000;

export class AccountError extends Error {
  constructor(code, message, status = 400) {
    super(message);
    this.name = 'AccountError';
    this.code = code;
    this.status = status;
  }
}

export function defaultSessionPath() {
  const home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh');
  return path.join(home, DATA_DIR_NAME, SESSION_FILE_NAME);
}

function toNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

/** Keep only usable Toutiao cookies, preserving HttpOnly/Secure/expiry fields. */
export function sanitizeCookies(rawCookies) {
  if (!Array.isArray(rawCookies)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of rawCookies) {
    if (!raw || typeof raw !== 'object') continue;
    const name = String(raw.name ?? '').trim();
    const value = raw.value === undefined || raw.value === null ? '' : String(raw.value);
    const domain = String(raw.domain ?? '').trim().toLowerCase();
    if (!name || !value || !isToutiaoHost(domain.replace(/^\./, ''))) continue;
    if (name.length > 128 || value.length > 8192) continue;
    const key = `${domain}\u0000${raw.path || '/'}\u0000${name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({
      name,
      value,
      domain,
      path: String(raw.path || '/'),
      expires: Number.isFinite(Number(raw.expires)) ? Number(raw.expires) : -1,
      httpOnly: raw.httpOnly === true,
      secure: raw.secure !== false,
      sameSite: typeof raw.sameSite === 'string' ? raw.sameSite : 'Lax',
    });
    if (out.length >= 240) break;
  }
  return out;
}

export function isCookieActive(cookie, now = Date.now()) {
  const expires = Number(cookie?.expires);
  if (!Number.isFinite(expires) || expires <= 0) return true;
  // CDP uses seconds; be tolerant of millisecond timestamps from other sources.
  const expiresMs = expires > 1e12 ? expires : expires * 1000;
  return expiresMs > now;
}

export function isLoginCookie(cookie) {
  return Boolean(cookie)
    && LOGIN_COOKIE_NAMES.includes(String(cookie.name || ''))
    && isCookieActive(cookie);
}

export function hasLoginCookie(cookies, now = Date.now()) {
  return Array.isArray(cookies) && cookies.some((cookie) => {
    if (!cookie || !LOGIN_COOKIE_NAMES.includes(String(cookie.name || ''))) return false;
    if (!isCookieActive(cookie, now)) return false;
    const domain = String(cookie.domain || '').toLowerCase().replace(/^\./, '');
    return isToutiaoHost(domain);
  });
}

export function activeCookies(cookies, now = Date.now()) {
  return (Array.isArray(cookies) ? cookies : []).filter((cookie) => isCookieActive(cookie, now));
}

function normalizeProfile(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const nickname = decodeEntities(String(raw.nickname ?? raw.name ?? '')).trim().slice(0, 80);
  const avatar = normalizeImageUrl(raw.avatar ?? raw.avatarUrl ?? raw.avatar_url ?? '');
  const uid = String(raw.uid ?? raw.userId ?? raw.user_id ?? '').trim().slice(0, 80);
  const followingCount = Number(raw.followingCount ?? raw.following_count ?? 0);
  if (!nickname && !avatar && !uid) return null;
  return {
    nickname,
    avatar,
    uid,
    followingCount: Number.isFinite(followingCount) && followingCount >= 0
      ? Math.trunc(followingCount)
      : 0,
  };
}

function extractRenderData(html) {
  const match = /<script[^>]+id=["']RENDER_DATA["'][^>]*>([\s\S]*?)<\/script>/i.exec(String(html ?? ''));
  if (!match) return null;
  let raw = match[1].trim();
  try {
    raw = decodeURIComponent(raw);
  } catch {
    /* keep the original JSON text */
  }
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function extractAccountProfile(html) {
  const render = extractRenderData(html);
  const data = render?.data || render || {};
  const info = data.userInfo || data.user_info || data.user?.userInfo || null;
  if (!info || typeof info !== 'object') return null;
  const identity = data.identity && typeof data.identity === 'object' ? data.identity : {};
  return normalizeProfile({
    nickname: info.name ?? info.screen_name ?? info.nickname ?? '',
    avatar: info.avatarUrl ?? info.avatar_url ?? '',
    uid: identity.user_id ?? info.userId ?? info.user_id ?? '',
    followingCount: info.followingCount ?? info.following_count ?? 0,
  });
}

export class ToutiaoAccount {
  constructor(options = {}) {
    this.sessionPath = options.sessionPath || defaultSessionPath();
    this.now = typeof options.now === 'function' ? options.now : () => Date.now();
    this.fetchImpl = options.fetch || globalThis.fetch;
    this.profileTimeoutMs = Number.isFinite(Number(options.profileTimeoutMs))
      ? Math.max(1000, Number(options.profileTimeoutMs))
      : 10000;
    this.profileTtlMs = Number.isFinite(Number(options.profileTtlMs))
      ? Math.max(1000, Number(options.profileTtlMs))
      : PROFILE_TTL_MS;
    this.cookies = [];
    this.updatedAt = 0;
    this.loadError = '';
    this.profile = null;
    this.profileFetchedAt = 0;
    this.profileError = '';
    this.load();
  }

  load() {
    this.cookies = [];
    this.updatedAt = 0;
    this.loadError = '';
    this.profile = null;
    this.profileFetchedAt = 0;
    this.profileError = '';
    try {
      if (!fs.existsSync(this.sessionPath)) return;
      const parsed = JSON.parse(fs.readFileSync(this.sessionPath, 'utf8'));
      this.cookies = sanitizeCookies(parsed?.cookies);
      this.updatedAt = toNumber(parsed?.updatedAt);
      this.profile = normalizeProfile(parsed?.profile);
      this.profileFetchedAt = toNumber(parsed?.profileUpdatedAt);
    } catch (error) {
      this.loadError = '本机登录态文件无法读取，已按未登录处理';
      this.cookies = [];
      this.updatedAt = 0;
    }
  }

  status() {
    const now = this.now();
    const cookies = activeCookies(this.cookies, now);
    const loginCookies = cookies.filter((cookie) => isLoginCookie(cookie));
    return {
      loggedIn: loginCookies.length > 0,
      hasSessionCookie: loginCookies.length > 0,
      cookieCount: cookies.length,
      sessionCookieCount: loginCookies.length,
      updatedAt: this.updatedAt,
      loadError: this.loadError,
      user: this.profile,
      profileError: this.profileError,
    };
  }

  getCookieHeader() {
    const now = this.now();
    return activeCookies(this.cookies, now)
      .map((cookie) => `${cookie.name}=${cookie.value}`)
      .join('; ');
  }

  getCookieValue(name) {
    const target = String(name || '').trim();
    if (!target) return '';
    const cookie = activeCookies(this.cookies, this.now()).find((entry) => entry.name === target);
    return cookie ? String(cookie.value ?? '') : '';
  }

  getCsrfToken() {
    return this.getCookieValue('csrftoken') || this.getCookieValue('passport_csrf_token') || '';
  }

  getAntiToken() {
    return this.getCookieValue('tt_anti_token') || '';
  }

  save() {
    const dir = path.dirname(this.sessionPath);
    fs.mkdirSync(dir, { recursive: true });
    const payload = JSON.stringify({
      version: 1,
      updatedAt: this.updatedAt,
      profile: this.profile,
      profileUpdatedAt: this.profileFetchedAt,
      cookies: this.cookies,
    }, null, 2);
    const tmp = `${this.sessionPath}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmp, payload, { encoding: 'utf8', mode: 0o600 });
    try {
      fs.chmodSync(tmp, 0o600);
    } catch {
      /* Windows may ignore POSIX mode bits. */
    }
    fs.renameSync(tmp, this.sessionPath);
  }

  adoptCookies(rawCookies) {
    const cookies = sanitizeCookies(rawCookies);
    if (!hasLoginCookie(cookies, this.now())) {
      throw new AccountError('NOT_LOGGED_IN', '浏览器中还没有检测到今日头条登录态', 401);
    }
    this.cookies = cookies;
    this.updatedAt = this.now();
    this.loadError = '';
    this.profile = null;
    this.profileFetchedAt = 0;
    this.profileError = '';
    try {
      this.save();
    } catch (error) {
      this.cookies = [];
      this.updatedAt = 0;
      throw new AccountError('SESSION_SAVE_FAILED', `保存登录态失败：${error?.message || error}`, 500);
    }
    return this.status();
  }

  clear() {
    this.cookies = [];
    this.updatedAt = 0;
    this.loadError = '';
    this.profile = null;
    this.profileFetchedAt = 0;
    this.profileError = '';
    try {
      fs.rmSync(this.sessionPath, { force: true });
    } catch (error) {
      throw new AccountError('SESSION_CLEAR_FAILED', `清除本机登录态失败：${error?.message || error}`, 500);
    }
    return this.status();
  }

  async refreshProfile(options = {}) {
    if (!this.status().loggedIn) return null;
    const now = this.now();
    if (!options.force && this.profile && now - this.profileFetchedAt < this.profileTtlMs) {
      return this.profile;
    }
    let response;
    try {
      response = await this.fetchImpl(LOGIN_URL, {
        method: 'GET',
        headers: {
          'accept': 'text/html,application/xhtml+xml',
          'accept-language': 'zh-CN,zh;q=0.9,en;q=0.6',
          'referer': LOGIN_URL,
          'user-agent': USER_AGENT,
          'cookie': this.getCookieHeader(),
        },
        redirect: 'follow',
        signal: AbortSignal.timeout(this.profileTimeoutMs),
      });
    } catch (error) {
      this.profileError = error?.name === 'TimeoutError' || error?.name === 'AbortError'
        ? '读取今日头条账号资料超时'
        : '无法连接今日头条账号资料';
      return this.profile;
    }
    let html = '';
    try {
      html = await response.text();
    } catch {
      this.profileError = '读取今日头条账号资料失败';
      return this.profile;
    }
    if (!response.ok) {
      this.profileError = `读取今日头条账号资料失败（${response.status}）`;
      return this.profile;
    }
    const profile = extractAccountProfile(html);
    if (!profile) {
      this.profileError = '没有读取到今日头条账号资料';
      return this.profile;
    }
    this.profile = profile;
    this.profileFetchedAt = now;
    this.profileError = '';
    try {
      this.save();
    } catch {
      /* profile caching is best-effort; cookies are already saved */
    }
    return profile;
  }
}

export function createAccountService(options = {}) {
  return new ToutiaoAccount(options);
}
