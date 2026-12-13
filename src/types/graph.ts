export type GraphAlgorithmId =
  | "bfs"
  | "dfs"
  | "topological-sort"
  | "kruskal"
  | "prim"
  | "dijkstra";

export const GRAPH_MIN_NODES = 5;
export const GRAPH_MAX_NODES = 20;
export const GRAPH_DEFAULT_NODES = 7;

export interface GraphNode {
  id: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  weight: number;
}

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
  directed: boolean;
  weighted: boolean;
}

export type GraphNodeState =
  | "default"
  | "frontier"
  | "current"
  | "visited"
  | "removed";

export type GraphEdgeState =
  | "default"
  | "active"
  | "tree"
  | "rejected"
  | "removed";

/** The edge a step walks along, in the direction it is walked. */
export interface GraphTraversal {
  edgeId: string;
  from: string;
  to: string;
}

export type GraphStructureKind =
  | "queue"
  | "callStack"
  | "priorityQueue"
  | "sortedEdges";

export type GraphStructureItemTone = "default" | "active" | "done" | "rejected";

export interface GraphStructureItem {
  label: string;
  tone: GraphStructureItemTone;
}

export type GraphOutputKind =
  | "visitOrder"
  | "topologicalOrder"
  | "mstEdges"
  | "shortestPaths";

export interface GraphStep {
  nodeStates: Record<string, GraphNodeState>;
  edgeStates: Record<string, GraphEdgeState>;
  /** Small label over each node: in-degree (topological sort) or distance (Dijkstra). */
  nodeBadges: Record<string, string>;
  structure: GraphStructureItem[];
  output: string[];
  totalWeight: number | null;
  traversal: GraphTraversal | null;
  statusTitle: string;
  statusDetail: string;
  stepExplanation: string;
  codeKey: string;
  isComplete: boolean;
  isError: boolean;
}

export type GraphDirection = "undirected" | "directed";

export type GraphLabelMode = "letters" | "numbers";

/** How ties are broken when several nodes or edges could be picked next. */
export type GraphOrderMode = "sorted" | "random";

export interface GraphAlgorithmConfig {
  /** Graph types the algorithm supports; the first one is the default. */
  directions: readonly GraphDirection[];
  /** Directed graphs must have no cycles (topological sort). */
  acyclic: boolean;
  weighted: boolean;
  needsStartNode: boolean;
  structureKind: GraphStructureKind;
  outputKind: GraphOutputKind;
  /** Header badges on the visualizer page. */
  timeComplexity: string;
  spaceComplexity: string;
}

export const GRAPH_ALGORITHM_CONFIG: Record<GraphAlgorithmId, GraphAlgorithmConfig> = {
  bfs: {
    directions: ["undirected", "directed"],
    acyclic: false,
    weighted: false,
    needsStartNode: true,
    structureKind: "queue",
    outputKind: "visitOrder",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  dfs: {
    directions: ["undirected", "directed"],
    acyclic: false,
    weighted: false,
    needsStartNode: true,
    structureKind: "callStack",
    outputKind: "visitOrder",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  "topological-sort": {
    directions: ["directed"],
    acyclic: true,
    weighted: false,
    needsStartNode: false,
    structureKind: "queue",
    outputKind: "topologicalOrder",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  kruskal: {
    directions: ["undirected"],
    acyclic: false,
    weighted: true,
    needsStartNode: false,
    structureKind: "sortedEdges",
    outputKind: "mstEdges",
    timeComplexity: "O(E log E)",
    spaceComplexity: "O(V + E)",
  },
  prim: {
    directions: ["undirected"],
    acyclic: false,
    weighted: true,
    needsStartNode: true,
    structureKind: "priorityQueue",
    outputKind: "mstEdges",
    timeComplexity: "O(E log V)",
    spaceComplexity: "O(V + E)",
  },
  dijkstra: {
    directions: ["undirected", "directed"],
    acyclic: false,
    weighted: true,
    needsStartNode: true,
    structureKind: "priorityQueue",
    outputKind: "shortestPaths",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V + E)",
  },
};
