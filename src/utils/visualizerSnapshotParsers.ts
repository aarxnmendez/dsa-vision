import type { PivotStrategy } from "../algorithms/quickSort";
import type {
  GraphOperationId,
  GraphOperationParams,
  GraphRepresentation,
} from "../types/graphStructure";
import type {
  Graph,
  GraphDirection,
  GraphEdge,
  GraphNode,
  GraphOrderMode,
} from "../types/graph";
import type { ArrayOperationId } from "../types/arrayStructure";
import {
  HASH_MAX_ENTRIES,
  HASH_MIN_ENTRIES,
  HASH_MIN_VALUE,
  type HashPair,
  OPEN_CAPACITY,
  OPEN_MAX_KEYS,
  OPEN_MIN_KEY,
  OPEN_MIN_KEYS,
  SET_LIST_MAX_SIZE,
  SET_LIST_MIN_SIZE,
  SET_MAX_SIZE,
  SET_MIN_SIZE,
  type HashTableOperationId,
  type OpenAddressingOperationId,
  type ProbingKind,
  type SetOperationId,
  type SlotContent,
} from "../types/hashing";
import type {
  LinkedListOperationId,
  LinkedListType,
} from "../types/linkedListStructure";
import type { QueueOperationId } from "../types/queueStructure";
import { QUEUE_MAX_CAPACITY } from "../types/queueStructure";
import {
  TREE_MAX_SIZE,
  TREE_MIN_SIZE,
  type HeapKind,
  type HeapOperationId,
  type SearchTreeOperationId,
  type TraversalOrder,
} from "../types/tree";
import type { StackOperationId } from "../types/stackStructure";
import { STACK_MAX_CAPACITY } from "../types/stackStructure";
import { MAX_DATA_VALUE } from "../constants/dataLimits";
import { cleanHashKey } from "./customInput";
import { capacityFor } from "./hashTable";
import { keysOf, probePath } from "./openAddressing";
import type { QueueDataset } from "./randomQueue";
import type { RandomArrayDataset } from "./randomArray";
import type { RandomLinkedListDataset } from "./randomLinkedList";
import type { RandomStackDataset } from "./randomStack";
import {
  ACTIVITY_MAX_COUNT,
  ACTIVITY_MAX_HOUR,
  ACTIVITY_MIN_COUNT,
  ACTIVITY_MIN_HOUR,
  COIN_MAX_AMOUNT,
  COIN_MAX_KINDS,
  COIN_MIN_AMOUNT,
  COIN_MIN_KINDS,
  FIBONACCI_MAX_N,
  FIBONACCI_MIN_N,
  KNAPSACK_MAX_CAPACITY,
  KNAPSACK_MAX_ITEMS,
  KNAPSACK_MAX_VALUE,
  KNAPSACK_MIN_CAPACITY,
  KNAPSACK_MIN_ITEMS,
  LCS_MAX_LETTERS,
  LCS_MIN_LETTERS,
  type Activity,
  type ActivityRuleId,
  type CoinInput,
  type CoinMode,
  type FibonacciMode,
  type HourRange,
  type KnapsackInput,
  type KnapsackItem,
  type LcsInput,
} from "../types/techniques";
import { toActivities } from "./activities";
import { sortCoins } from "./coins";
import { itemId } from "./knapsack";
import {
  asNumber,
  asNumberArray,
  asOneOf,
  asRecord,
} from "./visualizerSnapshot";

const ARRAY_OPERATION_IDS: readonly ArrayOperationId[] = [
  "access",
  "linear-search",
  "insert-start",
  "insert-middle",
  "insert-end",
  "delete-start",
  "delete-middle",
  "delete-end",
];

const LINKED_LIST_TYPES: readonly LinkedListType[] = [
  "singly",
  "doubly",
  "circular",
];

const LINKED_LIST_OPERATION_IDS: readonly LinkedListOperationId[] = [
  "insert-at-head",
  "insert-at-tail",
  "insert-at-index",
  "delete-head",
  "delete-tail",
  "delete-value",
  "search",
  "reverse",
];

const STACK_OPERATION_IDS: readonly StackOperationId[] = [
  "push",
  "pop",
  "peek",
  "clear",
];

const QUEUE_OPERATION_IDS: readonly QueueOperationId[] = [
  "enqueue",
  "dequeue",
  "peek",
  "clear",
];

