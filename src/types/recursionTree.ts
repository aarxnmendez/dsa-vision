import type { SortBarHighlight } from "./visualizer";

/** State of a call: running now, finished, or waiting. */
export type RecursionNodeHighlight = "default" | "active" | "done";

/** A call of a divide-and-conquer sort, with the slice of the array it works on. */
export interface RecursionTreeNode {
  id: string;
  low: number;
  high: number;
  values: number[];
  cellHighlights: SortBarHighlight[];
  nodeHighlight: RecursionNodeHighlight;
}

export interface RecursionTreeLink {
  fromId: string;
  toId: string;
}
