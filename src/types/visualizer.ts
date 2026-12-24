/** The words of a step and the instruction it lights up in the code panel. */
export interface NarratedStep {
  statusTitle: string;
  statusDetail: string;
  stepExplanation: string;
  codeKey: string;
  isComplete: boolean;
  isError: boolean;
}

export type PointerId = "low" | "mid" | "high" | "i" | "j" | "min";

export type CellHighlight =
  | "default"
  | "eliminated"
  | "comparing"
  | "found"
  | "sorted"
  | "minimum"
  | "swapping";

export interface ArrayPointer {
  id: PointerId;
  index: number;
}

export interface ArrayCellState {
  value: number;
  highlight: CellHighlight;
}

export type SortBarHighlight =
  | "default"
  | "active"
  | "sorted"
  | "minimum"
  | "comparing"
  | "swapping"
  | "pivot";
