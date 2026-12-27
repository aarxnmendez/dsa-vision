import { useTranslation } from "react-i18next";
import type { LegendItem } from "../components/ui/Legend";

/** States each visualizer paints, in the order a learner meets them. */
const LEGENDS = {
  selectionSort: [
    { key: "unsorted", state: "idle" },
    { key: "slotToFill", state: "current" },
    { key: "comparingOrMin", state: "compare" },
    { key: "sorted", state: "done" },
  ],
  insertionSort: [
    { key: "unsorted", state: "idle" },
    { key: "key", state: "current" },
    { key: "comparingOrShifting", state: "compare" },
    { key: "sorted", state: "done" },
  ],
  mergeSort: [
    { key: "unsorted", state: "idle" },
    { key: "comparing", state: "compare" },
    { key: "merged", state: "done" },
  ],
  quickSort: [
    { key: "unsorted", state: "idle" },
    { key: "pivot", state: "pivot" },
    { key: "comparing", state: "compare" },
    { key: "inPlace", state: "done" },
  ],
  sequentialSearch: [
    { key: "comparing", state: "compare" },
    { key: "discarded", state: "faded" },
    { key: "found", state: "done" },
  ],
  binarySearch: [
    { key: "rangeEnds", state: "queued" },
    { key: "comparing", state: "compare" },
    { key: "discarded", state: "faded" },
    { key: "found", state: "done" },
  ],
  array: [
    { key: "reading", state: "current" },
    { key: "shifting", state: "compare" },
    { key: "insertedOrFound", state: "done" },
    { key: "freeSlot", state: "ghost" },
  ],
  linkedList: [
    { key: "walking", state: "current" },
    { key: "newNode", state: "queued" },
    { key: "linkedOrFound", state: "done" },
    { key: "unlinking", state: "pivot" },
  ],
  stack: [
    { key: "top", state: "current" },
    { key: "entering", state: "queued" },
    { key: "leaving", state: "pivot" },
  ],
  queue: [
    { key: "front", state: "current" },
    { key: "rear", state: "done" },
    { key: "entering", state: "queued" },
    { key: "leaving", state: "pivot" },
  ],
  graph: [
    { key: "currentNode", state: "current", shape: "node" },
    { key: "otherEnd", state: "queued", shape: "node" },
    { key: "addedOrFound", state: "done", shape: "node" },
    { key: "removed", state: "pivot", shape: "node" },
  ],
  binarySearchTree: [
    { key: "comparing", state: "current", shape: "node" },
    { key: "discarded", state: "faded", shape: "node" },
    { key: "targetOrSuccessor", state: "queued", shape: "node" },
    { key: "foundOrNew", state: "done", shape: "node" },
    { key: "removed", state: "pivot", shape: "node" },
  ],
  treeTraversals: [
    { key: "currentNode", state: "current", shape: "node" },
    { key: "waiting", state: "queued", shape: "node" },
    { key: "visited", state: "done", shape: "node" },
  ],
  avlTree: [
    { key: "currentNode", state: "current", shape: "node" },
    { key: "targetOrSuccessor", state: "queued", shape: "node" },
    { key: "unbalanced", state: "pivot", shape: "node" },
    { key: "heavySide", state: "compare", shape: "node" },
    { key: "foundOrRotated", state: "done", shape: "node" },
  ],
  heap: [
    { key: "movingValue", state: "current", shape: "node" },
    { key: "comparing", state: "compare", shape: "node" },
    { key: "inPlace", state: "done", shape: "node" },
    { key: "leaving", state: "pivot", shape: "node" },
    { key: "settledSubtree", state: "done", shape: "edge" },
  ],
  heapSort: [
    { key: "movingValue", state: "current", shape: "node" },
    { key: "comparing", state: "compare", shape: "node" },
    { key: "maximum", state: "pivot", shape: "node" },
    { key: "inPlace", state: "done", shape: "node" },
    { key: "settledSubtree", state: "done", shape: "edge" },
  ],
  hashTable: [
    { key: "currentBucket", state: "current" },
    { key: "comparing", state: "compare" },
    { key: "insertedOrFound", state: "done" },
    { key: "removed", state: "pivot" },
  ],
  openAddressing: [
    { key: "searchedKey", state: "queued" },
    { key: "currentSlot", state: "current" },
    { key: "checked", state: "compare" },
    { key: "insertedOrFound", state: "done" },
    { key: "removed", state: "pivot" },
  ],
  set: [
    { key: "askedValue", state: "current" },
    { key: "alreadyInSet", state: "compare" },
    { key: "keptValue", state: "done" },
  ],
  activitySelection: [
    { key: "lookedAt", state: "current" },
    { key: "clashes", state: "compare" },
    { key: "chosen", state: "done" },
    { key: "leftOut", state: "faded" },
  ],
  fibonacciNaive: [
    { key: "runningCall", state: "current" },
    { key: "waitingCall", state: "queued" },
    { key: "solved", state: "done" },
    { key: "repeatedWork", state: "pivot" },
  ],
  fibonacciMemo: [
    { key: "runningCall", state: "current" },
    { key: "waitingCall", state: "queued" },
    { key: "solved", state: "done" },
    { key: "fromMemory", state: "compare" },
  ],
  table: [
    { key: "beingFilled", state: "current" },
    { key: "cellUsed", state: "compare" },
    { key: "inSolution", state: "done" },
  ],
  coinChange: [
    { key: "chosenCoin", state: "current" },
    { key: "tooLarge", state: "faded" },
    { key: "paidCoin", state: "done" },
  ],
  bfs: [
    { key: "currentNode", state: "current", shape: "node" },
    { key: "inQueue", state: "queued", shape: "node" },
    { key: "visited", state: "done", shape: "node" },
    { key: "usedEdge", state: "done", shape: "edge" },
    { key: "discardedEdge", state: "ghost", shape: "edge" },
  ],
  dfs: [
    { key: "currentNode", state: "current", shape: "node" },
    { key: "inStack", state: "queued", shape: "node" },
    { key: "finished", state: "done", shape: "node" },
    { key: "usedEdge", state: "done", shape: "edge" },
    { key: "discardedEdge", state: "ghost", shape: "edge" },
  ],
  "topological-sort": [
    { key: "currentNode", state: "current", shape: "node" },
    { key: "inQueue", state: "queued", shape: "node" },
    { key: "ordered", state: "done", shape: "node" },
    { key: "processedEdge", state: "done", shape: "edge" },
  ],
  kruskal: [
    { key: "connected", state: "done", shape: "node" },
    { key: "chosenEdge", state: "done", shape: "edge" },
    { key: "discardedEdge", state: "ghost", shape: "edge" },
  ],
  prim: [
    { key: "inTree", state: "done", shape: "node" },
    { key: "reachable", state: "queued", shape: "node" },
    { key: "chosenEdge", state: "done", shape: "edge" },
    { key: "discardedEdge", state: "ghost", shape: "edge" },
  ],
  dijkstra: [
    { key: "currentNode", state: "current", shape: "node" },
    { key: "inQueue", state: "queued", shape: "node" },
    { key: "finalDistance", state: "done", shape: "node" },
    { key: "shortestPath", state: "done", shape: "edge" },
    { key: "discardedEdge", state: "ghost", shape: "edge" },
  ],
} as const;

export type LegendId = keyof typeof LEGENDS;

export function useLegend(id: LegendId): LegendItem[] {
  const { t } = useTranslation("common");

  return LEGENDS[id].map(({ key, ...item }) => ({ ...item, label: t(`legend.${key}`) }));
}
