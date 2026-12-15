// Light/dark theme stored on <html data-theme>. An inline script in
// RootDocument applies the saved or system choice before first paint.
export type Theme = "light" | "dark";

export const THEME_KEY = "theme";
export const THEME_EVENT = "portfolio:theme";

export const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be blocked (private mode); the theme still applies.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export const toggleTheme = () => {
  const next: Theme = getTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
};
