export type CatalogSectionId =
  | "dataStructures"
  | "searching"
  | "sorting"
  | "graphs";

export interface CatalogSectionDefinition {
  id: CatalogSectionId;
  algorithmIds: readonly string[];
}

export const CATALOG_SECTIONS: readonly CatalogSectionDefinition[] = [
  {
    id: "dataStructures",
    algorithmIds: ["array", "linked-list", "stack", "queue", "graph"],
  },
  {
    id: "searching",
    algorithmIds: ["sequential-search", "binary-search"],
  },
  {
    id: "sorting",
    algorithmIds: ["selection-sort", "insertion-sort", "merge-sort", "quick-sort"],
  },
  {
    id: "graphs",
    algorithmIds: ["bfs", "dfs", "topological-sort", "kruskal", "prim", "dijkstra"],
  },
] as const;
