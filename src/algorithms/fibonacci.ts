import { getAlgorithmT } from "../i18n/index";
import type { PieceState } from "../constants/visualizerTokens";
import type {
  FibonacciCall,
  FibonacciMode,
  FibonacciStep,
  StripCell,
  StripLink,
} from "../types/techniques";
import { placeCalls } from "../utils/callTree";
import { describeStep, type StepText } from "./stepText";

interface Call {
  id: string;
  parentId: string | null;
  n: number;
}

/** Calls it takes to work out F(n) without remembering anything. */
export function naiveCallCount(n: number): number {
  let [current, next] = [1, 1];
  for (let step = 1; step < n; step += 1) {
    [current, next] = [next, current + next + 1];
  }
  return next;
}

/** The same with a memory: F(n) once, and two calls for each of the ones it is made of. */
export const memoCallCount = (n: number) => 2 * n - 1;

/** The row under the tree before the lesson starts. */
export function idleFibonacciCells(mode: FibonacciMode, n: number): StripCell[] {
  return Array.from({ length: n + 1 }, (_, index) => {
    const isKnown = mode === "memo" && index < 2;
    return { value: isKnown ? String(index) : null, tone: isKnown ? "done" : "idle" };
  });
}

export function generateFibonacciSteps(mode: FibonacciMode, n: number): FibonacciStep[] {
  return mode === "table" ? tableSteps(n) : callSteps(mode, n);
}

/** The recursive versions: each call that is made, and each result that comes back. */
function callSteps(mode: "naive" | "memo", n: number): FibonacciStep[] {
  const t = getAlgorithmT();
  const calls: Call[] = [];
  const results = new Map<string, number>();
  const tones = new Map<string, PieceState>();
  /** The first call for each F, which is the one that does the work. */
  const asked = new Array<number>(n + 1).fill(0);
  const memo = new Map([
    [0, 0],
    [1, 1],
  ]);
  const drafts: { text: StepText; calls: FibonacciCall[]; active: string; cells: StripCell[] }[] =
    [];

  const push = (text: StepText, active: Call, tone: PieceState, usedCells: readonly number[] = []) => {
    const cells = asked.map((times, index): StripCell => {
      const isActive = index === active.n;
      if (mode === "memo") {
        const value = memo.get(index);
        return {
          value: value === undefined ? null : String(value),
          tone: isActive ? tone : usedCells.includes(index) ? "compare" : value === undefined ? "idle" : "done",
        };
      }
      return {
        value: times === 0 ? null : String(times),
        tone: isActive && !results.has(active.id) ? "current" : times > 1 ? "pivot" : "idle",
      };
    });
    drafts.push({
      text,
      calls: calls.map((call) => ({
        ...call,
        column: 0,
        level: 0,
        tone: call.id === active.id ? tone : (tones.get(call.id) ?? "queued"),
        result: results.get(call.id) ?? null,
      })),
      active: active.id,
      cells,
    });
  };

  const visit = (parent: Call | null, value: number, codeKey: string): number => {
    const call: Call = {
      id: parent ? `${parent.id}.${codeKey === "first" ? 0 : 1}` : "0",
      parentId: parent?.id ?? null,
      n: value,
    };
    calls.push(call);
    asked[value]! += 1;
    const isRepeated = asked[value]! > 1;

    if (mode === "memo" && memo.has(value)) {
      const result = memo.get(value)!;
      results.set(call.id, result);
      tones.set(call.id, "compare");
      push(
        {
          title: t("fibonacci.saved.title", { n: value, result }),
          detail: t("fibonacci.saved.detail"),
          explanation: t(`fibonacci.saved.${value < 2 ? "base" : "explanation"}`, { n: value }),
          codeKey: "saved",
        },
        call,
        "compare",
      );
      return result;
    }
    if (value < 2) {
      results.set(call.id, value);
      tones.set(call.id, isRepeated ? "pivot" : "done");
      push(
        {
          title: t("fibonacci.base.title", { n: value, result: value }),
          detail: isRepeated
            ? t("fibonacci.asked", { count: asked[value] })
            : t("fibonacci.base.detail"),
          explanation: t("fibonacci.base.explanation"),
          codeKey: "base",
        },
        call,
        "current",
      );
      return value;
    }

    push(
      {
        title: t("fibonacci.call.title", { n: value }),
        detail: isRepeated
          ? t("fibonacci.asked", { count: asked[value] })
          : t("fibonacci.call.detail", { first: value - 1, second: value - 2 }),
        explanation: t(
          isRepeated
            ? "fibonacci.call.repeated"
            : mode === "memo" && parent
              ? "fibonacci.call.memo"
              : parent
                ? "fibonacci.call.waiting"
                : "fibonacci.call.root",
          { n: value, first: value - 1, second: value - 2 },
        ),
        codeKey,
      },
      call,
      "current",
    );
    const first = visit(call, value - 1, "first");
    const second = visit(call, value - 2, "second");
    const result = first + second;
    results.set(call.id, result);
    tones.set(call.id, isRepeated ? "pivot" : "done");
    if (mode === "memo") {
      memo.set(value, result);
    }
    push(
      {
        title: t("fibonacci.sum.title", { n: value, first, second, result }),
        detail: t(`fibonacci.sum.${mode}`, { n: value, first: value - 1, second: value - 2 }),
        explanation: t(
          isRepeated
            ? "fibonacci.sum.repeated"
            : mode === "memo"
              ? "fibonacci.sum.memoExplanation"
              : "fibonacci.sum.naiveExplanation",
          { n: value },
        ),
        codeKey: "sum",
      },
      call,
      isRepeated ? "pivot" : "done",
      [value - 1, value - 2],
    );
    return result;
  };

  const result = visit(null, n, "start");
  const root = calls[0]!;
  push(
    {
      title: t("fibonacci.done.title", { n, result }),
      detail: t(`fibonacci.done.${mode}.detail`, {
        count: calls.length,
        other: mode === "naive" ? memoCallCount(n) : naiveCallCount(n),
      }),
      explanation: t(`fibonacci.done.${mode}.explanation`),
      codeKey: "done",
      isComplete: true,
    },
    root,
    "done",
  );

  // The tree is placed with all its calls, so none of them moves while it grows.
  const places = placeCalls(calls);
  return drafts.map(({ text, calls: drawn, active, cells }) => ({
    ...describeStep(text),
    calls: drawn.map((call) => ({ ...call, ...places.get(call.id)! })),
    activeCallId: active,
    cells,
    links: [],
  }));
}

