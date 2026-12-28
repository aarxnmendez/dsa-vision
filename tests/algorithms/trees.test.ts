import { describe, expect, test } from "vitest";
import { generateAvlTreeSteps } from "../../src/algorithms/avlTreeOperations";
import { generateHeapSteps } from "../../src/algorithms/heapOperations";
import { generateSearchTreeSteps } from "../../src/algorithms/searchTreeOperations";
import { generateTraversalSteps } from "../../src/algorithms/treeTraversals";
import {
  TREE_MAX_SIZE,
  type HeapKind,
  type TraversalOrder,
  type TreeLessonSteps,
} from "../../src/types/tree";
import {
  distinctValues,
  maybeOneOf,
  randomInt,
  randomValues,
  repeat,
} from "../support/random";

const ascending = (values: Iterable<number>) => [...values].sort((a, b) => a - b);

/*
 * The lessons give a tree as the values that rebuild it. The first one is the root, and
 * the rest are split between its two sides.
 */
const leftOf = ([root, ...rest]: readonly number[]) => rest.filter((value) => value < root!);
const rightOf = ([root, ...rest]: readonly number[]) => rest.filter((value) => value > root!);

const heightOf = (tree: readonly number[]): number =>
  tree.length === 0 ? 0 : 1 + Math.max(heightOf(leftOf(tree)), heightOf(rightOf(tree)));

const isBalanced = (tree: readonly number[]): boolean =>
  tree.length === 0 ||
  (Math.abs(heightOf(leftOf(tree)) - heightOf(rightOf(tree))) <= 1 &&
    isBalanced(leftOf(tree)) &&
    isBalanced(rightOf(tree)));

const drawnValues = ({ steps }: TreeLessonSteps) =>
  steps.at(-1)!.frame.nodes.filter((node) => !node.isToken).map((node) => node.value);

describe.each([
  ["binary search tree", generateSearchTreeSteps, () => true],
  ["AVL tree", generateAvlTreeSteps, isBalanced],
] as const)("%s", (_name, generate, isValid) => {
  test("keeps the same values as a Set after many changes", () => {
    repeat(20, () => {
      const expected = new Set(distinctValues(3));
      let tree = generate("insert", [...expected], [...expected][0]!).result;

      repeat(40, () => {
        const hasRoom = expected.size < TREE_MAX_SIZE;
        const isInsertion = expected.size < 2 || (hasRoom && Math.random() < 0.5);
        const value = maybeOneOf(tree);
        const lesson = generate(isInsertion ? "insert" : "delete", tree, value);
        const context = `${isInsertion ? "insert" : "delete"} ${value} in [${tree}]`;
        if (isInsertion) {
          expected.add(value);
        } else {
          expected.delete(value);
        }
        tree = lesson.result;

        expect(ascending(tree), context).toEqual(ascending(expected));
        expect(ascending(drawnValues(lesson)), context).toEqual(ascending(expected));
        expect(isValid(tree), `${context} is balanced`).toBe(true);
      });
    });
  });

  test("search says whether the value is there", () => {
    repeat(100, () => {
      const tree = distinctValues(randomInt(1, TREE_MAX_SIZE));
      const value = maybeOneOf(tree);
      const last = generate("search", tree, value).steps.at(-1)!;

      expect(last.codeKey === "found", `${value} in [${tree}]`).toBe(tree.includes(value));
    });
  });
});

test("the smallest and the largest value are at the ends of a search tree", () => {
  repeat(100, () => {
    const tree = distinctValues(randomInt(1, TREE_MAX_SIZE));
    for (const [operation, expected] of [
      ["min", Math.min(...tree)],
      ["max", Math.max(...tree)],
    ] as const) {
      const { frame } = generateSearchTreeSteps(operation, tree, 0).steps.at(-1)!;
      const reached = frame.nodes.find((node) => node.id === frame.focusId);
      expect(reached?.value, `${operation} of [${tree}]`).toBe(expected);
    }
  });
});

describe("traversals", () => {
  const depthFirst =
    (order: (root: number, left: number[], right: number[]) => number[]) =>
    (tree: readonly number[]): number[] =>
      tree.length === 0
        ? []
        : order(tree[0]!, depthFirst(order)(leftOf(tree)), depthFirst(order)(rightOf(tree)));

  const byLevels = (tree: readonly number[]): number[] => {
    const visited: number[] = [];
    let level = [tree];
    while (level.length > 0) {
      visited.push(...level.map((subtree) => subtree[0]!));
      level = level
        .flatMap((subtree) => [leftOf(subtree), rightOf(subtree)])
        .filter((subtree) => subtree.length > 0);
    }
    return visited;
  };

  const EXPECTED: Record<TraversalOrder, (tree: readonly number[]) => number[]> = {
    inorder: depthFirst((root, left, right) => [...left, root, ...right]),
    preorder: depthFirst((root, left, right) => [root, ...left, ...right]),
    postorder: depthFirst((root, left, right) => [...left, ...right, root]),
    level: byLevels,
  };

  test.each(Object.entries(EXPECTED))("%s", (order, expected) => {
    repeat(100, () => {
      const tree = distinctValues(randomInt(1, TREE_MAX_SIZE));
      const { output } = generateTraversalSteps(order as TraversalOrder, tree).steps.at(-1)!;

      expect(output.map(Number), `[${tree}]`).toEqual(expected(tree));
    });
  });
});

describe.each<HeapKind>(["max", "min"])("%s-heap", (kind) => {
  const isHeap = (values: readonly number[]) =>
    values.every((value, index) => {
      const parent = values[Math.floor((index - 1) / 2)];
      return index === 0 || (kind === "max" ? parent! >= value : parent! <= value);
    });

  test("keeps the best value on top after many changes", () => {
    repeat(20, () => {
      let heap = generateHeapSteps("build", kind, randomValues(randomInt(1, 10)), 0).result;
      expect(isHeap(heap), `[${heap}]`).toBe(true);

      repeat(40, () => {
        const hasRoom = heap.length < TREE_MAX_SIZE;
        const isInsertion = heap.length < 2 || (hasRoom && Math.random() < 0.5);
        const operation = isInsertion ? "insert" : "extract";
        const value = randomInt(-99, 99);
        const { result, steps } = generateHeapSteps(operation, kind, heap, value);
        const context = `${operation} ${value} in [${heap}]`;
        const expected = isInsertion ? [...heap, value] : heap.slice(1);

        expect(ascending(result), context).toEqual(ascending(expected));
        expect(isHeap(result), `${context} gives [${result}]`).toBe(true);
        expect(steps.at(-1)!.cells.map((cell) => cell.value), context).toEqual(result);
        heap = result;
      });
    });
  });
});
