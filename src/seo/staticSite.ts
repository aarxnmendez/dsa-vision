import { SUPPORTED_LOCALES, type AppLocale } from "../i18n/localePreference";
import { localizePath } from "../i18n/localeRoutes";
import { en } from "../i18n/locales/en";
import { es } from "../i18n/locales/es";
import { getLessonTheory, type TheorySection } from "./lessonTheory";
import {
  getLessonIndex,
  getPageSeo,
  previewImagePath,
  PUBLISHED_PATHS,
  type PageSeo,
} from "./pageSeo";

/**
 * Builds the static files of the site from the app's `index.html`: one page per
 * address and language, the 404 page, the sitemap and llms.txt. Runs at build time.
 */

const RESOURCES = { en, es } as const;
const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
const ROOT = '<div id="root"></div>';
/** Readable by crawlers and screen readers, invisible on screen until the app replaces it. */
const VISUALLY_HIDDEN =
  "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0";

export interface StaticFile {
  /** Path inside the build folder, without a leading slash. */
  fileName: string;
  content: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function headTags(page: PageSeo): string {
  const meta = (key: "name" | "property", id: string, content: string) =>
    `<meta ${key}="${id}" content="${escapeHtml(content)}" />`;
  const link = (attributes: string, href: string) =>
    `<link ${attributes} href="${escapeHtml(href)}" />`;
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    meta("name", "description", page.description),
    meta("name", "robots", page.robots),
  ];

  if (page.path !== null) {
    tags.push(link('rel="canonical"', page.url));
    for (const alternate of page.alternates) {
      tags.push(link(`rel="alternate" hreflang="${alternate.hreflang}"`, alternate.href));
    }
  }

  tags.push(
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", "DSAVision"),
    meta("property", "og:url", page.url),
    meta("property", "og:title", page.title),
    meta("property", "og:description", page.description),
    meta("property", "og:image", page.imageUrl),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", page.imageAlt),
    meta("property", "og:locale", page.ogLocale),
    meta("property", "og:locale:alternate", page.ogLocaleAlternate),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:url", page.url),
    meta("name", "twitter:title", page.title),
    meta("name", "twitter:description", page.description),
    meta("name", "twitter:image", page.imageUrl),
  );

  if (page.jsonLd) {
    // `<` is escaped so no text in the data can close the script early.
    const json = JSON.stringify(page.jsonLd).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }

  return tags.join("\n    ");
}

function theorySection({ heading, paragraphs = [], items = [], rows = [] }: TheorySection): string {
  const list = items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const table = rows
    .map(
      (row) =>
        `<tr><th scope="row">${escapeHtml(row.label)}</th><td>${escapeHtml(row.value)}</td></tr>`,
    )
    .join("");

  return (
    `<section><h2>${escapeHtml(heading)}</h2>` +
    paragraphs.map((text) => `<p>${escapeHtml(text)}</p>`).join("") +
    (list && `<ul>${list}</ul>`) +
    (table && `<table><tbody>${table}</tbody></table>`) +
    `</section>`
  );
}

/** The page's heading, introduction, theory and links to every lesson, before the app starts. */
function fallbackContent(page: PageSeo): string {
  const { seo } = RESOURCES[page.locale];
  const otherLocale: AppLocale = page.locale === "en" ? "es" : "en";
  const paragraphs = [page.summary, page.description]
    .filter((text, index, all) => all.indexOf(text) === index)
    .map((text) => `<p>${escapeHtml(text)}</p>`)
    .join("");
  const theory =
    page.path === null
      ? ""
      : getLessonTheory(page.path, page.locale).map(theorySection).join("");
  const groups = getLessonIndex(page.locale)
    .map(
      (group) =>
        `<li>${escapeHtml(group.title)}<ul>${group.lessons
          .map(
            (lesson) =>
              `<li><a href="${escapeHtml(lesson.path)}">${escapeHtml(lesson.title)}</a></li>`,
          )
          .join("")}</ul></li>`,
    )
    .join("");
  const otherLanguage =
    page.path === null
      ? ""
      : `<p><a href="${escapeHtml(localizePath(page.path, otherLocale))}" hreflang="${otherLocale}" lang="${otherLocale}">${escapeHtml(seo.fallback.otherLanguage)}</a></p>`;

  return (
    `<div style="${VISUALLY_HIDDEN}">` +
    `<main><h1>${escapeHtml(page.heading)}</h1>${paragraphs}${theory}</main>` +
    `<nav aria-label="${escapeHtml(seo.fallback.lessonsHeading)}"><h2>${escapeHtml(seo.fallback.lessonsHeading)}</h2><ul>${groups}</ul></nav>` +
    otherLanguage +
    `</div>`
  );
}

