import type { PieceState } from "../constants/visualizerTokens";
import type { GridFrame, GridLink, GridSlot } from "../types/techniques";

export const slotKey = ({ row, column }: GridSlot) => `${row}:${column}`;

/** Cells that are not at rest, by row and column. */
export type GridTones = ReadonlyMap<string, PieceState>;

export const tonesOf = (entries: readonly (readonly [GridSlot, PieceState])[]): GridTones =>
  new Map(entries.map(([slot, tone]) => [slotKey(slot), tone]));

/** What the stage draws of a table: a value is null while its cell has not been worked out. */
export function gridFrame(
  values: readonly (readonly (number | null)[])[],
  {
    tones = new Map(),
    links = [],
    rowTones = {},
    columnTones = {},
  }: {
    tones?: GridTones;
    links?: GridLink[];
    rowTones?: Record<number, PieceState>;
    columnTones?: Record<number, PieceState>;
  } = {},
): GridFrame {
  return {
    cells: values.map((line, row) =>
      line.map((value, column) => ({ value, tone: tones.get(slotKey({ row, column })) ?? "idle" })),
    ),
    links,
    rowTones: values.map((_, row) => rowTones[row] ?? "idle"),
    columnTones: (values[0] ?? []).map((_, column) => columnTones[column] ?? "idle"),
  };
}

/** A table with nothing in it yet. */
export const emptyGrid = (rows: number, columns: number): GridFrame =>
  gridFrame(Array.from({ length: rows }, () => Array.from({ length: columns }, () => null)));
