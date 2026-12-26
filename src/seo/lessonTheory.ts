import { APP_ROUTES, type AppRoute } from "../constants/routes";
import type { AppLocale } from "../i18n/localePreference";
import { en } from "../i18n/locales/en";
import { es } from "../i18n/locales/es";
import { lessonPageKey, plain } from "./pageSeo";

/**
 * The explanation of each lesson for its static page. It is the same text the
 * app shows in the Theory tab (or in the chapters, for Big-O), read from the
 * same place. Only the build uses it.
 */

const RESOURCES = { en, es } as const;

export interface TheorySection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
  rows?: { label: string; value: string }[];
}

function bigOTheory(locale: AppLocale): TheorySection[] {
  // The quiz is an exercise, not an explanation.
  const { count, shapes, dominant, curves, scale, cases, space } = RESOURCES[locale].bigO.chapters;

  return [count, shapes, dominant, curves, scale, cases, space].map((chapter) => ({
    heading: plain(chapter.title),
    paragraphs: [...chapter.body.split("\n\n"), chapter.key].map(plain),
  }));
}

/** Empty for the pages that are not a lesson: the home and the complexity table. */
export function getLessonTheory(path: AppRoute, locale: AppLocale): TheorySection[] {
  if (path === APP_ROUTES.bigONotation) {
    return bigOTheory(locale);
  }

  const key = lessonPageKey(path);
  if (key === null) {
    return [];
  }

  const { common, explanations } = RESOURCES[locale];
  const { howItWorks, keyConcepts, complexityRows, whenToUse } = explanations[key];

  return [
    { heading: common.explanation.howItWorks, paragraphs: [plain(howItWorks)] },
    { heading: common.explanation.keyConcepts, items: keyConcepts.map(plain) },
    {
      heading: common.explanation.complexityBreakdown,
      rows: complexityRows.map((row) => ({ label: plain(row.label), value: plain(row.value) })),
    },
    { heading: common.explanation.whenToUse, items: whenToUse.map(plain) },
  ];
}
