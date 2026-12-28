import { generateActivitySteps } from "../../src/algorithms/activitySelection";
import { generateArrayOperationSteps } from "../../src/algorithms/arrayOperations";
import { generateAvlTreeSteps } from "../../src/algorithms/avlTreeOperations";
import { binarySearch, generateSortedArray } from "../../src/algorithms/binarySearch";
import { generateCoinSteps } from "../../src/algorithms/coinChange";
import { generateFibonacciSteps } from "../../src/algorithms/fibonacci";
import { generateGraphSteps } from "../../src/algorithms/graphAlgorithms";
import { generateGraphOperationSteps } from "../../src/algorithms/graphOperations";
import { generateHashTableSteps } from "../../src/algorithms/hashTableOperations";
import { generateHeapSteps } from "../../src/algorithms/heapOperations";
import { generateHeapSortSteps } from "../../src/algorithms/heapSort";
import { generateInsertionSortSteps } from "../../src/algorithms/insertionSort";
import { generateKnapsackSteps } from "../../src/algorithms/knapsack";
import { generateLinkedListOperationSteps } from "../../src/algorithms/linkedListOperations";
import { generateLcsSteps } from "../../src/algorithms/longestCommonSubsequence";
import { generateMergeSortSteps } from "../../src/algorithms/mergeSort";
import { generateOpenAddressingSteps } from "../../src/algorithms/openAddressingOperations";
import { generateQueueOperationSteps } from "../../src/algorithms/queueOperations";
import { generateQuickSortSteps } from "../../src/algorithms/quickSort";
import { generateSearchTreeSteps } from "../../src/algorithms/searchTreeOperations";
import { generateSelectionSortSteps } from "../../src/algorithms/selectionSort";
import { sequentialSearch } from "../../src/algorithms/sequentialSearch";
import { generateSetSteps } from "../../src/algorithms/setOperations";
import { generateStackOperationSteps } from "../../src/algorithms/stackOperations";
import { generateTraversalSteps } from "../../src/algorithms/treeTraversals";
import { MAX_DATA_SIZE } from "../../src/constants/dataLimits";
import { activitySelectionCode } from "../../src/data/activitySelectionCode";
import { arrayCode } from "../../src/data/arrayCode";
import { avlTreeCode } from "../../src/data/avlTreeCode";
import { binarySearchCode } from "../../src/data/binarySearchCode";
import type { CodeBundle } from "../../src/data/codeBundle";
import { coinChangeCode } from "../../src/data/coinChangeCode";
import { fibonacciCode } from "../../src/data/fibonacciCode";
import { graphCodeByAlgorithm } from "../../src/data/graphCode";
import { graphStructureCode } from "../../src/data/graphStructureCode";
import { hashTableCode } from "../../src/data/hashTableCode";
import { heapCode } from "../../src/data/heapCode";
import { heapSortCode } from "../../src/data/heapSortCode";
import { insertionSortCode } from "../../src/data/insertionSortCode";
import { knapsackCode } from "../../src/data/knapsackCode";
import { lcsCode } from "../../src/data/lcsCode";
import { linkedListCode } from "../../src/data/linkedListCode";
import { mergeSortCode } from "../../src/data/mergeSortCode";
import { openAddressingCode } from "../../src/data/openAddressingCode";
import { queueCode } from "../../src/data/queueCode";
import { quickSortCode } from "../../src/data/quickSortCode";
import { searchTreeCode } from "../../src/data/searchTreeCode";
import { selectionSortCode } from "../../src/data/selectionSortCode";
import { sequentialSearchCode } from "../../src/data/sequentialSearchCode";
import { setCode } from "../../src/data/setCode";
import { stackCode } from "../../src/data/stackCode";
import { treeTraversalCode } from "../../src/data/treeTraversalCode";
import { GRAPH_ALGORITHM_CONFIG, type GraphAlgorithmId } from "../../src/types/graph";
import { HASH_MAX_ENTRIES, OPEN_MAX_KEYS } from "../../src/types/hashing";
import { STACK_MAX_CAPACITY } from "../../src/types/stackStructure";
import { TREE_MAX_SIZE } from "../../src/types/tree";
import { buildHeap } from "../../src/utils/heap";
import { createHashTable } from "../../src/utils/hashTable";
import { buildSlots, keysOf } from "../../src/utils/openAddressing";
import { createRandomGraph } from "../../src/utils/randomGraph";
import {
  randomActivities,
  randomCoins,
  randomKnapsack,
  randomTexts,
} from "./techniqueData";
import { distinctValues, listOf, maybeOneOf, oneOf, randomInt, randomValues } from "./random";

/** What the steps of every lesson have, whatever they draw. */
export interface LessonStep {
  codeKey: string;
  statusTitle: string;
  stepExplanation: string;
  statusDetail?: string;
  stepMessage?: string;
  pointerMovement?: string;
  stepFormula?: string;
  isComplete?: boolean;
  isError?: boolean;
}

