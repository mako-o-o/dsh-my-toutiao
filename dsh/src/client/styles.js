/** All plugin styling lives here; every colour follows a DSH theme token. */
export const CSS = `
.tt-root, .tt-settings-section {
  --tt-bg: var(--dsw-alias-bg-base, #151517);
  --tt-surface1: var(--dsw-alias-bg-layer-1, #232324);
  --tt-surface2: var(--dsw-alias-bg-layer-2, #2c2c2e);
  --tt-surface3: var(--dsw-alias-bg-layer-3, #353536);
  --tt-overlay: var(--dsw-alias-bg-layer-1, #232324);
  --tt-border: var(--dsw-alias-border-l1, rgba(127, 127, 127, .22));
  --tt-border-strong: var(--dsw-alias-border-l2, rgba(127, 127, 127, .38));
  --tt-text: var(--dsw-alias-label-primary, #f5f6f8);
  --tt-text2: var(--dsw-alias-label-secondary, #cfd6de);
  --tt-text3: var(--dsw-alias-label-tertiary, #9aa1aa);
  --tt-text4: var(--dsw-alias-label-caption, #7c838c);
  --tt-brand: #4d6bfe;
  --tt-brand-soft: color-mix(in srgb, var(--tt-brand) 14%, transparent);
  --tt-live: var(--dsw-alias-state-error-primary, #e5484d);
  --tt-live-soft: color-mix(in srgb, var(--tt-live) 12%, transparent);
  --tt-success: var(--dsw-alias-state-success-primary, #22c55e);
  --tt-success-soft: color-mix(in srgb, var(--tt-success) 12%, transparent);
  --tt-warn: var(--dsw-alias-state-warn-primary, #f0a020);
  --tt-warn-soft: color-mix(in srgb, var(--tt-warn) 12%, transparent);
  --tt-hover: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .1));
  --tt-input: var(--dsw-specific-input-major, var(--dsw-alias-bg-layer-2, #2c2c2e));
  --tt-shadow: var(--dsw-elevation-prominent, 0 20px 60px rgba(0, 0, 0, .38));
  --tt-sans: var(--dsh-font-family-text, var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif));
  --tt-serif: "Source Han Serif SC", "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif;
  --tt-mono: var(--ds-font-family-code, "SF Mono", "JetBrains Mono", Consolas, "Microsoft YaHei", monospace);
}

.tt-root {
  position: relative;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--tt-bg);
  color: var(--tt-text);
  font-family: var(--tt-sans);
  font-size: 14px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.tt-root *, .tt-root *::before, .tt-root *::after { box-sizing: border-box; }
.tt-root button, .tt-root input { font-family: inherit; }
.tt-root button { color: inherit; }
.tt-root button:disabled { cursor: default; }
.tt-root a { color: inherit; }
.tt-root ::selection { background: var(--tt-brand-soft); }
.tt-settings-section {
  min-height: 100%;
  padding: 18px 24px 30px;
  background: var(--tt-bg);
  color: var(--tt-text);
  font-family: var(--tt-sans);
}
.tt-settings-section *, .tt-settings-section *::before, .tt-settings-section *::after { box-sizing: border-box; }
.tt-settings-section button, .tt-settings-section input, .tt-settings-section select { font-family: inherit; }
.tt-settings-section-inner { width: 100%; max-width: 720px; margin: 0 auto; }
.tt-root button:focus-visible,
.tt-root a:focus-visible,
.tt-root input:focus-visible {
  outline: 2px solid var(--tt-brand);
  outline-offset: 2px;
}
.tt-settings-section button:focus-visible,
.tt-settings-section select:focus-visible {
  outline: 2px solid var(--tt-brand);
  outline-offset: 2px;
}

.tt-eyebrow {
  font-family: var(--tt-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: .14em;
  line-height: 1.4;
  text-transform: uppercase;
  color: var(--tt-text4);
}

.tt-topbar {
  flex: none;
  min-height: 58px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid var(--tt-border);
  background: var(--tt-bg);
  min-width: 0;
}
.tt-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: none;
}
.tt-brand-mark {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 9px;
  background: var(--tt-live);
  color: #fff;
}
.tt-brand-name {
  font-size: 14px;
  font-weight: 650;
  letter-spacing: -.02em;
  white-space: nowrap;
}
.tt-brand-sub {
  color: var(--tt-text3);
  font-size: 12px;
  white-space: nowrap;
  padding-left: 9px;
  border-left: 1px solid var(--tt-border);
}
.tt-crumb {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  color: var(--tt-text3);
  font-size: 12px;
  white-space: nowrap;
}
.tt-crumb-sep { color: var(--tt-text4); }
.tt-topbar-spacer { flex: 1 1 auto; min-width: 4px; }
.tt-top-btn {
  height: 32px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-top-btn:hover:not(:disabled) {
  background: var(--tt-surface2);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-top-btn:disabled { opacity: .55; }
.tt-top-icon {
  position: relative;
  width: 34px;
  height: 34px;
  padding: 0;
  border-radius: 10px;
}
.tt-top-icon.is-on {
  background: var(--tt-brand-soft);
  border-color: color-mix(in srgb, var(--tt-brand) 35%, var(--tt-border));
  color: var(--tt-brand);
}
.tt-icon-dot {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--tt-text4);
}
.tt-icon-dot.is-on {
  background: var(--tt-success);
  box-shadow: 0 0 0 2px var(--tt-bg);
}
.tt-account-btn {
  position: relative;
  width: 34px;
  height: 34px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 10px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  line-height: 1;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-account-btn:hover {
  background: var(--tt-surface2);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-account-avatar {
  display: grid;
  place-items: center;
  overflow: hidden;
  flex: none;
  border-radius: 50%;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-account-avatar img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  border-radius: 50%;
}
.tt-account-btn .tt-account-avatar {
  width: 24px;
  height: 24px;
}
.tt-account-dot {
  position: absolute;
  right: 4px;
  bottom: 4px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tt-text4);
  box-shadow: 0 0 0 2px var(--tt-surface1);
}
.tt-account-dot.is-on { background: var(--tt-success); }
.tt-account-btn.is-logged { color: var(--tt-text); }

.tt-body {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(380px, 36vw, 520px);
}
.tt-agent {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  background: var(--tt-bg);
}
.tt-news {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--tt-border);
  background: var(--tt-bg);
  background: color-mix(in srgb, var(--tt-bg) 94%, var(--tt-surface1));
}

/* Agent transcript */
.tt-agent-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 26px 36px 6px 40px;
  scrollbar-width: thin;
  scrollbar-color: var(--tt-border-strong) transparent;
}
.tt-agent-scroll::-webkit-scrollbar,
.tt-news-scroll::-webkit-scrollbar { width: 9px; }
.tt-agent-scroll::-webkit-scrollbar-thumb,
.tt-news-scroll::-webkit-scrollbar-thumb {
  background: var(--tt-border-strong);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: content-box;
}
.tt-thread {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.tt-request {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}
.tt-request-label {
  font-size: 11px;
  color: var(--tt-text4);
}
.tt-user-msg {
  max-width: min(82%, 480px);
  padding: 10px 14px;
  border: 1px solid var(--tt-border);
  border-radius: 18px 18px 6px 18px;
  background: var(--tt-surface2);
  color: var(--tt-text);
  font-size: 13px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.tt-goal {
  position: relative;
  padding: 17px 20px 18px 22px;
  border: 1px solid var(--tt-border);
  border-radius: 16px;
  background: var(--tt-surface1);
  overflow: hidden;
}
.tt-goal::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--tt-brand);
}
.tt-goal-title {
  margin: 6px 0 6px;
  font-family: var(--tt-serif);
  font-size: 23px;
  font-weight: 650;
  line-height: 1.35;
  letter-spacing: -.01em;
  color: var(--tt-text);
  text-wrap: balance;
}
.tt-goal-body {
  margin: 0;
  color: var(--tt-text3);
  font-size: 12.5px;
  line-height: 1.75;
  max-width: 600px;
}
.tt-process {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 0 4px;
}
.tt-proc-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 29px;
  min-width: 0;
  color: var(--tt-text2);
  font-size: 12.5px;
  line-height: 1.5;
}
.tt-proc-icon {
  width: 16px;
  height: 16px;
  display: grid;
  place-items: center;
  flex: none;
  color: var(--tt-text3);
}
.tt-proc-title {
  flex: none;
  font-weight: 500;
  color: var(--tt-text2);
}
.tt-proc-detail {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--tt-text3);
  font-size: 12px;
}
.tt-proc-state {
  margin-left: auto;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10px;
  white-space: nowrap;
}
.tt-proc-state.is-error { color: var(--tt-live); }
.tt-proc-state.is-done { color: var(--tt-text3); }
.tt-check {
  width: 14px;
  height: 14px;
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 50%;
  background: var(--tt-success-soft);
  color: var(--tt-success);
}
.tt-proc-error-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--tt-live);
}
.tt-spinner {
  width: 13px;
  height: 13px;
  display: inline-block;
  flex: none;
  border-radius: 50%;
  border: 1.6px solid currentColor;
  border-top-color: transparent;
  animation: tt-spin .75s linear infinite;
  opacity: .9;
}
.tt-spin { animation: tt-spin .9s linear infinite; }

.tt-agent-empty {
  margin-top: 4px;
  padding: 28px 24px 26px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  border: 1px dashed var(--tt-border-strong);
  border-radius: 16px;
  background: var(--tt-bg);
  background: color-mix(in srgb, var(--tt-surface1) 55%, transparent);
}
.tt-agent-empty-icon {
  width: 44px;
  height: 44px;
  margin-bottom: 11px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-agent-empty-title {
  color: var(--tt-text);
  font-size: 14px;
  font-weight: 600;
}
.tt-agent-empty-body {
  max-width: 360px;
  margin: 6px auto 0;
  color: var(--tt-text3);
  font-size: 12.5px;
  line-height: 1.75;
}
.tt-agent-empty-hint {
  margin-top: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--tt-text4);
  font-size: 11.5px;
}

/* Detail */
.tt-detail {
  border: 1px solid var(--tt-border);
  border-radius: 18px;
  background: var(--tt-surface1);
  overflow: hidden;
  animation: tt-detail-in .22s ease both;
}
.tt-detail-head {
  padding: 20px 22px 16px;
  border-bottom: 1px solid var(--tt-border);
}
.tt-detail-top {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 10px;
}
.tt-detail-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--tt-text2);
  font-family: var(--tt-mono);
  font-size: 10px;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.tt-live-dot {
  width: 6px;
  height: 6px;
  display: inline-block;
  flex: none;
  border-radius: 50%;
  background: var(--tt-live);
  box-shadow: 0 0 0 3px var(--tt-live-soft);
}
.tt-pill {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--tt-border);
  background: var(--tt-surface2);
  color: var(--tt-text2);
  font-size: 10.5px;
  line-height: 1;
  white-space: nowrap;
}
.tt-detail-channel {
  color: var(--tt-text3);
  font-size: 11px;
}
.tt-stale {
  margin-left: auto;
  color: var(--tt-warn);
  font-size: 11px;
  white-space: nowrap;
}
.tt-detail-title {
  margin: 0;
  color: var(--tt-text);
  font-family: var(--tt-serif);
  font-size: 26px;
  font-weight: 650;
  line-height: 1.42;
  letter-spacing: -.015em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.tt-detail.is-title-small .tt-detail-title { font-size: 20px; }
.tt-detail.is-title-medium .tt-detail-title { font-size: 24px; }
.tt-detail.is-title-large .tt-detail-title { font-size: 28px; }
.tt-detail-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 13px;
  margin-top: 12px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.5;
}
.tt-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}
.tt-detail-body { padding: 18px 22px 20px; }
.tt-detail-cover {
  margin: 0 0 16px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface2);
  overflow: hidden;
}
.tt-detail-cover img {
  width: 100%;
  max-height: 280px;
  display: block;
  object-fit: cover;
}
.tt-detail-abstract {
  margin: 0;
  color: var(--tt-text2);
  font-size: 14.5px;
  line-height: 1.88;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.tt-detail-body.is-body-small .tt-detail-abstract { font-size: 13px; }
.tt-detail-body.is-body-medium .tt-detail-abstract { font-size: 14.5px; }
.tt-detail-body.is-body-large .tt-detail-abstract { font-size: 16.5px; }
.tt-detail-body.is-body-small .tt-article-body p { font-size: 13px; }
.tt-detail-body.is-body-medium .tt-article-body p { font-size: 14.5px; }
.tt-detail-body.is-body-large .tt-article-body p { font-size: 16.5px; }
.tt-detail-abstract.is-empty {
  color: var(--tt-text3);
  font-size: 13px;
  line-height: 1.8;
}
.tt-detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}
.tt-tag {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 9px;
  border-radius: 7px;
  background: var(--tt-surface2);
  color: var(--tt-text3);
  font-size: 11px;
  white-space: nowrap;
}
.tt-detail-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.tt-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border: 1px solid var(--tt-border);
  border-radius: 8px;
  background: transparent;
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-link-btn:hover {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}

/* In-app original article */
.tt-article {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--tt-border);
}
.tt-article-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
}
.tt-article-icon {
  display: grid;
  place-items: center;
  flex: none;
  color: var(--tt-text2);
}
.tt-article-title {
  color: var(--tt-text);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: -.01em;
}
.tt-article-meta {
  margin-left: auto;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10px;
}
.tt-article-body { margin-top: 12px; }
.tt-article-body p {
  margin: 0 0 14px;
  color: var(--tt-text);
  font-size: 14px;
  line-height: 1.9;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.tt-article-body p:last-child { margin-bottom: 0; }
.tt-article-body.is-large .tt-article-figure { max-width: 100%; }
.tt-article-body.is-medium .tt-article-figure { max-width: 86%; margin-left: auto; margin-right: auto; }
.tt-article-body.is-small .tt-article-figure { max-width: 64%; margin-left: auto; margin-right: auto; }
.tt-image-block { margin: 4px 0 14px; }
.tt-image-toggle {
  min-height: 34px;
  margin: 0 0 14px;
  padding: 0 11px;
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  transition: background .15s ease, border-color .15s ease, color .15s ease;
}
.tt-image-toggle:hover {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-image-toggle span { flex: 1; text-align: left; }
.tt-image-toggle svg:first-child { color: var(--tt-brand); }
.tt-image-toggle.tt-image-inline {
  width: auto;
  min-height: 28px;
  margin: 0 0 8px;
  padding: 0 8px;
  display: inline-flex;
  justify-content: flex-start;
  gap: 5px;
  border-radius: 8px;
  background: var(--tt-surface1);
  font-size: 11.5px;
}
.tt-image-toggle.tt-image-inline span {
  flex: none;
  text-align: left;
}
.tt-image-toggle.tt-image-inline svg:last-child { color: var(--tt-text4); }
.tt-image-block .tt-article-figure { margin: 0 0 14px; }
.tt-video-wrap {
  margin: 12px 0 14px;
}
.tt-video {
  width: 100%;
  max-height: 420px;
  display: block;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: #000;
}
.tt-video-note {
  margin-top: 6px;
  color: var(--tt-text4);
  font-size: 10.5px;
  line-height: 1.5;
}
.tt-video-error {
  margin: 12px 0 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  border: 1px solid color-mix(in srgb, var(--tt-live) 28%, transparent);
  border-radius: 10px;
  background: var(--tt-live-soft);
  color: var(--tt-text);
  font-size: 12px;
  line-height: 1.65;
}
.tt-article-images-note {
  margin: 0 0 14px;
  padding: 8px 10px;
  border-radius: 9px;
  background: var(--tt-surface2);
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.6;
}
.tt-article-figure {
  margin: 4px 0 16px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface2);
  overflow: hidden;
}
.tt-article-figure img {
  width: 100%;
  height: auto;
  display: block;
}
.tt-article-end {
  margin-top: 16px;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10px;
  letter-spacing: .1em;
  text-align: center;
}
.tt-article-loading {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
}
.tt-article-loading-label {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 2px;
  color: var(--tt-text3);
  font-size: 12px;
}
.tt-article-loading > span {
  height: 10px;
  display: block;
  border-radius: 5px;
  background: var(--tt-surface3);
  animation: tt-pulse 1.6s ease-in-out infinite;
}
.tt-article-loading > span:nth-of-type(1) { width: 92%; }
.tt-article-loading > span:nth-of-type(2) { width: 76%; animation-delay: .16s; }
.tt-article-loading > span:nth-of-type(3) { width: 54%; animation-delay: .32s; }
.tt-article-error {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  margin-top: 12px;
  padding: 11px 12px;
  border: 1px solid color-mix(in srgb, var(--tt-live) 28%, transparent);
  border-radius: 10px;
  background: var(--tt-live-soft);
  color: var(--tt-text);
  font-size: 12px;
  line-height: 1.65;
}
.tt-article-error-title { font-weight: 600; }
.tt-article-error-msg { color: var(--tt-text3); overflow-wrap: anywhere; }

/* Agent analysis */
.tt-analysis {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--tt-border);
}
.tt-analysis-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
}
.tt-analysis-icon {
  display: grid;
  place-items: center;
  flex: none;
  color: var(--tt-brand);
}
.tt-analysis-title {
  color: var(--tt-text);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: -.01em;
}
.tt-analysis-model {
  margin-left: auto;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10px;
}
.tt-analysis-idle { margin-top: 10px; }
.tt-analysis-idle-title {
  color: var(--tt-text2);
  font-size: 13px;
  font-weight: 500;
}
.tt-analysis-idle-body {
  margin: 4px 0 11px;
  color: var(--tt-text3);
  font-size: 12px;
  line-height: 1.75;
}
.tt-primary-btn {
  min-height: 32px;
  padding: 0 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: var(--tt-brand);
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: filter .15s ease, opacity .15s ease;
}
.tt-primary-btn:hover:not(:disabled) { filter: brightness(1.08); }
.tt-primary-btn:disabled { opacity: .5; }
.tt-ghost-btn {
  min-height: 30px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid var(--tt-border);
  border-radius: 8px;
  background: transparent;
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-ghost-btn:hover:not(:disabled) {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-ghost-btn:disabled { opacity: .5; }
.tt-ghost-btn.is-danger { color: var(--tt-live); }
.tt-ghost-btn.is-danger:hover:not(:disabled) { background: var(--tt-live-soft); border-color: color-mix(in srgb, var(--tt-live) 35%, var(--tt-border)); }
.tt-analysis-status-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 11px;
  color: var(--tt-text2);
  font-size: 12px;
}
.tt-analysis-question-inline {
  flex: 1 1 100%;
  min-width: 0;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.tt-analysis-answer {
  margin-top: 11px;
  color: var(--tt-text);
  font-size: 13.5px;
  line-height: 1.88;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.tt-analysis-waiting {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 13px;
}
.tt-analysis-waiting span {
  height: 9px;
  border-radius: 5px;
  background: var(--tt-surface3);
  animation: tt-pulse 1.6s ease-in-out infinite;
}
.tt-analysis-waiting span:nth-child(1) { width: 86%; }
.tt-analysis-waiting span:nth-child(2) { width: 68%; animation-delay: .18s; }
.tt-analysis-waiting span:nth-child(3) { width: 42%; animation-delay: .36s; }
.tt-analysis-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 11px;
}
.tt-analysis-question {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 11px;
  padding: 8px 10px;
  border-left: 2px solid var(--tt-border-strong);
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.tt-analysis-question span:first-child {
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 9.5px;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.tt-analysis-note {
  margin-top: 9px;
  padding: 8px 10px;
  border-radius: 9px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
  font-size: 11.5px;
  line-height: 1.65;
}
.tt-analysis-error {
  margin-top: 10px;
  padding: 9px 11px;
  border: 1px solid color-mix(in srgb, var(--tt-live) 28%, transparent);
  border-radius: 10px;
  background: var(--tt-live-soft);
  color: var(--tt-text);
  font-size: 12px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

/* Composer */
.tt-composer-dock {
  flex: none;
  padding: 8px 36px 14px 40px;
  background: linear-gradient(to top, var(--tt-bg) 78%, transparent);
  position: relative;
  z-index: 2;
}
.tt-quick-row {
  max-width: 720px;
  margin: 0 auto 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.tt-quick-chip {
  height: 28px;
  padding: 0 9px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: transparent;
  color: var(--tt-text2);
  font-size: 11.5px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-quick-chip:hover:not(:disabled) {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-quick-chip:disabled { opacity: .42; }
.tt-quick-chip svg { color: var(--tt-brand); }
.tt-composer {
  max-width: 720px;
  min-height: 48px;
  margin: 0 auto;
  padding: 0 8px 0 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--tt-border);
  border-radius: 18px;
  background: var(--tt-input);
  transition: border-color .15s ease, box-shadow .15s ease;
}
.tt-composer:focus-within {
  border-color: color-mix(in srgb, var(--tt-brand) 65%, var(--tt-border));
  box-shadow: 0 0 0 3px var(--tt-brand-soft);
}
.tt-composer input {
  flex: 1 1 auto;
  min-width: 0;
  height: 44px;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--tt-text);
  font-size: 13px;
}
.tt-composer input::placeholder { color: var(--tt-text3); }
.tt-composer input:disabled { opacity: .68; }
.tt-send-btn {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  flex: none;
  border: 0;
  border-radius: 50%;
  background: var(--tt-brand);
  color: #fff;
  cursor: pointer;
  transition: filter .15s ease, opacity .15s ease;
}
.tt-send-btn:hover:not(:disabled) { filter: brightness(1.08); }
.tt-send-btn:disabled { opacity: .35; }
.tt-clear-btn {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  flex: none;
  border: 1px solid transparent;
  border-radius: 50%;
  background: transparent;
  color: var(--tt-text3);
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-clear-btn:hover:not(:disabled) {
  background: var(--tt-live-soft);
  border-color: color-mix(in srgb, var(--tt-live) 30%, transparent);
  color: var(--tt-live);
}
.tt-clear-btn:disabled {
  opacity: .3;
  cursor: default;
}
.tt-composer-hint {
  max-width: 720px;
  margin: 6px auto 0;
  color: var(--tt-text4);
  font-size: 10.5px;
  line-height: 1.5;
  text-align: center;
}

/* News pane */
.tt-news-head {
  flex: none;
  padding: 17px 18px 12px 20px;
  border-bottom: 1px solid var(--tt-border);
}
.tt-news-eyebrow-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 9px;
  margin-bottom: 5px;
}
.tt-news-source {
  color: var(--tt-text3);
  font-size: 11px;
}
.tt-news-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.tt-news-live-dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: var(--tt-live);
  box-shadow: 0 0 0 4px var(--tt-live-soft);
}
.tt-news-title {
  margin: 0;
  color: var(--tt-text);
  font-size: 13px;
  font-weight: 650;
  letter-spacing: -.01em;
  line-height: 1.5;
  white-space: nowrap;
}
.tt-news-count {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 6px;
  border: 1px solid var(--tt-border);
  border-radius: 6px;
  background: var(--tt-surface2);
  color: var(--tt-text3);
  font-family: var(--tt-mono);
  font-size: 10px;
  line-height: 1;
  white-space: nowrap;
}
.tt-icon-btn {
  width: 30px;
  height: 30px;
  padding: 0;
  display: grid;
  place-items: center;
  flex: none;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--tt-text3);
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-icon-btn:hover:not(:disabled) {
  background: var(--tt-hover);
  color: var(--tt-text);
}
.tt-icon-btn:disabled { opacity: .5; }
.tt-news-refresh { margin-left: auto; }
.tt-news-sub {
  margin-top: 5px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px 7px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.55;
}
.tt-news-sub .is-cookie { color: var(--tt-success); }
.tt-news-filter { color: var(--tt-brand); }
.tt-sub-dot { color: var(--tt-text4); }

.tt-news-banner {
  flex: none;
  margin: 11px 12px 0;
  padding: 11px 12px;
  display: flex;
  align-items: flex-start;
  gap: 9px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface1);
}
.tt-news-banner.is-warning { background: var(--tt-warn-soft); border-color: color-mix(in srgb, var(--tt-warn) 28%, var(--tt-border)); }
.tt-news-banner.is-error { background: var(--tt-live-soft); border-color: color-mix(in srgb, var(--tt-live) 28%, var(--tt-border)); }
.tt-news-banner-icon {
  display: grid;
  place-items: center;
  flex: none;
  margin-top: 1px;
  color: var(--tt-live);
}
.tt-news-banner.is-warning .tt-news-banner-icon { color: var(--tt-warn); }
.tt-news-banner-main { flex: 1 1 auto; min-width: 0; }
.tt-news-banner-title {
  color: var(--tt-text);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
}
.tt-news-banner-body {
  margin-top: 2px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.tt-news-banner-btn {
  flex: none;
  min-height: 28px;
  padding: 0 9px;
  border: 1px solid var(--tt-border-strong);
  border-radius: 8px;
  background: var(--tt-surface2);
  color: var(--tt-text);
  font-size: 11.5px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}
.tt-news-banner-btn:hover { background: var(--tt-hover); }
.tt-news-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 9px 10px 16px;
  scrollbar-width: thin;
  scrollbar-color: var(--tt-border-strong) transparent;
}
.tt-news-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tt-news-footer {
  min-height: 38px;
  padding: 10px 8px 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: var(--tt-text3);
  font-size: 11px;
  line-height: 1.5;
  text-align: center;
}
.tt-news-footer.is-error { color: var(--tt-live); }
.tt-news-footer-btn {
  height: 26px;
  padding: 0 9px;
  border: 1px solid color-mix(in srgb, var(--tt-live) 35%, var(--tt-border));
  border-radius: 7px;
  background: transparent;
  color: var(--tt-live);
  font-size: 11px;
  cursor: pointer;
}
.tt-news-footer-btn:hover { background: var(--tt-live-soft); }
.tt-news-card {
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  gap: 8px;
  align-items: start;
  padding: 12px 10px 12px 7px;
  border: 1px solid transparent;
  border-radius: 13px;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition: background .16s ease, border-color .16s ease;
}
.tt-news-card.has-no-thumb { grid-template-columns: 28px minmax(0, 1fr); }
.tt-news-card:hover { background: var(--tt-hover); }
.tt-news-card.is-selected {
  background: var(--tt-surface1);
  border-color: var(--tt-border-strong);
}
.tt-news-card.is-selected::before {
  content: "";
  position: absolute;
  left: 0;
  top: 13px;
  bottom: 13px;
  width: 3px;
  border-radius: 3px;
  background: var(--tt-live);
}
.tt-news-card:focus-visible { outline-offset: -2px; }
.tt-rank {
  padding-top: 2px;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10.5px;
  line-height: 1.5;
  text-align: right;
}
.tt-news-card.is-selected .tt-rank { color: var(--tt-live); }
.tt-news-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.tt-news-card-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--tt-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.56;
  letter-spacing: -.005em;
  overflow-wrap: anywhere;
}
.tt-news-card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 7px;
  color: var(--tt-text3);
  font-size: 11px;
  line-height: 1.45;
}
.tt-news-card-source {
  color: var(--tt-text2);
  font-weight: 500;
  max-width: 160px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tt-news-card-dot { color: var(--tt-text4); }
.tt-news-card-channel { color: var(--tt-live); }
.tt-news-thumb {
  position: relative;
  width: 84px;
  height: 58px;
  display: block;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 10px;
  background: var(--tt-surface2);
  overflow: hidden;
}
.tt-news-card.thumb-large .tt-news-thumb { width: 112px; height: 78px; }
.tt-news-card.thumb-small .tt-news-thumb { width: 64px; height: 46px; }
.tt-news-thumb img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}
.tt-thumb-fallback {
  display: grid;
  place-items: center;
  color: var(--tt-text3);
  font-family: var(--tt-serif);
  font-size: 20px;
  font-weight: 650;
  background: var(--tt-surface2);
}
.tt-thumb-play {
  position: absolute;
  right: 5px;
  bottom: 5px;
  width: 21px;
  height: 21px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(0, 0, 0, .64);
  color: #fff;
}
.tt-news-empty {
  padding: 42px 24px 36px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.tt-news-empty-icon {
  width: 44px;
  height: 44px;
  margin-bottom: 11px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-news-empty-title {
  color: var(--tt-text);
  font-size: 14px;
  font-weight: 600;
}
.tt-news-empty-body {
  max-width: 300px;
  margin: 6px auto 13px;
  color: var(--tt-text3);
  font-size: 12px;
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.tt-skeleton-card { cursor: default; pointer-events: none; }
.tt-skeleton {
  display: block;
  border-radius: 6px;
  background: var(--tt-surface3);
  animation: tt-pulse 1.6s ease-in-out infinite;
}
.tt-skeleton-rank { width: 18px; height: 9px; margin-top: 4px; margin-left: 6px; }
.tt-skeleton-main { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
.tt-skeleton-title { width: 94%; height: 12px; }
.tt-skeleton-title.is-short { width: 66%; }
.tt-skeleton-meta { width: 42%; height: 8px; margin-top: 1px; }
.tt-skeleton-thumb { width: 84px; height: 58px; border-radius: 10px; }

/* Account modal */
.tt-modal-layer {
  position: fixed;
  inset: 0;
  z-index: 1200;
  padding: 24px;
  display: grid;
  place-items: center;
  background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, .5));
  backdrop-filter: blur(5px);
}
.tt-modal {
  width: min(470px, 100%);
  max-height: min(680px, calc(100vh - 48px));
  overflow: auto;
  border: 1px solid var(--tt-border-strong);
  border-radius: 18px;
  background: var(--tt-bg);
  color: var(--tt-text);
  box-shadow: var(--tt-shadow);
  animation: tt-modal-in .18s ease both;
  scrollbar-width: thin;
  scrollbar-color: var(--tt-border-strong) transparent;
}
.tt-modal-head {
  padding: 18px 20px 14px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  border-bottom: 1px solid var(--tt-border);
}
.tt-modal-title {
  margin: 0;
  color: var(--tt-text);
  font-family: var(--tt-serif);
  font-size: 21px;
  font-weight: 650;
  line-height: 1.35;
  letter-spacing: -.01em;
}
.tt-modal-sub {
  margin: 5px 0 0;
  color: var(--tt-text3);
  font-size: 12px;
  line-height: 1.65;
}
.tt-modal-close { margin-left: auto; margin-top: -2px; }
.tt-modal-body { padding: 18px 20px 20px; }
.tt-login-state {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--tt-border);
  border-radius: 14px;
  background: var(--tt-surface1);
}
.tt-login-state.is-success {
  background: var(--tt-success-soft);
  border-color: color-mix(in srgb, var(--tt-success) 26%, var(--tt-border));
}
.tt-login-state.is-error {
  background: var(--tt-live-soft);
  border-color: color-mix(in srgb, var(--tt-live) 26%, var(--tt-border));
}
.tt-login-icon {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 12px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-login-state.is-success .tt-login-icon { color: var(--tt-success); background: var(--tt-surface1); }
.tt-login-state.is-error .tt-login-icon { color: var(--tt-live); background: var(--tt-surface1); }
.tt-login-state.is-busy .tt-login-icon { color: var(--tt-brand); }
.tt-login-state-title {
  color: var(--tt-text);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
}
.tt-login-state-sub {
  margin-top: 2px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.tt-account-profile {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  border: 1px solid var(--tt-border);
  border-radius: 16px;
  background: var(--tt-surface1);
}
.tt-account-profile-avatar {
  width: 56px;
  height: 56px;
  border: 1px solid var(--tt-border);
}
.tt-account-profile-main {
  min-width: 0;
  flex: 1;
}
.tt-account-profile-name {
  color: var(--tt-text);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.tt-account-profile-meta {
  margin-top: 4px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 6px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.5;
}
.tt-account-profile-note {
  margin-top: 10px;
  padding: 0 2px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.65;
}
.tt-modal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.tt-modal-note {
  margin-top: 14px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--tt-surface2);
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.72;
  overflow-wrap: anywhere;
}
.tt-modal-note + .tt-modal-note { margin-top: 8px; }
.tt-modal-note-sub { margin-top: 5px; color: var(--tt-text4); font-size: 10.5px; }

/* Toast */
.tt-toast {
  position: fixed;
  left: 50%;
  bottom: 26px;
  z-index: 1300;
  max-width: min(520px, calc(100vw - 32px));
  padding: 9px 13px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--tt-border-strong);
  border-radius: 11px;
  background: var(--tt-overlay);
  color: var(--tt-text);
  box-shadow: var(--tt-shadow);
  font-size: 12px;
  line-height: 1.5;
  text-align: left;
  transform: translateX(-50%);
  cursor: pointer;
  animation: tt-toast-in .18s ease both;
}
.tt-toast-dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--tt-brand);
}
.tt-toast.is-success .tt-toast-dot { background: var(--tt-success); }
.tt-toast.is-error .tt-toast-dot { background: var(--tt-live); }

/* Settings page and workspace settings sheet */
.tt-settings-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: var(--tt-text);
  font-family: var(--tt-sans);
}
.tt-set-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.tt-set-head-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  flex: none;
}
.tt-set-page-title {
  margin: 0;
  color: var(--tt-text);
  font-size: 18px;
  line-height: 26px;
  font-weight: 600;
  letter-spacing: -.01em;
}
.tt-set-page-desc {
  max-width: 520px;
  margin: 5px 0 0;
  color: var(--tt-text3);
  font-size: 12.5px;
  line-height: 1.65;
}
.tt-set-saved {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--tt-text3);
  font-size: 11px;
  white-space: nowrap;
}
.tt-set-saved svg { color: var(--tt-success); }
.tt-set-open {
  height: 32px;
  padding: 0 11px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}
.tt-set-open:hover { background: var(--tt-hover); color: var(--tt-text); }
.tt-set-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.tt-set-section-title {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--tt-text);
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
}
.tt-set-sub {
  color: var(--tt-text4);
  font-size: 11.5px;
  font-weight: 400;
}
.tt-set-hint {
  margin: 0;
  color: var(--tt-text4);
  font-size: 11px;
  line-height: 1.55;
}
.tt-entry-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.tt-choice {
  position: relative;
  min-width: 0;
  padding: 12px 12px 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface1);
  color: var(--tt-text);
  text-align: left;
  cursor: pointer;
  transition: background .15s ease, border-color .15s ease;
}
.tt-choice:hover {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
}
.tt-choice.is-selected {
  border-color: var(--tt-brand);
  background: var(--tt-brand-soft);
}
.tt-choice-title {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-right: 16px;
  color: var(--tt-text);
  font-size: 12.5px;
  font-weight: 600;
}
.tt-choice-default {
  margin-left: 2px;
  color: var(--tt-text3);
  font-size: 10px;
  font-weight: 400;
}
.tt-choice-desc {
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.6;
}
.tt-choice-radio {
  position: absolute;
  top: 12px;
  right: 11px;
  width: 14px;
  height: 14px;
  border: 1.5px solid var(--tt-border-strong);
  border-radius: 50%;
  background: transparent;
}
.tt-choice.is-selected .tt-choice-radio {
  border-color: var(--tt-brand);
  background: var(--tt-brand);
  box-shadow: inset 0 0 0 3px var(--tt-surface1);
}
.tt-set-card {
  padding: 0 14px;
  border: 1px solid var(--tt-border);
  border-radius: 16px;
  background: var(--tt-surface1);
}
.tt-set-row {
  min-height: 48px;
  padding: 6px 0;
  display: flex;
  align-items: center;
  gap: 16px;
}
.tt-set-row + .tt-set-row { border-top: 1px solid var(--tt-border); }
.tt-set-check-row {
  min-height: 54px;
  padding: 8px 0;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.tt-set-check-row + .tt-set-check-row { border-top: 1px solid var(--tt-border); }
.tt-set-check {
  width: 17px;
  height: 17px;
  flex: none;
  margin: 0;
  accent-color: var(--tt-brand);
  cursor: pointer;
}
.tt-set-check-icon {
  width: 28px;
  height: 28px;
  flex: none;
  display: grid;
  place-items: center;
  border: 1px solid var(--tt-border);
  border-radius: 8px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-set-row-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tt-set-row-label {
  color: var(--tt-text);
  font-size: 13px;
  line-height: 19px;
  font-weight: 500;
}
.tt-set-row-sub {
  color: var(--tt-text3);
  font-size: 10.8px;
  line-height: 1.5;
}
.tt-set-select {
  height: 32px;
  min-width: 142px;
  padding: 0 9px 0 11px;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: var(--tt-surface1);
  color: var(--tt-text);
  font-size: 12.5px;
  white-space: nowrap;
  cursor: pointer;
}
.tt-set-select:hover:not(:disabled) { background: var(--tt-hover); }
.tt-set-select:disabled { opacity: .45; cursor: default; }
.tt-set-select option { background: var(--tt-surface2); color: var(--tt-text); }
.tt-set-switch {
  position: relative;
  width: 34px;
  height: 20px;
  padding: 0;
  flex: none;
  border: 0;
  border-radius: 999px;
  background: var(--tt-surface3);
  cursor: pointer;
}
.tt-set-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--tt-surface1);
  box-shadow: 0 1px 2px rgba(0, 0, 0, .16);
  transition: left .15s;
}
.tt-set-switch.is-on { background: var(--tt-brand); }
.tt-set-switch.is-on::after { left: 16px; background: #fff; }
.tt-set-reset-row {
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface1);
}
.tt-set-reset-row .tt-set-hint { flex: 1; }
.tt-settings-layer { z-index: 1250; }
.tt-settings-modal {
  width: min(780px, 100%);
  max-height: min(820px, calc(100vh - 48px));
  overflow: auto;
}
.tt-settings-sheet-body { padding: 20px 22px 24px; }

/* Image lightbox */
.tt-lightbox {
  position: fixed;
  inset: 0;
  z-index: 1600;
  padding: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, .86);
}
.tt-lightbox-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 18px 60px rgba(0, 0, 0, .45);
}
.tt-lightbox-close {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, .25);
  border-radius: 50%;
  background: rgba(0, 0, 0, .35);
  color: #fff;
  cursor: pointer;
}
.tt-lightbox-close:hover { background: rgba(255, 255, 255, .16); }

/* Comments */
.tt-comments-layer { z-index: 1240; }
.tt-comments-modal {
  width: min(720px, 100%);
  max-height: min(820px, calc(100vh - 48px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.tt-comments-body {
  padding: 0 20px 20px;
  overflow-y: auto;
}
.tt-comment-form {
  margin: 0 0 14px;
  padding: 12px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface1);
}
.tt-comment-form-title {
  margin-bottom: 8px;
  color: var(--tt-text);
  font-size: 12.5px;
  font-weight: 600;
}
.tt-comment-form-actions {
  margin-top: 8px;
  display: flex;
  justify-content: flex-end;
}
.tt-comments-login {
  margin: 0 0 12px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border: 1px solid var(--tt-border);
  border-radius: 10px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  font-size: 12px;
}
.tt-comments-state {
  min-height: 90px;
  padding: 22px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--tt-text3);
  font-size: 12px;
  text-align: center;
}
.tt-comments-state.is-error { color: var(--tt-live); }
.tt-comment {
  display: flex;
  gap: 10px;
  padding: 14px 0;
  border-bottom: 1px solid var(--tt-border);
}
.tt-comment:last-child { border-bottom: 0; }
.tt-comment-avatar {
  width: 30px;
  height: 30px;
  border: 1px solid var(--tt-border);
}
.tt-comment-avatar.is-small {
  width: 24px;
  height: 24px;
}
.tt-comment-main {
  min-width: 0;
  flex: 1;
}
.tt-comment-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
  color: var(--tt-text3);
  font-size: 11px;
  line-height: 1.4;
}
.tt-comment-author {
  color: var(--tt-text2);
  font-weight: 600;
}
.tt-comment-time, .tt-comment-location { color: var(--tt-text4); }
.tt-comment-content {
  margin-top: 5px;
  color: var(--tt-text);
  font-size: 13px;
  line-height: 1.72;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.tt-comment-actions {
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  color: var(--tt-text4);
  font-size: 11px;
}
.tt-comment-action {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--tt-brand);
  font-size: 11px;
  cursor: pointer;
}
.tt-comment-action:hover { text-decoration: underline; }
.tt-comment-likes { color: var(--tt-text4); }
.tt-replies {
  margin-top: 8px;
  padding-left: 10px;
  border-left: 2px solid var(--tt-border);
}
.tt-reply {
  display: flex;
  gap: 8px;
  padding: 8px 0;
}
.tt-reply + .tt-reply { border-top: 1px solid color-mix(in srgb, var(--tt-border) 60%, transparent); }
.tt-reply-main {
  min-width: 0;
  flex: 1;
}
.tt-reply-to { color: var(--tt-text4); }
.tt-replies-state {
  padding: 8px 0;
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--tt-text3);
  font-size: 11px;
}
.tt-replies-state.is-error { color: var(--tt-live); }
.tt-comment-more, .tt-comments-more {
  margin: 8px 0 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--tt-brand);
  font-size: 11.5px;
  cursor: pointer;
}
.tt-comment-more:disabled, .tt-comments-more:disabled {
  opacity: .55;
  cursor: default;
}
.tt-reply-editor {
  margin-top: 8px;
  padding: 10px;
  border: 1px solid var(--tt-border);
  border-radius: 10px;
  background: var(--tt-surface2);
}
.tt-reply-target {
  margin-bottom: 6px;
  color: var(--tt-text3);
  font-size: 11px;
}
.tt-reply-textarea {
  width: 100%;
  min-height: 72px;
  padding: 8px 9px;
  resize: vertical;
  border: 1px solid var(--tt-border);
  border-radius: 8px;
  background: var(--tt-surface1);
  color: var(--tt-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.6;
  outline: none;
}
.tt-reply-textarea:focus { border-color: var(--tt-brand); }
.tt-reply-error {
  margin-top: 6px;
  color: var(--tt-live);
  font-size: 11px;
  line-height: 1.5;
}
.tt-reply-actions {
  margin-top: 8px;
  display: flex;
  gap: 8px;
}

@keyframes tt-spin { to { transform: rotate(360deg); } }
@keyframes tt-pulse {
  0%, 100% { opacity: .46; }
  50% { opacity: .9; }
}
@keyframes tt-detail-in {
  from { opacity: 0; transform: translateY(7px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes tt-modal-in {
  from { opacity: 0; transform: translateY(6px) scale(.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes tt-toast-in {
  from { opacity: 0; transform: translate(-50%, 6px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

@media (max-width: 1120px) {
  .tt-body { grid-template-columns: minmax(0, 1fr) clamp(350px, 40vw, 470px); }
  .tt-agent-scroll { padding: 22px 24px 6px 28px; }
  .tt-composer-dock { padding: 8px 24px 14px 28px; }
  .tt-detail-title { font-size: 24px; }
}
@media (max-width: 900px) {
  .tt-body {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 46%) minmax(0, 54%);
  }
  .tt-news {
    order: 1;
    border-left: 0;
    border-bottom: 1px solid var(--tt-border);
  }
  .tt-agent { order: 2; }
  .tt-crumb { display: none; }
  .tt-agent-scroll { padding: 18px 22px 4px 24px; }
  .tt-composer-dock { padding: 6px 22px 10px 24px; }
  .tt-goal-title { font-size: 20px; }
  .tt-detail-title { font-size: 22px; }
  .tt-detail.is-title-small .tt-detail-title { font-size: 19px; }
  .tt-detail.is-title-medium .tt-detail-title { font-size: 22px; }
  .tt-detail.is-title-large .tt-detail-title { font-size: 26px; }
  .tt-detail-cover img { max-height: 220px; }
  .tt-news-head { padding: 11px 14px 9px 16px; }
  .tt-news-banner { margin: 9px 10px 0; }
  .tt-news-thumb { width: 72px; height: 50px; }
  .tt-news-card.thumb-large .tt-news-thumb { width: 96px; height: 66px; }
  .tt-news-card.thumb-small .tt-news-thumb { width: 56px; height: 40px; }
  .tt-skeleton-thumb { width: 72px; height: 50px; }
  .tt-brand-sub { display: none; }
}
@media (max-width: 760px) {
  .tt-entry-grid { grid-template-columns: minmax(0, 1fr); }
  .tt-set-head { flex-direction: column; }
  .tt-set-head-actions { justify-content: flex-start; }
  .tt-settings-section { padding: 14px; }
  .tt-settings-sheet-body { padding: 16px; }
}
@media (max-width: 640px) {
  .tt-topbar { padding: 0 12px; gap: 7px; }
  .tt-top-icon { padding: 0; }
  .tt-agent-scroll { padding: 14px 14px 4px; }
  .tt-composer-dock { padding: 6px 14px 10px; }
  .tt-thread { gap: 14px; }
  .tt-user-msg { max-width: 92%; }
  .tt-goal { padding: 14px 15px 15px 17px; }
  .tt-goal-title { font-size: 19px; }
  .tt-goal-body { font-size: 12px; }
  .tt-proc-row { font-size: 12px; }
  .tt-proc-detail { font-size: 11px; }
  .tt-detail-head { padding: 16px 15px 13px; }
  .tt-detail-body { padding: 15px; }
  .tt-detail-title { font-size: 20px; }
  .tt-detail.is-title-small .tt-detail-title { font-size: 18px; }
  .tt-detail.is-title-medium .tt-detail-title { font-size: 21px; }
  .tt-detail.is-title-large .tt-detail-title { font-size: 24px; }
  .tt-detail-abstract { font-size: 13.5px; }
  .tt-detail-cover img { max-height: 190px; }
  .tt-article-body p { font-size: 13.5px; }
  .tt-article-body.is-medium .tt-article-figure { max-width: 92%; }
  .tt-article-body.is-small .tt-article-figure { max-width: 78%; }
  .tt-news-head { padding: 10px 12px 8px 14px; }
  .tt-news-source { display: none; }
  .tt-news-banner { margin: 8px 8px 0; padding: 9px 10px; }
  .tt-news-scroll { padding: 6px 7px 12px; }
  .tt-news-card { padding: 10px 8px 10px 5px; }
  .tt-news-card-title { font-size: 13.5px; }
  .tt-news-thumb { width: 64px; height: 46px; }
  .tt-news-card.thumb-large .tt-news-thumb { width: 84px; height: 58px; }
  .tt-news-card.thumb-small .tt-news-thumb { width: 52px; height: 38px; }
  .tt-skeleton-thumb { width: 64px; height: 46px; }
  .tt-modal-layer { padding: 12px; }
  .tt-modal-head { padding: 16px 16px 12px; }
  .tt-modal-body { padding: 15px 16px 17px; }
  .tt-quick-chip { height: 27px; padding: 0 8px; font-size: 11px; }
  .tt-set-row { gap: 10px; }
  .tt-set-select { min-width: 118px; }
  .tt-set-reset-row { flex-direction: column; align-items: flex-start; }
  .tt-lightbox { padding: 16px; }
  .tt-comments-body { padding: 0 14px 16px; }
  .tt-comment-content { font-size: 12.5px; }
}

@media (prefers-reduced-motion: reduce) {
  .tt-root *, .tt-root *::before, .tt-root *::after,
  .tt-settings-section *, .tt-settings-section *::before, .tt-settings-section *::after {
    animation-duration: .001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .001ms !important;
    scroll-behavior: auto !important;
  }
}
`;
