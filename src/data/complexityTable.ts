export interface StructureComplexityRow {
  access: string;
  search: string;
  insert: string;
  remove: string;
  space: string;
}

export interface AlgorithmComplexityRow {
  best: string;
  average: string;
  worst: string;
  space: string;
  /** null when stability does not apply (searching and traversals). */
  stable: boolean | null;
}

/** Keyed by catalog id; rows mirror the complexity tables on each visualizer page. */
export const STRUCTURE_COMPLEXITY: Record<string, StructureComplexityRow> = {
  array: {
    access: "O(1)",
    search: "O(n)",
    insert: "O(n)",
    remove: "O(n)",
    space: "O(n)",
  },
  "linked-list": {
    access: "O(n)",
    search: "O(n)",
    insert: "O(1)",
    remove: "O(1)",
    space: "O(n)",
  },
  stack: {
    access: "O(n)",
    search: "O(n)",
    insert: "O(1)",
    remove: "O(1)",
    space: "O(n)",
  },
  queue: {
    access: "O(n)",
    search: "O(n)",
    insert: "O(1)",
    remove: "O(1)",
    space: "O(n)",
  },
  "hash-table": {
    access: "O(n)",
    search: "O(1)",
    insert: "O(1)",
    remove: "O(1)",
    space: "O(n)",
  },
  "open-addressing": {
    access: "O(n)",
    search: "O(1)",
    insert: "O(1)",
    remove: "O(1)",
    space: "O(n)",
  },
  set: {
    access: "O(n)",
    search: "O(1)",
    insert: "O(1)",
    remove: "O(1)",
    space: "O(n)",
  },
  "binary-search-tree": {
    access: "O(n)",
    search: "O(log n)",
    insert: "O(log n)",
    remove: "O(log n)",
    space: "O(n)",
  },
  "avl-tree": {
    access: "O(n)",
    search: "O(log n)",
    insert: "O(log n)",
    remove: "O(log n)",
    space: "O(n)",
  },
  heap: {
    access: "O(n)",
    search: "O(n)",
    insert: "O(log n)",
    remove: "O(log n)",
    space: "O(n)",
  },
};

export const ALGORITHM_COMPLEXITY: Record<string, AlgorithmComplexityRow> = {
  "sequential-search": {
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)",
    space: "O(1)",
    stable: null,
  },
  "binary-search": {
    best: "O(1)",
    average: "O(log n)",
    worst: "O(log n)",
    space: "O(1)",
    stable: null,
  },
  "selection-sort": {
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: false,
  },
  "insertion-sort": {
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
    stable: true,
  },
  "merge-sort": {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    stable: true,
  },
  "quick-sort": {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n)",
    stable: false,
  },
  "heap-sort": {
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(1)",
    stable: false,
  },
  "tree-traversals": {
    best: "O(n)",
    average: "O(n)",
    worst: "O(n)",
    space: "O(n)",
    stable: null,
  },
};

export type GraphKind = "any" | "dag" | "weighted" | "nonNegative";

export interface GraphComplexityRow {
  time: string;
  space: string;
  graph: GraphKind;
}

export const GRAPH_COMPLEXITY: Record<string, GraphComplexityRow> = {
  bfs: { time: "O(V + E)", space: "O(V)", graph: "any" },
  dfs: { time: "O(V + E)", space: "O(V)", graph: "any" },
  "topological-sort": { time: "O(V + E)", space: "O(V)", graph: "dag" },
  kruskal: { time: "O(E log E)", space: "O(V + E)", graph: "weighted" },
  prim: { time: "O(E log V)", space: "O(V + E)", graph: "weighted" },
  dijkstra: { time: "O((V + E) log V)", space: "O(V + E)", graph: "nonNegative" },
};

export type TechniqueKind = "greedy" | "dynamic";

export interface TechniqueComplexityRow {
  time: string;
  space: string;
  approach: TechniqueKind;
}

export const TECHNIQUE_COMPLEXITY: Record<string, TechniqueComplexityRow> = {
  "activity-selection": { time: "O(n log n)", space: "O(n)", approach: "greedy" },
  fibonacci: { time: "O(n)", space: "O(n)", approach: "dynamic" },
  "coin-change": { time: "O(n · C)", space: "O(C)", approach: "dynamic" },
  knapsack: { time: "O(n · W)", space: "O(n · W)", approach: "dynamic" },
  "longest-common-subsequence": { time: "O(n · m)", space: "O(n · m)", approach: "dynamic" },
};

export interface RepresentationComplexityRow {
  addNode: string;
  removeNode: string;
  addEdge: string;
  removeEdge: string;
  hasEdge: string;
  neighbors: string;
  space: string;
}

export const GRAPH_REPRESENTATION_COMPLEXITY: Record<
  "list" | "matrix",
  RepresentationComplexityRow
> = {
  list: {
    addNode: "O(1)",
    removeNode: "O(V + E)",
    addEdge: "O(deg u)",
    removeEdge: "O(deg u + deg v)",
    hasEdge: "O(deg u)",
    neighbors: "O(deg u)",
    space: "O(V + E)",
  },
  matrix: {
    addNode: "O(V)",
    removeNode: "O(V²)",
    addEdge: "O(1)",
    removeEdge: "O(1)",
    hasEdge: "O(1)",
    neighbors: "O(V)",
    space: "O(V²)",
  },
};

type ComplexityTone = "complexity-success" | "complexity-tertiary" | "complexity-error";

export function complexityTone(value: string): ComplexityTone {
  if (value === "O(1)" || value === "O(log n)") {
    return "complexity-success";
  }
  if (value === "O(V²)") {
    return "complexity-error";
  }
  if (
    value.includes("deg") ||
    value === "O(n)" ||
    value === "O(n log n)" ||
    /\b[VECWm]\b/.test(value)
  ) {
    return "complexity-tertiary";
  }
  return "complexity-error";
}
