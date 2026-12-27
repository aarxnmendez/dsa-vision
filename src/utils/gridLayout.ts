import type { ElementSize } from "../hooks/useElementSize";
import type { GridLink, GridSlot } from "../types/techniques";

interface GridShape {
  rows: number;
  columns: number;
  /** What the names of the rows need, from the narrowest to the widest. */
  rowHeader: readonly [min: number, max: number];
}

export interface GridLayout {
  height: number;
  cellWidth: number;
  cellHeight: number;
  rowHeaderWidth: number;
  columnHeaderHeight: number;
  left: number;
  top: number;
  cellAt: (slot: GridSlot) => { x: number; y: number };
  /** The way from the edge of a cell to the edge of another, and its arrow head. */
  linkPath: (link: GridLink) => { path: string; tip: { x: number; y: number; angle: number } };
}

const CELL = { width: { min: 16, max: 72 }, height: { min: 16, max: 54 } };
const COLUMN_HEADER = { min: 18, max: 26 };
/** Tables with this many columns are drawn closer together on a phone. */
const DENSE_COLUMNS = 9;
/** How far a link goes into the cells it joins: just enough to be seen. */
const OVERLAP = 3;
/** An arrow that comes from another column gets to its cell away from the middle. */
const ELBOW_SHIFT = 0.24;

const clamp = (value: number, { min, max }: { min: number; max: number }) =>
  Math.max(min, Math.min(max, value));

/** Where everything goes in a table with names on its rows and columns. */
export function gridLayout(
  view: ElementSize,
  { rows, columns, rowHeader }: GridShape,
): GridLayout {
  const gapX = view.width >= 480 ? 10 : columns >= DENSE_COLUMNS ? 3 : 5;
  const wanted = (header: number) => (view.width - header) / columns - gapX;
  const rowHeaderWidth = wanted(rowHeader[1]) >= 40 ? rowHeader[1] : rowHeader[0];
  const cellWidth = clamp(wanted(rowHeaderWidth), CELL.width);

  const columnHeader = clamp(view.height / 9, COLUMN_HEADER);
  const lineHeight = (view.height - columnHeader) / rows;
  const gapY = clamp(Math.min(lineHeight * 0.26, lineHeight - CELL.height.min), { min: 4, max: 14 });
  const cellHeight = clamp(lineHeight - gapY, CELL.height);

  const width = rowHeaderWidth + columns * (cellWidth + gapX);
  const height = columnHeader + rows * (cellHeight + gapY);
  const left = Math.max((view.width - width) / 2, 0);
  const top = Math.max((view.height - height) / 2, 0);

  const cellAt = ({ row, column }: GridSlot) => ({
    x: left + rowHeaderWidth + gapX + column * (cellWidth + gapX),
    y: top + columnHeader + gapY / 2 + row * (cellHeight + gapY),
  });

  return {
    height: Math.max(height, view.height),
    cellWidth,
    cellHeight,
    rowHeaderWidth,
    columnHeaderHeight: columnHeader,
    left,
    top,
    cellAt,
    linkPath: ({ from, to }) => {
      const [a, b] = [cellAt(from), cellAt(to)];
      const down = Math.sign(to.row - from.row);
      const right = Math.sign(to.column - from.column);
      const middle = (point: { x: number; y: number }) => ({
        x: point.x + cellWidth / 2,
        y: point.y + cellHeight / 2,
      });
      const [start, end] = [middle(a), middle(b)];

      // Along the row, to the cell beside it.
      if (down === 0) {
        const tipX = end.x - right * (cellWidth / 2 - OVERLAP);
        return {
          path: `M ${start.x + right * (cellWidth / 2 - OVERLAP)} ${start.y} H ${tipX}`,
          tip: { x: tipX, y: end.y, angle: right > 0 ? 0 : 180 },
        };
      }

      const startY = start.y + down * (cellHeight / 2 - OVERLAP);
      const tipY = end.y - down * (cellHeight / 2 - OVERLAP);
      const angle = down > 0 ? 90 : -90;
      if (right === 0) {
        return { path: `M ${start.x} ${startY} V ${tipY}`, tip: { x: end.x, y: tipY, angle } };
      }

      // To the corner of the cell in diagonal.
      if (Math.abs(to.column - from.column) === 1 && Math.abs(to.row - from.row) === 1) {
        const from_ = { x: start.x + right * (cellWidth / 2 - OVERLAP), y: startY };
        const tip = { x: end.x - right * (cellWidth / 2 - OVERLAP), y: tipY };
        return {
          path: `M ${from_.x} ${from_.y} L ${tip.x} ${tip.y}`,
          tip: {
            ...tip,
            angle: (Math.atan2(tip.y - from_.y, tip.x - from_.x) * 180) / Math.PI,
          },
        };
      }

      // Between the two rows, so it does not cross any value.
      const tipX = end.x - right * cellWidth * ELBOW_SHIFT;
      const lane = start.y + down * ((cellHeight + gapY) / 2);
      return {
        path: `M ${start.x} ${startY} V ${lane} H ${tipX} V ${tipY}`,
        tip: { x: tipX, y: tipY, angle },
      };
    },
  };
}
