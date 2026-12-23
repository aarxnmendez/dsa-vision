import { buildSearchTree } from "./binaryTree";
import { generateRandomArray } from "./randomArray";

const ATTEMPTS = 60;

export function shuffled<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other]!, result[index]!];
  }
  return result;
}

/** Levels of the lowest tree that holds that many nodes. */
export function minTreeHeight(nodeCount: number): number {
  return Math.ceil(Math.log2(nodeCount + 1));
}

/**
 * An order for the values that gives a search tree worth looking at: branches on both
 * sides of the root and at most one level more than needed. Random trees are often lopsided.
 */
export function orderForBushyTree(values: readonly number[]): number[] {
  const maxHeight = minTreeHeight(values.length) + 1;
  let best = shuffled(values);
  let bestHeight = Infinity;
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    const candidate = shuffled(values);
    const tree = buildSearchTree(candidate);
    const root = tree.node(tree.rootId!);
    const height = tree.heightOf();
    const hasBothSides = root.left !== null && root.right !== null;
    if (hasBothSides && height <= maxHeight) {
      return candidate;
    }
    if (height < bestHeight) {
      best = candidate;
      bestHeight = height;
    }
  }
  return best;
}

export function createTreeValues(size: number): number[] {
  return orderForBushyTree(generateRandomArray(size));
}

export function isSortedAscending(values: readonly number[]): boolean {
  return values.every((value, index) => index === 0 || values[index - 1]! < value);
}
