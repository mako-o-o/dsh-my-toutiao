/**
 * Browser-assisted Toutiao login.
 *
 * A dedicated Chrome/Edge window uses a temporary profile and opens the
 * official Toutiao homepage. The user signs in normally. The Host reads the
 * complete cookie jar over CDP (including HttpOnly cookies), hands it to the
 * local account service, then closes the window and removes the profile.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { AccountError, hasLoginCookie } from './account.js';
import { DATA_DIR_NAME, LOGIN_URL } from './constants.js';

const POLL_INTERVAL_MS = 1500;
const CONNECT_TIMEOUT_MS = 25000;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function browserCandidates() {
  const out = [];
  for (const key of ['TOUTIAO_LOGIN_BROWSER', 'MY_TOUTIAO_LOGIN_BROWSER']) {
    const configured = String(process.env[key] || '').trim();
    if (configured) out.push(configured);
  }
  if (process.platform === 'win32') {
    const roots = [
      process.env.PROGRAMFILES,
      process.env['PROGRAMFILES(X86)'],
      process.env.LOCALAPPDATA,
      'C:\\Program Files',
      'C:\\Program Files (x86)',
      'D:\\Program Files',
      'D:\\Program Files (x86)',
    ].filter(Boolean);
    for (const root of roots) {
      out.push(path.join(root, 'Google', 'Chrome', 'Application', 'chrome.exe'));
      out.push(path.join(root, 'Microsoft', 'Edge', 'Application', 'msedge.exe'));
      out.push(path.join(root, 'Chromium', 'Application', 'chrome.exe'));
    }
  } else if (process.platform === 'darwin') {
    out.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
    out.push('/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge');
    out.push('/Applications/Chromium.app/Contents/MacOS/Chromium');
  } else {
    out.push(
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/usr/bin/microsoft-edge',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
      '/snap/bin/chromium',
    );
  }
  return [...new Set(out)];
}

export function findBrowser() {
  for (const candidate of browserCandidates()) {
    try {
      if (candidate && fs.existsSync(candidate)) return candidate;
    } catch {
      /* try the next candidate */
    }
  }
  return '';
}

class CdpSocket {
  constructor(url) {
    if (typeof WebSocket !== 'function') {
      throw new AccountError('BROWSER_UNSUPPORTED', '当前运行环境不支持浏览器调试连接', 501);
    }
    this.url = url;
    this.nextId = 0;
    this.pending = new Map();
    this.closed = false;
    this.ws = new WebSocket(url);
  }

  async open() {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('CDP connect timeout')), 10000);
      this.ws.addEventListener('open', () => {
        clearTimeout(timer);
        resolve();
      }, { once: true });
      this.ws.addEventListener('error', () => {
        clearTimeout(timer);
        reject(new Error('CDP connect failed'));
      }, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      let message;
      try {
        message = JSON.parse(String(event.data));
      } catch {
        return;
      }
      if (!message?.id || !this.pending.has(message.id)) return;
      const pending = this.pending.get(message.id);
      this.pending.delete(message.id);
      clearTimeout(pending.timer);
      if (message.error) pending.reject(new Error(message.error.message || 'CDP error'));
      else pending.resolve(message.result || {});
    });
    this.ws.addEventListener('close', () => {
      this.closed = true;
      for (const pending of this.pending.values()) {
        clearTimeout(pending.timer);
        pending.reject(new Error('CDP closed'));
      }
      this.pending.clear();
    });
  }

  send(method, params = {}, timeoutMs = 15000) {
    if (this.closed || !this.ws || this.ws.readyState !== 1) {
      return Promise.reject(new Error('CDP is not connected'));
    }
    return new Promise((resolve, reject) => {
      const id = ++this.nextId;
      const timer = setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`CDP timeout: ${method}`));
        }
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      try {
        this.ws.send(JSON.stringify({ id, method, params }));
      } catch (error) {
        this.pending.delete(id);
        clearTimeout(timer);
        reject(error);
      }
    });
  }

  close() {
    this.closed = true;
    for (const pending of this.pending.values()) {
      clearTimeout(pending.timer);
      pending.reject(new Error('CDP closed'));
    }
    this.pending.clear();
    try {
      this.ws?.close();
    } catch {
      /* ignore */
    }
  }
}

export class BrowserLoginService {
  constructor(options = {}) {
    this.account = options.account;
    this.browserPath = options.browserPath || findBrowser();
    this.baseDir = options.baseDir
      || path.join(process.env.DSH_HOME || path.join(os.homedir(), '.dsh'), DATA_DIR_NAME);
    this.fetchImpl = options.fetch || globalThis.fetch;
    this.now = typeof options.now === 'function' ? options.now : () => Date.now();
    this.pollIntervalMs = Number.isFinite(Number(options.pollIntervalMs))
      ? Math.max(200, Number(options.pollIntervalMs))
      : POLL_INTERVAL_MS;
    this.state = 'idle';
    this.error = '';
    this.user = null;
    this.openedAt = 0;
    this.generation = 0;
    this.profileDir = '';
    this.child = null;
    this.cdp = null;
    this.pollTimer = null;
    this.closing = false;
    this.disposed = false;
  }

