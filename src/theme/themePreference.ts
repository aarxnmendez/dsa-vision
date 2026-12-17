export type AppTheme = "light" | "dark";

export const THEME_PREFERENCE_KEY = "dsavision-theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";

/** Browser-chrome color per theme (matches --color-background). */
const THEME_COLOR: Record<AppTheme, string> = {
  light: "#fbf7f0",
  dark: "#151821",
};

export function getStoredTheme(): AppTheme | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const stored = window.localStorage.getItem(THEME_PREFERENCE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

export function getSystemTheme(): AppTheme {
  if (typeof window === "undefined" || !window.matchMedia) {
    return "light";
  }

  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

export function getActiveTheme(): AppTheme {
  if (typeof document === "undefined") {
    return "light";
  }

  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function applyTheme(theme: AppTheme): void {
  const root = document.documentElement;
  // Switch every color at once: pause transitions for the frame the theme changes in.
  root.classList.add("theme-switching");
  root.dataset.theme = theme;
  window.requestAnimationFrame(() =>
    window.requestAnimationFrame(() => root.classList.remove("theme-switching")),
  );
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLOR[theme]);
}

export function storeTheme(theme: AppTheme): void {
  try {
    window.localStorage.setItem(THEME_PREFERENCE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
}

export function subscribeToSystemTheme(onChange: (theme: AppTheme) => void) {
  if (typeof window === "undefined" || !window.matchMedia) {
    return () => {};
  }

  const query = window.matchMedia(DARK_QUERY);
  const listener = (event: MediaQueryListEvent) =>
    onChange(event.matches ? "dark" : "light");
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}
