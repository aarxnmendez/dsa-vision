import type { AppLocale } from "../i18n/localePreference";

/** Display order of the language tabs. */
export const CODE_LANGUAGES = [
  "python",
  "javascript",
  "java",
  "c",
  "pseudocode",
] as const;

export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

/** A plain line, or a line tagged with the step keys that highlight it. */
export type CodeLine = string | [text: string, key: string, ...moreKeys: string[]];

/**
 * One value per language tab. Pseudocode is meant to be read aloud, so it is written
 * once per interface language. Names drawn on the canvas (low, prev…) stay the same.
 */
export type PerLanguage<T> = Record<Exclude<CodeLanguage, "pseudocode">, T> & {
  pseudocode: Record<AppLocale, T>;
};

export type CodeSource = PerLanguage<CodeLine[]>;

export interface CompiledCode {
  lines: string[];
  /** 1-based line for each step key. */
  lineByKey: Record<string, number>;
}

/**
 * The same code in every language. Steps point at a key instead of a line
 * number, because the same instruction sits on a different line per language.
 */
export type CodeBundle = PerLanguage<CompiledCode>;

function compile(source: CodeLine[]): CompiledCode {
  const lineByKey: Record<string, number> = {};
  const lines = source.map((line, index) => {
    if (typeof line === "string") {
      return line;
    }
    const [text, ...keys] = line;
    for (const key of keys) {
      lineByKey[key] ??= index + 1;
    }
    return text;
  });
  return { lines, lineByKey };
}

export function buildBundle(source: CodeSource): CodeBundle {
  return {
    python: compile(source.python),
    javascript: compile(source.javascript),
    java: compile(source.java),
    c: compile(source.c),
    pseudocode: {
      en: compile(source.pseudocode.en),
      es: compile(source.pseudocode.es),
    },
  };
}

export function selectCode(
  bundle: CodeBundle,
  language: CodeLanguage,
  locale: AppLocale,
): CompiledCode {
  return language === "pseudocode" ? bundle.pseudocode[locale] : bundle[language];
}

/** What a program declares before its functions, for the languages that need it. */
export type CodeHeader = Partial<Omit<CodeSource, "pseudocode">>;

/** Several functions in one program. In C, the ones that are called have to go first. */
export function joinSources(sources: readonly CodeSource[], header: CodeHeader = {}): CodeSource {
  const join = (pick: (source: CodeSource) => CodeLine[], order = sources) =>
    order.flatMap((source, index) => (index === 0 ? pick(source) : ["", ...pick(source)]));
  return {
    python: [...(header.python ?? []), ...join((source) => source.python)],
    javascript: [...(header.javascript ?? []), ...join((source) => source.javascript)],
    java: [...(header.java ?? []), ...join((source) => source.java)],
    c: [...(header.c ?? []), ...join((source) => source.c, [...sources].reverse())],
    pseudocode: {
      es: join((source) => source.pseudocode.es),
      en: join((source) => source.pseudocode.en),
    },
  };
}
