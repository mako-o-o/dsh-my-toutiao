import { React } from './react.js';

/** Inline 24×24 line icons; colour follows currentColor. */
export function Icon({ name, size = 16, className, ...rest }) {
  const base = {
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: 'false',
    className,
    ...rest,
  };
  switch (name) {
    case 'news':
      return (
        <svg {...base}>
          <path d="M4.5 5.2h11.8a2 2 0 0 1 2 2v11.6H6.5a2 2 0 0 1-2-2z" />
          <path d="M18.3 9.2h1.2a1.5 1.5 0 0 1 1.5 1.5v6.6a1.5 1.5 0 0 1-1.5 1.5" />
          <path d="M7.8 8.8h6.8M7.8 12h6.8M7.8 15.2h4.2" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg {...base}>
          <path d="M11 3.5l1.55 4.2 4.2 1.55-4.2 1.55L11 15l-1.55-4.2-4.2-1.55 4.2-1.55z" />
          <path d="M18 13.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8zM5.5 16l.55 1.45 1.45.55-1.45.55L5.5 20l-.55-1.45L3.5 18l1.45-.55z" />
        </svg>
      );
    case 'refresh':
      return <svg {...base}><path d="M20 12a8 8 0 1 1-2.3-5.7" /><path d="M20 4.5v5h-5" /></svg>;
    case 'gear':
      return (
        <svg {...base}>
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'menu':
      return <svg {...base}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
    case 'image':
      return (
        <svg {...base}>
          <rect x="3" y="5" width="18" height="14" rx="2.8" />
          <circle cx="8.4" cy="10" r="1.35" />
          <path d="M4.3 17l5-4 3.7 2.8 3-2 4 3" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...base}>
          <path d="M4 7h16M9 7V5.2A1.7 1.7 0 0 1 10.7 3.5h2.6A1.7 1.7 0 0 1 15 5.2V7M6.5 7l1 11.8a2 2 0 0 0 2 1.8h5a2 2 0 0 0 2-1.8L17.5 7M10 11v5M14 11v5" />
        </svg>
      );
    case 'both':
      return (
        <svg {...base}>
          <rect x="3.5" y="4" width="7.5" height="16" rx="2" />
          <rect x="14" y="4" width="6.5" height="7" rx="2" />
          <rect x="14" y="14" width="6.5" height="6" rx="2" />
        </svg>
      );
    case 'stream':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="2.1" />
          <path d="M7.9 7.9a5.8 5.8 0 0 0 0 8.2M16.1 7.9a5.8 5.8 0 0 1 0 8.2M5 5a9.8 9.8 0 0 0 0 14M19 5a9.8 9.8 0 0 1 0 14" />
        </svg>
      );
    case 'user':
      return (
        <svg {...base}>
          <circle cx="12" cy="8.2" r="3.7" />
          <path d="M4.8 20c.7-3.4 3.4-5.4 7.2-5.4s6.5 2 7.2 5.4" />
        </svg>
      );
    case 'login':
      return (
        <svg {...base}>
          <path d="M13 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H13" />
          <path d="M10 12h10M16.5 8.5L20 12l-3.5 3.5" />
        </svg>
      );
    case 'logout':
      return (
        <svg {...base}>
          <path d="M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10" />
          <path d="M14 12h6M17 8.5L20.5 12 17 15.5" />
        </svg>
      );
    case 'close':
      return <svg {...base}><path d="M6 6l12 12M18 6L6 18" /></svg>;
    case 'arrowUp':
      return <svg {...base}><path d="M12 19V5M6 11l6-6 6 6" /></svg>;
    case 'arrowRight':
      return <svg {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case 'external':
      return <svg {...base}><path d="M14 4.5h5.5V10M19.3 4.7L10.8 13.2M11 7.5H7.2a2 2 0 0 0-2 2v7.3a2 2 0 0 0 2 2h7.3a2 2 0 0 0 2-2V13" /></svg>;
    case 'check':
      return <svg {...base}><path d="M5 12.6l4.5 4.4L19 7.5" /></svg>;
    case 'clock':
      return <svg {...base}><circle cx="12" cy="12" r="8.2" /><path d="M12 7.5v4.8l3.1 1.8" /></svg>;
    case 'message':
      return <svg {...base}><path d="M20 11.5a7.5 7.5 0 0 1-11.1 6.6L4 20l1.7-4.4A7.5 7.5 0 1 1 20 11.5z" /></svg>;
    case 'play':
      return <svg {...base}><path d="M8 5.5l11 6.5-11 6.5z" fill="currentColor" stroke="none" /></svg>;
    case 'stop':
      return <svg {...base}><rect x="7" y="7" width="10" height="10" rx="2.2" /></svg>;
    case 'copy':
      return (
        <svg {...base}>
          <rect x="8" y="8" width="11" height="12" rx="2.4" />
          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
        </svg>
      );
    case 'key':
      return (
        <svg {...base}>
          <circle cx="8.2" cy="15.8" r="4.2" />
          <path d="M11.2 12.8L20 4M16 8l2.6 2.6M13.5 10.5l2 2" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="8.2" />
          <path d="M3.8 12h16.4M12 3.8c2.2 2.3 3.3 5 3.3 8.2s-1.1 5.9-3.3 8.2c-2.2-2.3-3.3-5-3.3-8.2S9.8 6.1 12 3.8z" />
        </svg>
      );
    case 'chevronDown':
      return <svg {...base}><path d="M6 9l6 6 6-6" /></svg>;
    case 'chevronUp':
      return <svg {...base}><path d="M6 15l6-6 6 6" /></svg>;
    case 'alert':
      return <svg {...base}><circle cx="12" cy="12" r="8.2" /><path d="M12 7.5v5.2M12 16.2v.2" /></svg>;
    case 'spark':
      return (
        <svg {...base}>
          <path d="M12 3.5l2.1 6.4 6.4 2.1-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1z" />
        </svg>
      );
    default:
      return <svg {...base}><circle cx="12" cy="12" r="8" /></svg>;
  }
}
