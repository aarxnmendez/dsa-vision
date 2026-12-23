import { getAlgorithmT } from "../i18n/index";
import type {
  HeapKind,
  HeapOperationId,
  HeapStep,
  TreeLessonSteps,
} from "../types/tree";
import {
  buildHeap,
  goesAbove,
  leftIndex,
  parentIndex,
  rightIndex,
  topChild,
} from "../utils/heap";
import { HeapRecorder } from "./heapRecorder";

type AlgorithmT = ReturnType<typeof getAlgorithmT>;

export const HEAP_MUTATIONS: readonly HeapOperationId[] = ["insert", "extract"];

/** Sign between two values, as read from left to right. */
function relation(value: number, other: number): string {
  return value > other ? ">" : value < other ? "<" : "=";
}

/**
 * Takes a value down, trading places with the child that has to be above it, until none
 * does. The rest of its subtree is already a heap.
 */
export function recordSiftDown(
  recorder: HeapRecorder,
  kind: HeapKind,
  start: number,
  t: AlgorithmT,
): void {
  const value = recorder.valueAt(start);
  const childOf = (index: number) => topChild(kind, recorder.values, index, recorder.size);

  for (let index = start, child = childOf(index); child !== null; ) {
    const [left, right] = [leftIndex(index), rightIndex(index)];
    const hasBoth = right < recorder.size;
    const names = {
      value,
      child: recorder.valueAt(child),
      left: recorder.valueAt(left),
      right: hasBoth ? recorder.valueAt(right) : "",
      leftIndex: left,
      rightIndex: right,
    };
    recorder.comparisons += hasBoth ? 1 : 0;
    recorder.push(
      {
        title: t(hasBoth ? `heap.child.title.${kind}` : "heap.child.only.title", names),
        detail: t(hasBoth ? "heap.child.detail" : "heap.child.only.detail", names),
        explanation: t(
          hasBoth ? `heap.child.explanation.${kind}` : "heap.child.only.explanation",
        ),
        codeKey: "child",
      },
      {
        tones: { [index]: "current", [child]: "compare" },
        edges: { [left]: "idle", [right]: "idle", [child]: "current" },
        focus: index,
      },
    );

    recorder.comparisons += 1;
    if (!goesAbove(kind, names.child, value)) {
      recorder.push(
        {
          title: t("heap.stop.title", { ...names, relation: relation(value, names.child) }),
          detail: t("heap.stop.detail", { value, index }),
          explanation: t(`heap.stop.explanation.${kind}`),
          codeKey: "stop",
        },
        { tones: { [index]: "done", [child]: "compare" }, focus: index },
      );
      return;
    }

    recorder.swap(index, child);
    const next = childOf(child);
    recorder.push(
      {
        title: t("heap.swap.title", { ...names, relation: relation(names.child, value) }),
        detail: t("heap.swap.detail", { ...names, from: index, to: child }),
        explanation: t(next === null ? "heap.swap.leaf" : "heap.swap.explanation", {
          value,
          index: child,
        }),
        codeKey: "swap",
      },
      {
        tones: { [child]: next === null ? "done" : "current", [index]: "compare" },
        edges: {
          [child]: "current",
          [leftIndex(child)]: "idle",
          [rightIndex(child)]: "idle",
        },
        focus: child,
      },
    );
    [index, child] = [child, next];
  }
}

/** Turns the array into a heap, from the last node with children up to the root. */
export function recordBuild(recorder: HeapRecorder, kind: HeapKind, t: AlgorithmT): void {
  const last = parentIndex(recorder.size - 1);
  recorder.settledFrom = last + 1;
  for (let index = last; index >= 0; index -= 1) {
    const value = recorder.valueAt(index);
    recorder.push(
      {
        title: t("heap.build.loop.title", { index, value }),
        detail: t(index === last ? "heap.build.loop.first" : "heap.build.loop.next"),
        explanation: t("heap.build.loop.explanation"),
        codeKey: "loop",
      },
      { tones: { [index]: "current" }, focus: index },
    );
    recordSiftDown(recorder, kind, index, t);
    recorder.settledFrom = index;
  }
}

