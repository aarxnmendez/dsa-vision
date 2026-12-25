import type { ElementSize } from "../hooks/useElementSize";
import type { ChainSceneSize } from "../types/hashing";

/** A length that grows with the stage between two limits. */
interface Limits {
  min: number;
  max: number;
}

const ROW: Limits = { min: 21, max: 56 };
/** Lower rows than this are for a phone: everything in them gets closer. */
const DENSE_ROW = 36;
const ENTRY_WIDTH: Limits = { min: 34, max: 92 };
const ENTRY_MAX_HEIGHT = 40;
/** Space around the pieces inside a bucket, and between one bucket and the next. */
const PADDING = 4;
const COLUMN_GAP: Limits = { min: 8, max: 28 };
/** Widest a bucket gets, so its pairs never end up lost in it. */
const BUCKET_MAX_WIDTH = 460;
/** Room the value of a pair needs to go beside its key or, if not, under it. */
const BESIDE_MIN_WIDTH = 60;
const BELOW_MIN_HEIGHT = 28;
/** Narrower pairs than this use smaller letters. */
const SMALL_TEXT_WIDTH = 80;

const clamp = (value: number, { min, max }: Limits) => Math.min(Math.max(value, min), max);

export interface ChainLayout {
  bucketWidth: number;
  bucketHeight: number;
  labelWidth: number;
  entryWidth: number;
  entryHeight: number;
  /** Where the value of each pair goes, if there is room for it. */
  valuePlace: "beside" | "below" | "none";
  isSmallText: boolean;
  /** Height of the whole drawing, which on a very small screen can be more than there is. */
  height: number;
  /** Top left corner of a bucket, in a table with that many. */
  bucketAt: (bucket: number, capacity: number) => { x: number; y: number };
  /** The same for a pair, by its position in the chain of its bucket. */
  entryAt: (bucket: number, position: number, capacity: number) => { x: number; y: number };
}

/**
 * Where everything goes in the drawing of a hash table: its buckets in columns, each one
 * with its chain to the right. A table that grows keeps its rows and gets a column more, so
 * a pair that changes bucket moves straight to the one beside it.
 */
export function chainLayout({ width, height }: ElementSize, size: ChainSceneSize): ChainLayout {
  const { minCapacity, maxCapacity, longestChain } = size;
  const inColumns = (columns: number) => {
    const columnGap = columns > 1 ? clamp(width * 0.03, COLUMN_GAP) : 0;
    const bucketWidth = Math.min((width - columnGap * (columns - 1)) / columns, BUCKET_MAX_WIDTH);
    const labelWidth = bucketWidth < 260 ? 22 : 34;
    const gap = bucketWidth < 260 ? 4 : 12;
    const room = bucketWidth - labelWidth - 2 * PADDING;
    return {
      columns,
      columnGap,
      bucketWidth,
      labelWidth,
      gap,
      entryWidth: Math.min(room / longestChain - gap, ENTRY_WIDTH.max),
    };
  };
  const most = Math.max(maxCapacity / minCapacity, maxCapacity > 8 ? 2 : 1);
  const roomy = inColumns(most);
  const { columns, columnGap, bucketWidth, labelWidth, gap, ...fitted } =
    roomy.entryWidth >= ENTRY_WIDTH.min ? roomy : inColumns(1);
  const entryWidth = Math.max(fitted.entryWidth, ENTRY_WIDTH.min);

  const rows = maxCapacity / columns;
  const rowHeight = Math.floor(clamp(height / rows, ROW));
  const isDense = rowHeight < DENSE_ROW;
  const bucketHeight = rowHeight - (isDense ? PADDING / 2 : PADDING);
  const entryHeight = Math.min(bucketHeight - (isDense ? 2 : 6), ENTRY_MAX_HEIGHT);
  const total = rowHeight * rows;
  const top = Math.max((height - total) / 2, 0) + PADDING / 2;

  const bucketAt = (bucket: number, capacity: number) => {
    const shown = Math.max(capacity / rows, 1);
    const used = shown * bucketWidth + (shown - 1) * columnGap;
    return {
      x: (width - used) / 2 + Math.floor(bucket / rows) * (bucketWidth + columnGap),
      y: top + (bucket % rows) * rowHeight,
    };
  };

  return {
    bucketWidth,
    bucketHeight,
    labelWidth,
    entryWidth,
    entryHeight,
    valuePlace:
      entryWidth >= BESIDE_MIN_WIDTH
        ? "beside"
        : entryHeight >= BELOW_MIN_HEIGHT
          ? "below"
          : "none",
    isSmallText: entryWidth < SMALL_TEXT_WIDTH,
    height: total,
    bucketAt,
    entryAt: (bucket, position, capacity) => {
      const corner = bucketAt(bucket, capacity);
      return {
        x: corner.x + PADDING + labelWidth + gap + position * (entryWidth + gap),
        y: corner.y + (bucketHeight - entryHeight) / 2,
      };
    },
  };
}
