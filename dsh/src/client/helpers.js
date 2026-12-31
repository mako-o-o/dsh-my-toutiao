import { getCopy, normalizeLang } from './copy.js';

export function formatRelativeTime(timestamp, now, lang) {
  const c = getCopy(lang);
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || ts <= 0) return c.timeUnknown;
  const diff = Math.max(0, Number(now) - ts);
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return c.timeJustNow;
  if (minutes < 60) return c.timeMinutes.replace('{n}', String(minutes));
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return c.timeHours.replace('{n}', String(hours));
  return c.timeDays.replace('{n}', String(Math.floor(hours / 24)));
}

export function formatClock(timestamp, lang) {
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || ts <= 0) return '';
  try {
    return new Intl.DateTimeFormat(normalizeLang(lang) === 'en' ? 'en-US' : 'zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date(ts));
  } catch {
    return '';
  }
}

export function formatDateTime(timestamp, lang) {
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || ts <= 0) return '';
  try {
    return new Intl.DateTimeFormat(normalizeLang(lang) === 'en' ? 'en-US' : 'zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date(ts));
  } catch {
    return '';
  }
}

export function formatCount(value, lang) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return '0';
  if (normalizeLang(lang) === 'en') {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}K`;
    return String(Math.trunc(n));
  }
  if (n >= 100_000_000) return `${(n / 100_000_000).toFixed(1).replace(/\.0$/, '')}亿`;
  if (n >= 10_000) return `${(n / 10_000).toFixed(1).replace(/\.0$/, '')}万`;
  return String(Math.trunc(n));
}

/** Incrementally split an SSE text buffer into named events with JSON payloads. */
export function parseSseEvents(buffer) {
  const blocks = String(buffer ?? '').split(/\r?\n\r?\n/);
  const rest = blocks.pop() ?? '';
  const events = [];
  for (const block of blocks) {
    let event = 'message';
    const data = [];
    for (const line of block.split(/\r?\n/)) {
      if (!line || line.startsWith(':')) continue;
      const colon = line.indexOf(':');
      const field = colon < 0 ? line : line.slice(0, colon);
      let value = colon < 0 ? '' : line.slice(colon + 1);
      if (value.startsWith(' ')) value = value.slice(1);
      if (field === 'event') event = value;
      else if (field === 'data') data.push(value);
    }
    if (data.length === 0) continue;
    try {
      events.push({ event, payload: JSON.parse(data.join('\n')) });
    } catch {
      /* ignore a malformed SSE event */
    }
  }
  return { events, rest };
}
