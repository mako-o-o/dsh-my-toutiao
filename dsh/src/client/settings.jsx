import { React } from './react.js';
import { Icon } from './icons.jsx';
import { formatTemplate, getCopy } from './copy.js';
import { PluginStyles, useStoreState } from './common.jsx';
import { CONTENT_TYPES, REFRESH_INTERVALS } from './store.js';

const ENTRY_OPTIONS = [
  {
    id: 'sidebar',
    titleKey: 'settingsEntrySidebar',
    descKey: 'settingsEntrySidebarDesc',
    icon: 'menu',
  },
  {
    id: 'settings',
    titleKey: 'settingsEntrySettings',
    descKey: 'settingsEntrySettingsDesc',
    icon: 'gear',
  },
  {
    id: 'both',
    titleKey: 'settingsEntryBoth',
    descKey: 'settingsEntryBothDesc',
    icon: 'both',
    isDefault: true,
  },
];

const LIST_IMAGE_OPTIONS = [
  { id: 'large', labelKey: 'settingsImageLarge' },
  { id: 'medium', labelKey: 'settingsImageMedium' },
  { id: 'small', labelKey: 'settingsImageSmall' },
  { id: 'hidden', labelKey: 'settingsImageHidden' },
];

const ARTICLE_IMAGE_DISPLAY_OPTIONS = [
  { id: 'visible', labelKey: 'settingsArticleImageVisible' },
  { id: 'collapsed', labelKey: 'settingsArticleImageCollapsed' },
  { id: 'hidden', labelKey: 'settingsArticleImageHidden' },
];

const ARTICLE_IMAGE_SIZE_OPTIONS = [
  { id: 'large', labelKey: 'settingsImageLarge' },
  { id: 'medium', labelKey: 'settingsImageMedium' },
  { id: 'small', labelKey: 'settingsImageSmall' },
];

const FONT_SIZE_OPTIONS = [
  { id: 'small', labelKey: 'settingsFontSmall' },
  { id: 'medium', labelKey: 'settingsFontMedium' },
  { id: 'large', labelKey: 'settingsFontLarge' },
];

const CONTENT_TYPE_OPTIONS = [
  { id: 'text', titleKey: 'settingsContentText', hintKey: 'settingsContentTextHint', icon: 'news' },
  { id: 'image', titleKey: 'settingsContentImage', hintKey: 'settingsContentImageHint', icon: 'image' },
  { id: 'video', titleKey: 'settingsContentVideo', hintKey: 'settingsContentVideoHint', icon: 'play' },
];

function SelectRow({ label, hint, value, options, onChange, c, disabled = false }) {
  return (
    <div className="tt-set-row">
      <div className="tt-set-row-text">
        <span className="tt-set-row-label">{label}</span>
        <span className="tt-set-row-sub">{hint}</span>
      </div>
      <select
        className="tt-set-select"
        aria-label={label}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label ?? c[option.labelKey]}
          </option>
        ))}
      </select>
    </div>
  );
}

function ToggleRow({ label, hint, checked, onChange, c }) {
  return (
    <div className="tt-set-row">
      <div className="tt-set-row-text">
        <span className="tt-set-row-label">{label}</span>
        <span className="tt-set-row-sub">{hint}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={`tt-set-switch${checked ? ' is-on' : ''}`}
        onClick={() => onChange(!checked)}
      />
    </div>
  );
}

function CheckRow({ label, hint, icon, checked, onChange }) {
  return (
    <label className="tt-set-check-row">
      <input
        type="checkbox"
        className="tt-set-check"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="tt-set-check-icon" aria-hidden="true"><Icon name={icon} size={14} /></span>
      <span className="tt-set-row-text">
        <span className="tt-set-row-label">{label}</span>
        <span className="tt-set-row-sub">{hint}</span>
      </span>
    </label>
  );
}

