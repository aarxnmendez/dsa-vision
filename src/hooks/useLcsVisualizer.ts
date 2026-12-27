import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { generateLcsSteps } from "../algorithms/longestCommonSubsequence";
import { LCS_DEFAULT_LETTERS, type LcsInput } from "../types/techniques";
import { emptyGrid } from "../utils/grid";
import { createLcsInput } from "../utils/lcs";
import { parseLcsSnapshot } from "../utils/visualizerSnapshotParsers";
import { useStepPlayer } from "./useStepPlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "longest-common-subsequence";

export function useLcsVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseLcsSnapshot);
  const [data, setData] = useState<LcsInput>(
    () => restored ?? createLcsInput(LCS_DEFAULT_LETTERS),
  );
  const { first, second } = data;
  usePersistSnapshot(LESSON_ID, data);

  const steps = useMemo(
    () => generateLcsSteps(data),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [data, i18n.language],
  );
  const idleFrame = useMemo(
    () => emptyGrid(first.length + 1, second.length + 1),
    [first.length, second.length],
  );
  const player = useStepPlayer({ steps, sceneKey: JSON.stringify(data) });

  const setSize = (length: number) => setData(createLcsInput(length));

  return {
    ...data,
    player,
    frame: player.currentStep?.frame ?? idleFrame,
    setSize,
    randomize: () => setSize(first.length),
    applyCustomInput: setData,
  };
}
