import type { RecursionNodeHighlight } from "../types/recursionTree";
import type { SortBarHighlight } from "../types/visualizer";
import { STATE_SVG_FILL, type PieceState } from "./visualizerTokens";

const CELL_STATE: Record<SortBarHighlight, PieceState> = {
  default: "idle",
  active: "current",
  comparing: "compare",
  swapping: "compare",
  minimum: "compare",
  pivot: "pivot",
  sorted: "done",
};

export function recursionCellPaint(highlight: SortBarHighlight): {
  fill: string;
  text: string;
} {
  const state = CELL_STATE[highlight];
  return {
    fill: STATE_SVG_FILL[state],
    text: state === "idle" ? "var(--color-on-surface)" : "var(--color-state-ink)",
  };
}

/** Outline of a call: the one running, a finished one and one that waits. */
export const RECURSION_FRAME_STYLE: Record<
  RecursionNodeHighlight,
  { stroke: string; strokeWidth: number }
> = {
  default: { stroke: "var(--color-edge)", strokeWidth: 2 },
  active: { stroke: "var(--color-primary)", strokeWidth: 3.5 },
  done: { stroke: "var(--color-state-done)", strokeWidth: 3 },
};
