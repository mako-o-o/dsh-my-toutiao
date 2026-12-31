/** Shared Host constants. */
export const PLUGIN_ID = 'dsh-my-toutiao';
export const VERSION = '1.1.1';
export const ROUTE_PREFIX = '/dsh-my-toutiao';

export const LOGIN_URL = 'https://www.toutiao.com/';
export const FEED_URL = 'https://www.toutiao.com/api/pc/feed/';
export const FEED_CATEGORY = '__all__';
export const HOT_CATEGORY = 'news_hot';
export const FEED_PAGE_SIZE = 30;
export const VOD_API_URL = 'https://vod.bytedanceapi.com/';

export const DATA_DIR_NAME = 'my-toutiao';
export const SESSION_FILE_NAME = 'account.json';
export const LOGIN_COOKIE_NAMES = Object.freeze(['sessionid', 'sessionid_ss']);

export const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
  + '(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

export const ALLOWED_IMAGE_SUFFIXES = Object.freeze([
  'toutiaoimg.com',
  'pstatp.com',
  'toutiaostatic.com',
  'byteimg.com',
  'bytedance.com',
]);

export const ALLOWED_VIDEO_SUFFIXES = Object.freeze([
  'toutiaovod.com',
  'byteimg.com',
  'pstatp.com',
  'bytedance.com',
  'bytecdn.cn',
  'ibytedtos.com',
]);

export function isToutiaoHost(hostname) {
  const host = String(hostname || '').toLowerCase();
  return host === 'toutiao.com' || host.endsWith('.toutiao.com');
}

export function isAllowedImageHost(hostname) {
  const host = String(hostname || '').toLowerCase();
  return ALLOWED_IMAGE_SUFFIXES.some((suffix) => host === suffix || host.endsWith(`.${suffix}`));
}

export function isAllowedVideoHost(hostname) {
  const host = String(hostname || '').toLowerCase();
  return ALLOWED_VIDEO_SUFFIXES.some((suffix) => host === suffix || host.endsWith(`.${suffix}`));
}
