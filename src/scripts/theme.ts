type Theme = 'system' | 'light' | 'dark';

const storageKey = 'orpheonami-theme';
const themes = new Set<Theme>(['system', 'light', 'dark']);
const controls = document.querySelectorAll<HTMLSelectElement>('[data-theme-select]');

function readTheme(): Theme {
  try {
    const value = localStorage.getItem(storageKey);
    return themes.has(value as Theme) ? (value as Theme) : 'system';
  } catch {
    return 'system';
  }
}

function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  controls.forEach((control) => {
    control.value = theme;
  });
}

applyTheme(readTheme());

controls.forEach((control) => {
  control.addEventListener('change', () => {
    const theme = control.value as Theme;
    if (!themes.has(theme)) return;

    applyTheme(theme);
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // The selected theme still applies for this page when storage is unavailable.
    }
  });
});
