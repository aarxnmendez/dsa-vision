/** Chapters of the Big-O lesson, in reading order. */
export const BIG_O_CHAPTERS = [
  "count",
  "shapes",
  "dominant",
  "curves",
  "scale",
  "cases",
  "space",
  "quiz",
] as const;

export type BigOChapterId = (typeof BIG_O_CHAPTERS)[number];

export type SearchCase = "best" | "average" | "worst";

export const SEARCH_CASES: readonly SearchCase[] = ["best", "average", "worst"];

/**
 * What the control bar drives in a chapter: an input size n stepped through `values`,
 * the case of a linear search, or the quiz score.
 */
export type ChapterControl =
  | {
      kind: "size";
      values: readonly number[];
      defaultIndex: number;
      /** Delay between sizes while animating. */
      tickMs: number;
    }
  | { kind: "case" }
  | { kind: "quiz" };

function range(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}

export const CHAPTER_CONTROLS: Record<BigOChapterId, ChapterControl> = {
  count: { kind: "size", values: range(1, 16), defaultIndex: 5, tickMs: 420 },
  shapes: { kind: "size", values: range(1, 12), defaultIndex: 3, tickMs: 520 },
  dominant: {
    kind: "size",
    values: [1, 2, 5, 10, 20, 50, 100, 1_000, 10_000],
    defaultIndex: 0,
    tickMs: 950,
  },
  curves: { kind: "size", values: range(1, 32), defaultIndex: 11, tickMs: 170 },
  scale: {
    kind: "size",
    values: [10, 100, 1_000, 10_000, 100_000, 1_000_000, 1_000_000_000],
    defaultIndex: 0,
    tickMs: 1100,
  },
  cases: { kind: "case" },
  space: { kind: "size", values: range(1, 12), defaultIndex: 5, tickMs: 480 },
  quiz: { kind: "quiz" },
};

export type GrowthClassId =
  | "constant"
  | "log"
  | "linear"
  | "linearithmic"
  | "quadratic"
  | "exponential";

export interface GrowthClass {
  id: GrowthClassId;
  notation: string;
  /** Operations for an input of size n. */
  operations: (n: number) => number;
  /** Fill shared with the visualizer states, so each family keeps one colour. */
  color: string;
}

const log2 = (n: number) => Math.log2(Math.max(n, 1));

export const GROWTH_CLASSES: readonly GrowthClass[] = [
  {
    id: "constant",
    notation: "O(1)",
    operations: () => 1,
    color: "var(--color-state-done)",
  },
  {
    id: "log",
    notation: "O(log n)",
    operations: (n) => Math.max(1, log2(n)),
    color: "var(--color-state-current)",
  },
  {
    id: "linear",
    notation: "O(n)",
    operations: (n) => n,
    color: "var(--color-state-compare)",
  },
  {
    id: "linearithmic",
    notation: "O(n log n)",
    operations: (n) => n * Math.max(1, log2(n)),
    color: "var(--color-state-queued)",
  },
  {
    id: "quadratic",
    notation: "O(n²)",
    operations: (n) => n * n,
    color: "var(--color-state-pivot)",
  },
  {
    id: "exponential",
    notation: "O(2ⁿ)",
    operations: (n) => 2 ** n,
    color: "var(--color-on-surface)",
  },
];

export function findGrowthClass(id: GrowthClassId): GrowthClass {
  const growthClass = GROWTH_CLASSES.find((candidate) => candidate.id === id);
  if (!growthClass) {
    throw new Error(`Unknown growth class: ${id}`);
  }
  return growthClass;
}

/** Terms of T(n) = 2n² + 20n + 100, the formula of the "dominant term" chapter. */
export const DOMINANT_TERMS = [
  { id: "quadratic", label: "2n²", value: (n: number) => 2 * n * n, color: "var(--color-state-pivot)" },
  { id: "linear", label: "20n", value: (n: number) => 20 * n, color: "var(--color-state-compare)" },
  { id: "constant", label: "100", value: () => 100, color: "var(--color-state-done)" },
] as const;

/** List walked by the linear search of the "cases" chapter. */
export const SEARCH_VALUES = [7, 3, 9, 4, 8, 1, 6, 2, 5, 10] as const;

export const SEARCH_TARGETS: Record<SearchCase, number> = {
  best: 7,
  average: 8,
  worst: 11,
};

/** Comparisons the linear search makes before it stops in each case. */
export function searchComparisons(searchCase: SearchCase): number {
  const index = SEARCH_VALUES.indexOf(SEARCH_TARGETS[searchCase] as never);
  return index === -1 ? SEARCH_VALUES.length : index + 1;
}

/** Values shown on the list items of the counting chapters. */
export const SAMPLE_VALUES = [4, 7, 1, 9, 3, 8, 2, 6, 5, 10, 12, 11, 15, 13, 16, 14] as const;

export type QuizAnswer = "O(1)" | "O(log n)" | "O(n)" | "O(n log n)" | "O(n²)";

export const QUIZ_OPTIONS: readonly QuizAnswer[] = [
  "O(1)",
  "O(log n)",
  "O(n)",
  "O(n log n)",
  "O(n²)",
];

export interface QuizQuestion {
  id: "halving" | "sequential" | "triangle" | "searchEach";
  code: string[];
  answer: QuizAnswer;
}

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: "halving",
    code: ["i = n", "while i > 1:", "    i = i // 2"],
    answer: "O(log n)",
  },
  {
    id: "sequential",
    code: ["for x in items:", "    print(x)", "", "for y in items:", "    print(y)"],
    answer: "O(n)",
  },
  {
    id: "triangle",
    code: ["for i in range(n):", "    for j in range(i, n):", "        print(i, j)"],
    answer: "O(n²)",
  },
  {
    id: "searchEach",
    code: ["for x in items:", "    binary_search(sorted_items, x)"],
    answer: "O(n log n)",
  },
];

/** Seconds a single operation takes in the "scale" chapter: one microsecond. */
export const SECONDS_PER_OPERATION = 1e-6;

/** About 13.8 billion years. */
export const UNIVERSE_AGE_SECONDS = 4.35e17;

export type DurationUnit =
  | "microseconds"
  | "milliseconds"
  | "seconds"
  | "minutes"
  | "hours"
  | "days"
  | "years"
  | "forever";

const DURATION_STEPS: { unit: DurationUnit; seconds: number }[] = [
  { unit: "years", seconds: 365.25 * 86_400 },
  { unit: "days", seconds: 86_400 },
  { unit: "hours", seconds: 3_600 },
  { unit: "minutes", seconds: 60 },
  { unit: "seconds", seconds: 1 },
  { unit: "milliseconds", seconds: 1e-3 },
  { unit: "microseconds", seconds: 1e-6 },
];

/** Splits a duration into the largest unit that keeps the amount at 1 or more. */
export function splitDuration(seconds: number): { unit: DurationUnit; amount: number } {
  if (seconds > UNIVERSE_AGE_SECONDS) {
    return { unit: "forever", amount: Infinity };
  }
  const step =
    DURATION_STEPS.find((candidate) => seconds >= candidate.seconds) ??
    DURATION_STEPS[DURATION_STEPS.length - 1];
  return { unit: step.unit, amount: seconds / step.seconds };
}
