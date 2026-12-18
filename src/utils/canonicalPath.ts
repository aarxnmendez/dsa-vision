import { APP_ROUTES } from "../constants/routes";

const KNOWN_PATHS: ReadonlySet<string> = new Set(Object.values(APP_ROUTES));

/**
 * The address a page is published under, without the language prefix. Trailing
 * slashes, capitals and `/index.html` all lead to the same page, so they share one URL.
 */
export function canonicalPath(pathname: string): string {
  const trimmed =
    pathname
      .replace(/\/{2,}/g, "/")
      .replace(/\/index\.html$/i, "")
      .replace(/\/$/, "") || "/";
  const lowercased = trimmed.toLowerCase();

  return KNOWN_PATHS.has(lowercased) ? lowercased : trimmed;
}