const PIVOT_STRATEGIES: readonly PivotStrategy[] = [
  "first",
  "middle",
  "last",
  "random",
];

export interface ArraySnapshot {
  arraySize: number;
  dataset: RandomArrayDataset;
  operation: ArrayOperationId;
  operationIndex: number;
}

export function parseArraySnapshot(raw: unknown): ArraySnapshot | null {
  const root = asRecord(raw);
  const dataset = asRecord(root?.dataset);
  const array = asNumberArray(dataset?.array);
  const searchTarget = asNumber(dataset?.searchTarget);
  const operationValue = asNumber(dataset?.operationValue);
  const operation = asOneOf(root?.operation, ARRAY_OPERATION_IDS);
  const operationIndex = asNumber(root?.operationIndex);
  const arraySize = asNumber(root?.arraySize);

  if (
    !array ||
    searchTarget === null ||
    operationValue === null ||
    !operation ||
    operationIndex === null ||
    arraySize === null
  ) {
    return null;
  }

  return {
    arraySize,
    dataset: { array, searchTarget, operationValue },
    operation,
    operationIndex,
  };
}

export interface LinkedListSnapshot {
  listSize: number;
  listType: LinkedListType;
  dataset: RandomLinkedListDataset;
  operation: LinkedListOperationId;
}

export function parseLinkedListSnapshot(
  raw: unknown,
): LinkedListSnapshot | null {
  const root = asRecord(raw);
  const dataset = asRecord(root?.dataset);
  const values = asNumberArray(dataset?.values);
  const operationValue = asNumber(dataset?.operationValue);
  const searchTarget = asNumber(dataset?.searchTarget);
  const operationIndex = asNumber(dataset?.operationIndex);
  const listType = asOneOf(root?.listType, LINKED_LIST_TYPES);
  const operation = asOneOf(root?.operation, LINKED_LIST_OPERATION_IDS);
  const listSize = asNumber(root?.listSize);

  if (
    !values ||
    operationValue === null ||
    searchTarget === null ||
    operationIndex === null ||
    !listType ||
    !operation ||
    listSize === null
  ) {
    return null;
  }

  return {
    listSize,
    listType,
    dataset: { values, operationValue, searchTarget, operationIndex },
    operation,
  };
}

export interface StackSnapshot {
  stackSize: number;
  dataset: RandomStackDataset;
  operation: StackOperationId;
}

export function parseStackSnapshot(raw: unknown): StackSnapshot | null {
  const root = asRecord(raw);
  const dataset = asRecord(root?.dataset);
  const values = asNumberArray(dataset?.values);
  const pushValue = asNumber(dataset?.pushValue);
  const operation = asOneOf(root?.operation, STACK_OPERATION_IDS);
  const stackSize = asNumber(root?.stackSize);

  if (!values || pushValue === null || !operation || stackSize === null) {
    return null;
  }

  return {
    stackSize,
    dataset: { values: values.slice(0, STACK_MAX_CAPACITY), pushValue },
    operation,
  };
}

export interface QueueSnapshot {
  queueSize: number;
  dataset: QueueDataset;
  operation: QueueOperationId;
}

export function parseQueueSnapshot(raw: unknown): QueueSnapshot | null {
  const root = asRecord(raw);
  const dataset = asRecord(root?.dataset);
  const values = asNumberArray(dataset?.values);
  const enqueueValue = asNumber(dataset?.enqueueValue);
  const operation = asOneOf(root?.operation, QUEUE_OPERATION_IDS);
  const queueSize = asNumber(root?.queueSize);

  if (!values || enqueueValue === null || !operation || queueSize === null) {
    return null;
  }

  return {
    queueSize,
    dataset: { values: values.slice(0, QUEUE_MAX_CAPACITY), enqueueValue },
    operation,
  };
}

export interface SearchSnapshot {
  arraySize: number;
  dataset: { array: number[]; target: number };
}

export function parseSearchSnapshot(raw: unknown): SearchSnapshot | null {
  const root = asRecord(raw);
  const dataset = asRecord(root?.dataset);
  const array = asNumberArray(dataset?.array);
  const target = asNumber(dataset?.target);
  const arraySize = asNumber(root?.arraySize);

  if (!array || target === null || arraySize === null) {
    return null;
  }

  return { arraySize, dataset: { array, target } };
}

export interface SortSnapshot {
  arraySize: number;
  array: number[];
}

