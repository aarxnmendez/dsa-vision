import {
  DEFAULT_LOCALE,
  getBrowserLocale,
  getStoredLocalePreference,
  type AppLocale,
} from "./localePreference";

/** English lives at the root; every other language under its own prefix. */
const LOCALE_PREFIXES: Record<AppLocale, string> = {
  en: "",
  es: "/es",
};

const SPANISH_PREFIX = /^\/es(?=\/|$)/;

export function localeFromPathname(pathname: string): AppLocale {
  return SPANISH_PREFIX.test(pathname) ? "es" : DEFAULT_LOCALE;
}

/** `/es/array` → `/array`, `/es` → `/`. */
export function stripLocalePrefix(pathname: string): string {
  return pathname.replace(SPANISH_PREFIX, "") || "/";
}

/** `/array` → `/es/array`, `/` → `/es`. */
export function localizePath(path: string, locale: AppLocale): string {
  const prefix = LOCALE_PREFIXES[locale];
  if (!prefix) {
    return path;
  }
  return path === "/" ? prefix : `${prefix}${path}`;
}

/** Router basename for a language, so links inside the app keep their prefix. */
export function localeBasename(locale: AppLocale): string {
  return LOCALE_PREFIXES[locale] || "/";
}

/**
 * The address decides the language. Before the first render, a reader who chose
 * a language earlier, or whose browser asks for Spanish, is moved to that version.
 * A Spanish address is never switched to English only because of the browser,
 * so search engines, which do not keep preferences, can read both versions.
 */
export function resolveInitialLocale(): AppLocale {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }

  const { pathname, search, hash } = window.location;
  const addressLocale = localeFromPathname(pathname);
  const preferred =
    getStoredLocalePreference() ??
    (addressLocale === DEFAULT_LOCALE ? getBrowserLocale() : addressLocale);

  if (preferred !== addressLocale) {
    const target = localizePath(stripLocalePrefix(pathname), preferred);
    window.history.replaceState(window.history.state, "", `${target}${search}${hash}`);
  }

  return preferred;
}
