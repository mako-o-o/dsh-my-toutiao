/**
 * Shared runtime store for the Toutiao workspace. One instance is created per
 * plugin activation and passed to the main panel and account dialog.
 */
import { getCopy, normalizeLang } from './copy.js';
import { parseSseEvents } from './helpers.js';

export const STORAGE_KEY = 'dsh-my-toutiao:v1';
export const API_BASE = '/dsh-my-toutiao';
export const AUTO_REFRESH_MS = 60_000;
export const CONTENT_TYPES = Object.freeze(['text', 'image', 'video']);

function defaultPrefs() {
  return {
    entryPlacement: 'both',
    autoRefresh: true,
    refreshInterval: 60,
    listImageSize: 'medium',
    articleImageDisplay: 'visible',
    articleImageSize: 'medium',
    showDetailCover: true,
    showAbstract: true,
    titleSize: 'small',
    bodySize: 'medium',
    contentTypes: [...CONTENT_TYPES],
  };
}

export const REFRESH_INTERVALS = Object.freeze([30, 60, 120, 300]);
const ENTRY_PLACEMENTS = ['sidebar', 'settings', 'both'];
const IMAGE_SIZES = ['large', 'medium', 'small'];
const LIST_IMAGE_SIZES = ['large', 'medium', 'small', 'hidden'];
const ARTICLE_IMAGE_DISPLAY = ['visible', 'collapsed', 'hidden'];
const FONT_SIZES = ['small', 'medium', 'large'];

export function contentTypeOf(item) {
  if (!item || typeof item !== 'object') return 'text';
  if (CONTENT_TYPES.includes(item.contentType)) return item.contentType;
  if (item.kind === 'video') return 'video';
  const imageCount = Number(item.imageCount);
  if (Number.isFinite(imageCount) && imageCount > 0) return 'image';
  return Array.isArray(item.images) && item.images.length > 1 ? 'image' : 'text';
}

export function filterFeedItems(items, contentTypes) {
  const active = new Set(Array.isArray(contentTypes) ? contentTypes : CONTENT_TYPES);
  return (Array.isArray(items) ? items : []).filter((item) => active.has(contentTypeOf(item)));
}

export function sanitizePrefs(raw) {
  const base = defaultPrefs();
  if (!raw || typeof raw !== 'object') return base;
  if (ENTRY_PLACEMENTS.includes(raw.entryPlacement)) base.entryPlacement = raw.entryPlacement;
  if (typeof raw.autoRefresh === 'boolean') base.autoRefresh = raw.autoRefresh;
  if (REFRESH_INTERVALS.includes(Number(raw.refreshInterval))) base.refreshInterval = Number(raw.refreshInterval);
  if (LIST_IMAGE_SIZES.includes(raw.listImageSize)) base.listImageSize = raw.listImageSize;
  if (ARTICLE_IMAGE_DISPLAY.includes(raw.articleImageDisplay)) base.articleImageDisplay = raw.articleImageDisplay;
  if (IMAGE_SIZES.includes(raw.articleImageSize)) base.articleImageSize = raw.articleImageSize;
  if (typeof raw.showDetailCover === 'boolean') base.showDetailCover = raw.showDetailCover;
  if (typeof raw.showAbstract === 'boolean') base.showAbstract = raw.showAbstract;
  if (FONT_SIZES.includes(raw.titleSize)) base.titleSize = raw.titleSize;
  if (FONT_SIZES.includes(raw.bodySize)) base.bodySize = raw.bodySize;
  if (Array.isArray(raw.contentTypes)) {
    const valid = CONTENT_TYPES.filter((type) => raw.contentTypes.includes(type));
    if (raw.contentTypes.length === 0 || valid.length > 0) base.contentTypes = valid;
  }
  return base;
}

function loadPrefs() {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === 'object') return sanitizePrefs(parsed.prefs ?? parsed);
  } catch {
    /* localStorage can be unavailable; keep defaults. */
  }
  return defaultPrefs();
}

function idleBrowser() {
  return { state: 'idle', error: '', openedAt: 0, user: null };
}

function idleAccount() {
  return {
    status: 'idle',
    loggedIn: false,
    hasSessionCookie: false,
    cookieCount: 0,
    sessionCookieCount: 0,
    updatedAt: 0,
    loadError: '',
    error: '',
    user: null,
    profileError: '',
    browser: idleBrowser(),
  };
}

