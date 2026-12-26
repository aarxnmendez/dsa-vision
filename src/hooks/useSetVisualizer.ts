import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { generateSetSteps, idleSets } from "../algorithms/setOperations";
import {
  SET_DEFAULT_SIZE,
  SET_LIST_DEFAULT_SIZE,
  type SetInput,
  type SetOperationId,
} from "../types/hashing";
import { createListWithRepeats, createSetPair, withoutRepeats } from "../utils/sets";
import { parseSetSnapshot, type SetSnapshot } from "../utils/visualizerSnapshotParsers";
import { useStepPlayer } from "./useStepPlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "set";

export function useSetVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseSetSnapshot);
  const [data, setData] = useState<SetSnapshot>(
    () =>
      restored ?? {
        operation: "unique",
        list: createListWithRepeats(SET_LIST_DEFAULT_SIZE),
        ...createSetPair(SET_DEFAULT_SIZE),
      },
  );
  const { operation, list, first, second } = data;
  usePersistSnapshot(LESSON_ID, data);

  const isList = operation === "unique";
  const input = useMemo<SetInput>(
    () => (isList ? { first: list, second: null } : { first, second }),
    [isList, list, first, second],
  );
  const { steps, size } = useMemo(
    () => generateSetSteps(operation, input),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [operation, input, i18n.language],
  );
  const idleFrame = useMemo(() => idleSets(input), [input]);
  const player = useStepPlayer({ steps, sceneKey: JSON.stringify([operation, input]) });

  const setSize = (next: number) =>
    setData(
      isList
        ? { ...data, list: createListWithRepeats(next) }
        : { ...data, ...createSetPair(next) },
    );

  return {
    ...data,
    player,
    size,
    /** Comparisons the whole operation takes with lists, to draw the bars to scale. */
    maxWork: steps.at(-1)?.comparisons ?? 0,
    frame: player.currentStep?.frame ?? idleFrame,
    setOperation: (next: SetOperationId) => setData({ ...data, operation: next }),
    setSize,
    randomize: () => setSize(input.first.length),
    applyCustomList: (next: number[]) => setData({ ...data, list: next }),
    applyCustomPair: (nextFirst: number[], nextSecond: number[]) =>
      setData({
        ...data,
        first: withoutRepeats(nextFirst),
        second: withoutRepeats(nextSecond),
      }),
  };
}
