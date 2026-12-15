export const APP_ROUTES = {
  catalog: "/",
  array: "/array",
  linkedList: "/linked-list",
  stack: "/stack",
  queue: "/queue",
  graph: "/graph",
  bfs: "/bfs",
  dfs: "/dfs",
  topologicalSort: "/topological-sort",
  kruskal: "/kruskal",
  prim: "/prim",
  dijkstra: "/dijkstra",
  binarySearch: "/binary-search",
  selectionSort: "/selection-sort",
  insertionSort: "/insertion-sort",
  mergeSort: "/merge-sort",
  quickSort: "/quick-sort",
  sequentialSearch: "/sequential-search",
  bigONotation: "/big-o-notation",
  cheatSheet: "/big-o-cheat-sheet",
} as const;

export type AppRoute = (typeof APP_ROUTES)[keyof typeof APP_ROUTES];

export type VisualizerRoute =
  | typeof APP_ROUTES.array
  | typeof APP_ROUTES.linkedList
  | typeof APP_ROUTES.stack
  | typeof APP_ROUTES.queue
  | typeof APP_ROUTES.graph
  | typeof APP_ROUTES.bfs
  | typeof APP_ROUTES.dfs
  | typeof APP_ROUTES.topologicalSort
  | typeof APP_ROUTES.kruskal
  | typeof APP_ROUTES.prim
  | typeof APP_ROUTES.dijkstra
  | typeof APP_ROUTES.binarySearch
  | typeof APP_ROUTES.sequentialSearch
  | typeof APP_ROUTES.selectionSort
  | typeof APP_ROUTES.insertionSort
  | typeof APP_ROUTES.mergeSort
  | typeof APP_ROUTES.quickSort;

/** @deprecated Use APP_ROUTES */
export const ROUTE_PATHS = APP_ROUTES;

/** Section of the home page that lists the whole learning route. */
export const HOME_ROUTE_SECTION_ID = "route";
