import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { idleTreeFrame } from "../algorithms/treeRecorder";
import { generateTraversalSteps } from "../algorithms/treeTraversals";
import { TREE_DEFAULT_SIZE, type TraversalOrder } from "../types/tree";
import { buildSearchTree } from "../utils/binaryTree";
import { createTreeValues } from "../utils/randomTree";
import { parseTraversalSnapshot } from "../utils/visualizerSnapshotParsers";
import { useTreePlayer } from "./useTreePlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "tree-traversals";

export function useTraversalVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseTraversalSnapshot);
  const [values, setValues] = useState(
    () => restored?.values ?? createTreeValues(TREE_DEFAULT_SIZE),
  );
  const [order, setOrder] = useState<TraversalOrder>(restored?.order ?? "inorder");
  usePersistSnapshot(LESSON_ID, { values, order });

  const { steps, size } = useMemo(
    () => generateTraversalSteps(order, values),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [order, values, i18n.language],
  );
  const idleFrame = useMemo(() => idleTreeFrame(buildSearchTree(values)), [values]);
  const player = useTreePlayer({
    steps,
    size,
    idleFrame,
    sceneKey: JSON.stringify([order, values]),
  });

  return {
    values,
    order,
    player,
    setOrder,
    setSize: (next: number) => setValues(createTreeValues(next)),
    randomize: () => setValues(createTreeValues(values.length)),
    applyCustomDataset: (next: number[]) => setValues([...new Set(next)]),
  };
}
