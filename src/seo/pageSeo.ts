import { APP_ROUTES, type AppRoute } from "../constants/routes";
import { BIG_O_LESSON_ID, COURSE_MODULES } from "../data/course";
import { SUPPORTED_LOCALES, type AppLocale } from "../i18n/localePreference";
import { localizePath } from "../i18n/localeRoutes";
import { en } from "../i18n/locales/en";
import { es } from "../i18n/locales/es";

/**
 * Everything search engines and link previews read about a page, in one place.
 * The app applies it while it runs and the build writes it into each static page,
 * so both always say the same thing.
 */

const RESOURCES = { en, es } as const;

type PageKey = keyof typeof en.seo.pages;
type LessonPageKey = Exclude<PageKey, "bigO" | "cheatSheet">;

const PAGE_KEYS: Record<Exclude<AppRoute, typeof APP_ROUTES.catalog>, PageKey> = {
  [APP_ROUTES.array]: "array",
  [APP_ROUTES.linkedList]: "linkedList",
  [APP_ROUTES.stack]: "stack",
  [APP_ROUTES.queue]: "queue",
  [APP_ROUTES.graph]: "graph",
  [APP_ROUTES.bfs]: "bfs",
  [APP_ROUTES.dfs]: "dfs",
  [APP_ROUTES.topologicalSort]: "topologicalSort",
  [APP_ROUTES.kruskal]: "kruskal",
  [APP_ROUTES.prim]: "prim",
  [APP_ROUTES.dijkstra]: "dijkstra",
  [APP_ROUTES.binarySearch]: "binarySearch",
  [APP_ROUTES.sequentialSearch]: "sequentialSearch",
  [APP_ROUTES.selectionSort]: "selectionSort",
  [APP_ROUTES.insertionSort]: "insertionSort",
  [APP_ROUTES.mergeSort]: "mergeSort",
  [APP_ROUTES.quickSort]: "quickSort",
  [APP_ROUTES.hashTable]: "hashTable",
  [APP_ROUTES.openAddressing]: "openAddressing",
  [APP_ROUTES.set]: "set",
  [APP_ROUTES.binarySearchTree]: "binarySearchTree",
  [APP_ROUTES.treeTraversals]: "treeTraversals",
  [APP_ROUTES.avlTree]: "avlTree",
  [APP_ROUTES.heap]: "heap",
  [APP_ROUTES.heapSort]: "heapSort",
  [APP_ROUTES.activitySelection]: "activitySelection",
  [APP_ROUTES.fibonacci]: "fibonacci",
  [APP_ROUTES.coinChange]: "coinChange",
  [APP_ROUTES.knapsack]: "knapsack",
  [APP_ROUTES.longestCommonSubsequence]: "lcs",
  [APP_ROUTES.bigONotation]: "bigO",
  [APP_ROUTES.cheatSheet]: "cheatSheet",
};

/** Key of a lesson's texts, or null for the pages with texts of their own. */
export function lessonPageKey(path: AppRoute): LessonPageKey | null {
  if (path === APP_ROUTES.catalog) {
    return null;
  }
  const key = PAGE_KEYS[path];
  return key === "bigO" || key === "cheatSheet" ? null : key;
}

/** Every published page, home first and then in the order of the route. */
export const PUBLISHED_PATHS: readonly AppRoute[] = [
  APP_ROUTES.catalog,
  ...COURSE_MODULES.flatMap((module) => module.lessons.map((lesson) => lesson.route)),
  APP_ROUTES.cheatSheet,
];

const OG_LOCALES: Record<AppLocale, string> = { en: "en_US", es: "es_ES" };
/** The site's cover, made by scripts/generate-og-image.mjs. */
const COVER_IMAGE = "/og-image.png";

export interface PageAlternate {
  hreflang: string;
  href: string;
}

export interface PageSeo {
  locale: AppLocale;
  /** Published path without language prefix, or null when the page does not exist. */
  path: AppRoute | null;
  title: string;
  description: string;
  /** The page's own heading and introduction, as the app shows them. */
  heading: string;
  summary: string;
  url: string;
  alternates: PageAlternate[];
  robots: string;
  ogLocale: string;
  ogLocaleAlternate: string;
  imageUrl: string;
  imageAlt: string;
  jsonLd: Record<string, unknown> | null;
}

export interface LessonLink {
  title: string;
  description: string;
  path: string;
  url: string;
}

export interface LessonGroup {
  title: string;
  lessons: LessonLink[];
}

/** Meta text is read by machines: plain spaces, no line-keeping characters. */
export function plain(text: string): string {
  return text.replace(/\u00a0/g, " ");
}

function absoluteUrl(path: string, locale: AppLocale): string {
  const localized = localizePath(path, locale);
  return `${en.seo.siteUrl}${localized === "/" ? "/" : localized}`;
}

function isPublishedPath(path: string): path is AppRoute {
  return (PUBLISHED_PATHS as readonly string[]).includes(path);
}

/**
 * Where the image a link preview shows lives, inside `public`: the cover for the English
 * home, and a picture of the page in its language for the rest, made by
 * scripts/generate-previews.mjs.
 */