export function parseSortSnapshot(raw: unknown): SortSnapshot | null {
  const root = asRecord(raw);
  const array = asNumberArray(root?.array);
  const arraySize = asNumber(root?.arraySize);

  if (!array || arraySize === null) {
    return null;
  }

  return { arraySize, array };
}

export interface QuickSortSnapshot extends SortSnapshot {
  pivotStrategy: PivotStrategy;
}

export function parseQuickSortSnapshot(raw: unknown): QuickSortSnapshot | null {
  const sort = parseSortSnapshot(raw);
  const pivotStrategy = asOneOf(asRecord(raw)?.pivotStrategy, PIVOT_STRATEGIES);

  return sort && pivotStrategy ? { ...sort, pivotStrategy } : null;
}

/** Values of a heap: as many as a tree can have, repeated ones included. */
function asHeapValues(raw: unknown): number[] | null {
  const values = asNumberArray(raw);
  return values && values.length >= TREE_MIN_SIZE && values.length <= TREE_MAX_SIZE
    ? values
    : null;
}

/** Values of a search tree: the same, with none repeated. */
function asTreeValues(raw: unknown): number[] | null {
  const values = asHeapValues(raw);
  return values && new Set(values).size === values.length ? values : null;
}

const SEARCH_TREE_OPERATION_IDS: readonly SearchTreeOperationId[] = [
  "search",
  "insert",
  "delete",
  "min",
  "max",
];

export interface SearchTreeSnapshot {
  values: number[];
  operation: SearchTreeOperationId;
  value: number;
}

export function parseSearchTreeSnapshot(raw: unknown): SearchTreeSnapshot | null {
  const root = asRecord(raw);
  const values = asTreeValues(root?.values);
  const operation = asOneOf(root?.operation, SEARCH_TREE_OPERATION_IDS);
  const value = asNumber(root?.value);

  return values && operation && value !== null ? { values, operation, value } : null;
}

const TRAVERSAL_ORDERS: readonly TraversalOrder[] = [
  "inorder",
  "preorder",
  "postorder",
  "level",
];

export interface TraversalSnapshot {
  values: number[];
  order: TraversalOrder;
}

export function parseTraversalSnapshot(raw: unknown): TraversalSnapshot | null {
  const root = asRecord(raw);
  const values = asTreeValues(root?.values);
  const order = asOneOf(root?.order, TRAVERSAL_ORDERS);

  return values && order ? { values, order } : null;
}

const HEAP_KINDS: readonly HeapKind[] = ["max", "min"];

const HEAP_OPERATION_IDS: readonly HeapOperationId[] = ["insert", "extract", "peek", "build"];

export interface HeapSnapshot {
  values: number[];
  kind: HeapKind;
  operation: HeapOperationId;
  value: number;
}

export function parseHeapSnapshot(raw: unknown): HeapSnapshot | null {
  const root = asRecord(raw);
  const values = asHeapValues(root?.values);
  const kind = asOneOf(root?.kind, HEAP_KINDS);
  const operation = asOneOf(root?.operation, HEAP_OPERATION_IDS);
  const value = asNumber(root?.value);

  return values && kind && operation && value !== null
    ? { values, kind, operation, value }
    : null;
}

export interface HeapSortSnapshot {
  values: number[];
}

export function parseHeapSortSnapshot(raw: unknown): HeapSortSnapshot | null {
  const values = asHeapValues(asRecord(raw)?.values);
  return values && { values };
}

const HASH_TABLE_OPERATION_IDS: readonly HashTableOperationId[] = ["put", "get", "remove"];

function parseHashPair(raw: unknown): HashPair | null {
  const pair = asRecord(raw);
  const value = asNumber(pair?.value);
  const key = pair?.key;
  return typeof key === "string" &&
    key !== "" &&
    key === cleanHashKey(key) &&
    value !== null &&
    value >= HASH_MIN_VALUE &&
    value <= MAX_DATA_VALUE
    ? { key, value }
    : null;
}

export interface HashTableSnapshot {
  pairs: HashPair[];
  capacity: number;
  operation: HashTableOperationId;
  key: string;
  value: number;
}

