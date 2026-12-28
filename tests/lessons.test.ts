import { beforeAll, describe, expect, test } from "vitest";
import { BIG_O_CHAPTER_CODE, BIG_O_CHAPTER_FOCUS } from "../src/data/bigOLessonCode";
import { CODE_LANGUAGES, selectCode, type CodeBundle } from "../src/data/codeBundle";
import { BIG_O_LESSON_ID, COURSE_LESSONS } from "../src/data/course";
import i18n from "../src/i18n";
import { SUPPORTED_LOCALES } from "../src/i18n/localePreference";
import { LESSON_RUNS, type LessonRun, type LessonStep } from "./support/lessons";
import { repeat } from "./support/random";

const ROUNDS = 40;

/** A gap that was not filled in, a value that does not exist, or a missing text. */
const BROKEN_TEXT = /\{\{|\}\}|undefined|NaN|\[object|^\s*$|^[a-z]\w*(\.\w+)+$/;

function languagesWithoutLine(code: CodeBundle, key: string): string[] {
  return SUPPORTED_LOCALES.flatMap((locale) =>
    CODE_LANGUAGES.filter(
      (language) => selectCode(code, language, locale).lineByKey[key] === undefined,
    ).map((language) => (language === "pseudocode" ? `${language} (${locale})` : language)),
  );
}

function brokenTexts(step: LessonStep): string[] {
  const needed = [step.statusTitle, step.statusDetail ?? step.stepMessage, step.stepExplanation];
  const optional = [step.pointerMovement, step.stepFormula].filter((text) => text !== undefined);
  return [...needed, ...optional].map(String).filter((text) => BROKEN_TEXT.test(text));
}

function problemsOf({ variant, steps, code }: LessonRun): string[] {
  const end = steps.findIndex((step) => step.isComplete || step.isError);
  return [
    ...(steps.length === 0 ? [`${variant}: no steps`] : []),
    ...(end !== -1 && end !== steps.length - 1 ? [`${variant}: goes on after its end`] : []),
    ...steps.flatMap((step) => [
      ...languagesWithoutLine(code, step.codeKey).map(
        (language) => `${variant}: "${step.codeKey}" lights no line in ${language}`,
      ),
      ...brokenTexts(step).map((text) => `${variant}: broken text "${text}"`),
    ]),
  ];
}

test("every lesson of the route is checked here", () => {
  const lessons = COURSE_LESSONS.map((lesson) => lesson.id).filter((id) => id !== BIG_O_LESSON_ID);
  expect(Object.keys(LESSON_RUNS).sort()).toEqual(lessons.sort());
});

describe.each(SUPPORTED_LOCALES)("each step lights a line and explains itself (%s)", (locale) => {
  beforeAll(async () => {
    await i18n.changeLanguage(locale);
  });

  test.each(Object.entries(LESSON_RUNS))("%s", (_id, createRuns) => {
    const problems = new Set<string>();
    repeat(ROUNDS, () => createRuns().flatMap(problemsOf).forEach((it) => problems.add(it)));
    expect([...problems]).toEqual([]);
  });
});

test("each chapter of Big-O lights a line in every language", () => {
  const missing = Object.entries(BIG_O_CHAPTER_FOCUS).flatMap(([chapter, key]) =>
    languagesWithoutLine(BIG_O_CHAPTER_CODE[chapter as keyof typeof BIG_O_CHAPTER_CODE], key),
  );
  expect(missing).toEqual([]);
});