  status() {
    return {
      ok: true,
      state: this.state,
      error: this.error,
      user: this.user || null,
      openedAt: this.openedAt,
    };
  }

  async start() {
    if (this.disposed) {
      throw new AccountError('ACCOUNT_DISPOSED', '插件正在关闭，无法打开登录浏览器', 503);
    }
    if (['opening', 'waiting', 'confirming'].includes(this.state)) return this.status();
    await this.closeBrowser(true);
    this.state = 'opening';
    this.error = '';
    this.user = null;
    this.openedAt = this.now();
    if (!this.browserPath || !fs.existsSync(this.browserPath)) {
      this.state = 'error';
      this.error = '没有找到 Chrome 或 Edge，请安装浏览器后重试';
      throw new AccountError('BROWSER_NOT_FOUND', this.error, 503);
    }
    const generation = ++this.generation;
    try {
      fs.mkdirSync(this.baseDir, { recursive: true });
      this.profileDir = fs.mkdtempSync(path.join(this.baseDir, 'login-browser-'));
      const portFile = path.join(this.profileDir, 'DevToolsActivePort');
      try {
        fs.rmSync(portFile, { force: true });
      } catch {
        /* a fresh directory normally has no stale port file */
      }
      const args = [
        '--remote-debugging-port=0',
        `--user-data-dir=${this.profileDir}`,
        '--no-first-run',
        '--no-default-browser-check',
        '--window-size=1200,850',
        `--app=${LOGIN_URL}`,
      ];
      this.child = spawn(this.browserPath, args, { stdio: 'ignore', windowsHide: false });
      this.child.once('exit', () => this.handleBrowserExit(generation));
      this.child.once('error', (error) => {
        if (generation !== this.generation) return;
        this.generation += 1;
        this.state = 'error';
        this.error = `启动登录浏览器失败：${error?.message || error}`;
        this.stopPolling();
        void this.closeBrowser(true);
      });
      void this.connectWhenReady(portFile, generation);
    } catch (error) {
      this.state = 'error';
      this.error = error?.message || '启动登录浏览器失败';
      await this.closeBrowser(true);
      throw new AccountError('BROWSER_START_FAILED', this.error, 502);
    }
    return this.status();
  }

  async connectWhenReady(portFile, generation) {
    try {
      const port = await this.waitForPort(portFile, generation);
      if (!port) throw new Error('登录浏览器启动超时');
      if (generation !== this.generation || this.disposed) return;
      const targets = await this.waitForTargets(port, generation);
      const page = targets.find((target) => target.type === 'page'
        && target.webSocketDebuggerUrl
        && /toutiao\.com/i.test(target.url || ''))
        || targets.find((target) => target.type === 'page' && target.webSocketDebuggerUrl);
      if (!page) throw new Error('登录浏览器没有可用的页面');
      const cdp = new CdpSocket(page.webSocketDebuggerUrl);
      try {
        await cdp.open();
      } catch (error) {
        cdp.close();
        throw error;
      }
      if (generation !== this.generation || this.disposed) {
        cdp.close();
        return;
      }
      this.cdp = cdp;
      await cdp.send('Network.enable');
      await cdp.send('Page.enable').catch(() => {});
      if (!/toutiao\.com/i.test(String(page.url || ''))) {
        await cdp.send('Page.navigate', { url: LOGIN_URL }).catch(() => {});
      }
      this.state = 'waiting';
      this.schedulePoll(generation);
    } catch (error) {
      if (generation !== this.generation || this.disposed) return;
      this.state = 'error';
      this.error = error?.message || '连接登录浏览器失败';
      this.stopPolling();
      await this.closeBrowser(true);
    }
  }

  async waitForPort(portFile, generation) {
    const deadline = Date.now() + CONNECT_TIMEOUT_MS;
    while (Date.now() < deadline) {
      if (this.disposed || generation !== this.generation) return 0;
      try {
        if (fs.existsSync(portFile)) {
          const port = Number(String(fs.readFileSync(portFile, 'utf8')).trim().split(/\r?\n/)[0]);
          if (Number.isInteger(port) && port > 0) return port;
        }
      } catch {
        /* retry */
      }
      await sleep(200);
    }
    return 0;
  }

