export type Theme = 'light' | 'dark';

/** Matches --bg in globals.css. */
export const THEME_COLORS: Record<Theme, string> = { light: '#F6F6F4', dark: '#0E0E10' };

const STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

/**
 * Runs inline in <head>, before first paint, so the theme doesn't flash.
 * Same rules as getPreferredTheme: a saved choice wins, otherwise follow the OS.
 */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem('${STORAGE_KEY}')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('${DARK_QUERY}').matches?'dark':'light';document.documentElement.dataset.theme=t})()`;

function getSavedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

function getPreferredTheme(): Theme {
  return getSavedTheme() ?? (window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light');
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', THEME_COLORS[theme]));
}

/** Applies the preferred theme and keeps following the OS until the visitor picks one. */
export function syncTheme() {
  const query = window.matchMedia(DARK_QUERY);
  const update = () => applyTheme(getPreferredTheme());

  update();
  query.addEventListener('change', update);
  return () => query.removeEventListener('change', update);
}

export function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage is blocked: the choice lasts for this visit only.
  }
}