export function parseHashTableSnapshot(raw: unknown): HashTableSnapshot | null {
  const root = asRecord(raw);
  const pairs = Array.isArray(root?.pairs) ? root.pairs.map(parseHashPair) : [];
  const capacity = asNumber(root?.capacity);
  const operation = asOneOf(root?.operation, HASH_TABLE_OPERATION_IDS);
  // What the operation works with is a pair too, with the same limits.
  const target = parseHashPair(root);
  if (
    pairs.length < HASH_MIN_ENTRIES ||
    pairs.length > HASH_MAX_ENTRIES ||
    pairs.some((pair) => pair === null) ||
    new Set(pairs.map((pair) => pair?.key)).size !== pairs.length ||
    !operation ||
    !target
  ) {
    return null;
  }

  // A table keeps its buckets when it empties, but never has fewer than it needs.
  const needed = capacityFor(pairs.length);
  const isPossible =
    capacity !== null && capacity >= needed && capacity <= capacityFor(HASH_MAX_ENTRIES);
  return isPossible && Number.isInteger(Math.log2(capacity))
    ? { pairs: pairs as HashPair[], capacity, operation, ...target }
    : null;
}

const OPEN_OPERATION_IDS: readonly OpenAddressingOperationId[] = ["insert", "search", "delete"];
const PROBING_KINDS: readonly ProbingKind[] = ["linear", "double"];

export interface OpenAddressingSnapshot {
  slots: SlotContent[];
  kind: ProbingKind;
  operation: OpenAddressingOperationId;
  key: number;
}

function asOpenKey(raw: unknown): number | null {
  const key = asNumber(raw);
  return key !== null && Number.isInteger(key) && key >= OPEN_MIN_KEY && key <= MAX_DATA_VALUE
    ? key
    : null;
}

export function parseOpenAddressingSnapshot(raw: unknown): OpenAddressingSnapshot | null {
  const root = asRecord(raw);
  const kind = asOneOf(root?.kind, PROBING_KINDS);
  const operation = asOneOf(root?.operation, OPEN_OPERATION_IDS);
  const key = asOpenKey(root?.key);
  if (!Array.isArray(root?.slots) || root.slots.length !== OPEN_CAPACITY) {
    return null;
  }

  const slots = root.slots.map((slot) => (slot === "deleted" ? slot : asOpenKey(slot)));
  const keys = keysOf(slots);
  if (!kind || !operation || key === null || keys.length < OPEN_MIN_KEYS || keys.length > OPEN_MAX_KEYS) {
    return null;
  }
  // Every key has to be where a search for it would end.
  const isReachable = slots.every(
    (slot, index) => typeof slot !== "number" || probePath(slots, slot, kind).at(-1) === index,
  );
  return isReachable ? { slots, kind, operation, key } : null;
}

const SET_OPERATION_IDS: readonly SetOperationId[] = [
  "unique",
  "union",
  "intersection",
  "difference",
];

export interface SetSnapshot {
  operation: SetOperationId;
  /** The list whose repeated values are taken out. */
  list: number[];
  /** The two sets of the other operations. */
  first: number[];
  second: number[];
}

function asSetValues(raw: unknown, min: number, max: number): number[] | null {
  const values = asNumberArray(raw);
  return values &&
    values.length >= min &&
    values.length <= max &&
    values.every((value) => Number.isInteger(value) && Math.abs(value) <= MAX_DATA_VALUE)
    ? values
    : null;
}

export function parseSetSnapshot(raw: unknown): SetSnapshot | null {
  const root = asRecord(raw);
  const operation = asOneOf(root?.operation, SET_OPERATION_IDS);
  const list = asSetValues(root?.list, SET_LIST_MIN_SIZE, SET_LIST_MAX_SIZE);
  const first = asSetValues(root?.first, SET_MIN_SIZE, SET_MAX_SIZE);
  const second = asSetValues(root?.second, SET_MIN_SIZE, SET_MAX_SIZE);
  const areSets = [first, second].every((values) => new Set(values).size === values?.length);
  return operation && list && first && second && areSets
    ? { operation, list, first, second }
    : null;
}

const ACTIVITY_RULES: readonly ActivityRuleId[] = ["end", "start", "shortest"];

export interface ActivitySnapshot {
  rule: ActivityRuleId;
  activities: Activity[];
}

const isWhole = (value: number | null, min: number, max: number): value is number =>
  value !== null && Number.isInteger(value) && value >= min && value <= max;

