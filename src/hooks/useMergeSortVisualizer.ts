import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  generateMergeSortSteps,
  generateUnsortedArray,
  MERGE_SORT_DEFAULT_SIZE,
  MERGE_SORT_MAX_SIZE,
  MERGE_SORT_MIN_SIZE,
  type MergeSortStep,
} from "../algorithms/mergeSort";
import { usePlayerControls } from "./usePlayerControls";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";
import { parseSortSnapshot } from "../utils/visualizerSnapshotParsers";

export function useMergeSortVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot("merge-sort", parseSortSnapshot);
  const [arraySize, setArraySize] = useState(
    restored?.arraySize ?? MERGE_SORT_DEFAULT_SIZE,
  );
  const [array, setArray] = useState(
    () => restored?.array ?? generateUnsortedArray(MERGE_SORT_DEFAULT_SIZE),
  );
  usePersistSnapshot("merge-sort", { arraySize, array });

  const steps = useMemo(
    () => generateMergeSortSteps(array),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [array, i18n.language],
  );

  const player = usePlayerControls({
    totalSteps: steps.length,
    dataKey: JSON.stringify(array),
  });
  const { onReset } = player;

  const currentStep: MergeSortStep | undefined =
    player.currentIndex >= 0 ? steps[player.currentIndex] : undefined;
  /** Before starting, the stage already shows the data of the first step. */
  const stageStep = currentStep ?? steps[0];

  const randomizeData = useCallback(() => {
    setArray(generateUnsortedArray(arraySize));
    onReset();
  }, [arraySize, onReset]);

  const handleArraySizeChange = useCallback(
    (size: number) => {
      const clamped = Math.min(
        MERGE_SORT_MAX_SIZE,
        Math.max(MERGE_SORT_MIN_SIZE, size),
      );
      setArraySize(clamped);
      setArray(generateUnsortedArray(clamped));
      onReset();
    },
    [onReset],
  );

  const applyCustomDataset = useCallback(
    (nextArray: number[]) => {
      const clampedSize = Math.min(
        MERGE_SORT_MAX_SIZE,
        Math.max(MERGE_SORT_MIN_SIZE, nextArray.length),
      );
      setArraySize(clampedSize);
      setArray(nextArray.slice(0, clampedSize));
      onReset();
    },
    [onReset],
  );

  return {
    array,
    arraySize,
    minArraySize: MERGE_SORT_MIN_SIZE,
    maxArraySize: MERGE_SORT_MAX_SIZE,
    steps,
    currentStep,
    stageStep,
    randomizeData,
    applyCustomDataset,
    setArraySize: handleArraySizeChange,
    ...player,
  };
}
