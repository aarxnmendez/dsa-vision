import type { FibonacciCall } from "../types/techniques";
import type { WorldItem } from "./canvasView";

export const CALL_WIDTH = 58;
export const CALL_HEIGHT = 46;
const COLUMN_WIDTH = CALL_WIDTH + 10;
const LEVEL_HEIGHT = CALL_HEIGHT + 22;
/** Room around the calls for their shadow and the ring of the active one. */
const MARGIN = 12;

type Place = Pick<FibonacciCall, "column" | "level">;

/** The middle of a call. */
export function callPoint({ column, level }: Place): { x: number; y: number } {
  return {
    x: MARGIN + CALL_WIDTH / 2 + column * COLUMN_WIDTH,
    y: MARGIN + CALL_HEIGHT / 2 + level * LEVEL_HEIGHT,
  };
}

export function callWorldSize(calls: readonly Place[]): { width: number; height: number } {
  const last = callPoint({
    column: Math.max(0, ...calls.map(({ column }) => column)),
    level: Math.max(0, ...calls.map(({ level }) => level)),
  });
  return {
    width: last.x + CALL_WIDTH / 2 + MARGIN,
    height: last.y + CALL_HEIGHT / 2 + MARGIN,
  };
}

/** The end of the rightmost call of each level, so the buttons of the canvas cover none. */
export function callLevelEnds(calls: readonly Place[]): WorldItem[] {
  const lastColumns: number[] = [];
  for (const { column, level } of calls) {
    lastColumns[level] = Math.max(lastColumns[level] ?? 0, column);
  }
  return lastColumns.map((column, level) => {
    const { x, y } = callPoint({ column, level });
    return { right: x + CALL_WIDTH / 2, top: y - CALL_HEIGHT / 2 };
  });
}
