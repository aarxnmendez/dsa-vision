import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  generateAvlTreeSteps,
  idleAvlFrame,
  suggestAvlValue,
} from "../algorithms/avlTreeOperations";
import {
  SEARCH_TREE_MUTATIONS,
  generateSearchTreeSteps,
  suggestDeletion,
  suggestInsertion,
  suggestSearch,
} from "../algorithms/searchTreeOperations";
import { idleTreeFrame } from "../algorithms/treeRecorder";
import {
  TREE_DEFAULT_SIZE,
  TREE_MAX_SIZE,
  TREE_MIN_SIZE,
  type InsertionOrder,
  type SearchTreeKind,
  type SearchTreeOperationId,
  type TreeFrame,
  type TreeLessonSteps,
} from "../types/tree";
import { buildAvlTree } from "../utils/avlTree";
import { buildSearchTree, type BinaryTree } from "../utils/binaryTree";
import {
  createTreeValues,
  isSortedAscending,
  orderForBushyTree,
} from "../utils/randomTree";
import { parseSearchTreeSnapshot } from "../utils/visualizerSnapshotParsers";
import { useTreePlayer } from "./useTreePlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

interface SearchTreeLesson {
  /** Catalog id, which is also where the data is saved. */
  id: string;
  operations: readonly SearchTreeOperationId[];
  cost: string;
  firstOperation: SearchTreeOperationId;
  build: (values: readonly number[]) => BinaryTree;
  generate: (
    operation: SearchTreeOperationId,
    values: readonly number[],
    value: number,
  ) => TreeLessonSteps;
  /** A value that makes the operation interesting on that tree. */
  suggest: (operation: SearchTreeOperationId, tree: BinaryTree) => number;
  idleFrame: (tree: BinaryTree, value?: number) => TreeFrame;
}

const LESSONS: Record<SearchTreeKind, SearchTreeLesson> = {
  bst: {
    id: "binary-search-tree",
    operations: ["search", "insert", "delete", "min", "max"],
    cost: "O(h)",
    firstOperation: "search",
    build: buildSearchTree,
    generate: generateSearchTreeSteps,
    suggest: (operation, tree) =>
      operation === "insert"
        ? suggestInsertion(tree)
        : operation === "delete"
          ? suggestDeletion(tree)
          : suggestSearch(tree),
    idleFrame: idleTreeFrame,
  },
  avl: {
    id: "avl-tree",
    operations: ["insert", "delete", "search"],
    cost: "O(log n)",
    firstOperation: "insert",
    build: buildAvlTree,
    generate: generateAvlTreeSteps,
    suggest: suggestAvlValue,
    idleFrame: idleAvlFrame,
  },
};

interface SearchTreeData {
  values: number[];
  operation: SearchTreeOperationId;
  value: number;
}

export function useSearchTreeVisualizer(kind: SearchTreeKind) {
  const { i18n } = useTranslation();
  const lesson = LESSONS[kind];
  const restored = useRestoredSnapshot(lesson.id, parseSearchTreeSnapshot);

  const withSuggestion = useCallback(
    (values: number[], operation: SearchTreeOperationId): SearchTreeData => ({
      values,
      operation,
      value: lesson.suggest(operation, lesson.build(values)),
    }),
    [lesson],
  );
  const [data, setData] = useState<SearchTreeData>(
    () => restored ?? withSuggestion(createTreeValues(TREE_DEFAULT_SIZE), lesson.firstOperation),
  );
  const { values, operation, value } = data;
  usePersistSnapshot(lesson.id, data);

  const { steps, size, result } = useMemo(
    () => lesson.generate(operation, values, value),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [lesson, operation, values, value, i18n.language],
  );
  const tree = useMemo(() => lesson.build(values), [lesson, values]);
  const idleFrame = useMemo(
    () => lesson.idleFrame(tree, operation === "insert" ? value : undefined),
    [lesson, operation, tree, value],
  );
  const player = useTreePlayer({
    steps,
    size,
    idleFrame,
    sceneKey: JSON.stringify([operation, value, values]),
  });

  const canApply =
    SEARCH_TREE_MUTATIONS.includes(operation) &&
    result.length !== values.length &&
    result.length >= TREE_MIN_SIZE &&
    result.length <= TREE_MAX_SIZE;

  const replaceValues = useCallback(
    (next: number[]) => setData((current) => withSuggestion(next, current.operation)),
    [withSuggestion],
  );

  return {
    lesson,
    values,
    operation,
    value,
    order: (values.length > 1 && isSortedAscending(values) ? "sorted" : "random") as InsertionOrder,
    canApply,
    player,
    idle: { nodeCount: tree.size, height: tree.heightOf() },
    setOperation: (next: SearchTreeOperationId) => setData(withSuggestion(values, next)),
    setValue: (next: number) => setData({ ...data, value: next }),
    setOrder: (next: InsertionOrder) =>
      replaceValues(
        next === "sorted"
          ? [...values].sort((left, right) => left - right)
          : orderForBushyTree(values),
      ),
    applyResult: () => {
      if (canApply) {
        replaceValues(result);
      }
    },
    setSize: (next: number) => replaceValues(createTreeValues(next)),
    randomize: () => replaceValues(createTreeValues(values.length)),
    applyCustomDataset: (next: number[]) => replaceValues([...new Set(next)]),
  };
}
