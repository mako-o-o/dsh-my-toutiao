import { React, setReact } from './react.js';
import { getCopy, normalizeLang } from './copy.js';
import { Icon } from './icons.jsx';
import { createStore } from './store.js';
import { ToutiaoWorkspace } from './workbench.jsx';
import { TTSettingsSection } from './settings.jsx';

function navIconSize(props) {
  if (typeof props === 'number') return props;
  return typeof props?.size === 'number' ? props.size : 18;
}

function ToutiaoPanelIcon(props = {}) {
  return <Icon name="news" size={navIconSize(props)} style={{ display: 'block' }} />;
}

function SettingsIcon(props = {}) {
  return <Icon name="gear" size={navIconSize(props)} style={{ display: 'block' }} />;
}

function localeIdOf(service) {
  try {
    const snapshot = service?.getSnapshot?.();
    if (typeof snapshot === 'string') return snapshot;
    if (snapshot && typeof snapshot === 'object') {
      for (const key of ['locale', 'language', 'lang', 'current', 'id']) {
        if (typeof snapshot[key] === 'string' && snapshot[key]) return snapshot[key];
      }
    }
  } catch {
    /* locale is optional; fall back to the store default */
  }
  return '';
}

window.__ModuleLoader__.load({
  id: 'dsh-my-toutiao',
  factory(require) {
    setReact(require('react'));
    const inject = ['slots', 'locale'];

    function apply(ctx) {
      const store = createStore();
      store.init();
      const softGet = (name) => {
        try {
          const value = ctx.get?.(name);
          if (value !== undefined) return value;
        } catch {
          /* fall through to a direct property read */
        }
        try {
          return ctx[name];
        } catch {
          return undefined;
        }
      };

      const locale = ctx.locale ?? softGet('locale');
      const applyLocale = () => {
        const id = localeIdOf(locale);
        if (id) store.setLang(normalizeLang(id));
      };
      applyLocale();
      ctx.effect(() => {
        if (!locale || typeof locale.subscribe !== 'function') return undefined;
        const off = locale.subscribe(() => applyLocale());
        applyLocale();
        return () => {
          if (typeof off === 'function') off();
        };
      }, 'dsh-my-toutiao: locale');
      ctx.effect(() => () => store.dispose(), 'dsh-my-toutiao: store');

      const selectWorkspacePanel = () => {
        try {
          softGet('layout')?.selectPanel?.('toutiao');
        } catch {
          /* layout service is optional; the workspace button has no effect if absent */
        }
      };
      store.setOpenWorkspaceAction(selectWorkspacePanel);

      ctx.slots.inject('main', () => ctx.slots.register(
        { name: 'main', key: 'toutiao' },
        () => <ToutiaoWorkspace store={store} />,
      ));

      let sidebarSeatReady = false;
      let sidebarDispose = null;
      let sidebarLang = '';
      const syncSidebarEntry = () => {
        if (!sidebarSeatReady) return;
        const snapshot = store.getState();
        const enabled = snapshot.prefs.entryPlacement === 'sidebar'
          || snapshot.prefs.entryPlacement === 'both';
        if (!enabled) {
          if (sidebarDispose) {
            try { sidebarDispose(); } catch { /* ignore */ }
            sidebarDispose = null;
            sidebarLang = '';
          }
          return;
        }
        if (sidebarDispose && sidebarLang !== snapshot.lang) {
          try { sidebarDispose(); } catch { /* ignore */ }
          sidebarDispose = null;
        }
        if (!sidebarDispose) {
          sidebarDispose = ctx.slots.register({
            name: 'sidebar.panellist',
            id: 'toutiao',
            order: 10000,
            label: () => getCopy(store.getState().lang).navLabel,
          }, ToutiaoPanelIcon);
          sidebarLang = snapshot.lang;
        }
      };
      ctx.slots.inject('sidebar.panellist', () => {
        sidebarSeatReady = true;
        syncSidebarEntry();
        return () => {
          sidebarSeatReady = false;
          if (sidebarDispose) {
            try { sidebarDispose(); } catch { /* ignore */ }
            sidebarDispose = null;
            sidebarLang = '';
          }
        };
      });

      let settingsSeatReady = false;
      let settingsDispose = null;
      let settingsLang = '';
      let settingsIconDispose = null;
      const SettingsSectionHost = (slotProps) => (
        <TTSettingsSection store={store} slotProps={slotProps} />
      );
      const syncSettingsSection = () => {
        if (!settingsSeatReady) return;
        const snapshot = store.getState();
        const enabled = snapshot.prefs.entryPlacement === 'settings'
          || snapshot.prefs.entryPlacement === 'both';
        if (!enabled) {
          if (settingsDispose) {
            try { settingsDispose(); } catch { /* ignore */ }
            settingsDispose = null;
            settingsLang = '';
          }
          if (settingsIconDispose) {
            try { settingsIconDispose(); } catch { /* ignore */ }
            settingsIconDispose = null;
          }
          return;
        }
        if (settingsDispose && settingsLang !== snapshot.lang) {
          try { settingsDispose(); } catch { /* ignore */ }
          settingsDispose = null;
        }
        if (!settingsDispose) {
          settingsDispose = ctx.slots.register({
            name: 'settings.section',
            id: 'toutiao',
            order: 9999,
            label: () => getCopy(store.getState().lang).settingsNavLabel,
          }, SettingsSectionHost);
          settingsLang = snapshot.lang;
        }
        if (!settingsIconDispose) {
          settingsIconDispose = ctx.slots.register({
            name: 'settings.section.icon',
            id: 'toutiao',
            order: 9999,
          }, SettingsIcon);
        }
      };
      ctx.slots.inject('settings.section', () => {
        settingsSeatReady = true;
        syncSettingsSection();
        return () => {
          settingsSeatReady = false;
          if (settingsDispose) {
            try { settingsDispose(); } catch { /* ignore */ }
            settingsDispose = null;
            settingsLang = '';
          }
          if (settingsIconDispose) {
            try { settingsIconDispose(); } catch { /* ignore */ }
            settingsIconDispose = null;
          }
        };
      });

      ctx.effect(() => {
        const off = store.subscribe(() => {
          syncSidebarEntry();
          syncSettingsSection();
        });
        return () => {
          if (typeof off === 'function') off();
        };
      }, 'dsh-my-toutiao: entry placement');
    }

    return { inject, apply };
  },
});
