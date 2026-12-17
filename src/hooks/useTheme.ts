import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  applyTheme,
  getActiveTheme,
  getStoredTheme,
  storeTheme,
  subscribeToSystemTheme,
  type AppTheme,
} from "../theme/themePreference";

const listeners = new Set<() => void>();

function setTheme(theme: AppTheme) {
  applyTheme(theme);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Current theme plus a toggle. index.html applies the initial theme before paint;
 * an explicit choice is stored, otherwise the site follows the system setting live.
 */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getActiveTheme, () => "light" as AppTheme);

  useEffect(
    () =>
      subscribeToSystemTheme((systemTheme) => {
        if (getStoredTheme() === null) {
          setTheme(systemTheme);
        }
      }),
    [],
  );

  const toggleTheme = useCallback(() => {
    const next: AppTheme = getActiveTheme() === "dark" ? "light" : "dark";
    storeTheme(next);
    setTheme(next);
  }, []);

  return { theme, toggleTheme };
}
