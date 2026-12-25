import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  HASH_TABLE_MUTATIONS,
  generateHashTableSteps,
  idleHashTable,
} from "../algorithms/hashTableOperations";
import {
  HASH_DEFAULT_ENTRIES,
  HASH_MAX_ENTRIES,
  HASH_MIN_ENTRIES,
  type HashPair,
  type HashTableOperationId,
} from "../types/hashing";
import {
  capacityFor,
  createHashTable,
  suggestKey,
  suggestPairValue,
  type HashTableData,
} from "../utils/hashTable";
import {
  parseHashTableSnapshot,
  type HashTableSnapshot,
} from "../utils/visualizerSnapshotParsers";
import { useStepPlayer } from "./useStepPlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "hash-table";

/** The data of the lesson, with a key that makes its operation worth watching. */
function withSuggestion(
  { pairs, capacity }: HashTableData,
  operation: HashTableOperationId,
): HashTableSnapshot {
  return {
    pairs,
    capacity,
    operation,
    key: suggestKey(operation, { pairs, capacity }),
    value: suggestPairValue(),
  };
}

export function useHashTableVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseHashTableSnapshot);
  const [data, setData] = useState<HashTableSnapshot>(
    () => restored ?? withSuggestion(createHashTable(HASH_DEFAULT_ENTRIES), "put"),
  );
  const { pairs, capacity, operation, key, value } = data;
  usePersistSnapshot(LESSON_ID, data);

  const { steps, size, result } = useMemo(
    () => generateHashTableSteps(operation, { pairs, capacity }, key, value),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [operation, pairs, capacity, key, value, i18n.language],
  );
  const idleFrame = useMemo(() => idleHashTable({ pairs, capacity }), [pairs, capacity]);
  const player = useStepPlayer({
    steps,
    sceneKey: JSON.stringify([operation, key, value, capacity, pairs]),
  });

  const canApply =
    HASH_TABLE_MUTATIONS.includes(operation) &&
    result.pairs.length >= HASH_MIN_ENTRIES &&
    result.pairs.length <= HASH_MAX_ENTRIES;
  const replaceTable = (next: HashTableData) => setData(withSuggestion(next, operation));

  return {
    ...data,
    canApply,
    player,
    size,
    frame: player.currentStep?.frame ?? idleFrame,
    setOperation: (next: HashTableOperationId) => setData(withSuggestion(data, next)),
    setKey: (next: string) => setData({ ...data, key: next }),
    setValue: (next: number) => setData({ ...data, value: next }),
    applyResult: () => {
      if (canApply) {
        replaceTable(result);
      }
    },
    setSize: (next: number) => replaceTable(createHashTable(next)),
    randomize: () => replaceTable(createHashTable(pairs.length)),
    applyCustomPairs: (next: HashPair[]) =>
      replaceTable({ pairs: next, capacity: capacityFor(next.length) }),
  };
}
