import type { PieceState } from "../constants/visualizerTokens";
import type { GraphStructureItem } from "./graph";

/** Place in the drawing of a tree: a column, from left to right, and a depth. */
export interface TreeSlot {
  column: number;
  level: number;
}

export interface TreeFrameNode extends TreeSlot {
  id: string;
  value: number;
  tone: PieceState;
  /** Out of the search: it stays in sight, but steps back. */
  isFaded: boolean;
  /** A value on its way down, which is not a node of the tree. */
  isToken: boolean;
  /** Short figure beside the node: its index or its balance factor. */
  badge?: string;
  isBadgeAlert?: boolean;
}

/** "empty" marks a place where there is no node. */
export type TreeEdgeTone = "idle" | "current" | "done" | "pivot" | "empty";

interface TreeFrameEdge {
  /**
   * The node below, which every edge has only one of. In a heap, whose edges join places
   * and not nodes, the index of that place.
   */
  id: string;
  /** The node above, or its place. */
  parentId: string;
  from: TreeSlot;
  to: TreeSlot;
  tone: TreeEdgeTone;
  isFaded: boolean;
}

/** A name that belongs to a place, whichever node is there: the index in a heap. */
interface TreeFramePlace extends TreeSlot {
  label: string;
}

/** Everything the stage draws in one step. */
export interface TreeFrame {
  nodes: TreeFrameNode[];
  edges: TreeFrameEdge[];
  places?: TreeFramePlace[];
  /** The node the algorithm is at. */
  focusId: string | null;
}

/** Room a whole lesson needs, so the drawing keeps its scale from step to step. */
export interface TreeSceneSize {
  columns: number;
  levels: number;
}

export interface TreeStep {
  frame: TreeFrame;
  /** Nodes of the tree and levels it takes, which is its height. */
  nodeCount: number;
  height: number;
  comparisons: number;
  /** Rotations made so far, in a tree that balances itself. */
  rotations: number;
  statusTitle: string;
  statusDetail: string;
  stepExplanation: string;
  /** Instruction to highlight in the code panel. */
  codeKey: string;
  isComplete: boolean;
  isError: boolean;
}

/** The steps of a lesson, and the room they take. */
export interface TreeLessonSteps<Step extends TreeStep = TreeStep> {
  steps: Step[];
  size: TreeSceneSize;
  /** Values that rebuild the tree as the operation leaves it. */
  result: number[];
}

/** A plain search tree, or one that keeps itself balanced. */
export type SearchTreeKind = "bst" | "avl";

export type SearchTreeOperationId = "search" | "insert" | "delete" | "min" | "max";

/** Order in which the values of a search tree go in, which decides its shape. */
export type InsertionOrder = "random" | "sorted";

export type TraversalOrder = "inorder" | "preorder" | "postorder" | "level";

export interface TraversalStep extends TreeStep {
  /** The call stack, or the queue of a level-order traversal. */
  structure: GraphStructureItem[];
  /** Values visited so far. */
  output: string[];
}

/** Whether the largest or the smallest value is at the top. */
export type HeapKind = "max" | "min";

export type HeapOperationId = "insert" | "extract" | "peek" | "build";

/** An element of the array that holds a heap. */
export interface HeapCell {
  id: string;
  value: number;
  tone: PieceState;
}

export interface HeapStep extends TreeStep {
  /** The same values as the tree, as the array they really are. */
  cells: HeapCell[];
  swaps: number;
}

/** Limits of the trees of every lesson: they fit the canvas and are quick to follow. */
export const TREE_MIN_SIZE = 1;
export const TREE_MAX_SIZE = 15;
export const TREE_DEFAULT_SIZE = 9;
