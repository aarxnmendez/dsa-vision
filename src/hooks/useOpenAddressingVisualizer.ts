import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  OPEN_ADDRESSING_MUTATIONS,
  generateOpenAddressingSteps,
  idleSlots,
} from "../algorithms/openAddressingOperations";
import {
  OPEN_DEFAULT_KEYS,
  OPEN_MAX_KEYS,
  OPEN_MIN_KEYS,
  type OpenAddressingOperationId,
  type ProbingKind,
  type SlotContent,
} from "../types/hashing";
import { buildSlots, createOpenKeys, keysOf, suggestOpenKey } from "../utils/openAddressing";
import {
  parseOpenAddressingSnapshot,
  type OpenAddressingSnapshot,
} from "../utils/visualizerSnapshotParsers";
import { useStepPlayer } from "./useStepPlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "open-addressing";

/** The data of the lesson, with a key that makes its operation worth watching. */
function withSuggestion(
  slots: SlotContent[],
  kind: ProbingKind,
  operation: OpenAddressingOperationId,
): OpenAddressingSnapshot {
  return { slots, kind, operation, key: suggestOpenKey(operation, slots, kind) };
}

const randomSlots = (size: number, kind: ProbingKind) => buildSlots(createOpenKeys(size, kind), kind);

export function useOpenAddressingVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseOpenAddressingSnapshot);
  const [data, setData] = useState<OpenAddressingSnapshot>(
    () =>
      restored ?? withSuggestion(randomSlots(OPEN_DEFAULT_KEYS, "linear"), "linear", "insert"),
  );
  const { slots, kind, operation, key } = data;
  usePersistSnapshot(LESSON_ID, data);

  const { steps, result } = useMemo(
    () => generateOpenAddressingSteps(operation, kind, slots, key),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [operation, kind, slots, key, i18n.language],
  );
  const idleCells = useMemo(() => idleSlots(slots), [slots]);
  const player = useStepPlayer({
    steps,
    sceneKey: JSON.stringify([operation, kind, key, slots]),
  });

  const resultSize = keysOf(result).length;
  const canApply =
    OPEN_ADDRESSING_MUTATIONS.includes(operation) &&
    resultSize >= OPEN_MIN_KEYS &&
    resultSize <= OPEN_MAX_KEYS;
  const keys = keysOf(slots);
  const replaceSlots = (next: SlotContent[]) => setData(withSuggestion(next, kind, operation));

  return {
    ...data,
    keys,
    canApply,
    player,
    cells: player.currentStep?.cells ?? idleCells,
    setOperation: (next: OpenAddressingOperationId) => setData(withSuggestion(slots, kind, next)),
    /** The same keys, each one where the new kind of probing puts it. */
    setKind: (next: ProbingKind) => setData(withSuggestion(buildSlots(keys, next), next, operation)),
    setKey: (next: number) => setData({ ...data, key: next }),
    applyResult: () => {
      if (canApply) {
        replaceSlots(result);
      }
    },
    setSize: (next: number) => replaceSlots(randomSlots(next, kind)),
    randomize: () => replaceSlots(randomSlots(keys.length, kind)),
    applyCustomKeys: (next: number[]) => replaceSlots(buildSlots(next, kind)),
  };
}
