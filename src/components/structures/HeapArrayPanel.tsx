import { useTranslation } from "react-i18next";
import { SHORT_QUERY } from "../../constants/layout";
import { PIECE_BASE_CLASS, PIECE_STATE_CLASS } from "../../constants/visualizerTokens";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useStepMotion } from "../../hooks/useStepMotion";
import type { HeapCell } from "../../types/tree";
import { dropIn, hopBar, leave, motionMs, pop } from "../../utils/pieceMotion";

interface HeapArrayPanelProps {
  cells: readonly HeapCell[];
  /** Cells to leave room for, so the row keeps its scale when the array grows. */
  capacity: number;
  comparisons: number;
  swaps: number;
  stepTransitionMs: number;
}

interface PlacedCell extends HeapCell {
  index: number;
}

/** Widest a column gets, so a short array stays together. */
const MAX_COLUMN_WIDTH = "4.75rem";
/** On a phone in landscape the panel is a narrow column, so the array takes two rows. */
const SHORT_COLUMNS = 8;
/** Cells with this many columns need smaller text on a phone. */
const DENSE_COLUMNS = 11;
const ROW_HEIGHT = "3.75rem";

/**
 * The array that holds a heap, under its tree. When two values trade places they jump
 * over each other here at the same time as they do in the tree.
 */
export function HeapArrayPanel({
  cells,
  capacity,
  comparisons,
  swaps,
  stepTransitionMs,
}: HeapArrayPanelProps) {
  const { t } = useTranslation("structures");
  const isShort = useMediaQuery(SHORT_QUERY);
  const columns = isShort ? SHORT_COLUMNS : Math.max(capacity, 1);
  const rows = Math.max(Math.ceil(capacity / columns), 1);
  const textSize = isShort ? "text-[11px]" : columns >= DENSE_COLUMNS ? "text-[11px] sm:text-sm" : "text-sm";
  const travelMs = motionMs(stepTransitionMs);

  const placed = new Map(
    cells.map((cell, index): [string, PlacedCell] => [cell.id, { ...cell, index }]),
  );
  const cellRef = useStepMotion(
    placed,
    ({ index, tone }) => `${index}-${tone}`,
    (element, cell, last) => {
      if (!last) {
        dropIn(element, travelMs, 32);
      } else if (last.index !== cell.index) {
        hopBar(element, cell.index - last.index, travelMs);
      } else if (cell.tone !== "idle") {
        pop(element, travelMs);
      }
    },
    ({ element, rect }) => leave(element, rect, { y: 28, scale: 0.6 }, travelMs),
  );
  const slot = (index: number) => ({
    left: `${((index % columns) / columns) * 100}%`,
    top: `calc(${Math.floor(index / columns)} * ${ROW_HEIGHT})`,
    width: `${100 / columns}%`,
  });

  return (
    <section className="flex w-full min-w-0 shrink-0 flex-col gap-2 rounded-xl border-2 border-surface-variant bg-surface-container-low p-2.5 sm:p-3 short:w-52 short:self-start">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[11px] font-bold leading-tight text-on-surface-variant">
        <h2 className="uppercase tracking-wider">{t("tree.heap.array")}</h2>
        <p className="tabular-nums">
          {t("tree.heap.work", { comparisons, swaps })}
        </p>
      </div>
      <div
        className="relative mx-auto w-full"
        style={{
          height: `calc(${rows} * ${ROW_HEIGHT})`,
          maxWidth: `calc(${columns} * ${MAX_COLUMN_WIDTH})`,
        }}
      >
        {cells.length === 0 && (
          <p className="text-xs italic text-on-surface-variant">{t("graph.empty")}</p>
        )}
        {cells.map((_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="absolute mt-11 text-center font-mono text-[11px] leading-4 tabular-nums text-on-surface-variant"
            style={slot(index)}
          >
            {index}
          </span>
        ))}
        {/* In a fixed order, so the page never moves the elements around. */}
        {[...placed.values()]
          .sort((a, b) => (a.id < b.id ? -1 : 1))
          .map(({ id, index, value, tone }) => (
            <div
              key={id}
              ref={cellRef(id)}
              className="absolute flex h-11 items-start justify-center px-px pt-1 sm:px-1 short:px-px"
              style={{
                ...slot(index),
                transition: `left ${travelMs}ms ease-in-out, top ${travelMs}ms ease-in-out`,
              }}
            >
              <span
                className={[
                  "flex h-9 w-full max-w-14 items-center justify-center rounded-lg font-extrabold tabular-nums transition-colors duration-200",
                  textSize,
                  PIECE_BASE_CLASS,
                  PIECE_STATE_CLASS[tone],
                ].join(" ")}
              >
                {value}
              </span>
            </div>
          ))}
      </div>
    </section>
  );
}
