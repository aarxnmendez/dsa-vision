import type { StripLink } from "../types/techniques";

const CELL = { min: 16, max: 84 };
/** What a coin over a cell takes, with the air under it. */
const TOKEN = { max: 26, gap: 4 };
const ARROW_GAP = 5;

export interface StripLayout {
  cellWidth: number;
  cellHeight: number;
  /** Top of the cells; their numbers go right under them. */
  cellTop: number;
  cellLeft: (index: number) => number;
  /** Side of the label at the start of a link. */
  tokenSize: number;
  linkPath: (link: StripLink) => { path: string; tokenX: number; tokenY: number; tipX: number; tipY: number };
}

interface StripBox {
  width: number;
  /** Top of the strip, with its links. */
  top: number;
  /** Room for the links, over the cells. */
  linkHeight: number;
  cellHeight: number;
  count: number;
  /** Cells that the longest link jumps over. */
  reach: number;
  hasTokens: boolean;
}

/** Widest that the cells of a row can be. */
export function stripCellWidth(width: number, count: number): number {
  const gap = gapFor(count);
  return Math.max(CELL.min, Math.min(CELL.max, (width - gap * (count - 1)) / count));
}

const gapFor = (count: number) => (count > 9 ? 3 : 6);

/**
 * A row of cells with links that jump over them. The longer the jump the higher it goes,
 * so the links that end in the same cell do not get mixed up.
 */
export function stripLayout({
  width,
  top,
  linkHeight,
  cellHeight,
  count,
  reach,
  hasTokens,
}: StripBox): StripLayout {
  const gap = gapFor(count);
  const cellWidth = stripCellWidth(width, count);
  const left = (width - count * (cellWidth + gap) + gap) / 2;
  const cellLeft = (index: number) => left + index * (cellWidth + gap);
  const cellTop = top + linkHeight;
  const tokenSize = Math.min(TOKEN.max, cellWidth);
  const tokenHeight = hasTokens ? tokenSize + TOKEN.gap : 0;
  const lowest = tokenHeight + 12;

  return {
    cellWidth,
    cellHeight,
    cellTop,
    cellLeft,
    tokenSize,
    linkPath: ({ from, to }) => {
      const middle = cellWidth / 2;
      const [startX, tipX] = [cellLeft(from) + middle, cellLeft(to) + middle];
      const startY = cellTop - (hasTokens ? tokenHeight : ARROW_GAP);
      const tipY = cellTop - ARROW_GAP;
      const share = reach <= 1 ? 1 : (to - from) / reach;
      const height = lowest + (linkHeight - lowest) * share;
      // A cubic curve only gets to three quarters of the way to its handles.
      const handleY = cellTop - (height - (cellTop - startY) / 2) / 0.75 - 2;
      return {
        path: `M ${startX} ${startY} C ${startX} ${handleY}, ${tipX} ${handleY}, ${tipX} ${tipY - 5}`,
        tokenX: startX - tokenSize / 2,
        tokenY: cellTop - tokenHeight,
        tipX,
        tipY,
      };
    },
  };
}
