import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { generateKnapsackSteps } from "../algorithms/knapsack";
import {
  KNAPSACK_DEFAULT_CAPACITY,
  KNAPSACK_DEFAULT_ITEMS,
  type KnapsackInput,
  type KnapsackItem,
} from "../types/techniques";
import { emptyGrid } from "../utils/grid";
import { createKnapsackItems, itemId } from "../utils/knapsack";
import { parseKnapsackSnapshot } from "../utils/visualizerSnapshotParsers";
import { useStepPlayer } from "./useStepPlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "knapsack";

export function useKnapsackVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseKnapsackSnapshot);
  const [data, setData] = useState<KnapsackInput>(
    () =>
      restored ?? {
        items: createKnapsackItems(KNAPSACK_DEFAULT_ITEMS, KNAPSACK_DEFAULT_CAPACITY),
        capacity: KNAPSACK_DEFAULT_CAPACITY,
      },
  );
  const { items, capacity } = data;
  usePersistSnapshot(LESSON_ID, data);

  const steps = useMemo(
    () => generateKnapsackSteps(data),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [data, i18n.language],
  );
  const idleFrame = useMemo(
    () => emptyGrid(items.length + 1, capacity + 1),
    [items.length, capacity],
  );
  const player = useStepPlayer({ steps, sceneKey: JSON.stringify(data) });

  const setSize = (count: number) =>
    setData({ ...data, items: createKnapsackItems(count, capacity) });

  return {
    ...data,
    player,
    frame: player.currentStep?.frame ?? idleFrame,
    setSize,
    setCapacity: (next: number) => setData({ ...data, capacity: next }),
    randomize: () => setSize(items.length),
    applyCustomInput: (nextItems: Omit<KnapsackItem, "id">[], nextCapacity: number) =>
      setData({
        items: nextItems.map((item, position) => ({ id: itemId(position), ...item })),
        capacity: nextCapacity,
      }),
  };
}