/** The records of a list, if it has a number of them that the lesson takes. */
function asRecords(raw: unknown, min: number, max: number): Record<string, unknown>[] | null {
  if (!Array.isArray(raw) || raw.length < min || raw.length > max) {
    return null;
  }
  const records = raw.map(asRecord);
  return records.some((record) => record === null) ? null : (records as Record<string, unknown>[]);
}

export function parseActivitySnapshot(raw: unknown): ActivitySnapshot | null {
  const root = asRecord(raw);
  const rule = asOneOf(root?.rule, ACTIVITY_RULES);
  const records = asRecords(root?.activities, ACTIVITY_MIN_COUNT, ACTIVITY_MAX_COUNT);
  if (!rule || !records) {
    return null;
  }

  const ranges: HourRange[] = [];
  for (const record of records) {
    const start = asNumber(record.start);
    const end = asNumber(record.end);
    if (
      !isWhole(start, ACTIVITY_MIN_HOUR, ACTIVITY_MAX_HOUR) ||
      !isWhole(end, ACTIVITY_MIN_HOUR, ACTIVITY_MAX_HOUR) ||
      start >= end
    ) {
      return null;
    }
    ranges.push({ start, end });
  }
  return { rule, activities: toActivities(ranges) };
}

const FIBONACCI_MODES: readonly FibonacciMode[] = ["naive", "memo", "table"];

export interface FibonacciSnapshot {
  mode: FibonacciMode;
  n: number;
}

export function parseFibonacciSnapshot(raw: unknown): FibonacciSnapshot | null {
  const root = asRecord(raw);
  const mode = asOneOf(root?.mode, FIBONACCI_MODES);
  const n = asNumber(root?.n);
  return mode && isWhole(n, FIBONACCI_MIN_N, FIBONACCI_MAX_N) ? { mode, n } : null;
}

const COIN_MODES: readonly CoinMode[] = ["greedy", "dynamic"];

export interface CoinSnapshot extends CoinInput {
  mode: CoinMode;
}

export function parseCoinSnapshot(raw: unknown): CoinSnapshot | null {
  const root = asRecord(raw);
  const mode = asOneOf(root?.mode, COIN_MODES);
  const coins = asNumberArray(root?.coins);
  const amount = asNumber(root?.amount);
  return mode &&
    coins &&
    coins.length >= COIN_MIN_KINDS &&
    coins.length <= COIN_MAX_KINDS &&
    coins.every((coin) => isWhole(coin, COIN_MIN_AMOUNT, COIN_MAX_AMOUNT)) &&
    isWhole(amount, COIN_MIN_AMOUNT, COIN_MAX_AMOUNT)
    ? { mode, coins: sortCoins(coins), amount }
    : null;
}

export function parseKnapsackSnapshot(raw: unknown): KnapsackInput | null {
  const root = asRecord(raw);
  const capacity = asNumber(root?.capacity);
  const records = asRecords(root?.items, KNAPSACK_MIN_ITEMS, KNAPSACK_MAX_ITEMS);
  if (!records || !isWhole(capacity, KNAPSACK_MIN_CAPACITY, KNAPSACK_MAX_CAPACITY)) {
    return null;
  }

  const items: KnapsackItem[] = [];
  for (const [position, record] of records.entries()) {
    const weight = asNumber(record.weight);
    const value = asNumber(record.value);
    if (!isWhole(weight, 1, KNAPSACK_MAX_CAPACITY) || !isWhole(value, 1, KNAPSACK_MAX_VALUE)) {
      return null;
    }
    items.push({ id: itemId(position), weight, value });
  }
  return { items, capacity };
}

const LCS_TEXT = new RegExp(`^\\p{Lu}{${LCS_MIN_LETTERS},${LCS_MAX_LETTERS}}$`, "u");

export function parseLcsSnapshot(raw: unknown): LcsInput | null {
  const root = asRecord(raw);
  const [first, second] = [root?.first, root?.second];
  return typeof first === "string" &&
    typeof second === "string" &&
    LCS_TEXT.test(first) &&
    LCS_TEXT.test(second)
    ? { first, second }
    : null;
}

export interface GraphSnapshot {
  nodeCount: number;
  graph: Graph;
  startNode: string;
  order: GraphOrderMode;
  randomRank: Record<string, number> | null;
}

const GRAPH_ORDER_MODES: readonly GraphOrderMode[] = ["sorted", "random"];

