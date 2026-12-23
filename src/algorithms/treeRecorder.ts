import type { PieceState } from "../constants/visualizerTokens";
import type {
  TreeEdgeTone,
  TreeFrame,
  TreeFrameNode,
  TreeSceneSize,
  TreeSlot,
  TreeStep,
} from "../types/tree";
import type { BinaryTree, TreeLink, TreeSide } from "../utils/binaryTree";

export interface TreeStepText {
  title: string;
  detail: string;
  explanation: string;
  codeKey: string;
  isComplete?: boolean;
  isError?: boolean;
}

/** The part of a step that is told in words, the same in every kind of tree. */
export function describeStep(text: TreeStepText) {
  return {
    statusTitle: text.title,
    statusDetail: text.detail,
    stepExplanation: text.explanation,
    codeKey: text.codeKey,
    isComplete: text.isComplete ?? false,
    isError: text.isError ?? false,
  };
}

/** A value that goes down the tree, always beside the node it is compared with. */
interface TreeToken extends TreeSlot {
  id: string;
  value: number;
}

interface TreeBadge {
  text: string;
  isAlert: boolean;
}

/** Id of a value that is only compared; one being inserted uses the id of its new node. */
const TARGET_TOKEN_ID = "target";

/**
 * Records what the stage draws at each step of an operation on a tree.
 *
 * Every value keeps one column for the whole operation: its place in the sorted order. So
 * the drawing reads from the smallest to the largest value, and a rotation only moves
 * nodes up and down.
 */
export class TreeRecorder<Extra extends object = object> {
  readonly steps: (TreeStep & Extra)[] = [];
  readonly tree: BinaryTree;
  readonly tones = new Map<string, PieceState>();
  /** Tone of the edge that joins each node to its parent. */
  readonly edgeTones = new Map<string, TreeEdgeTone>();
  readonly faded = new Set<string>();
  readonly badges = new Map<string, TreeBadge>();
  token: TreeToken | null = null;
  focusId: string | null = null;
  comparisons = 0;
  rotations = 0;
  /** Where a node is missing: the path ended there. */
  private emptyLink: { link: TreeLink } | null = null;
  private readonly columns = new Map<string, number>();
  /** Column kept for a value that is not in the tree. */
  private readonly newColumn: number;
  private readonly columnCount: number;

  constructor(tree: BinaryTree, value?: number) {
    this.tree = tree;
    const ids = tree.inOrder();
    const isNew = value !== undefined && ids.every((id) => tree.node(id).value !== value);
    this.newColumn =
      value === undefined ? 0 : ids.filter((id) => tree.node(id).value < value).length;
    ids.forEach((id, index) => {
      this.columns.set(id, isNew && index >= this.newColumn ? index + 1 : index);
    });
    this.columnCount = ids.length + (isNew ? 1 : 0);
  }

  /** A new node takes the column kept for its value. */
  placeNew(id: string): void {
    this.columns.set(id, this.newColumn);
  }

  /**
   * Puts the value being looked for on the side of a node where it has to go on, or on the
   * node itself. Neighbors of the same level are two columns apart, so it always fits.
   */
  compareToken(value: number, nodeId: string, side: TreeSide | null, id = TARGET_TOKEN_ID): void {
    const shift = side === null ? 0 : side === "left" ? -1 : 1;
    this.token = {
      id,
      value,
      column: this.columns.get(nodeId)! + shift,
      level: this.levelOf(nodeId),
    };
  }

  /** Puts the value where a node is missing, at the end of its path. */
  dropTokenInGap(value: number, link: TreeLink, id = TARGET_TOKEN_ID): void {
    this.token = {
      id,
      value,
      column: this.newColumn,
      level: link ? this.levelOf(link.parentId) + 1 : 0,
    };
    this.emptyLink = { link };
  }

  clearEmpty(): void {
    this.emptyLink = null;
  }

  /** Every node goes back to plain; the edges of a path already walked can stay lit. */
  clearTones(): void {
    this.tones.clear();
    this.edgeTones.clear();
    this.faded.clear();
    this.focusId = null;
  }

  fadeSubtree(id: string | null): void {
    if (id !== null) {
      this.tree.inOrder(id).forEach((nodeId) => this.faded.add(nodeId));
    }
  }

  levelOf(id: string): number {
    const link = this.tree.linkOf(id);
    return link ? this.levelOf(link.parentId) + 1 : 0;
  }

  push(text: TreeStepText, ...[extra]: object extends Extra ? [Extra?] : [Extra]): void {
    this.steps.push({
      frame: this.frame(),
      nodeCount: this.tree.size,
      height: this.tree.heightOf(),
      comparisons: this.comparisons,
      rotations: this.rotations,
      ...describeStep(text),
      ...(extra as Extra),
    });
  }

  /** Room for every step recorded so far. */
  sceneSize(): TreeSceneSize {
    const levels = this.steps.flatMap(({ frame }) => [
      ...frame.nodes.map((node) => node.level),
      ...frame.edges.map((edge) => edge.to.level),
    ]);
    return { columns: Math.max(this.columnCount, 1), levels: 1 + Math.max(0, ...levels) };
  }

  /** The tree as it is now. */
  frame(): TreeFrame {
    const slots = new Map<string, TreeSlot>();
    const place = (id: string | null, level: number) => {
      if (id !== null) {
        slots.set(id, { column: this.columns.get(id) ?? 0, level });
        const { left, right } = this.tree.node(id);
        place(left, level + 1);
        place(right, level + 1);
      }
    };
    place(this.tree.rootId, 0);

    // Always in the same order, so the page never moves the elements around.
    const ids = [...slots.keys()].sort();
    const nodes: TreeFrameNode[] = ids.map((id) => {
      const badge = this.badges.get(id);
      return {
        id,
        value: this.tree.node(id).value,
        ...slots.get(id)!,
        tone: this.tones.get(id) ?? "idle",
        isFaded: this.faded.has(id),
        isToken: false,
        badge: badge?.text,
        isBadgeAlert: badge?.isAlert,
      };
    });
    const edges = ids.flatMap((parentId) => {
      const { left, right } = this.tree.node(parentId);
      return [left, right]
        .filter((childId): childId is string => childId !== null)
        .map((childId) => ({
          id: childId,
          parentId,
          from: slots.get(parentId)!,
          to: slots.get(childId)!,
          tone: this.edgeTones.get(childId) ?? ("idle" as const),
          isFaded: this.faded.has(childId),
        }));
    });

    if (this.token && !slots.has(this.token.id)) {
      nodes.unshift({
        ...this.token,
        tone: "queued",
        isFaded: false,
        isToken: true,
      });
    }
    const emptyParentId = this.emptyLink?.link?.parentId;
    const emptyParent = emptyParentId === undefined ? undefined : slots.get(emptyParentId);
    if (emptyParentId !== undefined && emptyParent) {
      edges.push({
        id: "empty",
        parentId: emptyParentId,
        from: emptyParent,
        to: { column: this.newColumn, level: emptyParent.level + 1 },
        tone: "empty",
        isFaded: false,
      });
    }

    return { nodes, edges, focusId: this.focusId };
  }
}

/** The tree at rest, before an operation; `value` keeps the column where it will go in. */
export function idleTreeFrame(tree: BinaryTree, value?: number): TreeFrame {
  return new TreeRecorder(tree, value).frame();
}