/** From the smallest one up, with a table and no recursion. */
function tableSteps(n: number): FibonacciStep[] {
  const t = getAlgorithmT();
  const steps: FibonacciStep[] = [];
  const table = [0, 1];

  const push = (text: StepText, tones: Record<number, PieceState>, links: StripLink[] = []) => {
    steps.push({
      ...describeStep(text),
      calls: [],
      activeCallId: null,
      cells: Array.from({ length: n + 1 }, (_, index) => ({
        value: table[index] === undefined ? null : String(table[index]),
        tone: tones[index] ?? "idle",
      })),
      links,
    });
  };

  push(
    {
      title: t("fibonacci.table.base.title"),
      detail: t("fibonacci.table.base.detail"),
      explanation: t("fibonacci.table.base.explanation"),
      codeKey: "base",
    },
    { 0: "done", 1: "done" },
  );
  for (let index = 2; index <= n; index += 1) {
    const [first, second] = [table[index - 1]!, table[index - 2]!];
    table.push(first + second);
    push(
      {
        title: t("fibonacci.sum.title", { n: index, first, second, result: first + second }),
        detail: t("fibonacci.table.sum.detail", { first: index - 1, second: index - 2 }),
        explanation: t(`fibonacci.table.sum.${index === 2 ? "first" : "explanation"}`, {
          before: index - 1,
        }),
        codeKey: "sum",
      },
      { [index]: "current", [index - 1]: "compare", [index - 2]: "compare" },
      [index - 1, index - 2].map((from) => ({ from, to: index, tone: "current" })),
    );
  }
  push(
    {
      title: t("fibonacci.done.title", { n, result: table[n] }),
      detail: t("fibonacci.done.table.detail", { count: n - 1, calls: naiveCallCount(n) }),
      explanation: t("fibonacci.done.table.explanation"),
      codeKey: "done",
      isComplete: true,
    },
    { [n]: "done" },
  );
  return steps;
}
