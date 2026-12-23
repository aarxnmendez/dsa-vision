import { getAlgorithmT } from "../i18n/index";
import type { HeapStep, TreeLessonSteps } from "../types/tree";
import { recordBuild, recordSiftDown } from "./heapOperations";
import { HeapRecorder } from "./heapRecorder";

/** Steps of heap sort: a max-heap that gives its top away until nothing is left. */
export function generateHeapSortSteps(values: readonly number[]): TreeLessonSteps<HeapStep> {
  const t = getAlgorithmT();
  const recorder = new HeapRecorder(values);

  recorder.push({
    title: t("heapSort.start.title"),
    detail: t("heapSort.start.detail"),
    explanation: t("heapSort.start.explanation"),
    codeKey: "start",
  });
  recordBuild(recorder, "max", t);
  // From here on the heap only shrinks: there is nothing left to build.
  recorder.settledFrom = Infinity;

  for (let end = values.length - 1; end > 0; end -= 1) {
    const top = recorder.valueAt(0);
    const last = recorder.valueAt(end);
    recorder.push(
      {
        title: t("heapSort.top.title", { top }),
        detail: t("heapSort.top.detail", { end }),
        explanation: t(
          end === values.length - 1 ? "heapSort.top.built" : "heapSort.top.explanation",
          { top },
        ),
        codeKey: "extract",
      },
      { tones: { 0: "pivot", [end]: "compare" }, focus: 0 },
    );

    recorder.swap(0, end);
    recorder.size = end;
    recorder.push(
      {
        title: t("heapSort.place.title", { top, end }),
        detail: t(end > 1 ? "heapSort.place.detail" : "heapSort.place.last", { last }),
        explanation: t(end > 1 ? "heapSort.place.explanation" : "heapSort.place.lastExplanation", {
          last,
        }),
        codeKey: "swapTop",
      },
      { tones: { 0: end > 1 ? "current" : "done" }, focus: 0 },
    );
    recordSiftDown(recorder, "max", 0, t);
  }

  recorder.size = 0;
  recorder.push({
    title: t("heapSort.done.title"),
    detail: t("heapSort.done.detail"),
    explanation: t("heapSort.done.explanation"),
    codeKey: "done",
    isComplete: true,
  });

  return { steps: recorder.steps, size: recorder.sceneSize(), result: recorder.values };
}

/** The unsorted array and its tree, before the lesson starts. */
export function idleHeapSort(values: readonly number[]) {
  const recorder = new HeapRecorder(values);
  return { frame: recorder.frame(), cells: recorder.cells() };
}
