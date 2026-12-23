import type { TreeFrame, TreeSceneSize, TreeSlot } from "../types/tree";
import type { WorldItem } from "./canvasView";

export interface Point {
  x: number;
  y: number;
}

export const TREE_NODE_RADIUS = 22;
/** A value being looked for is smaller, so it hides behind the node it finds. */
export const TREE_TOKEN_RADIUS = 16;
/** Two nodes of the same level are always two columns apart, so they never touch. */
const COLUMN_WIDTH = 42;
const LEVEL_HEIGHT = 74;
/** Room around the nodes for their shadow, their ring and their badge. */
const MARGIN = TREE_NODE_RADIUS + 18;
/** How far a node gets from its center, with its badge. */
const NODE_REACH = TREE_NODE_RADIUS + 12;

export function treeSlotPoint({ column, level }: TreeSlot): Point {
  return { x: MARGIN + column * COLUMN_WIDTH, y: MARGIN + level * LEVEL_HEIGHT };
}

/** The end of each level's rightmost node, counting every step of a lesson. */
export function treeLevelEnds(frames: TreeFrame[]): WorldItem[] {
  const lastColumns: number[] = [];
  for (const { nodes, places = [] } of frames) {
    for (const { column, level } of [...nodes, ...places]) {
      lastColumns[level] = Math.max(lastColumns[level] ?? 0, column);
    }
  }
  return lastColumns.map((column, level) => {
    const { x, y } = treeSlotPoint({ column, level });
    return { right: x + NODE_REACH, top: y - NODE_REACH };
  });
}

export function treeWorldSize({ columns, levels }: TreeSceneSize) {
  return {
    width: 2 * MARGIN + (columns - 1) * COLUMN_WIDTH,
    height: 2 * MARGIN + (levels - 1) * LEVEL_HEIGHT,
  };
}