function idleFeed() {
  return {
    status: 'idle',
    items: [],
    fetchedAt: 0,
    error: '',
    warning: '',
    guestFallback: false,
    loggedIn: false,
    usedCookies: false,
    supplemented: false,
    sources: [],
    hasMore: false,
    nextCursor: null,
    loadingMore: false,
    loadMoreError: '',
  };
}

function idleAnalysis() {
  return {
    status: 'idle',
    text: '',
    error: '',
    provider: '',
    model: '',
    ask: '',
    question: '',
    startedAt: 0,
    finishedAt: 0,
    truncated: false,
    stopped: false,
  };
}

function idleComments() {
  return {
    itemId: '',
    status: 'idle',
    items: [],
    total: 0,
    hasMore: false,
    nextOffset: 0,
    error: '',
    loadingMore: false,
    loadMoreError: '',
  };
}

function idleCommentReplies() {
  return {
    status: 'idle',
    items: [],
    hasMore: false,
    nextOffset: 0,
    error: '',
    loadingMore: false,
    loadMoreError: '',
  };
}

function messageOf(error, fallback) {
  const text = typeof error?.message === 'string' ? error.message.trim() : '';
  return text || fallback;
}

function userFromData(data) {
  if (!data || typeof data !== 'object') return null;
  const nickname = typeof data.nickname === 'string' ? data.nickname.trim() : '';
  const avatar = typeof data.avatar === 'string' ? data.avatar.trim() : '';
  const uid = typeof data.uid === 'string' ? data.uid.trim() : String(data.uid ?? '').trim();
  const followingCount = Number(data.followingCount);
  if (!nickname && !avatar && !uid) return null;
  return {
    nickname,
    avatar,
    uid,
    followingCount: Number.isFinite(followingCount) && followingCount >= 0 ? Math.trunc(followingCount) : 0,
  };
}

