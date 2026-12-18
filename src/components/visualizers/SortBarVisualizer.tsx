import { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import type { SortBarHighlight } from "../../types/visualizer";
import { dropIn, flyFrom, hopBar, motionMs, pop } from "../../utils/pieceMotion";
import {
  ARRAY_INDEX_LABEL_CLASS,
  SORT_BAR_FILL_CLASS,
} from "../../constants/visualizerTokens";

interface SortBarVisualizerProps {
  /** Value at each index; null is the hole left by the held value. */
  cells: readonly (number | null)[];
  highlights: readonly SortBarHighlight[];
  /** Value held outside the array, or null for an empty holder. Omit it when none is ever held. */
  heldValue?: number | null;
  stepTransitionMs?: number;
  /** Height of the whole chart. */
  className?: string;
}

/** Height of the shortest bar, as a share of the tallest. */
const SHORTEST_BAR = 0.1;
/** Room over the tallest bar for its value and the "min" badge. */
const LABEL_ROOM = "3rem";
/** From this many bars the labels need a smaller size on narrow screens. */
const DENSE_COUNT = 12;

interface PlacedBar {
  key: string;
  index: number;
  value: number;
}

/**
 * Bars in an order that does not depend on their position, so React never moves their
 * elements and every swap slides. Repeated values are told apart by their order.
 */
function placeBars(cells: readonly (number | null)[]): PlacedBar[] {
  const seen = new Map<number, number>();
  const bars: PlacedBar[] = [];
  cells.forEach((value, index) => {
    if (value === null) {
      return;
    }
    const occurrence = seen.get(value) ?? 0;
    seen.set(value, occurrence + 1);
    bars.push({ key: `${value}#${occurrence}`, index, value });
  });
  return bars.sort((a, b) => (a.key < b.key ? -1 : 1));
}

/** What the chart showed in the previous render, to animate what changed. */
interface ChartSnapshot {
  indexByKey: ReadonlyMap<string, number>;
  held: number | null;
}

/** Center of a slot of the chart, at the height of a bar's middle. */
function slotCenter(chart: HTMLElement, index: number, count: number): DOMRect {
  const box = chart.getBoundingClientRect();
  const width = box.width / Math.max(count, 1);
  return new DOMRect(box.left + width * (index + 0.5), box.bottom - box.height / 4, 0, 0);
}

/**
 * Plays the movement of a step: bars that change slot jump, a value copied to the next slot
 * jumps there from its bar, a value lifted out of the array flies to the held box, and a
 * value put back flies from it into its hole.
 */
function useBarMotion(
  bars: readonly PlacedBar[],
  held: number | null,
  slotCount: number,
  stepTransitionMs: number,
) {
  const chartRef = useRef<HTMLDivElement>(null);
  const heldRef = useRef<HTMLSpanElement>(null);
  const barElements = useRef(new Map<string, HTMLElement>());
  const previous = useRef<ChartSnapshot | null>(null);

  useLayoutEffect(() => {
    const before = previous.current;
    const indexByKey = new Map(bars.map((bar) => [bar.key, bar.index]));
    previous.current = { indexByKey, held };
    if (!before) {
      return;
    }
    const duration = motionMs(stepTransitionMs);
    const heldBox = heldRef.current;

    for (const { key, index, value } of bars) {
      const element = barElements.current.get(key);
      const lastIndex = before.indexByKey.get(key);
      if (!element || lastIndex === index) {
        continue;
      }
      const copiedFrom = [...before.indexByKey.keys()].find(
        (other) => other !== key && other.startsWith(`${value}#`) && indexByKey.has(other),
      );
      const source = copiedFrom && barElements.current.get(copiedFrom);
      if (lastIndex !== undefined) {
        hopBar(element, index - lastIndex, duration);
      } else if (heldBox && before.held === value) {
        flyFrom(element, heldBox.getBoundingClientRect(), duration, 24);
      } else if (source) {
        flyFrom(element, source.getBoundingClientRect(), duration, 24);
      } else {
        dropIn(element, duration);
      }
    }

    if (heldBox && held !== null && held !== before.held) {
      const liftedKey = [...before.indexByKey.keys()].find(
        (key) => key.startsWith(`${held}#`) && !indexByKey.has(key),
      );
      const chart = chartRef.current;
      if (liftedKey !== undefined && chart) {
        const from = slotCenter(chart, before.indexByKey.get(liftedKey) ?? 0, slotCount);
        flyFrom(heldBox, from, duration, 24);
      } else {
        pop(heldBox, duration);
      }
    }
  });

  const barRef = (key: string) => (element: HTMLElement | null) => {
    if (element) {
      barElements.current.set(key, element);
    } else {
      barElements.current.delete(key);
    }
  };

  return { chartRef, heldRef, barRef };
}

/** Heights grow with the value; the scale starts at zero, or below it for negatives. */
function createHeightScale(values: readonly number[]): (value: number) => number {
  const lowest = Math.min(0, ...values);
  const span = Math.max(0, ...values) - lowest;
  return (value) =>
    SHORTEST_BAR + (span > 0 ? ((value - lowest) / span) * (1 - SHORTEST_BAR) : 0);
}

export function SortBarVisualizer({
  cells,
  highlights,
  heldValue,
  stepTransitionMs = 300,
  className = "min-h-[clamp(10rem,27dvh,17rem)] lg:min-h-36 flex-1 short:min-h-0 lg:max-h-[36rem]",
}: SortBarVisualizerProps) {
  const { t } = useTranslation("common");
  const slotWidth = 100 / Math.max(cells.length, 1);
  const labelSize = cells.length > DENSE_COUNT ? "text-[10px] sm:text-sm" : "text-sm";
  const heightOf = createHeightScale(
    [...cells, heldValue ?? null].filter((value): value is number => value !== null),
  );
  const bars = placeBars(cells);
  const travelMs = motionMs(stepTransitionMs);
  const { chartRef, heldRef, barRef } = useBarMotion(
    bars,
    heldValue ?? null,
    cells.length,
    stepTransitionMs,
  );

  return (
    <div className={`flex w-full flex-col px-1 sm:px-4 ${className}`}>
      {heldValue !== undefined && (
        <div className="flex shrink-0 items-center justify-center gap-2">
          <span className="text-xs font-bold text-on-surface-variant">
            {t("legend.heldKey")}
          </span>
          <span
            ref={heldRef}
            className={[
              "inline-flex h-10 min-w-14 items-center justify-center rounded-xl border-2 px-3 text-lg font-black tabular-nums transition-colors",
              heldValue === null
                ? "border-dashed border-outline text-on-surface-variant"
                : "depth border-edge bg-state-current text-state-ink",
            ].join(" ")}
          >
            {heldValue ?? "–"}
          </span>
        </div>
      )}

      <div ref={chartRef} className="relative min-h-0 flex-1 border-b-2 border-edge">
        {cells.map(
          (value, index) =>
            value === null && (
              <div
                key={`hole-${index}`}
                className="absolute bottom-0 flex justify-center"
                style={{
                  left: `${index * slotWidth}%`,
                  width: `${slotWidth}%`,
                  height: `${SHORTEST_BAR * 100}%`,
                }}
              >
                <div className="w-[68%] max-w-12 rounded-t-lg border-2 border-b-0 border-dashed border-outline" />
              </div>
            ),
        )}

        {bars.map(({ key, index, value }) => {
          const highlight = highlights[index] ?? "default";
          return (
            <div
              key={key}
              ref={barRef(key)}
              className="absolute bottom-0 flex origin-bottom justify-center will-change-[left]"
              style={{
                left: `${index * slotWidth}%`,
                width: `${slotWidth}%`,
                height: `calc((100% - ${LABEL_ROOM}) * ${heightOf(value)})`,
                transition: `left ${travelMs}ms ease-in-out, height ${stepTransitionMs}ms ease-in-out`,
              }}
            >
              <div
                className={`relative w-[68%] max-w-12 rounded-t-lg transition-colors duration-200 ${SORT_BAR_FILL_CLASS[highlight]}`}
              >
                <div className="absolute bottom-full left-1/2 mb-1 flex -translate-x-1/2 flex-col items-center gap-0.5 whitespace-nowrap">
                  {highlight === "minimum" && (
                    <span className="rounded-md border-2 border-edge bg-state-compare px-1.5 text-[10px] font-extrabold uppercase leading-4 tracking-wide text-state-ink">
                      {t("legend.min")}
                    </span>
                  )}
                  <span
                    className={`font-bold leading-5 tabular-nums ${labelSize} ${
                      highlight === "default" ? "text-on-surface-variant" : "text-on-surface"
                    }`}
                  >
                    {value}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex shrink-0" aria-hidden="true">
        {cells.map((_, index) => (
          <span
            key={index}
            className={`flex-1 text-center ${ARRAY_INDEX_LABEL_CLASS} ${
              cells.length > DENSE_COUNT ? "text-[9px] sm:text-xs" : ""
            }`}
          >
            {index}
          </span>
        ))}
      </div>
    </div>
  );
}
