import type { ElementSize } from "../hooks/useElementSize";
import { stripCellWidth, stripLayout, type StripLayout } from "./stripLayout";

interface CoinScene {
  kinds: number;
  amount: number;
  /** Cells the longest link of the table jumps over, or null if there is no table. */
  reach: number | null;
  /** Payments drawn at the end: two if there is a better one to compare with. */
  payments: number;
}

export interface CoinLayout {
  height: number;
  coinSize: number;
  coinAt: (position: number) => { x: number; y: number };
  /** The table, with its title over it. Only dynamic programming has one. */
  strip: (StripLayout & { titleTop: number }) | null;
  payment: {
    titleTop: (position: number) => number;
    barTop: (position: number) => number;
    barHeight: number;
    left: number;
    unitWidth: number;
  };
}

type Range = readonly [min: number, max: number];

const COIN: Range = [30, 68];
const CELL: Range = [22, 56];
const LINKS: Range = [44, 128];
const BAR: Range = [24, 54];
const GAP: Range = [6, 30];
const TITLE = 18;
/** The name of a cell, under it. */
const CELL_NAME = 18;
const MAX_UNIT = 84;
const SCALE_STEP = 0.05;

const at = ([min, max]: Range, scale: number) => min + (max - min) * scale;

/** The coins on top, the table if there is one, and what has been paid at the bottom. */
export function coinLayout(
  { width, height }: ElementSize,
  { kinds, amount, reach, payments }: CoinScene,
): CoinLayout {
  const cells = amount + 1;
  const sizes = (scale: number) => {
    const coin = at(COIN, scale);
    const cell = Math.min(at(CELL, scale), Math.max(stripCellWidth(width, cells), CELL[0]));
    const links = at(LINKS, scale);
    const bar = at(BAR, scale);
    const gap = at(GAP, scale);
    const table = reach === null ? 0 : TITLE + links + cell + CELL_NAME + gap;
    return { coin, cell, links, bar, gap, total: coin + gap + table + payments * (TITLE + bar + gap) - gap };
  };

  let scale = 1;
  while (scale > 0 && sizes(scale).total > height) {
    scale = Math.max(scale - SCALE_STEP, 0);
  }
  const { coin, cell, links, bar, gap, total } = sizes(scale);

  const top = Math.max((height - total) / 2, 0);
  const coinGap = Math.min(16, coin / 3);
  const coinsLeft = (width - kinds * (coin + coinGap) + coinGap) / 2;
  const tableTop = top + coin + gap;
  const paymentTop = tableTop + (reach === null ? 0 : TITLE + links + cell + CELL_NAME + gap);
  const unitWidth = Math.min(MAX_UNIT, width / amount);

  return {
    height: Math.max(total, height),
    coinSize: coin,
    coinAt: (position) => ({ x: coinsLeft + position * (coin + coinGap), y: top }),
    strip:
      reach === null
        ? null
        : {
            titleTop: tableTop,
            ...stripLayout({
              width,
              top: tableTop + TITLE,
              linkHeight: links,
              cellHeight: cell,
              count: cells,
              reach,
              hasTokens: true,
            }),
          },
    payment: {
      titleTop: (position) => paymentTop + position * (TITLE + bar + gap),
      barTop: (position) => paymentTop + position * (TITLE + bar + gap) + TITLE,
      barHeight: bar,
      left: (width - amount * unitWidth) / 2,
      unitWidth,
    },
  };
}