function parseRandomRank(
  raw: unknown,
  nodeIds: Set<string>,
): Record<string, number> | null {
  const rank = asRecord(raw);
  if (!rank) {
    return null;
  }
  const entries = Object.entries(rank);
  return entries.length === nodeIds.size &&
    entries.every(([id, value]) => nodeIds.has(id) && asNumber(value) !== null)
    ? (rank as Record<string, number>)
    : null;
}

function parseGraphNode(raw: unknown): GraphNode | null {
  const node = asRecord(raw);
  const x = asNumber(node?.x);
  const y = asNumber(node?.y);
  return typeof node?.id === "string" && x !== null && y !== null
    ? { id: node.id, x, y }
    : null;
}

function parseGraphEdge(raw: unknown, nodeIds: Set<string>): GraphEdge | null {
  const edge = asRecord(raw);
  const weight = asNumber(edge?.weight);
  const from = edge?.from;
  const to = edge?.to;
  return typeof edge?.id === "string" &&
    typeof from === "string" &&
    typeof to === "string" &&
    nodeIds.has(from) &&
    nodeIds.has(to) &&
    weight !== null
    ? { id: edge.id, from, to, weight }
    : null;
}

function parseGraph(raw: unknown): Graph | null {
  const graph = asRecord(raw);
  if (
    !graph ||
    typeof graph.directed !== "boolean" ||
    typeof graph.weighted !== "boolean" ||
    !Array.isArray(graph.nodes) ||
    !Array.isArray(graph.edges) ||
    graph.nodes.length === 0 ||
    graph.nodes.length > 50 ||
    graph.edges.length > 400
  ) {
    return null;
  }

  const nodes = graph.nodes.map(parseGraphNode);
  if (nodes.some((node) => node === null)) {
    return null;
  }
  const nodeIds = new Set((nodes as GraphNode[]).map((node) => node.id));
  const edges = graph.edges.map((edge) => parseGraphEdge(edge, nodeIds));
  if (edges.some((edge) => edge === null)) {
    return null;
  }

  return {
    nodes: nodes as GraphNode[],
    edges: edges as GraphEdge[],
    directed: graph.directed,
    weighted: graph.weighted,
  };
}

/** Restores a saved graph only when it matches the shape this algorithm needs. */
export function parseGraphSnapshot(
  raw: unknown,
  expected: { directions: readonly GraphDirection[]; weighted: boolean },
): GraphSnapshot | null {
  const root = asRecord(raw);
  const graph = parseGraph(root?.graph);
  const nodeCount = asNumber(root?.nodeCount);
  const startNode = root?.startNode;
  if (
    !graph ||
    nodeCount === null ||
    typeof startNode !== "string" ||
    !expected.directions.includes(graph.directed ? "directed" : "undirected") ||
    graph.weighted !== expected.weighted
  ) {
    return null;
  }

  const nodeIds = new Set(graph.nodes.map((node) => node.id));
  if (!nodeIds.has(startNode)) {
    return null;
  }

  return {
    nodeCount,
    startNode,
    graph,
    order: asOneOf(root?.order, GRAPH_ORDER_MODES) ?? "sorted",
    randomRank: parseRandomRank(root?.randomRank, nodeIds),
  };
}

const GRAPH_OPERATION_IDS: readonly GraphOperationId[] = [
  "add-node",
  "remove-node",
  "add-edge",
  "remove-edge",
  "has-edge",
  "neighbors",
];

const GRAPH_REPRESENTATIONS: readonly GraphRepresentation[] = ["list", "matrix"];

export interface GraphStructureSnapshot {
  graph: Graph;
  operation: GraphOperationId;
  representation: GraphRepresentation;
  params: GraphOperationParams;
}

export function parseGraphStructureSnapshot(
  raw: unknown,
): GraphStructureSnapshot | null {
  const root = asRecord(raw);
  const graph = parseGraph(root?.graph);
  const params = asRecord(root?.params);
  const operation = asOneOf(root?.operation, GRAPH_OPERATION_IDS);
  const representation = asOneOf(root?.representation, GRAPH_REPRESENTATIONS);
  const weight = asNumber(params?.weight);
  if (
    !graph ||
    !operation ||
    !representation ||
    weight === null ||
    typeof params?.from !== "string" ||
    typeof params.to !== "string"
  ) {
    return null;
  }

  return {
    graph,
    operation,
    representation,
    params: { from: params.from, to: params.to, weight },
  };
}