/** A lesson played from start to end, with the code its page shows beside it. */
export interface LessonRun {
  variant: string;
  steps: readonly LessonStep[];
  code: CodeBundle;
}

const run = (variant: string, steps: readonly LessonStep[], code: CodeBundle): LessonRun => ({
  variant,
  steps,
  code,
});

const keysOfRecord = <Key extends string>(record: Record<Key, unknown>) =>
  Object.keys(record) as Key[];

const randomKey = (keys: readonly string[]) =>
  Math.random() < 0.5 ? oneOf(keys) : oneOf(["ada", "lola", "teo", "zoe"]);

function graphRuns(algorithm: GraphAlgorithmId): LessonRun[] {
  const { directions, weighted, acyclic } = GRAPH_ALGORITHM_CONFIG[algorithm];
  return directions.map((direction) => {
    const graph = createRandomGraph(randomInt(5, 14), {
      directed: direction === "directed",
      weighted,
      // The topological sort also has to cope with the graphs that have a cycle.
      acyclic: acyclic && Math.random() < 0.5,
    });
    const steps = generateGraphSteps(algorithm, graph, oneOf(graph.nodes).id);
    return run(direction, steps, graphCodeByAlgorithm[algorithm]);
  });
}

/**
 * Every lesson of the route by its id, except Big-O, which has no steps. Each call plays
 * all the operations and modes a reader can choose, with new data.
 */
