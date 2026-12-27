import type { PieceState } from "../constants/visualizerTokens";
import type { NarratedStep } from "./visualizer";

/** Which activity is looked at first: the one that ends first, starts first or is the shortest. */
export type ActivityRuleId = "end" | "start" | "shortest";

export interface HourRange {
  start: number;
  end: number;
}

/** Something that needs the room from one hour to another. */
export interface Activity extends HourRange {
  /** Letter it is called by. */
  id: string;
}

export interface ActivityBar extends Activity {
  tone: PieceState;
  /** Already looked at, and left out. */
  isFaded: boolean;
}

/** The question the algorithm asks for each activity. */
export interface ActivityCheck {
  id: string;
  /** The chosen one it has to be compared with. Null if none is in its way. */
  otherId: string | null;
  /** The two hours that are compared, or null when there is nothing to compare. */
  hours: { start: number; freeFrom: number } | null;
  fits: boolean;
}

export interface ActivityStep extends NarratedStep {
  /** In the order the algorithm goes through them. */
  bars: ActivityBar[];
  /** The ones the room has been given to. */
  chosen: string[];
  /** Hours in which nothing else can be chosen. */
  busy: HourRange[];
  check: ActivityCheck | null;
}

export const ACTIVITY_MIN_COUNT = 2;
export const ACTIVITY_MAX_COUNT = 8;
export const ACTIVITY_DEFAULT_COUNT = 7;
export const ACTIVITY_MIN_HOUR = 0;
export const ACTIVITY_MAX_HOUR = 24;

/** A cell of a row, with its position under it. */
export interface StripCell {
  /** Null while it has not been worked out. */
  value: string | null;
  tone: PieceState;
}

/** From one cell of a row to the one that is worked out with it. */
export interface StripLink {
  from: number;
  to: number;
  /** What it takes to go from one to the other. */
  label?: string;
  tone: PieceState;
}

export type FibonacciMode = "naive" | "memo" | "table";

/** A call to F(n), in its place of the tree. */
export interface FibonacciCall {
  id: string;
  parentId: string | null;
  n: number;
  /** From left to right. Two calls of the same level are at least one apart. */
  column: number;
  level: number;
  tone: PieceState;
  /** Null while it waits for the calls it has made. */
  result: number | null;
}

export interface FibonacciStep extends NarratedStep {
  calls: FibonacciCall[];
  activeCallId: string | null;
  /** Times each F has been asked for, or what the memory or the table holds. */
  cells: StripCell[];
  links: StripLink[];
}

export const FIBONACCI_MIN_N = 2;
/** Without memory, one more would already take 67 calls. */
export const FIBONACCI_MAX_N = 7;
export const FIBONACCI_DEFAULT_N = 5;

/** One of the possibilities of a step. */
export interface ChoiceOption {
  label: string;
  /** The sum behind the result, when there is one. */
  sum?: string;
  /** Null when it is not possible. */
  result: string | null;
  isChosen: boolean;
}

export type CoinMode = "greedy" | "dynamic";

/** One of the kinds of coin. There are as many as needed of each one. */
export interface CoinToken {
  value: number;
  tone: PieceState;
  /** Larger than what is left to pay. */
  isFaded: boolean;
}

export interface CoinStep extends NarratedStep {
  coins: CoinToken[];
  /** Fewest coins for each amount, from 0. Only dynamic programming has it. */
  cells: StripCell[];
  links: StripLink[];
  /** Coins that have been paid so far. */
  paid: number[];
  /** A payment with fewer coins, once it is known that the greedy one was not the best. */
  better: number[] | null;
  options: ChoiceOption[];
}

export interface CoinInput {
  /** From the largest to the smallest. */
  coins: number[];
  amount: number;
}

export const COIN_MIN_KINDS = 1;
export const COIN_MAX_KINDS = 4;
export const COIN_DEFAULT_KINDS = 3;
export const COIN_MIN_AMOUNT = 1;
export const COIN_MAX_AMOUNT = 12;

export interface GridCell {
  /** Null while it has not been worked out. */
  value: number | null;
  tone: PieceState;
}

export interface GridSlot {
  row: number;
  column: number;
}

/** From a cell that has been used to the one that is being worked out. */
export interface GridLink {
  from: GridSlot;
  to: GridSlot;
  isChosen: boolean;
}

/** A table that is filled row by row, and what its rows and columns stand for. */
export interface GridFrame {
  cells: GridCell[][];
  links: GridLink[];
  rowTones: PieceState[];
  columnTones: PieceState[];
}

export interface GridStep extends NarratedStep {
  frame: GridFrame;
  /** The cell the step is about. */
  active: GridSlot | null;
  options: ChoiceOption[];
}

/** The words of a row or a column. */
export interface GridHeader {
  title: string;
  note?: string;
}

export interface KnapsackItem {
  /** Letter it is called by. */
  id: string;
  weight: number;
  value: number;
}

export interface KnapsackInput {
  items: KnapsackItem[];
  capacity: number;
}

export interface KnapsackStep extends GridStep {
  /** Items that go into the knapsack, once the table is full. */
  taken: string[];
}

export const KNAPSACK_MIN_ITEMS = 2;
export const KNAPSACK_MAX_ITEMS = 5;
export const KNAPSACK_DEFAULT_ITEMS = 4;
export const KNAPSACK_MIN_CAPACITY = 3;
export const KNAPSACK_MAX_CAPACITY = 9;
export const KNAPSACK_DEFAULT_CAPACITY = 7;
export const KNAPSACK_MAX_VALUE = 99;

/** What happens to a letter to go from the first text to the second. */
export type DiffKind = "same" | "removed" | "added";

export interface DiffPiece {
  letter: string;
  kind: DiffKind;
}

export interface LcsInput {
  first: string;
  second: string;
}

export interface LcsStep extends GridStep {
  /** The part of the texts that has already been compared, from the end to the start. */
  diff: DiffPiece[];
}

export const LCS_MIN_LETTERS = 2;
export const LCS_MAX_LETTERS = 7;
export const LCS_DEFAULT_LETTERS = 5;