export function createStore() {
  const savedPrefs = loadPrefs();
  let state = {
    lang: 'zh',
    prefs: savedPrefs,
    feed: idleFeed(),
    selectedId: '',
    selectedItem: null,
    selectedStale: false,
    analyses: {},
    articles: {},
    account: idleAccount(),
    accountModalOpen: false,
    settingsOpen: false,
    commentsOpen: false,
    comments: idleComments(),
    commentReplies: {},
    notice: null,
  };

  const listeners = new Set();
  let disposed = false;
  let initialized = false;
  let accountInFlight = false;
  let feedInFlight = false;
  let feedLoadingMore = false;
  let feedEpoch = 0;
  const articleInFlight = new Set();
  let articleEpoch = 0;
  let analysisController = null;
  let analysisSeq = 0;
  let browserPollTimer = null;
  let noticeTimer = null;
  let noticeSeq = 0;
  let openWorkspaceAction = null;

  function getState() {
    return state;
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function emit(patch) {
    if (disposed) return;
    state = { ...state, ...patch };
    for (const listener of listeners) {
      try {
        listener();
      } catch {
        /* a listener failure must not break the store */
      }
    }
  }

  function patchAccount(patch) {
    emit({ account: { ...state.account, ...patch } });
  }

  function patchFeed(patch) {
    emit({ feed: { ...state.feed, ...patch } });
  }

  function patchComments(patch) {
    emit({ comments: { ...state.comments, ...patch } });
  }

  function patchCommentReplies(commentId, patch) {
    const current = state.commentReplies[commentId] || idleCommentReplies();
    emit({
      commentReplies: {
        ...state.commentReplies,
        [commentId]: { ...current, ...patch },
      },
    });
  }

  function persistPrefs() {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify({ prefs: state.prefs }));
    } catch {
      /* preference persistence is best-effort */
    }
  }

  function clearNoticeTimer() {
    if (noticeTimer) {
      clearTimeout(noticeTimer);
      noticeTimer = null;
    }
  }

  function setNotice(text, tone = 'info') {
    if (!text) return;
    noticeSeq += 1;
    const notice = { id: noticeSeq, text, tone };
    emit({ notice });
    clearNoticeTimer();
    noticeTimer = setTimeout(() => {
      noticeTimer = null;
      if (state.notice?.id === notice.id) emit({ notice: null });
    }, 3800);
  }

  function dismissNotice() {
    clearNoticeTimer();
    if (state.notice) emit({ notice: null });
  }

  async function callApi(path, options = {}) {
    const response = await fetch(`${API_BASE}${path}`, {
      method: options.method || 'GET',
      headers: {
        'accept': 'application/json',
        ...(options.body !== undefined ? { 'content-type': 'application/json' } : {}),
        ...(options.headers || {}),
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      credentials: 'same-origin',
      signal: options.signal,
    });
    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    if (!response.ok || !data || data.ok === false) {
      const error = new Error(
        (typeof data?.message === 'string' && data.message)
        || (typeof data?.error === 'string' && data.error)
        || getCopy(state.lang).errorGeneric,
      );
      error.code = data?.code || `HTTP_${response.status}`;
      error.status = response.status;
      throw error;
    }
    return data;
  }

  function accountFromData(data) {
    return {
      status: 'ready',
      loggedIn: data.loggedIn === true,
      hasSessionCookie: data.hasSessionCookie === true,
      cookieCount: Number.isFinite(Number(data.cookieCount)) ? Number(data.cookieCount) : 0,
      sessionCookieCount: Number.isFinite(Number(data.sessionCookieCount))
        ? Number(data.sessionCookieCount)
        : 0,
      updatedAt: Number.isFinite(Number(data.updatedAt)) ? Number(data.updatedAt) : 0,
      loadError: typeof data.loadError === 'string' ? data.loadError : '',
      error: '',
      user: userFromData(data.user),
      profileError: typeof data.profileError === 'string' ? data.profileError : '',
      ...(data.browser && typeof data.browser === 'object'
        ? { browser: { ...idleBrowser(), ...data.browser } }
        : {}),
    };
  }

  async function refreshAccount() {
    if (disposed || accountInFlight) return;
    accountInFlight = true;
    if (state.account.status === 'idle') patchAccount({ status: 'loading', error: '' });
    try {
      const data = await callApi('/account/status');
      if (disposed) return;
      patchAccount(accountFromData(data));
      if (['opening', 'waiting', 'confirming'].includes(state.account.browser.state)) {
        scheduleBrowserPoll();
      }
    } catch (error) {
      if (disposed) return;
      patchAccount({
        status: 'error',
        error: messageOf(error, getCopy(state.lang).errorGeneric),
      });
    } finally {
      accountInFlight = false;
    }
  }

  async function refreshFeed(options = {}) {
    if (disposed || feedInFlight) return;
    feedInFlight = true;
    feedEpoch += 1;
    const epoch = feedEpoch;
    feedLoadingMore = false;
    const hadItems = state.feed.items.length > 0;
    patchFeed({
      status: hadItems ? 'refreshing' : 'loading',
      error: '',
      loadingMore: false,
      loadMoreError: '',
    });
    try {
      const data = await callApi('/feed');
      if (disposed || epoch !== feedEpoch) return;
      const freshItems = Array.isArray(data.items) ? data.items : [];
      const existing = state.feed.items;
      let items = freshItems;
      let hasMore = data.hasMore === true;
      let nextCursor = data.nextCursor ?? null;
      if (options.merge === true && existing.length > 0) {
        const freshById = new Map(freshItems.map((item) => [item.id, item]));
        const seen = new Set(existing.map((item) => item.id));
        items = existing.map((item) => (
          freshById.has(item.id)
            ? { ...freshById.get(item.id), rank: item.rank }
            : item
        ));
        for (const item of freshItems) {
          if (!item || seen.has(item.id)) continue;
          seen.add(item.id);
          items.push({ ...item, rank: items.length + 1 });
        }
        if (state.feed.hasMore && state.feed.nextCursor !== null && state.feed.nextCursor !== undefined) {
          hasMore = true;
          nextCursor = state.feed.nextCursor;
        }
      } else {
        items = freshItems.map((item, index) => ({ ...item, rank: index + 1 }));
      }
      const next = {
        status: 'ready',
        items,
        fetchedAt: Number(data.fetchedAt) || Date.now(),
        error: '',
        warning: typeof data.warning === 'string' ? data.warning : '',
        guestFallback: data.guestFallback === true,
        loggedIn: data.loggedIn === true,
        usedCookies: data.usedCookies === true,
        supplemented: data.supplemented === true,
        sources: Array.isArray(data.sources) ? data.sources : [],
        hasMore,
        nextCursor,
        loadingMore: false,
        loadMoreError: '',
      };
      let selectedItem = state.selectedItem;
      let selectedStale = state.selectedStale;
      if (state.selectedId) {
        const fresh = items.find((item) => item.id === state.selectedId);
        if (fresh) {
          selectedItem = fresh;
          selectedStale = false;
        } else if (selectedItem) {
          selectedStale = true;
        }
      }
      emit({ feed: next, selectedItem, selectedStale });
      if (data.account && typeof data.account === 'object') {
        patchAccount(accountFromData(data.account));
      }
      if (options.notify) setNotice(getCopy(state.lang).refreshDone, 'success');
    } catch (error) {
      if (disposed || epoch !== feedEpoch) return;
      const message = messageOf(error, getCopy(state.lang).feedErrorNetwork);
      patchFeed({
        status: state.feed.items.length > 0 ? 'ready' : 'error',
        error: message,
        loadingMore: false,
      });
      if (options.notify) setNotice(message, 'error');
    } finally {
      if (epoch === feedEpoch) feedInFlight = false;
    }
  }

  async function loadMoreFeed() {
    if (disposed || feedInFlight || feedLoadingMore) return;
    const cursor = state.feed.nextCursor;
    if (!state.feed.hasMore || cursor === null || cursor === undefined || cursor === '') return;
    feedLoadingMore = true;
    const epoch = feedEpoch;
    patchFeed({ loadingMore: true, loadMoreError: '' });
    try {
      const data = await callApi(`/feed?cursor=${encodeURIComponent(String(cursor))}`);
      if (disposed || epoch !== feedEpoch) return;
      const incoming = Array.isArray(data.items) ? data.items : [];
      const seen = new Set(state.feed.items.map((item) => item.id));
      const merged = [...state.feed.items];
      let added = 0;
      for (const item of incoming) {
        if (!item || seen.has(item.id)) continue;
        seen.add(item.id);
        merged.push({ ...item, rank: merged.length + 1 });
        added += 1;
      }
      const nextCursor = data.nextCursor ?? null;
      const stalled = added === 0 && String(nextCursor) === String(cursor);
      patchFeed({
        items: merged,
        hasMore: stalled ? false : data.hasMore === true,
        nextCursor,
        loadingMore: false,
        loadMoreError: '',
        ...(typeof data.warning === 'string' && data.warning ? { warning: data.warning } : {}),
        ...(data.guestFallback !== undefined ? { guestFallback: data.guestFallback === true } : {}),
        ...(data.loggedIn !== undefined ? { loggedIn: data.loggedIn === true } : {}),
        ...(data.usedCookies !== undefined ? { usedCookies: data.usedCookies === true } : {}),
        ...(data.supplemented !== undefined
          ? { supplemented: state.feed.supplemented || data.supplemented === true }
          : {}),
      });
    } catch (error) {
      if (disposed || epoch !== feedEpoch) return;
      patchFeed({
        loadingMore: false,
        loadMoreError: messageOf(error, getCopy(state.lang).feedLoadMoreError),
      });
    } finally {
      if (epoch === feedEpoch) feedLoadingMore = false;
    }
  }

  function setLang(lang) {
    const next = normalizeLang(lang);
    if (next !== state.lang) emit({ lang: next });
  }

  function setPrefs(patch) {
    const next = sanitizePrefs({ ...state.prefs, ...patch });
    emit({ prefs: next });
    persistPrefs();
  }

  function toggleAutoRefresh() {
    setPrefs({ autoRefresh: !state.prefs.autoRefresh });
  }

  function resetPrefs() {
    emit({ prefs: defaultPrefs() });
    persistPrefs();
  }

  function setSettingsOpen(open) {
    if (disposed) return;
    emit({ settingsOpen: Boolean(open) });
  }

  function setOpenWorkspaceAction(action) {
    openWorkspaceAction = typeof action === 'function' ? action : null;
  }

  function openWorkspace() {
    emit({ settingsOpen: false });
    if (openWorkspaceAction) {
      try {
        openWorkspaceAction();
      } catch {
        /* layout may be unavailable in tests */
      }
    }
  }

  function stopBrowserPoll() {
    if (browserPollTimer) {
      clearTimeout(browserPollTimer);
      browserPollTimer = null;
    }
  }

  function scheduleBrowserPoll() {
    stopBrowserPoll();
    if (disposed) return;
    browserPollTimer = setTimeout(() => {
      browserPollTimer = null;
      void pollBrowserLogin();
    }, 1200);
  }

  async function pollBrowserLogin() {
    if (disposed) return;
    const current = state.account.browser;
    if (!['opening', 'waiting', 'confirming'].includes(current.state)) return;
    let data;
    try {
      data = await callApi('/account/browser/status');
    } catch (error) {
      if (disposed) return;
      patchAccount({
        browser: {
          ...current,
          state: 'error',
          error: messageOf(error, getCopy(state.lang).errorGeneric),
        },
      });
      setNotice(messageOf(error, getCopy(state.lang).accountError), 'error');
      return;
    }
    if (disposed) return;
    const browser = {
      ...current,
      state: data.state || 'idle',
      error: typeof data.error === 'string' ? data.error : '',
      openedAt: Number(data.openedAt) || current.openedAt,
      user: data.user && typeof data.user === 'object' ? data.user : null,
    };
    if (browser.state === 'confirmed') {
      const user = browser.user || {};
      patchAccount({
        loggedIn: true,
        hasSessionCookie: true,
        cookieCount: Number(user.cookieCount) || state.account.cookieCount,
        sessionCookieCount: Number(user.sessionCookieCount) || state.account.sessionCookieCount,
        updatedAt: Number(user.updatedAt) || Date.now(),
        error: '',
        user: userFromData(user) || state.account.user,
        browser,
      });
      setNotice(getCopy(state.lang).loginSuccess, 'success');
      void refreshFeed({ notify: false });
      void refreshAccount();
      return;
    }
    if (browser.state === 'closed') {
      patchAccount({ browser });
      setNotice(getCopy(state.lang).loginWindowClosed, 'info');
      void refreshAccount();
      return;
    }
    if (browser.state === 'error') {
      patchAccount({ browser });
      setNotice(browser.error || getCopy(state.lang).accountError, 'error');
      return;
    }
    if (browser.state === 'idle') {
      patchAccount({ browser });
      return;
    }
    patchAccount({ browser });
    scheduleBrowserPoll();
  }

  async function startBrowserLogin() {
    if (disposed) return false;
    if (['opening', 'waiting', 'confirming'].includes(state.account.browser.state)) return true;
    patchAccount({
      error: '',
      browser: { ...idleBrowser(), state: 'opening', openedAt: Date.now() },
    });
    try {
      const data = await callApi('/account/browser/start', { method: 'POST', body: {} });
      if (disposed) return false;
      patchAccount({
        browser: {
          ...idleBrowser(),
          state: data.state || 'opening',
          error: typeof data.error === 'string' ? data.error : '',
          openedAt: Number(data.openedAt) || Date.now(),
          user: data.user && typeof data.user === 'object' ? data.user : null,
        },
      });
      if (data.state === 'error') {
        setNotice(data.error || getCopy(state.lang).startLoginFailed, 'error');
        return false;
      }
      scheduleBrowserPoll();
      return true;
    } catch (error) {
      if (disposed) return false;
      const message = messageOf(error, getCopy(state.lang).startLoginFailed);
      patchAccount({ browser: { ...idleBrowser(), state: 'error', error: message } });
      setNotice(message, 'error');
      return false;
    }
  }

  async function cancelBrowserLogin() {
    if (disposed) return;
    stopBrowserPoll();
    try {
      const data = await callApi('/account/browser/cancel', { method: 'POST', body: {} });
      if (disposed) return;
      patchAccount({ browser: { ...idleBrowser(), ...(data || {}) } });
    } catch (error) {
      if (disposed) return;
      patchAccount({
        browser: {
          ...idleBrowser(),
          state: 'error',
          error: messageOf(error, getCopy(state.lang).errorGeneric),
        },
      });
    }
  }

  async function logout() {
    if (disposed) return;
    stopBrowserPoll();
    try {
      const data = await callApi('/account/logout', { method: 'POST', body: {} });
      if (disposed) return;
      patchAccount({
        ...accountFromData(data),
        browser: idleBrowser(),
      });
      setNotice(getCopy(state.lang).logoutSuccess, 'success');
      void refreshFeed({ notify: false });
    } catch (error) {
      if (disposed) return;
      setNotice(messageOf(error, getCopy(state.lang).errorGeneric), 'error');
    }
  }

  function setAccountModalOpen(open) {
    if (disposed) return;
    emit({ accountModalOpen: Boolean(open) });
  }

  function stopAnalysisFor(itemId, status = 'stopped') {
    analysisSeq += 1;
    if (analysisController) {
      try {
        analysisController.abort();
      } catch {
        /* ignore */
      }
      analysisController = null;
    }
    if (!itemId) return;
    const current = state.analyses[itemId];
    if (!current || current.status !== 'running') return;
    emit({
      analyses: {
        ...state.analyses,
        [itemId]: {
          ...current,
          status,
          stopped: status === 'stopped',
          finishedAt: Date.now(),
        },
      },
    });
  }

  function stopAnalysis() {
    if (state.selectedId) stopAnalysisFor(state.selectedId, 'stopped');
  }

  async function loadArticle(id) {
    if (disposed || !id) return;
    const current = state.articles[id];
    if (current?.status === 'ready' || current?.status === 'loading' || articleInFlight.has(id)) return;
    articleInFlight.add(id);
    const epoch = articleEpoch;
    emit({
      articles: {
        ...state.articles,
        [id]: { status: 'loading', data: null, error: '' },
      },
    });
    try {
      const data = await callApi(`/article?id=${encodeURIComponent(id)}`);
      if (disposed || epoch !== articleEpoch) return;
      emit({
        articles: {
          ...state.articles,
          [id]: { status: 'ready', data, error: '' },
        },
      });
    } catch (error) {
      if (disposed || epoch !== articleEpoch) return;
      emit({
        articles: {
          ...state.articles,
          [id]: {
            status: 'error',
            data: null,
            error: messageOf(error, getCopy(state.lang).articleErrorTitle),
          },
        },
      });
    } finally {
      articleInFlight.delete(id);
    }
  }

  function selectItem(id) {
    if (disposed) return;
    const item = state.feed.items.find((entry) => entry.id === id)
      || (state.selectedItem?.id === id ? state.selectedItem : null);
    if (!item) return;
    if (state.selectedId && state.selectedId !== id) {
      stopAnalysisFor(state.selectedId, 'stopped');
    }
    emit({
      selectedId: id,
      selectedItem: item,
      selectedStale: false,
    });
    void loadArticle(id);
  }

  function clearAgent() {
    if (disposed) return;
    stopAnalysis();
    articleEpoch += 1;
    articleInFlight.clear();
    emit({
      selectedId: '',
      selectedItem: null,
      selectedStale: false,
      analyses: {},
      articles: {},
      commentsOpen: false,
      comments: idleComments(),
      commentReplies: {},
    });
  }

  async function fetchCommentsPage(itemId, offset, append) {
    if (disposed) return;
    try {
      const data = await callApi(
        `/comments?id=${encodeURIComponent(itemId)}&offset=${encodeURIComponent(String(offset))}&count=20`,
      );
      if (disposed || state.comments.itemId !== itemId) return;
      const incoming = Array.isArray(data.comments) ? data.comments : [];
      const base = append ? state.comments.items : [];
      const seen = new Set(base.map((item) => item.id));
      const items = [...base];
      for (const comment of incoming) {
        if (!comment || seen.has(comment.id)) continue;
        seen.add(comment.id);
        items.push(comment);
      }
      patchComments({
        status: 'ready',
        items,
        total: Number(data.total) || items.length,
        hasMore: data.hasMore === true,
        nextOffset: data.nextOffset ?? offset + incoming.length,
        error: '',
        loadingMore: false,
        loadMoreError: '',
      });
    } catch (error) {
      if (disposed || state.comments.itemId !== itemId) return;
      const message = messageOf(error, getCopy(state.lang).commentsError);
      if (append) patchComments({ loadingMore: false, loadMoreError: message });
      else patchComments({ status: 'error', error: message, loadingMore: false });
    }
  }

  function openComments(itemId) {
    if (disposed || !itemId) return;
    emit({
      commentsOpen: true,
      comments: { ...idleComments(), itemId, status: 'loading' },
      commentReplies: {},
    });
    void fetchCommentsPage(itemId, 0, false);
  }

  function closeComments() {
    if (disposed) return;
    emit({ commentsOpen: false });
  }

  function loadMoreComments() {
    if (disposed || !state.comments.itemId || !state.comments.hasMore || state.comments.loadingMore) return;
    patchComments({ loadingMore: true, loadMoreError: '' });
    void fetchCommentsPage(state.comments.itemId, state.comments.nextOffset, true);
  }

  function retryComments() {
    if (disposed || !state.comments.itemId) return;
    patchComments({
      status: 'loading',
      error: '',
      items: [],
      total: 0,
      hasMore: false,
      nextOffset: 0,
      loadingMore: false,
      loadMoreError: '',
    });
    void fetchCommentsPage(state.comments.itemId, 0, false);
  }

  async function loadCommentReplies(commentId, offset = 0, append = false) {
    if (disposed || !commentId) return;
    const current = state.commentReplies[commentId] || idleCommentReplies();
    if (append && current.loadingMore) return;
    if (append) {
      patchCommentReplies(commentId, { loadingMore: true, loadMoreError: '' });
    } else {
      patchCommentReplies(commentId, {
        status: 'loading',
        items: [],
        hasMore: false,
        nextOffset: 0,
        error: '',
        loadingMore: false,
        loadMoreError: '',
      });
    }
    try {
      const data = await callApi(
        `/comments/replies?commentId=${encodeURIComponent(commentId)}&offset=${encodeURIComponent(String(offset))}&count=20`,
      );
      if (disposed) return;
      const latest = state.commentReplies[commentId] || idleCommentReplies();
      const incoming = Array.isArray(data.replies) ? data.replies : [];
      const base = append ? latest.items : [];
      const seen = new Set(base.map((item) => item.id));
      const items = [...base];
      for (const reply of incoming) {
        if (!reply || seen.has(reply.id)) continue;
        seen.add(reply.id);
        items.push(reply);
      }
      patchCommentReplies(commentId, {
        status: 'ready',
        items,
        hasMore: data.hasMore === true,
        nextOffset: data.nextOffset ?? offset + incoming.length,
        error: '',
        loadingMore: false,
        loadMoreError: '',
      });
    } catch (error) {
      if (disposed) return;
      const message = messageOf(error, getCopy(state.lang).commentsRepliesError);
      if (append) patchCommentReplies(commentId, { loadingMore: false, loadMoreError: message });
      else patchCommentReplies(commentId, { status: 'error', error: message, loadingMore: false });
    }
  }

  async function replyToComment(payload) {
    if (disposed) return null;
    const c = getCopy(state.lang);
    let data;
    try {
      data = await callApi('/comments/reply', { method: 'POST', body: payload });
    } catch (error) {
      throw new Error(messageOf(error, c.commentsReplyError));
    }
    if (disposed) return data;
    const commentId = String(payload?.commentId || '');
    const reply = data?.reply && typeof data.reply === 'object' ? data.reply : null;
    if (reply && commentId) {
      const current = state.commentReplies[commentId] || idleCommentReplies();
      const items = [...current.items];
      if (!items.some((item) => item.id === reply.id)) items.push(reply);
      patchCommentReplies(commentId, {
        status: 'ready',
        items,
        hasMore: current.hasMore,
        nextOffset: current.nextOffset,
        error: '',
        loadingMore: false,
        loadMoreError: '',
      });
      patchComments({
        items: state.comments.items.map((comment) => (
          comment.id === commentId
            ? { ...comment, replyCount: (Number(comment.replyCount) || 0) + 1 }
            : comment
        )),
      });
    } else if (commentId) {
      void loadCommentReplies(commentId, 0, false);
    }
    return data;
  }

  async function postComment(payload) {
    if (disposed) return null;
    const c = getCopy(state.lang);
    let data;
    try {
      data = await callApi('/comments/post', { method: 'POST', body: payload });
    } catch (error) {
      throw new Error(messageOf(error, c.commentsPostError));
    }
    if (disposed) return data;
    const comment = data?.comment && typeof data.comment === 'object' ? data.comment : null;
    if (comment && state.comments.itemId === String(payload?.itemId || '')) {
      const existing = state.comments.items;
      if (!existing.some((item) => item.id === comment.id)) {
        patchComments({
          items: [comment, ...existing],
          total: (Number(state.comments.total) || existing.length) + 1,
        });
      }
    }
    return data;
  }

  function setAnalysis(itemId, patch) {
    const current = state.analyses[itemId] || idleAnalysis();
    emit({
      analyses: {
        ...state.analyses,
        [itemId]: { ...current, ...patch },
      },
    });
  }

  async function startAnalysis(question) {
    if (disposed) return;
    const item = state.selectedItem;
    if (!item) return;
    const itemId = item.id;
    const article = state.articles[itemId]?.data;
    const lang = state.lang;
    const c = getCopy(lang);
    const ask = typeof question === 'string' ? question.trim() : '';
    if (analysisController) {
      try {
        analysisController.abort();
      } catch {
        /* ignore */
      }
      analysisController = null;
    }
    analysisSeq += 1;
    const token = analysisSeq;
    const controller = new AbortController();
    analysisController = controller;
    const initial = {
      ...idleAnalysis(),
      status: 'running',
      ask,
      question: ask || c.analysisDefaultQuestion,
      startedAt: Date.now(),
    };
    setAnalysis(itemId, initial);

    let reader = null;
    try {
      const response = await fetch(`${API_BASE}/analyze`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'accept': 'text/event-stream' },
        body: JSON.stringify({
          item: { ...item, content: article?.text || '' },
          question: ask,
          lang,
        }),
        credentials: 'same-origin',
        signal: controller.signal,
      });
      if (token !== analysisSeq) return;
      const contentType = response.headers?.get?.('content-type') || '';
      if (!response.ok || !contentType.includes('text/event-stream') || !response.body) {
        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }
        if (token !== analysisSeq) return;
        setAnalysis(itemId, {
          ...initial,
          status: 'error',
          error: data?.message || getCopy(lang).analysisEmptyError,
          finishedAt: Date.now(),
        });
        return;
      }
      reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let answer = '';
      let done = false;
      while (!done) {
        const { value, done: streamDone } = await reader.read();
        if (token !== analysisSeq) return;
        if (streamDone) break;
        buffer += decoder.decode(value, { stream: true });
        const parsed = parseSseEvents(buffer);
        buffer = parsed.rest;
        for (const entry of parsed.events) {
          if (token !== analysisSeq) return;
          const payload = entry.payload || {};
          if (entry.event === 'meta') {
            setAnalysis(itemId, {
              provider: typeof payload.provider === 'string' ? payload.provider : '',
              model: typeof payload.model === 'string' ? payload.model : '',
            });
          } else if (entry.event === 'delta') {
            const text = typeof payload.text === 'string' ? payload.text : '';
            if (text) {
              answer += text;
              setAnalysis(itemId, { text: answer });
            }
          } else if (entry.event === 'done') {
            if (typeof payload.text === 'string') answer = payload.text;
            setAnalysis(itemId, {
              status: 'done',
              text: answer,
              error: '',
              truncated: Boolean(payload.truncated),
              finishedAt: Date.now(),
            });
            done = true;
            break;
          } else if (entry.event === 'error') {
            setAnalysis(itemId, {
              status: 'error',
              text: answer,
              error: typeof payload.message === 'string' ? payload.message : getCopy(lang).analysisEmptyError,
              finishedAt: Date.now(),
            });
            done = true;
            break;
          }
        }
      }
    } catch (error) {
      if (token !== analysisSeq) return;
      if (error?.name === 'AbortError') {
        const current = state.analyses[itemId];
        if (current?.status === 'running') {
          setAnalysis(itemId, {
            status: 'stopped',
            stopped: true,
            finishedAt: Date.now(),
          });
        }
        return;
      }
      setAnalysis(itemId, {
        status: 'error',
        error: messageOf(error, getCopy(lang).analysisEmptyError),
        finishedAt: Date.now(),
      });
    } finally {
      if (token === analysisSeq) analysisController = null;
      try {
        reader?.releaseLock?.();
      } catch {
        /* ignore */
      }
    }
  }

  function init() {
    if (disposed || initialized) return;
    initialized = true;
    void Promise.allSettled([refreshAccount(), refreshFeed()]);
  }

  function ensureLoaded() {
    if (state.feed.status === 'idle' && !feedInFlight) void refreshFeed();
    if (state.account.status === 'idle' && !accountInFlight) void refreshAccount();
  }

  function dispose() {
    disposed = true;
    stopBrowserPoll();
    clearNoticeTimer();
    analysisSeq += 1;
    try {
      analysisController?.abort();
    } catch {
      /* ignore */
    }
    analysisController = null;
    articleInFlight.clear();
    listeners.clear();
  }

  return {
    getState,
    subscribe,
    init,
    ensureLoaded,
    dispose,
    setLang,
    refreshAccount,
    refreshFeed,
    loadMoreFeed,
    toggleAutoRefresh,
    setPrefs,
    resetPrefs,
    setSettingsOpen,
    setOpenWorkspaceAction,
    openWorkspace,
    selectItem,
    loadArticle,
    clearAgent,
    openComments,
    closeComments,
    loadMoreComments,
    retryComments,
    loadCommentReplies,
    replyToComment,
    postComment,
    startAnalysis,
    stopAnalysis,
    setAccountModalOpen,
    startBrowserLogin,
    cancelBrowserLogin,
    logout,
    setNotice,
    dismissNotice,
  };
}