function recordInsert(recorder: HeapRecorder, kind: HeapKind, value: number, t: AlgorithmT): void {
  const start = recorder.append(value);
  recorder.push(
    {
      title: t("heap.insert.append.title", { value }),
      detail: t("heap.insert.append.detail", { index: start }),
      explanation: t("heap.insert.append.explanation"),
      codeKey: "append",
    },
    { tones: { [start]: "current" }, edges: { [start]: "current" }, focus: start },
  );

  let index = start;
  let climbed = 0;
  while (index > 0) {
    const above = parentIndex(index);
    const parent = recorder.valueAt(above);
    const names = { value, parent, relation: relation(value, parent), index: above };
    const rises = goesAbove(kind, value, parent);
    const outcome = rises ? "rises" : "stays";
    recorder.comparisons += 1;
    recorder.push(
      {
        title: t(`heap.insert.${outcome}.title`, names),
        detail: t("heap.insert.parent", { ...names, child: index }),
        explanation: t(`heap.insert.${outcome}.explanation.${kind}`, names),
        codeKey: "compare",
      },
      {
        tones: { [index]: "current", [above]: "compare" },
        edges: { [index]: "current" },
        focus: index,
      },
    );
    if (!rises) {
      break;
    }

    recorder.swap(index, above);
    climbed += 1;
    recorder.push(
      {
        title: t("heap.insert.swap.title", names),
        detail: t("heap.insert.swap.detail", names),
        explanation: t(above === 0 ? "heap.insert.swap.top" : "heap.insert.swap.explanation", {
          value,
        }),
        codeKey: "swap",
      },
      {
        tones: { [above]: "current", [index]: "compare" },
        edges: { [index]: "current" },
        focus: above,
      },
    );
    index = above;
  }

  recorder.push(
    {
      title: t("heap.insert.done.title", { value }),
      detail:
        index === 0
          ? t("heap.insert.done.top")
          : climbed === 0
            ? t("heap.insert.done.still")
            : t("heap.insert.done.climbed", { count: climbed }),
      explanation: t("heap.insert.done.explanation"),
      codeKey: index === 0 ? "loop" : "stop",
      isComplete: true,
    },
    { tones: { [index]: "done" }, focus: index },
  );
}

function recordExtract(recorder: HeapRecorder, kind: HeapKind, t: AlgorithmT): void {
  const top = recorder.valueAt(0);
  const lastIndex = recorder.size - 1;
  recorder.push(
    {
      title: t("heap.top.title", { top }),
      detail: t(`heap.top.detail.${kind}`),
      explanation: t(`heap.top.explanation.${kind}`),
      codeKey: "read",
    },
    { tones: { 0: "pivot" }, focus: 0 },
  );

  recorder.replaceTopWithLast();
  if (recorder.size > 0) {
    const value = recorder.valueAt(0);
    recorder.push(
      {
        title: t("heap.extract.moveLast.title", { value }),
        detail: t("heap.extract.moveLast.detail", { index: lastIndex }),
        explanation: t("heap.extract.moveLast.explanation", { value }),
        codeKey: "moveLast",
      },
      { tones: { 0: "current" }, focus: 0 },
    );
    recordSiftDown(recorder, kind, 0, t);
  }

  recorder.push(
    {
      title: t("heap.extract.done.title", { top }),
      detail:
        recorder.size > 0
          ? t("heap.extract.done.newTop", { value: recorder.valueAt(0) })
          : t("heap.extract.done.empty"),
      explanation: t("heap.extract.done.explanation"),
      codeKey: "done",
      isComplete: true,
    },
    recorder.size > 0 ? { tones: { 0: "done" }, focus: 0 } : {},
  );
}

/** The recorder of an operation, before its first step. */
function createHeapRecorder(
  operation: HeapOperationId,
  kind: HeapKind,
  values: readonly number[],
): HeapRecorder {
  return operation === "build"
    ? new HeapRecorder(values)
    : new HeapRecorder(
        buildHeap(values, kind),
        values.length + (operation === "insert" ? 1 : 0),
      );
}

/** The array and its tree at rest. Only building a heap starts from an array that is not one. */
export function idleHeap(operation: HeapOperationId, kind: HeapKind, values: readonly number[]) {
  const recorder = createHeapRecorder(operation, kind, values);
  return { frame: recorder.frame(), cells: recorder.cells() };
}

/** Steps of an operation on the heap that holds `values`. */
export function generateHeapSteps(
  operation: HeapOperationId,
  kind: HeapKind,
  values: readonly number[],
  value: number,
): TreeLessonSteps<HeapStep> {
  const t = getAlgorithmT();
  const recorder = createHeapRecorder(operation, kind, values);

  if (operation === "insert") {
    recordInsert(recorder, kind, value, t);
  } else if (operation === "extract") {
    recordExtract(recorder, kind, t);
  } else if (operation === "peek") {
    recorder.push(
      {
        title: t("heap.top.title", { top: recorder.valueAt(0) }),
        detail: t("heap.peek.detail"),
        explanation: t(`heap.top.explanation.${kind}`),
        codeKey: "read",
        isComplete: true,
      },
      { tones: { 0: "done" }, focus: 0 },
    );
  } else {
    recorder.push({
      title: t("heap.build.start.title"),
      detail: t("heap.build.start.detail", { count: values.length }),
      explanation: t("heap.build.start.explanation"),
      codeKey: "start",
    });
    recordBuild(recorder, kind, t);
    recorder.push(
      {
        title: t("heap.build.done.title"),
        detail: t(`heap.build.done.detail.${kind}`, { top: recorder.valueAt(0) }),
        explanation: t("heap.build.done.explanation"),
        codeKey: "done",
        isComplete: true,
      },
      { tones: { 0: "done" }, focus: 0 },
    );
  }

  return { steps: recorder.steps, size: recorder.sceneSize(), result: recorder.values };
}
