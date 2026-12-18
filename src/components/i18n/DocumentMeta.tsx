import { useLayoutEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { resolveAppLocale } from "../../i18n/localePreference";
import { getPageSeo } from "../../seo/pageSeo";

function upsertMeta(
  selector: string,
  attributes: Record<string, string>,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement("meta");
    Object.entries(attributes).forEach(([key, value]) => {
      element!.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

/** Sets a link, or removes it when the page should not have one. */
function upsertLink(selector: string, attributes: Record<string, string>, href: string | null) {
  let element = document.head.querySelector<HTMLLinkElement>(selector);

  if (href === null) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement("link");
    Object.entries(attributes).forEach(([key, value]) => {
      element!.setAttribute(key, value);
    });
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

/**
 * Keeps the head in step with the page while the app runs. The build writes the
 * same values into every static page, so crawlers that do not run scripts agree.
 */
export function DocumentMeta() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const locale = resolveAppLocale(i18n.language);

  useLayoutEffect(() => {
    const page = getPageSeo(pathname, locale);
    const isPublished = page.path !== null;

    document.title = page.title;
    document.documentElement.lang = locale;

    upsertMeta('meta[name="description"]', { name: "description" }, page.description);
    // The host answers unknown addresses with this app too, so missing pages say so here.
    upsertMeta('meta[name="robots"]', { name: "robots" }, page.robots);
    upsertMeta('meta[property="og:title"]', { property: "og:title" }, page.title);
    upsertMeta(
      'meta[property="og:description"]',
      { property: "og:description" },
      page.description,
    );
    upsertMeta('meta[property="og:url"]', { property: "og:url" }, page.url);
    upsertMeta('meta[property="og:image"]', { property: "og:image" }, page.imageUrl);
    upsertMeta('meta[property="og:locale"]', { property: "og:locale" }, page.ogLocale);
    upsertMeta(
      'meta[property="og:locale:alternate"]',
      { property: "og:locale:alternate" },
      page.ogLocaleAlternate,
    );
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, page.title);
    upsertMeta(
      'meta[name="twitter:description"]',
      { name: "twitter:description" },
      page.description,
    );
    upsertMeta('meta[name="twitter:url"]', { name: "twitter:url" }, page.url);
    upsertMeta('meta[name="twitter:image"]', { name: "twitter:image" }, page.imageUrl);

    upsertLink(
      'link[rel="canonical"]',
      { rel: "canonical" },
      isPublished ? page.url : null,
    );
    for (const hreflang of ["en", "es", "x-default"]) {
      const alternate = page.alternates.find((item) => item.hreflang === hreflang);
      upsertLink(
        `link[rel="alternate"][hreflang="${hreflang}"]`,
        { rel: "alternate", hreflang },
        alternate?.href ?? null,
      );
    }

    let schema = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]',
    );
    if (!page.jsonLd) {
      schema?.remove();
    } else {
      if (!schema) {
        schema = document.createElement("script");
        schema.type = "application/ld+json";
        document.head.appendChild(schema);
      }
      schema.textContent = JSON.stringify(page.jsonLd);
    }
  }, [locale, pathname]);

  return null;
}
