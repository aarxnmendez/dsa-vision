import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { HEAP_MUTATIONS, generateHeapSteps, idleHeap } from "../algorithms/heapOperations";
import {
  TREE_DEFAULT_SIZE,
  TREE_MAX_SIZE,
  TREE_MIN_SIZE,
  type HeapKind,
  type HeapOperationId,
} from "../types/tree";
import { buildHeap, suggestHeapValue } from "../utils/heap";
import { generateRandomArray } from "../utils/randomArray";
import { parseHeapSnapshot, type HeapSnapshot } from "../utils/visualizerSnapshotParsers";
import { useTreePlayer } from "./useTreePlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "heap";

/** The data of the lesson, with a value to insert that has something to show. */
function withSuggestion(data: Omit<HeapSnapshot, "value">): HeapSnapshot {
  return { ...data, value: suggestHeapValue(buildHeap(data.values, data.kind), data.kind) };
}

export function useHeapVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseHeapSnapshot);
  const [data, setData] = useState<HeapSnapshot>(
    () =>
      restored ??
      withSuggestion({
        values: generateRandomArray(TREE_DEFAULT_SIZE),
        kind: "max",
        operation: "insert",
      }),
  );
  const { values, kind, operation, value } = data;
  usePersistSnapshot(LESSON_ID, data);

  const { steps, size, result } = useMemo(
    () => generateHeapSteps(operation, kind, values, value),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [operation, kind, values, value, i18n.language],
  );
  const idle = useMemo(() => idleHeap(operation, kind, values), [operation, kind, values]);
  const player = useTreePlayer({
    steps,
    size,
    idleFrame: idle.frame,
    sceneKey: JSON.stringify([operation, kind, value, values]),
  });

  const canApply =
    HEAP_MUTATIONS.includes(operation) &&
    result.length >= TREE_MIN_SIZE &&
    result.length <= TREE_MAX_SIZE;
  const replaceValues = (next: number[]) => setData(withSuggestion({ ...data, values: next }));

  return {
    values,
    kind,
    operation,
    value,
    canApply,
    player,
    cells: player.currentStep?.cells ?? idle.cells,
    /** Elements the array has at its longest. */
    capacity: Math.max(values.length, result.length),
    setKind: (next: HeapKind) => setData(withSuggestion({ ...data, kind: next })),
    setOperation: (next: HeapOperationId) =>
      setData(withSuggestion({ ...data, operation: next })),
    setValue: (next: number) => setData({ ...data, value: next }),
    applyResult: () => {
      if (canApply) {
        replaceValues(result);
      }
    },
    setSize: (next: number) => replaceValues(generateRandomArray(next)),
    randomize: () => replaceValues(generateRandomArray(values.length)),
    applyCustomDataset: replaceValues,
  };
}
