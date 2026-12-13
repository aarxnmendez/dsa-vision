import type {
  Graph,
  GraphEdgeState,
  GraphNodeState,
  GraphTraversal,
} from "./graph";

export type GraphOperationId =
  | "add-node"
  | "remove-node"
  | "add-edge"
  | "remove-edge"
  | "has-edge"
  | "neighbors";

export type GraphRepresentation = "list" | "matrix";

export const GRAPH_STRUCTURE_INITIAL_NODES = 6;
export const GRAPH_STRUCTURE_MIN_NODES = 1;
export const GRAPH_STRUCTURE_MAX_WEIGHT = 99;

export interface GraphOperationParams {
  /** Also the target node of remove-node and neighbors. */
  from: string;
  to: string;
  weight: number;
}

export type AdjacencyTone = "active" | "added" | "removed";

export interface AdjacencyEntry {
  to: string;
  weight: number;
}

export interface AdjacencyRow {
  id: string;
  neighbors: AdjacencyEntry[];
}

export interface GraphStructureStep {
  graph: Graph;
  rows: AdjacencyRow[];
  rowTones: Record<string, AdjacencyTone>;
  /** Keyed by `cellKey(row, column)`. */
  cellTones: Record<string, AdjacencyTone>;
  nodeStates: Record<string, GraphNodeState>;
  edgeStates: Record<string, GraphEdgeState>;
  traversal: GraphTraversal | null;
  /** Entries of the representation read or written so far. */
  accesses: number;
  result: string | null;
  statusTitle: string;
  statusDetail: string;
  stepExplanation: string;
  codeKey: string;
  isComplete: boolean;
  isError: boolean;
}

export function cellKey(row: string, column: string): string {
  return `${row}|${column}`;
}
