import { BinaryTree, findSearchLink, type TreeLink, type TreeSide } from "./binaryTree";

/** Levels on each side of a node. Their difference is its balance factor. */
export interface AvlHeights {
  left: number;
  right: number;
}

interface AvlImbalance {
  id: string;
  /** Side with two levels more than the other. */
  heavySide: TreeSide;
  childId: string;
  /** The child leans the other way, so it has to rotate first. */
  isDouble: boolean;
}

interface AvlRotation {
  /** Node that goes down. */
  id: string;
  side: TreeSide;
  /** Node that goes up. */
  risingId: string;
  /** Root of the subtree that was between them. */
  middleId: string | null;
  /** First half of a double rotation. */
  isFirstOfTwo: boolean;
}

/** What happens on the way back up, to narrate it. */
interface AvlObserver {
  onBalanced: (id: string, heights: AvlHeights) => void;
  onImbalance: (imbalance: AvlImbalance, heights: AvlHeights) => void;
  onRotation: (rotation: AvlRotation) => void;
}

export function heightsOf(tree: BinaryTree, id: string): AvlHeights {
  const { left, right } = tree.node(id);
  return { left: tree.heightOf(left), right: tree.heightOf(right) };
}

export function balanceOf({ left, right }: AvlHeights): number {
  return left - right;
}

const opposite = (side: TreeSide): TreeSide => (side === "left" ? "right" : "left");

/**
 * Goes from the link where the tree changed up to the root, rotating every node whose sides
 * differ in more than one level.
 */
export function rebalanceFrom(
  tree: BinaryTree,
  link: TreeLink,
  observer?: AvlObserver,
): void {
  const rotate = (id: string, side: TreeSide, isFirstOfTwo: boolean) => {
    const risingId = tree.node(id)[opposite(side)]!;
    const middleId = tree.node(risingId)[side];
    tree.rotate(id, side);
    observer?.onRotation({ id, side, risingId, middleId, isFirstOfTwo });
    return risingId;
  };

  for (let id = link?.parentId ?? null; id !== null; id = tree.linkOf(id)?.parentId ?? null) {
    const heights = heightsOf(tree, id);
    const balance = balanceOf(heights);
    if (Math.abs(balance) <= 1) {
      observer?.onBalanced(id, heights);
      continue;
    }

    const heavySide: TreeSide = balance > 0 ? "left" : "right";
    const childId = tree.node(id)[heavySide]!;
    const childBalance = balanceOf(heightsOf(tree, childId));
    const isDouble = heavySide === "left" ? childBalance < 0 : childBalance > 0;
    observer?.onImbalance({ id, heavySide, childId, isDouble }, heights);
    if (isDouble) {
      rotate(childId, heavySide, true);
    }
    id = rotate(id, opposite(heavySide), false);
  }
}

/** Inserts a value without narrating it. Returns whether the tree had to rotate. */
export function insertBalanced(tree: BinaryTree, value: number): boolean {
  const { link, id } = findSearchLink(tree, value);
  let hasRotated = false;
  if (id === null) {
    tree.attach(link, tree.create(value));
    rebalanceFrom(tree, link, {
      onBalanced: () => {},
      onImbalance: () => {},
      onRotation: () => {
        hasRotated = true;
      },
    });
  }
  return hasRotated;
}

/** AVL tree with the values inserted in order; a repeated one is ignored. */
export function buildAvlTree(values: readonly number[]): BinaryTree {
  const tree = new BinaryTree();
  values.forEach((value) => insertBalanced(tree, value));
  return tree;
}
