import { useMemo } from "react";
import type { TreeFrame, TreeSceneSize, TreeStep } from "../types/tree";
import { treeLevelEnds } from "../utils/treeGeometry";
import { useStepPlayer } from "./useStepPlayer";

interface UseTreePlayerOptions<Step extends TreeStep> {
  steps: Step[];
  size: TreeSceneSize;
  /** The tree before the lesson starts. */
  idleFrame: TreeFrame;
  /** Identifies the data and the operation. */
  sceneKey: string;
}

/** Plays the steps of a lesson about trees. */
export function useTreePlayer<Step extends TreeStep>({
  steps,
  size,
  idleFrame,
  sceneKey,
}: UseTreePlayerOptions<Step>) {
  const player = useStepPlayer({ steps, sceneKey });
  const levelEnds = useMemo(
    () => treeLevelEnds([idleFrame, ...steps.map((step) => step.frame)]),
    [idleFrame, steps],
  );

  return { ...player, size, levelEnds, idleFrame };
}

export type TreePlayer = ReturnType<typeof useTreePlayer>;
