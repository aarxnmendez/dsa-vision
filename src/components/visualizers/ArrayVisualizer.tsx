import { useTranslation } from "react-i18next";
import { useStepMotion } from "../../hooks/useStepMotion";
import type {
  ArrayCellState,
  ArrayPointer,
  CellHighlight,
  PointerId,
} from "../../types/visualizer";
import { celebrate, motionMs, pop, sink } from "../../utils/pieceMotion";
import {
  ARRAY_INDEX_LABEL_CLASS,
  BINARY_SEARCH_CELL_STYLES,
  VISUALIZER_CELL_BASE_CLASS,
} from "../../constants/visualizerTokens";
import { ChevronIcon } from "../ui/ChevronIcon";
import { Icon } from "../ui/Icon";

interface ArrayVisualizerProps {
  cells: ArrayCellState[];
  pointers: ArrayPointer[];
  /** Value being searched for, shown over the array. */
  target?: number;
  /** Most pointers that can meet at one cell; their room is always kept. */
  pointerSlots?: number;
  stepTransitionMs?: number;
}

export const FIRST_ROW_CAPACITY = 10;

/** Top to bottom over a shared cell; the nearest one to the cell also rings it. */
const POINTER_ORDER: PointerId[] = ["low", "high", "mid", "min", "i", "j"];

/** Pointer colors follow the shared states: range bounds wait, the probe is current. */
const POINTER_STYLE: Record<PointerId, { chip: string; ring: string }> = {
  low: { chip: "bg-state-queued", ring: "outline-state-queued" },
  high: { chip: "bg-state-queued", ring: "outline-state-queued" },
  mid: { chip: "bg-state-current", ring: "outline-state-current" },
  i: { chip: "bg-state-current", ring: "outline-state-current" },
  j: { chip: "bg-state-compare", ring: "outline-state-compare" },
  min: { chip: "bg-state-pivot", ring: "outline-state-pivot" },
};

const POINTER_CHIP_REM = 1.5;
const POINTER_ARROW_REM = 1.25;

function splitRows(cells: ArrayCellState[]): ArrayCellState[][] {
  return cells.length <= FIRST_ROW_CAPACITY
    ? [cells]
    : [cells.slice(0, FIRST_ROW_CAPACITY), cells.slice(FIRST_ROW_CAPACITY)];
}

function PointerStack({ ids }: { ids: PointerId[] }) {
  return (
    <div className="pointer-events-none absolute bottom-full left-1/2 z-10 flex -translate-x-1/2 flex-col items-center">
      {ids.map((id) => (
        <span
          key={id}
          className={`whitespace-nowrap rounded-lg border-2 border-edge px-1 text-[11px] font-extrabold leading-5 sm:px-1.5 sm:text-xs text-state-ink ${POINTER_STYLE[id].chip}`}
        >
          {id}
        </span>
      ))}
      <ChevronIcon direction="left" className="my-0.5 size-4 -rotate-90 text-on-surface" />
    </div>
  );
}

const highlightOf = (highlight: CellHighlight) => highlight;

export function ArrayVisualizer({
  cells,
  pointers,
  target,
  pointerSlots = 1,
  stepTransitionMs = 200,
}: ArrayVisualizerProps) {
  const { t } = useTranslation("common");
  const rows = splitRows(cells);
  const hasLongValues = cells.some((cell) => String(cell.value).length > 3);
  const valueSize = hasLongValues ? "text-[11px] sm:text-sm" : "text-sm sm:text-base";
  const pointerRoom = `${pointerSlots * POINTER_CHIP_REM + POINTER_ARROW_REM}rem`;

  /* The probed cell hops, the found one jumps for joy and a discarded one sinks. */
  // Discarded cells sink in a ripple that starts next to the range still searched.
  const liveIndexes = cells.flatMap((cell, index) => (cell.highlight === "eliminated" ? [] : [index]));
  const liveLow = liveIndexes[0] ?? cells.length;
  const liveHigh = liveIndexes.at(-1) ?? -1;
  const rippleSpan = Math.max(liveLow, cells.length - 1 - liveHigh, 1);

  const cellRef = useStepMotion(
    new Map(cells.map((cell, index) => [String(index), cell.highlight])),
    highlightOf,
    (element, highlight, _previous, key) => {
      const duration = motionMs(stepTransitionMs);
      if (highlight === "found") {
        celebrate(element, duration);
      } else if (highlight === "comparing") {
        pop(element, duration);
      } else if (highlight === "eliminated") {
        const index = Number(key);
        const distance = index < liveLow ? liveLow - index : index - liveHigh;
        sink(element, duration, ((distance - 1) / rippleSpan) * duration * 0.3);
      }
    },
  );

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-2 sm:gap-4 short:gap-1">
      {target !== undefined && (
        <p className="inline-flex items-center gap-2 rounded-full border-2 border-edge bg-surface-container-lowest py-0.5 pl-2.5 pr-3 text-sm font-bold text-on-surface-variant">
          <Icon name="my_location" className="text-base text-primary" filled={false} />
          {t("lesson.target")}
          <span className="font-black tabular-nums text-on-surface">{target}</span>
        </p>
      )}

      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="flex w-full min-w-0 justify-center gap-1 px-1 sm:gap-3 md:gap-4"
          style={{ paddingTop: pointerRoom }}
        >
          {row.map((cell, column) => {
            const index = rowIndex * FIRST_ROW_CAPACITY + column;
            const ids = POINTER_ORDER.filter((id) =>
              pointers.some((pointer) => pointer.id === id && pointer.index === index),
            );
            const nearestId = ids[ids.length - 1];
            const isRinged =
              nearestId && cell.highlight !== "comparing" && cell.highlight !== "found";

            return (
              <div key={index} className="flex min-w-0 max-w-14 flex-1 flex-col items-center">
                <div className="relative w-full">
                  {ids.length > 0 && <PointerStack ids={ids} />}
                  <div
                    ref={cellRef(String(index))}
                    className={[
                      "flex aspect-square w-full items-center justify-center rounded-lg transition-all sm:rounded-xl",
                      VISUALIZER_CELL_BASE_CLASS,
                      isRinged
                        ? `outline-[3px] outline-offset-2 sm:outline-4 ${POINTER_STYLE[nearestId].ring}`
                        : "",
                      BINARY_SEARCH_CELL_STYLES[cell.highlight],
                    ].join(" ")}
                    style={{ transitionDuration: `${stepTransitionMs}ms` }}
                  >
                    <span className={`font-black tabular-nums ${valueSize}`}>
                      {cell.value}
                    </span>
                  </div>
                </div>
                <span className={ARRAY_INDEX_LABEL_CLASS}>[{index}]</span>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