export function previewImagePath(path: AppRoute, locale: AppLocale): string {
  if (path === APP_ROUTES.catalog) {
    return locale === "en" ? COVER_IMAGE : `/og/${locale}/home.png`;
  }
  return `/og/${locale}${path}.png`;
}

function lessonTitle(lessonId: string, locale: AppLocale): string {
  const resources = RESOURCES[locale];
  if (lessonId === BIG_O_LESSON_ID) {
    return resources.common.course.bigOLesson;
  }
  return resources.catalog.algorithms[lessonId as keyof typeof resources.catalog.algorithms]
    .title;
}

function headingAndSummary(path: AppRoute, locale: AppLocale): [string, string] {
  const resources = RESOURCES[locale];

  if (path === APP_ROUTES.catalog) {
    const { titleStart, titleHighlight, subtitle } = resources.catalog.home;
    return [`${titleStart} ${titleHighlight}`, subtitle];
  }
  if (path === APP_ROUTES.cheatSheet) {
    return [resources.catalog.cheatSheet.title, resources.catalog.cheatSheet.subtitle];
  }
  if (path === APP_ROUTES.bigONotation) {
    return [resources.bigO.title, resources.bigO.description];
  }

  const page = resources.pages[PAGE_KEYS[path] as LessonPageKey];
  return [page.title, page.description];
}

function structuredData(
  path: AppRoute,
  locale: AppLocale,
  heading: string,
  description: string,
  url: string,
): Record<string, unknown> {
  const website = {
    "@type": "WebSite",
    "@id": `${en.seo.siteUrl}/#website`,
    name: "DSAVision",
    alternateName: ["DSA Vision", "dsavision.dev"],
    url: `${en.seo.siteUrl}/`,
    inLanguage: [...SUPPORTED_LOCALES],
  };

  if (path === APP_ROUTES.catalog) {
    return { "@context": "https://schema.org", "@graph": [website] };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      {
        "@type": "LearningResource",
        name: heading,
        description,
        url,
        inLanguage: locale,
        isAccessibleForFree: true,
        isPartOf: { "@id": website["@id"] },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "DSAVision",
            item: absoluteUrl(APP_ROUTES.catalog, locale),
          },
          { "@type": "ListItem", position: 2, name: heading, item: url },
        ],
      },
    ],
  };
}

export function getPageSeo(path: string, locale: AppLocale): PageSeo {
  const { seo } = RESOURCES[locale];
  const otherLocale = SUPPORTED_LOCALES.find((candidate) => candidate !== locale)!;
  const shared = {
    locale,
    ogLocale: OG_LOCALES[locale],
    ogLocaleAlternate: OG_LOCALES[otherLocale],
    imageUrl: `${seo.siteUrl}${COVER_IMAGE}`,
    imageAlt: seo.previewImage.homeAlt,
  };

  if (!isPublishedPath(path)) {
    return {
      ...shared,
      path: null,
      title: `${seo.notFound.title}${seo.titleSuffix}`,
      description: seo.notFound.description,
      heading: seo.notFound.title,
      summary: seo.notFound.description,
      url: absoluteUrl(path, locale),
      alternates: [],
      robots: "noindex",
      jsonLd: null,
    };
  }

  const { title, description } =
    path === APP_ROUTES.catalog
      ? seo.home
      : {
          title: `${seo.pages[PAGE_KEYS[path]].title}${seo.titleSuffix}`,
          description: seo.pages[PAGE_KEYS[path]].description,
        };
  const [heading, summary] = headingAndSummary(path, locale).map(plain);
  const url = absoluteUrl(path, locale);

  return {
    ...shared,
    imageUrl: `${seo.siteUrl}${previewImagePath(path, locale)}`,
    imageAlt:
      path === APP_ROUTES.catalog
        ? seo.previewImage.homeAlt
        : seo.previewImage.lessonAlt.replace("{lesson}", heading),
    path,
    title: plain(title),
    description: plain(description),
    heading,
    summary,
    url,
    alternates: [
      ...SUPPORTED_LOCALES.map((alternate) => ({
        hreflang: alternate,
        href: absoluteUrl(path, alternate),
      })),
      { hreflang: "x-default", href: absoluteUrl(path, "en") },
    ],
    robots: "index, follow",
    jsonLd: structuredData(path, locale, heading, plain(description), url),
  };
}

/** The whole route grouped by module, plus the complexity table, for one language. */
export function getLessonIndex(locale: AppLocale): LessonGroup[] {
  const resources = RESOURCES[locale];
  const toLink = (path: AppRoute, title: string): LessonLink => ({
    title: plain(title),
    description: getPageSeo(path, locale).description,
    path: localizePath(path, locale),
    url: absoluteUrl(path, locale),
  });

  return [
    ...COURSE_MODULES.map((module) => ({
      title: resources.common.course.modules[module.id],
      lessons: module.lessons.map((lesson) =>
        toLink(lesson.route, lessonTitle(lesson.id, locale)),
      ),
    })),
    {
      title: resources.catalog.cheatSheet.eyebrow,
      lessons: [toLink(APP_ROUTES.cheatSheet, resources.catalog.home.cheatSheetLink)],
    },
  ];
}