function renderPage(template: string, page: PageSeo): string {
  if (!SEO_BLOCK.test(template) || !template.includes(ROOT)) {
    throw new Error("index.html is missing the seo block or the empty root element.");
  }

  return template
    .replace(/<html lang="[^"]*">/, `<html lang="${page.locale}">`)
    // Replacer functions, so a `$` in any text is never read as a pattern.
    .replace(SEO_BLOCK, () => headTags(page))
    .replace(ROOT, () => `<div id="root">${fallbackContent(page)}</div>`);
}

/** `/` → `index.html`, `/es` → `es.html`, `/es/array` → `es/array.html`. */
function htmlFileName(address: string): string {
  return address === "/" ? "index.html" : `${address.slice(1)}.html`;
}

function sitemap(): string {
  const entries = PUBLISHED_PATHS.flatMap((path) =>
    SUPPORTED_LOCALES.map((locale) => {
      const page = getPageSeo(path, locale);
      const alternates = page.alternates
        .map(
          (alternate) =>
            `\n    <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${escapeHtml(alternate.href)}" />`,
        )
        .join("");
      return `  <url>\n    <loc>${escapeHtml(page.url)}</loc>${alternates}\n  </url>`;
    }),
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}

/** Plain summary of the site for AI tools, following llmstxt.org. */
function llmsText(): string {
  const lines = [
    "# DSAVision",
    "",
    `> ${getPageSeo("/", "en").description}`,
    "",
    "Free interactive lessons. Each one animates the algorithm one step at a time, explains every step and highlights the line of code being executed. Readers can also use their own data.",
    "",
  ];

  for (const group of getLessonIndex("en")) {
    lines.push(`## ${group.title}`, "");
    for (const lesson of group.lessons) {
      lines.push(`- [${lesson.title}](${lesson.url}): ${lesson.description}`);
    }
    lines.push("");
  }

  const spanishHome = getPageSeo("/", "es");
  lines.push(
    "## Optional",
    "",
    `- [DSAVision en español](${spanishHome.url}): ${spanishHome.description}`,
    ...getLessonIndex("es").flatMap((group) =>
      group.lessons.map((lesson) => `- [${lesson.title}](${lesson.url})`),
    ),
    "",
  );

  return lines.join("\n");
}

/** Every image the pages' link previews point at, as paths inside the build folder. */
export function previewImages(): string[] {
  return PUBLISHED_PATHS.flatMap((path) =>
    SUPPORTED_LOCALES.map((locale) => previewImagePath(path, locale).slice(1)),
  );
}

export function buildStaticSite(template: string): StaticFile[] {
  const pages = PUBLISHED_PATHS.flatMap((path) =>
    SUPPORTED_LOCALES.map((locale) => ({
      fileName: htmlFileName(localizePath(path, locale)),
      content: renderPage(template, getPageSeo(path, locale)),
    })),
  );

  return [
    ...pages,
    { fileName: "404.html", content: renderPage(template, getPageSeo("/404", "en")) },
    { fileName: "sitemap.xml", content: sitemap() },
    { fileName: "llms.txt", content: llmsText() },
  ];
}
