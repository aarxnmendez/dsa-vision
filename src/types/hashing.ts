import type { PieceState } from "../constants/visualizerTokens";
import type { NarratedStep } from "./visualizer";

/** What a hash table keeps: a value under a name. */
export interface HashPair {
  key: string;
  value: number;
}

export type HashTableOperationId = "put" | "get" | "remove";

/** A pair in its bucket. */
export interface ChainEntry extends HashPair {
  id: string;
  bucket: number;
  /** Position in the chain of its bucket. */
  position: number;
  tone: PieceState;
}

/** From a key to its bucket: the codes of its letters are added up and divided. */
export interface HashSum {
  key: string;
  codes: readonly number[];
  total: number;
  capacity: number;
  /** Null while the sum has not been divided yet. */
  index: number | null;
}

/** Everything the stage of a hash table draws in one step. */
export interface ChainFrame {
  capacity: number;
  entries: ChainEntry[];
  /** Bucket the algorithm is at. */
  activeBucket: number | null;
}

export interface HashTableStep extends NarratedStep {
  frame: ChainFrame;
  sum: HashSum | null;
  /** Whether the load is what the step is about. */
  isLoadChecked: boolean;
}

/** Room a whole lesson needs, so its drawing keeps its scale from step to step. */
export interface ChainSceneSize {
  /** Buckets of the smallest and of the largest table that is drawn. */
  minCapacity: number;
  maxCapacity: number;
  /** Pairs in the longest chain. */
  longestChain: number;
}

export const HASH_MIN_ENTRIES = 1;
export const HASH_MAX_ENTRIES = 8;
/** One more pair makes a table of this size grow, so the first lesson tells the whole story. */
export const HASH_DEFAULT_ENTRIES = 6;
export const HASH_MAX_KEY_LENGTH = 5;
export const HASH_MIN_VALUE = 0;
/** Pairs per bucket from which the table grows. */
export const HASH_MAX_LOAD = 0.75;

export type ProbingKind = "linear" | "double";

export type OpenAddressingOperationId = "insert" | "search" | "delete";

/** What a slot holds. A deleted key leaves a mark, so searches know to go on. */
export type SlotContent = number | "deleted" | null;

export interface SlotCell {
  content: SlotContent;
  tone: PieceState;
  /** Order in which the algorithm got here, from 1. */
  probe: number | null;
}

/** The key that is looking for its slot, over the one it is at. */
export interface SlotToken {
  value: number;
  index: number;
}

export interface OpenAddressingStep extends NarratedStep {
  cells: SlotCell[];
  token: SlotToken | null;
  formula: ProbeFormula;
}

/** The sum that leads to a slot: the one of the key itself, or that of a jump. */
export interface ProbeFormula {
  key: number;
  /** Slot it jumps from, or null while the key goes to its own. */
  from: number | null;
  /** Slots of each jump. Null while there has been no need to work it out. */
  stride: number | null;
  index: number;
}

/** Slots of the table. It is a prime number, so every stride goes through all of them. */
export const OPEN_CAPACITY = 11;
export const OPEN_MIN_KEYS = 1;
/** One slot is always free, or a missing key would be looked for all over the table. */
export const OPEN_MAX_KEYS = 9;
export const OPEN_DEFAULT_KEYS = 6;
/** The remainder of a negative number depends on the language, so keys start at zero. */
export const OPEN_MIN_KEY = 0;

export type SetOperationId = "unique" | "union" | "intersection" | "difference";

/** What a set operation works on: a list with repeated values, or two sets. */
export interface SetInput {
  first: number[];
  second: number[] | null;
}

export interface SetMember {
  id: string;
  value: number;
  tone: PieceState;
  /** Already asked about, and left out of the result. */
  isFaded: boolean;
  /** Member this one is a copy of, for the ones of the result. */
  sourceId: string | null;
}

/** The three groups of values of the lesson: what goes in and the set that comes out. */
export interface SetFrame {
  first: SetMember[];
  /** Only the operations between two sets have it. */
  second: SetMember[] | null;
  result: SetMember[];
}

export interface SetStep extends NarratedStep {
  frame: SetFrame;
  /** Times a set has been asked whether it has a value. */
  lookups: number;
  /** Comparisons that the same questions would have taken with a list. */
  comparisons: number;
}

/** Members of each group at most, so the drawing keeps its scale from step to step. */
export interface SetSceneSize {
  first: number;
  second: number | null;
  result: number;
}

export const SET_MIN_SIZE = 1;
export const SET_MAX_SIZE = 8;
export const SET_DEFAULT_SIZE = 5;
export const SET_LIST_MIN_SIZE = 2;
export const SET_LIST_MAX_SIZE = 12;
export const SET_LIST_DEFAULT_SIZE = 9;
