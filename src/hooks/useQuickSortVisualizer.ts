import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  generateQuickSortSteps,
  generateUnsortedArray,
  type PivotStrategy,
  type QuickSortStep,
} from "../algorithms/quickSort";
import { usePlayerControls } from "./usePlayerControls";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";
import { createSeed, createSeededRandom } from "../utils/seededRandom";
import { parseQuickSortSnapshot } from "../utils/visualizerSnapshotParsers";

const DEFAULT_SIZE = 10;

export function useQuickSortVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot("quick-sort", parseQuickSortSnapshot);
  const [arraySize, setArraySize] = useState(restored?.arraySize ?? DEFAULT_SIZE);
  const [array, setArray] = useState(
    () => restored?.array ?? generateUnsortedArray(DEFAULT_SIZE),
  );
  const [pivotStrategy, setPivotStrategy] = useState<PivotStrategy>(
    restored?.pivotStrategy ?? "random",
  );
  usePersistSnapshot("quick-sort", { arraySize, array, pivotStrategy });

  /** Random pivots repeat for the same seed, so rebuilding the steps keeps the lesson. */
  const [pivotSeed, setPivotSeed] = useState(createSeed);

  const steps = useMemo(
    () => generateQuickSortSteps(array, pivotStrategy, createSeededRandom(pivotSeed)),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [array, pivotStrategy, pivotSeed, i18n.language],
  );

  const player = usePlayerControls({
    totalSteps: steps.length,
    dataKey: JSON.stringify([array, pivotStrategy, pivotSeed]),
  });
  const { onReset } = player;

  const currentStep: QuickSortStep | undefined =
    player.currentIndex >= 0 ? steps[player.currentIndex] : undefined;
  /** Before starting, the stage already shows the data of the first step. */
  const stageStep = currentStep ?? steps[0];

  const replaceArray = useCallback(
    (nextArray: number[]) => {
      setArraySize(nextArray.length);
      setArray(nextArray);
      setPivotSeed(createSeed());
      onReset();
    },
    [onReset],
  );

  const randomizeData = useCallback(
    () => replaceArray(generateUnsortedArray(arraySize)),
    [arraySize, replaceArray],
  );

  const handleArraySizeChange = useCallback(
    (size: number) => replaceArray(generateUnsortedArray(size)),
    [replaceArray],
  );

  const handlePivotStrategyChange = useCallback(
    (strategy: PivotStrategy) => {
      setPivotStrategy(strategy);
      setPivotSeed(createSeed());
      onReset();
    },
    [onReset],
  );

  return {
    array,
    arraySize,
    pivotStrategy,
    steps,
    currentStep,
    stageStep,
    randomizeData,
    applyCustomDataset: replaceArray,
    setArraySize: handleArraySizeChange,
    setPivotStrategy: handlePivotStrategyChange,
    ...player,
  };
}