export const LESSON_RUNS: Record<string, () => LessonRun[]> = {
  array: () => {
    const values = randomValues(randomInt(1, MAX_DATA_SIZE));
    const params = {
      index: randomInt(0, values.length - 1),
      value: randomInt(1, 99),
      searchTarget: maybeOneOf(values),
    };
    return keysOfRecord(arrayCode).map((operation) =>
      run(operation, generateArrayOperationSteps(operation, values, params), arrayCode[operation]),
    );
  },

  "linked-list": () => {
    const values = distinctValues(randomInt(0, 12));
    const params = {
      index: randomInt(0, values.length),
      value: randomInt(1, 99),
      searchTarget: maybeOneOf(values),
    };
    return (["singly", "doubly", "circular"] as const).flatMap((type) =>
      keysOfRecord(linkedListCode).flatMap((operation) => {
        const steps = generateLinkedListOperationSteps(type, operation, values, params);
        // An operation can go on as another one, and the page shows the code of that one.
        return [...new Set(steps.map((step) => step.operation))].map((shown) =>
          run(
            `${type} ${operation}`,
            steps.filter((step) => step.operation === shown),
            linkedListCode[shown][type],
          ),
        );
      }),
    );
  },

  stack: () => {
    const values = randomValues(oneOf([0, STACK_MAX_CAPACITY, randomInt(1, 7)]));
    return keysOfRecord(stackCode).map((operation) =>
      run(
        operation,
        generateStackOperationSteps(operation, values, { value: 5 }),
        stackCode[operation],
      ),
    );
  },

  queue: () => {
    const values = randomValues(oneOf([0, MAX_DATA_SIZE, randomInt(1, 19)]));
    return keysOfRecord(queueCode).map((operation) =>
      run(
        operation,
        generateQueueOperationSteps(operation, values, { value: 5 }),
        queueCode[operation],
      ),
    );
  },

  "sequential-search": () => {
    const values = randomValues(randomInt(1, MAX_DATA_SIZE));
    return [run("search", sequentialSearch(values, maybeOneOf(values)), sequentialSearchCode)];
  },

  "binary-search": () => {
    const values = generateSortedArray(randomInt(1, MAX_DATA_SIZE));
    return [run("search", binarySearch(values, maybeOneOf(values)), binarySearchCode)];
  },

  "selection-sort": () => {
    const values = randomValues(randomInt(1, MAX_DATA_SIZE));
    return [run("sort", generateSelectionSortSteps(values), selectionSortCode)];
  },

  "insertion-sort": () => {
    const values = randomValues(randomInt(1, MAX_DATA_SIZE));
    return [run("sort", generateInsertionSortSteps(values), insertionSortCode)];
  },

  "merge-sort": () => {
    const values = randomValues(randomInt(1, MAX_DATA_SIZE));
    return [run("sort", generateMergeSortSteps(values), mergeSortCode)];
  },

  "quick-sort": () => {
    const values = randomValues(randomInt(1, MAX_DATA_SIZE));
    return keysOfRecord(quickSortCode).map((pivot) =>
      run(`${pivot} pivot`, generateQuickSortSteps(values, pivot), quickSortCode[pivot]),
    );
  },

  "hash-table": () => {
    const table = createHashTable(randomInt(1, HASH_MAX_ENTRIES));
    const key = randomKey(table.pairs.map((pair) => pair.key));
    return keysOfRecord(hashTableCode).map((operation) =>
      run(
        operation,
        generateHashTableSteps(operation, table, key, 7).steps,
        hashTableCode[operation],
      ),
    );
  },

  "open-addressing": () => {
    const keys = distinctValues(randomInt(1, OPEN_MAX_KEYS - 1));
    const key = maybeOneOf(keys);
    return keysOfRecord(openAddressingCode).flatMap((kind) => {
      const full = buildSlots(keys, kind);
      const marked = generateOpenAddressingSteps("delete", kind, full, keys[0]!).result;
      // Half of the tables already have a mark left by a deleted key.
      const slots = keysOf(marked).length > 0 && Math.random() < 0.5 ? marked : full;
      return keysOfRecord(openAddressingCode[kind]).map((operation) =>
        run(
          `${kind} ${operation}`,
          generateOpenAddressingSteps(operation, kind, slots, key).steps,
          openAddressingCode[kind][operation],
        ),
      );
    });
  },

  set: () => {
    const first = distinctValues(randomInt(1, 8), 1, 15);
    const second = distinctValues(randomInt(1, 8), 1, 15);
    const repeated = listOf(randomInt(2, 12), () => randomInt(1, 6));
    return keysOfRecord(setCode).map((operation) =>
      run(
        operation,
        generateSetSteps(
          operation,
          operation === "unique" ? { first: repeated, second: null } : { first, second },
        ).steps,
        setCode[operation],
      ),
    );
  },

  "binary-search-tree": () => {
    const values = distinctValues(randomInt(1, TREE_MAX_SIZE));
    const value = maybeOneOf(values);
    return keysOfRecord(searchTreeCode).map((operation) =>
      run(
        operation,
        generateSearchTreeSteps(operation, values, value).steps,
        searchTreeCode[operation],
      ),
    );
  },

  "tree-traversals": () => {
    const values = distinctValues(randomInt(1, TREE_MAX_SIZE));
    return keysOfRecord(treeTraversalCode).map((order) =>
      run(order, generateTraversalSteps(order, values).steps, treeTraversalCode[order]),
    );
  },

  "avl-tree": () => {
    const values = distinctValues(randomInt(1, TREE_MAX_SIZE));
    const value = maybeOneOf(values);
    return Object.entries(avlTreeCode).map(([operation, code]) =>
      run(
        operation,
        generateAvlTreeSteps(operation as keyof typeof avlTreeCode, values, value).steps,
        code,
      ),
    );
  },

  heap: () => {
    const values = randomValues(randomInt(1, TREE_MAX_SIZE));
    return keysOfRecord(heapCode).flatMap((kind) =>
      keysOfRecord(heapCode[kind]).map((operation) =>
        run(
          `${kind} ${operation}`,
          generateHeapSteps(
            operation,
            kind,
            operation === "build" ? values : buildHeap(values, kind),
            randomInt(1, 99),
          ).steps,
          heapCode[kind][operation],
        ),
      ),
    );
  },

  "heap-sort": () => {
    const values = randomValues(randomInt(1, TREE_MAX_SIZE));
    return [run("sort", generateHeapSortSteps(values).steps, heapSortCode)];
  },

  graph: () => {
    const graph = createRandomGraph(randomInt(5, 10), {
      directed: Math.random() < 0.5,
      weighted: Math.random() < 0.5,
    });
    const params = { from: oneOf(graph.nodes).id, to: oneOf(graph.nodes).id, weight: 3 };
    return keysOfRecord(graphStructureCode).flatMap((representation) =>
      (
        ["add-node", "remove-node", "add-edge", "remove-edge", "has-edge", "neighbors"] as const
      ).map((operation) =>
        run(
          `${representation} ${operation}`,
          generateGraphOperationSteps(operation, graph, params, representation),
          graphStructureCode[representation],
        ),
      ),
    );
  },

  bfs: () => graphRuns("bfs"),
  dfs: () => graphRuns("dfs"),
  "topological-sort": () => graphRuns("topological-sort"),
  kruskal: () => graphRuns("kruskal"),
  prim: () => graphRuns("prim"),
  dijkstra: () => graphRuns("dijkstra"),

  "activity-selection": () => {
    const activities = randomActivities();
    return keysOfRecord(activitySelectionCode).map((rule) =>
      run(rule, generateActivitySteps(rule, activities), activitySelectionCode[rule]),
    );
  },

  fibonacci: () => {
    const n = randomInt(2, 7);
    return keysOfRecord(fibonacciCode).map((mode) =>
      run(mode, generateFibonacciSteps(mode, n), fibonacciCode[mode]),
    );
  },

  "coin-change": () => {
    const input = randomCoins();
    return keysOfRecord(coinChangeCode).map((mode) =>
      run(mode, generateCoinSteps(mode, input), coinChangeCode[mode]),
    );
  },

  knapsack: () => [run("table", generateKnapsackSteps(randomKnapsack()), knapsackCode)],

  "longest-common-subsequence": () => [run("table", generateLcsSteps(randomTexts()), lcsCode)],
};