export function SettingsContent({ store, variant = 'section', onClose }) {
  const state = useStoreState(store);
  const c = getCopy(state.lang);
  const prefs = state.prefs;
  const openWorkspace = () => {
    store.setSettingsOpen(false);
    if (variant === 'section' && typeof onClose === 'function') {
      try {
        onClose();
      } catch {
        /* the settings shell may already be closing */
      }
      setTimeout(() => store.openWorkspace(), 0);
    } else {
      store.openWorkspace();
    }
  };
  const secondsLabel = (seconds) => formatTemplate(c.settingsSeconds, { n: seconds });
  return (
    <div className="tt-settings-page">
      <div className="tt-set-head">
        <div>
          <h2 className="tt-set-page-title">{c.settingsTitle}</h2>
          <p className="tt-set-page-desc">{c.settingsDesc}</p>
        </div>
        <div className="tt-set-head-actions">
          <span className="tt-set-saved">
            <Icon name="check" size={12} />
            {c.settingsAutoSave}
          </span>
          <button type="button" className="tt-set-open" onClick={openWorkspace}>
            <Icon name="external" size={14} />
            {c.settingsOpenWorkspace}
          </button>
          {variant === 'sheet' ? (
            <button
              type="button"
              className="tt-icon-btn"
              aria-label={c.accountCloseAria}
              title={c.accountCloseAria}
              onClick={() => store.setSettingsOpen(false)}
            >
              <Icon name="close" size={16} />
            </button>
          ) : null}
        </div>
      </div>

      <section className="tt-set-section" aria-labelledby="tt-entry-title">
        <h3 className="tt-set-section-title" id="tt-entry-title">
          {c.settingsEntryTitle}
          <span className="tt-set-sub">{c.settingsEntryImmediate}</span>
        </h3>
        <div className="tt-entry-grid" role="radiogroup" aria-label={c.settingsEntryTitle}>
          {ENTRY_OPTIONS.map((option) => {
            const selected = prefs.entryPlacement === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`tt-choice${selected ? ' is-selected' : ''}`}
                onClick={() => store.setPrefs({ entryPlacement: option.id })}
              >
                <span className="tt-choice-title">
                  <Icon name={option.icon} size={14} />
                  {c[option.titleKey]}
                  {option.isDefault ? <span className="tt-choice-default">{c.settingsEntryDefault}</span> : null}
                </span>
                <span className="tt-choice-desc">{c[option.descKey]}</span>
                <span className="tt-choice-radio" aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <p className="tt-set-hint">{c.settingsEntryHint}</p>
      </section>

      <section className="tt-set-section" aria-labelledby="tt-images-title">
        <h3 className="tt-set-section-title" id="tt-images-title">{c.settingsImagesTitle}</h3>
        <div className="tt-set-card">
          <SelectRow
            label={c.settingsListImageTitle}
            hint={c.settingsListImageHint}
            value={prefs.listImageSize}
            options={LIST_IMAGE_OPTIONS}
            onChange={(value) => store.setPrefs({ listImageSize: value })}
            c={c}
          />
          <SelectRow
            label={c.settingsArticleImageTitle}
            hint={c.settingsArticleImageHint}
            value={prefs.articleImageDisplay}
            options={ARTICLE_IMAGE_DISPLAY_OPTIONS}
            onChange={(value) => store.setPrefs({ articleImageDisplay: value })}
            c={c}
          />
          <SelectRow
            label={c.settingsArticleImageSizeTitle}
            hint={c.settingsArticleImageSizeHint}
            value={prefs.articleImageSize}
            options={ARTICLE_IMAGE_SIZE_OPTIONS}
            onChange={(value) => store.setPrefs({ articleImageSize: value })}
            c={c}
            disabled={prefs.articleImageDisplay === 'hidden'}
          />
          <ToggleRow
            label={c.settingsDetailCoverTitle}
            hint={c.settingsDetailCoverHint}
            checked={prefs.showDetailCover}
            onChange={(checked) => store.setPrefs({ showDetailCover: checked })}
            c={c}
          />
          <ToggleRow
            label={c.settingsShowAbstractTitle}
            hint={c.settingsShowAbstractHint}
            checked={prefs.showAbstract}
            onChange={(checked) => store.setPrefs({ showAbstract: checked })}
            c={c}
          />
        </div>
      </section>

      <section className="tt-set-section" aria-labelledby="tt-reading-title">
        <h3 className="tt-set-section-title" id="tt-reading-title">{c.settingsReadingTitle}</h3>
        <div className="tt-set-card">
          <SelectRow
            label={c.settingsTitleSizeTitle}
            hint={c.settingsTitleSizeHint}
            value={prefs.titleSize}
            options={FONT_SIZE_OPTIONS}
            onChange={(value) => store.setPrefs({ titleSize: value })}
            c={c}
          />
          <SelectRow
            label={c.settingsBodySizeTitle}
            hint={c.settingsBodySizeHint}
            value={prefs.bodySize}
            options={FONT_SIZE_OPTIONS}
            onChange={(value) => store.setPrefs({ bodySize: value })}
            c={c}
          />
        </div>
      </section>

      <section className="tt-set-section" aria-labelledby="tt-content-title">
        <h3 className="tt-set-section-title" id="tt-content-title">{c.settingsContentTitle}</h3>
        <div className="tt-set-card">
          {CONTENT_TYPE_OPTIONS.map((option) => {
            const checked = prefs.contentTypes.includes(option.id);
            return (
              <CheckRow
                key={option.id}
                label={c[option.titleKey]}
                hint={c[option.hintKey]}
                icon={option.icon}
                checked={checked}
                onChange={(nextChecked) => {
                  const next = nextChecked
                    ? CONTENT_TYPES.filter((type) => type === option.id || prefs.contentTypes.includes(type))
                    : prefs.contentTypes.filter((type) => type !== option.id);
                  store.setPrefs({ contentTypes: next });
                }}
              />
            );
          })}
        </div>
        <p className="tt-set-hint">{c.settingsContentHint}</p>
      </section>

      <section className="tt-set-section" aria-labelledby="tt-refresh-title">
        <h3 className="tt-set-section-title" id="tt-refresh-title">{c.settingsRefreshTitle}</h3>
        <div className="tt-set-card">
          <ToggleRow
            label={c.settingsAutoRefreshTitle}
            hint={c.settingsAutoRefreshHint}
            checked={prefs.autoRefresh}
            onChange={(checked) => store.setPrefs({ autoRefresh: checked })}
            c={c}
          />
          <SelectRow
            label={c.settingsRefreshIntervalTitle}
            hint={c.settingsRefreshIntervalHint}
            value={String(prefs.refreshInterval)}
            options={REFRESH_INTERVALS.map((seconds) => ({
              id: String(seconds),
              label: secondsLabel(seconds),
            }))}
            onChange={(value) => store.setPrefs({ refreshInterval: Number(value) })}
            c={c}
            disabled={!prefs.autoRefresh}
          />
        </div>
      </section>

      <section className="tt-set-section" aria-labelledby="tt-reset-title">
        <h3 className="tt-set-section-title" id="tt-reset-title">{c.settingsResetTitle}</h3>
        <div className="tt-set-reset-row">
          <p className="tt-set-hint">{c.settingsResetHint}</p>
          <button type="button" className="tt-ghost-btn" onClick={() => store.resetPrefs()}>
            <Icon name="refresh" size={13} />
            <span>{c.settingsReset}</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export function TTSettingsSection({ store, slotProps }) {
  const state = useStoreState(store);
  const c = getCopy(state.lang);
  return (
    <div className="tt-settings-section" aria-label={c.settingsTitle}>
      <PluginStyles />
      <div className="tt-settings-section-inner">
        <SettingsContent store={store} variant="section" onClose={slotProps?.close} />
      </div>
    </div>
  );
}

export function SettingsSheet({ store }) {
  const state = useStoreState(store);
  const c = getCopy(state.lang);
  React.useEffect(() => {
    if (!state.settingsOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        store.setSettingsOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [state.settingsOpen, store]);
  if (!state.settingsOpen) return null;
  return (
    <div
      className="tt-modal-layer tt-settings-layer"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) store.setSettingsOpen(false);
      }}
    >
      <div
        className="tt-modal tt-settings-modal"
        role="dialog"
        aria-modal="true"
        aria-label={c.settingsTitle}
      >
        <div className="tt-settings-sheet-body">
          <PluginStyles />
          <SettingsContent store={store} variant="sheet" onClose={() => store.setSettingsOpen(false)} />
        </div>
      </div>
    </div>
  );
}
