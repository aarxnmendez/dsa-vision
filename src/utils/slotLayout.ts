import type { ElementSize } from "../hooks/useElementSize";

/** Slots per row when they do not fit in one. */
const COLUMNS_WHEN_SPLIT = 6;
const GAP = 8;
/** Room at both sides for the number of a probe, which sticks out of its slot. */
const SIDE = 6;
const LABEL_HEIGHT = 20;
/** Room between a slot and the key over it. */
const TOKEN_GAP = 8;
const MIN_SIZE = 30;
const MAX_SIZE = 58;
/** Narrower slots than this go in two rows. */
const MIN_SIZE_IN_ONE_ROW = 40;
/** Room for the jumps to be drawn under the slots. */
const JUMPS_HEIGHT = 104;

export interface SlotLayout {
  capacity: number;
  size: number;
  /** Height of the whole drawing. */
  height: number;
  /** Where the jumps are drawn, if there is room for them. */
  jumps: { top: number; height: number } | null;
  slotAt: (index: number) => { x: number; y: number };
  /** Top of the key that hovers over a slot. */
  tokenAt: (index: number) => { x: number; y: number };
}

/**
 * Where the slots of an open addressing table go: in one row, with the jumps under it, or
 * in two on a narrow screen. Over each one there is room for the key that is looking for it.
 */
export function slotLayout({ width, height }: ElementSize, capacity: number): SlotLayout {
  const widthIn = (columns: number) => (width - 2 * SIDE - GAP * (columns - 1)) / columns;
  const isSplit = widthIn(capacity) < MIN_SIZE_IN_ONE_ROW;
  const columns = isSplit ? COLUMNS_WHEN_SPLIT : capacity;
  const rows = Math.ceil(capacity / columns);
  const heightIn = (height / rows - LABEL_HEIGHT - TOKEN_GAP - GAP / 2) / 2;
  const size = Math.floor(
    Math.max(Math.min(widthIn(columns), heightIn, MAX_SIZE), Math.min(MIN_SIZE, widthIn(columns))),
  );
  const rowHeight = 2 * size + TOKEN_GAP + LABEL_HEIGHT + GAP / 2;
  const hasJumps = !isSplit && height >= rowHeight + JUMPS_HEIGHT;
  const total = rows * rowHeight + (hasJumps ? JUMPS_HEIGHT : 0);
  const left = (width - columns * size - (columns - 1) * GAP) / 2;
  const top = Math.max((height - total) / 2, 0);

  const tokenAt = (index: number) => ({
    x: left + (index % columns) * (size + GAP),
    y: top + Math.floor(index / columns) * rowHeight,
  });
  return {
    capacity,
    size,
    height: total,
    jumps: hasJumps ? { top: top + rowHeight, height: JUMPS_HEIGHT } : null,
    tokenAt,
    slotAt: (index) => {
      const { x, y } = tokenAt(index);
      return { x, y: y + size + TOKEN_GAP };
    },
  };
}