  async waitForTargets(port, generation) {
    const deadline = Date.now() + 10000;
    while (Date.now() < deadline) {
      if (this.disposed || generation !== this.generation) return [];
      try {
        const response = await this.fetchImpl(`http://127.0.0.1:${port}/json/list`, {
          signal: AbortSignal.timeout(2000),
        });
        if (response.ok) {
          const targets = await response.json();
          if (Array.isArray(targets) && targets.some((target) => target.type === 'page' && target.webSocketDebuggerUrl)) {
            return targets;
          }
        }
      } catch {
        /* retry */
      }
      await sleep(200);
    }
    return [];
  }

  schedulePoll(generation) {
    if (this.pollTimer || this.disposed || generation !== this.generation) return;
    this.pollTimer = setTimeout(() => {
      this.pollTimer = null;
      void this.pollOnce(generation);
    }, this.pollIntervalMs);
  }

  stopPolling() {
    if (this.pollTimer) {
      clearTimeout(this.pollTimer);
      this.pollTimer = null;
    }
  }

  async pollOnce(generation) {
    if (this.state !== 'waiting' || generation !== this.generation || this.disposed || !this.cdp) return;
    let cookies;
    try {
      const result = await this.cdp.send('Network.getAllCookies');
      cookies = Array.isArray(result.cookies) ? result.cookies : [];
    } catch {
      this.schedulePoll(generation);
      return;
    }
    if (!hasLoginCookie(cookies, this.now())) {
      this.schedulePoll(generation);
      return;
    }
    this.state = 'confirming';
    try {
      const status = await this.account.adoptCookies(cookies);
      if (generation !== this.generation || this.disposed) return;
      let profile = null;
      try {
        profile = await this.account.refreshProfile({ force: true });
      } catch {
        profile = null;
      }
      if (generation !== this.generation || this.disposed) return;
      this.user = {
        loggedIn: true,
        cookieCount: status.cookieCount,
        sessionCookieCount: status.sessionCookieCount,
        updatedAt: status.updatedAt,
        ...(profile ? {
          nickname: profile.nickname,
          avatar: profile.avatar,
          uid: profile.uid,
          followingCount: profile.followingCount,
        } : {}),
      };
      this.state = 'confirmed';
      this.error = '';
      this.stopPolling();
      await this.closeBrowser(true);
    } catch (error) {
      if (generation !== this.generation || this.disposed) return;
      this.state = 'error';
      this.error = error?.message || '读取登录 Cookie 失败';
      this.stopPolling();
      await this.closeBrowser(true);
    }
  }

  async cancel() {
    this.generation += 1;
    this.stopPolling();
    await this.closeBrowser(true);
    this.state = 'idle';
    this.error = '';
    this.user = null;
    this.openedAt = 0;
    return this.status();
  }

  handleBrowserExit(generation) {
    if (this.disposed || generation !== this.generation || this.closing) return;
    this.generation += 1;
    this.stopPolling();
    this.cdp?.close();
    this.cdp = null;
    this.child = null;
    if (this.state !== 'confirmed' && this.state !== 'error') {
      this.state = 'closed';
      this.error = '';
    }
    this.cleanupProfile();
  }

  async closeBrowser(quiet = false) {
    this.closing = true;
    this.generation += 1;
    this.stopPolling();
    const cdp = this.cdp;
    this.cdp = null;
    if (cdp) {
      try {
        await cdp.send('Browser.close', {}, 1200);
      } catch {
        /* fall through to process termination */
      }
      cdp.close();
    }
    const child = this.child;
    this.child = null;
    if (child && child.exitCode === null) {
      const exited = new Promise((resolve) => child.once('exit', resolve));
      await Promise.race([exited, sleep(1800)]);
      if (child.exitCode === null) {
        try {
          child.kill();
        } catch {
          /* ignore */
        }
        await Promise.race([exited, sleep(600)]);
      }
    }
    this.cleanupProfile();
    this.closing = false;
    if (!quiet) {
      this.state = 'idle';
      this.error = '';
      this.user = null;
    }
  }

  cleanupProfile() {
    const dir = this.profileDir;
    this.profileDir = '';
    if (!dir) return;
    try {
      fs.rmSync(dir, { recursive: true, force: true });
    } catch {
      /* Chrome may still hold a file briefly; a temp profile is safe to leave. */
    }
  }

  dispose() {
    this.disposed = true;
    this.generation += 1;
    this.stopPolling();
    this.closing = true;
    try {
      this.cdp?.close();
    } catch {
      /* ignore */
    }
    this.cdp = null;
    try {
      this.child?.kill();
    } catch {
      /* ignore */
    }
    this.child = null;
    this.cleanupProfile();
    this.state = 'idle';
    this.error = '';
    this.user = null;
  }
}

export function createBrowserLoginService(options = {}) {
  return new BrowserLoginService(options);
}
