export type TreeSide = "left" | "right";

interface BinaryNode {
  id: string;
  value: number;
  left: string | null;
  right: string | null;
}

/** A place where a node hangs: a side of its parent, or the root. */
export type TreeLink = { parentId: string; side: TreeSide } | null;

/** Binary tree whose nodes keep their id while they move, so the stage can follow them. */
export class BinaryTree {
  rootId: string | null = null;
  private readonly nodes = new Map<string, BinaryNode>();
  private created = 0;

  get size(): number {
    return this.levelOrder().length;
  }

  node(id: string): BinaryNode {
    const node = this.nodes.get(id);
    if (!node) {
      throw new Error(`Unknown tree node: ${id}`);
    }
    return node;
  }

  /** Makes a node that does not hang from anywhere yet. */
  create(value: number): string {
    const id = `t${this.created}`;
    this.created += 1;
    this.nodes.set(id, { id, value, left: null, right: null });
    return id;
  }

  /** Hangs a subtree, or nothing, from a link. */
  attach(link: TreeLink, childId: string | null): void {
    if (link) {
      this.node(link.parentId)[link.side] = childId;
    } else {
      this.rootId = childId;
    }
  }

  /**
   * Turns a node down to one side: its child of the other side takes its place, and what
   * was between them changes parent. Returns the child, now above.
   */
  rotate(id: string, side: TreeSide): string {
    const other: TreeSide = side === "left" ? "right" : "left";
    const link = this.linkOf(id);
    const node = this.node(id);
    const risingId = node[other]!;
    const rising = this.node(risingId);
    node[other] = rising[side];
    rising[side] = id;
    this.attach(link, risingId);
    return risingId;
  }

  linkOf(id: string): TreeLink {
    for (const parentId of this.levelOrder()) {
      const { left, right } = this.node(parentId);
      if (left === id || right === id) {
        return { parentId, side: left === id ? "left" : "right" };
      }
    }
    return null;
  }

  /** Ids of a subtree from its smallest value to its largest, as drawn from left to right. */
  inOrder(id: string | null = this.rootId): string[] {
    if (id === null) {
      return [];
    }
    const { left, right } = this.node(id);
    return [
      ...(left === null ? [] : this.inOrder(left)),
      id,
      ...(right === null ? [] : this.inOrder(right)),
    ];
  }

  /** Ids from the root down, each level from left to right. */
  levelOrder(): string[] {
    const ids = this.rootId === null ? [] : [this.rootId];
    for (let index = 0; index < ids.length; index += 1) {
      const { left, right } = this.node(ids[index]!);
      ids.push(...[left, right].filter((child): child is string => child !== null));
    }
    return ids;
  }

  /**
   * Values that rebuild this very tree when they are inserted in order, in a plain search
   * tree or in an AVL tree (every prefix is balanced, so nothing rotates).
   */
  toValues(): number[] {
    return this.levelOrder().map((id) => this.node(id).value);
  }

  /** Levels of a subtree: 0 when it is empty, 1 for a leaf. */
  heightOf(id: string | null = this.rootId): number {
    if (id === null) {
      return 0;
    }
    const { left, right } = this.node(id);
    return (
      1 +
      Math.max(
        left === null ? 0 : this.heightOf(left),
        right === null ? 0 : this.heightOf(right),
      )
    );
  }
}

/** Link where a value of a search tree is, or where it would hang if it is not there. */
export function findSearchLink(
  tree: BinaryTree,
  value: number,
): { link: TreeLink; id: string | null } {
  let link: TreeLink = null;
  let id = tree.rootId;
  while (id !== null) {
    const node = tree.node(id);
    if (node.value === value) {
      break;
    }
    const side: TreeSide = value < node.value ? "left" : "right";
    link = { parentId: id, side };
    id = node[side];
  }
  return { link, id };
}

/** Search tree with the values inserted in order; a repeated one is ignored. */
export function buildSearchTree(values: readonly number[]): BinaryTree {
  const tree = new BinaryTree();
  for (const value of values) {
    const { link, id } = findSearchLink(tree, value);
    if (id === null) {
      tree.attach(link, tree.create(value));
    }
  }
  return tree;
}
