import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { generateFibonacciSteps, idleFibonacciCells } from "../algorithms/fibonacci";
import { FIBONACCI_DEFAULT_N, type FibonacciMode } from "../types/techniques";
import {
  parseFibonacciSnapshot,
  type FibonacciSnapshot,
} from "../utils/visualizerSnapshotParsers";
import { useStepPlayer } from "./useStepPlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "fibonacci";

export function useFibonacciVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseFibonacciSnapshot);
  const [data, setData] = useState<FibonacciSnapshot>(
    () => restored ?? { mode: "naive", n: FIBONACCI_DEFAULT_N },
  );
  const { mode, n } = data;
  usePersistSnapshot(LESSON_ID, data);

  const steps = useMemo(
    () => generateFibonacciSteps(mode, n),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [mode, n, i18n.language],
  );
  const player = useStepPlayer({ steps, sceneKey: JSON.stringify([mode, n]) });
  /** All the calls of the lesson, which is the room the tree needs. */
  const allCalls = useMemo(() => steps.at(-1)?.calls ?? [], [steps]);
  const idle = useMemo(
    () => ({
      cells: idleFibonacciCells(mode, n),
      // The question, before anybody has answered it.
      calls: allCalls.slice(0, 1).map((call) => ({ ...call, tone: "idle" as const, result: null })),
    }),
    [allCalls, mode, n],
  );

  return {
    ...data,
    player,
    allCalls,
    calls: player.currentStep?.calls ?? idle.calls,
    cells: player.currentStep?.cells ?? idle.cells,
    setMode: (next: FibonacciMode) => setData({ ...data, mode: next }),
    setN: (next: number) => setData({ ...data, n: next }),
  };
}
