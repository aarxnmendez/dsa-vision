import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { generateHeapSortSteps, idleHeapSort } from "../algorithms/heapSort";
import { generateRandomArray } from "../utils/randomArray";
import { parseHeapSortSnapshot } from "../utils/visualizerSnapshotParsers";
import { useTreePlayer } from "./useTreePlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "heap-sort";
/** A little smaller than the other trees: every value goes through the heap twice. */
const DEFAULT_SIZE = 8;

export function useHeapSortVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseHeapSortSnapshot);
  const [values, setValues] = useState(
    () => restored?.values ?? generateRandomArray(DEFAULT_SIZE),
  );
  usePersistSnapshot(LESSON_ID, { values });

  const { steps, size } = useMemo(
    () => generateHeapSortSteps(values),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [values, i18n.language],
  );
  const idle = useMemo(() => idleHeapSort(values), [values]);
  const player = useTreePlayer({
    steps,
    size,
    idleFrame: idle.frame,
    sceneKey: JSON.stringify(values),
  });

  return {
    values,
    player,
    cells: player.currentStep?.cells ?? idle.cells,
    setSize: (next: number) => setValues(generateRandomArray(next)),
    randomize: () => setValues(generateRandomArray(values.length)),
    applyCustomDataset: setValues,
  };
}
