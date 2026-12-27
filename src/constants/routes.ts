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
  hashTable: "/hash-table",
  openAddressing: "/open-addressing",
  set: "/set",
  binarySearchTree: "/binary-search-tree",
  treeTraversals: "/tree-traversals",
  avlTree: "/avl-tree",
  heap: "/heap",
  heapSort: "/heap-sort",
  activitySelection: "/activity-selection",
  fibonacci: "/fibonacci",
  coinChange: "/coin-change",
  knapsack: "/knapsack",
  longestCommonSubsequence: "/longest-common-subsequence",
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
  | typeof APP_ROUTES.quickSort
  | typeof APP_ROUTES.hashTable
  | typeof APP_ROUTES.openAddressing
  | typeof APP_ROUTES.set
  | typeof APP_ROUTES.binarySearchTree
  | typeof APP_ROUTES.treeTraversals
  | typeof APP_ROUTES.avlTree
  | typeof APP_ROUTES.heap
  | typeof APP_ROUTES.heapSort
  | typeof APP_ROUTES.activitySelection
  | typeof APP_ROUTES.fibonacci
  | typeof APP_ROUTES.coinChange
  | typeof APP_ROUTES.knapsack
  | typeof APP_ROUTES.longestCommonSubsequence;

/** Section of the home page that lists the whole learning route. */
export const HOME_ROUTE_SECTION_ID = "route";
