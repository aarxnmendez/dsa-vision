import { useRef } from "react";
import { useTranslation } from "react-i18next";
import type { QueueItemHighlight, QueueItemState } from "../../types/queueStructure";
import {
  PIECE_BASE_CLASS,
  PIECE_GHOST_CLASS,
  PIECE_LIFT_CLASS,
  PIECE_STATE_CLASS,
  STRUCTURE_ERROR_CLASS,
  STRUCTURE_TITLE_CLASS,
} from "../../constants/visualizerTokens";
import { useFollowActive } from "../../hooks/useFollowActive";
import { ChevronIcon } from "../ui/ChevronIcon";

interface QueueVisualizerProps {
  items: Array<QueueItemState | undefined>;
  maxCapacity: number;
  size: number;
  isError?: boolean;
  stepTransitionMs?: number;
}

const SLOTS_PER_ROW = 10;

const HIGHLIGHT_CLASS: Record<QueueItemHighlight, string | null> = {
  default: null,
  found: null,
  enqueueing: `${PIECE_STATE_CLASS.queued} ${PIECE_LIFT_CLASS}`,
  dequeuing: `${PIECE_STATE_CLASS.pivot} -translate-x-full scale-90 opacity-0`,
  outgoing: `${PIECE_STATE_CLASS.pivot} ${PIECE_LIFT_CLASS}`,
  peeking: `${PIECE_STATE_CLASS.current} ${PIECE_LIFT_CLASS}`,
  clearing: PIECE_STATE_CLASS.pivot,
  removed: "scale-95 opacity-0",
};

function itemClass(item: QueueItemState): string {
  const role = item.isFront ? "current" : item.isRear ? "done" : "idle";
  return HIGHLIGHT_CLASS[item.highlightState] ?? PIECE_STATE_CLASS[role];
}

type PointerAlign = "start" | "center" | "end";

/** The names are wider than a cell of a phone: at the sides they grow inwards. */
const POINTER_ALIGN_CLASS: Record<PointerAlign, string> = {
  start: "left-1/2 -translate-x-1/2 items-center max-sm:left-0 max-sm:translate-x-0 max-sm:items-start",
  center: "left-1/2 -translate-x-1/2 items-center",
  end: "left-1/2 -translate-x-1/2 items-center max-sm:left-auto max-sm:right-0 max-sm:translate-x-0 max-sm:items-end",
};

/** Name of an end of the queue: the front over its cell, the rear under it. */
function EndPointer({
  end,
  label,
  align,
}: {
  end: "front" | "rear";
  label: string;
  align: PointerAlign;
}) {
  const isFront = end === "front";
  return (
    <div
      className={[
        "pointer-events-none absolute flex",
        POINTER_ALIGN_CLASS[align],
        isFront ? "bottom-full mb-0.5 flex-col" : "top-full mt-0.5 flex-col-reverse",
      ].join(" ")}
    >
      <span
        className={[
          "whitespace-nowrap rounded-lg border-2 border-edge px-1.5 text-xs font-extrabold leading-5 text-state-ink",
          isFront ? "bg-state-current" : "bg-state-done",
        ].join(" ")}
      >
        {label}
      </span>
      <ChevronIcon
        direction="left"
        className={`size-4 text-on-surface max-sm:mx-1 ${isFront ? "-rotate-90" : "rotate-90"}`}
      />
    </div>
  );
}

export function QueueVisualizer({
  items,
  maxCapacity,
  size,
  isError = false,
  stepTransitionMs = 200,
}: QueueVisualizerProps) {
  const { t } = useTranslation("structures");
  const rows = Array.from({ length: Math.ceil(maxCapacity / SLOTS_PER_ROW) }, (_, row) =>
    Array.from(
      { length: Math.min(SLOTS_PER_ROW, maxCapacity - row * SLOTS_PER_ROW) },
      (_, column) => row * SLOTS_PER_ROW + column,
    ),
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const activeSlot = items.findIndex((item) => item && item.highlightState !== "default");
  const shownSlot = activeSlot === -1 ? undefined : activeSlot;
  useFollowActive(containerRef, shownSlot);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={t("visualizer.queue.ariaLabel", { size, max: maxCapacity })}
      className={[
        "mx-auto flex w-full min-w-0 max-w-3xl flex-col items-center rounded-2xl py-3 transition-shadow max-sm:py-1 short:py-0",
        isError ? STRUCTURE_ERROR_CLASS : "",
      ].join(" ")}
    >
      <p className={STRUCTURE_TITLE_CLASS}>
        {t("visualizer.queue.capacitySummary", { size, max: maxCapacity })}
      </p>

      {rows.map((slots, row) => (
        <div
          key={row}
          className="flex w-full min-w-0 justify-center gap-1 px-1 py-11 not-first-of-type:pt-2 max-sm:py-9 max-sm:not-first-of-type:pt-0 short:py-9 short:not-first-of-type:pt-0 sm:gap-2 md:gap-3"
        >
          {slots.map((slot, column) => {
            const align =
              column === 0 ? "start" : column === SLOTS_PER_ROW - 1 ? "end" : "center";
            const item = items[slot];
            const showsEnds = item && item.highlightState !== "clearing";

            return (
              <div
                key={item?.id ?? `empty-${slot}`}
                data-active={slot === shownSlot || undefined}
                className="relative aspect-square min-w-0 max-w-14 flex-1 scroll-my-11"
              >
                {showsEnds && item.isFront && (
                  <EndPointer
                    end="front"
                    label={t("visualizer.queue.frontPointer")}
                    align={align}
                  />
                )}
                {showsEnds && item.isRear && (
                  <EndPointer
                    end="rear"
                    label={t("visualizer.queue.rearPointer")}
                    align={align}
                  />
                )}
                <div
                  className={[
                    "flex size-full items-center justify-center rounded-lg text-[11px] font-black tabular-nums transition-all sm:rounded-xl sm:text-base",
                    item ? `${PIECE_BASE_CLASS} ${itemClass(item)}` : PIECE_GHOST_CLASS,
                  ].join(" ")}
                  style={{ transitionDuration: `${stepTransitionMs}ms` }}
                >
                  {item?.value}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
