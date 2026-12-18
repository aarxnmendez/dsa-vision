import { useMemo } from "react";
import type { RecursionTreeLink, RecursionTreeNode } from "../../types/recursionTree";
import { motionMs } from "../../utils/pieceMotion";
import { layoutRecursionTree } from "../../utils/recursionTreeLayout";
import { InfiniteCanvas } from "./InfiniteCanvas";
import { RecursionTreeVisualizer } from "./RecursionTreeVisualizer";

interface RecursionTreeStageProps {
  nodes: RecursionTreeNode[];
  links: RecursionTreeLink[];
  /** The call running now; the view follows it when the tree does not fit. */
  activeNodeId: string | null;
  /** Identifies the sorted data, so a new array is framed from scratch. */
  sceneKey: string;
  isFocused: boolean;
  onFocusChange: (focused: boolean, byKeyboard?: boolean) => void;
  stepTransitionMs?: number;
}

export function RecursionTreeStage({
  nodes,
  links,
  activeNodeId,
  sceneKey,
  isFocused,
  onFocusChange,
  stepTransitionMs = 200,
}: RecursionTreeStageProps) {
  const layout = useMemo(() => layoutRecursionTree(nodes, links), [links, nodes]);
  const activeNode = activeNodeId ? layout.nodes.get(activeNodeId) : undefined;

  return (
    <InfiniteCanvas
      worldWidth={layout.width}
      worldHeight={layout.height}
      followX={activeNode?.centerX}
      followY={activeNode?.centerY}
      sceneKey={sceneKey}
      isFocused={isFocused}
      onFocusChange={onFocusChange}
    >
      <RecursionTreeVisualizer
        nodes={nodes}
        links={links}
        layout={layout}
        motionMs={motionMs(stepTransitionMs)}
      />
    </InfiniteCanvas>
  );
}
