import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { useFollowActive } from "../../hooks/useFollowActive";
import { useStepMotion } from "../../hooks/useStepMotion";
import { dropIn, leave, motionMs, pop, shake } from "../../utils/pieceMotion";
import type { StackItemHighlight, StackItemState } from "../../types/stackStructure";
import {
  PIECE_BASE_CLASS,
  PIECE_STATE_CLASS,
  STRUCTURE_ERROR_CLASS,
  STRUCTURE_TITLE_CLASS,
} from "../../constants/visualizerTokens";

interface StackVisualizerProps {
  items: StackItemState[];
  maxCapacity: number;
  size: number;
  isError?: boolean;
  stepTransitionMs?: number;
}

const HIGHLIGHT_CLASS: Record<StackItemHighlight, string | null> = {
  default: null,
  found: null,
  peeking: `${PIECE_STATE_CLASS.current} scale-[1.03]`,
  pushing: `${PIECE_STATE_CLASS.queued} -translate-y-1.5`,
  popping: `${PIECE_STATE_CLASS.pivot} -translate-y-1.5`,
  clearing: PIECE_STATE_CLASS.pivot,
  removed: "-translate-y-4 opacity-0",
};

const highlightOf = (highlight: StackItemHighlight) => highlight;

function blockClass(item: StackItemState): string {
  return (
    HIGHLIGHT_CLASS[item.highlightState] ??
    PIECE_STATE_CLASS[item.isTop ? "current" : "idle"]
  );
}

/** Open container: the blocks pile up from the base and only the top one is reachable. */
export function StackVisualizer({
  items,
  maxCapacity,
  size,
  isError = false,
  stepTransitionMs = 200,
}: StackVisualizerProps) {
  const { t } = useTranslation("structures");
  const containerRef = useRef<HTMLDivElement>(null);
  useFollowActive(containerRef, items.length);

  /*
   * A pushed block falls in through the open top and a popped one flies out of it; new
   * data piles up block by block.
   */
  const blockRef = useStepMotion(
    new Map(items.map((item) => [item.id, item.highlightState])),
    highlightOf,
    (element, highlight, previous, key) => {
      const duration = motionMs(stepTransitionMs);
      if (previous === undefined) {
        const opening = containerRef.current?.getBoundingClientRect().top ?? 0;
        const fall = element.getBoundingClientRect().top - opening + 24;
        const slot = items.findIndex((item) => item.id === key);
        dropIn(element, duration, Math.max(fall, 48), slot * duration * 0.15);
      } else if (highlight === "peeking") {
        pop(element, duration);
      } else if (highlight === "clearing") {
        shake(element, duration);
      }
    },
    ({ element, rect }) => {
      const opening = containerRef.current?.getBoundingClientRect().top ?? rect.top;
      leave(element, rect, { y: opening - rect.top - 90, rotate: -10 }, motionMs(stepTransitionMs));
    },
  );

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={t("visualizer.stack.ariaLabel", { size, max: maxCapacity })}
      className="mx-auto flex w-full min-w-0 flex-1 flex-col items-center justify-center py-2 max-sm:py-0 short:py-0"
    >
      <p className={`${STRUCTURE_TITLE_CLASS} short:hidden`}>
        {t("visualizer.stack.capacitySummary", { size, max: maxCapacity })}
      </p>

      <div
        className={[
          "flex max-h-[30rem] min-h-[min(18rem,38dvh)] w-full max-w-[14rem] flex-1 flex-col-reverse gap-1.5 rounded-b-xl border-2 border-b-[6px] border-t-0 border-edge px-2.5 pb-2 pt-6 max-sm:min-h-[13rem] max-sm:gap-1 max-sm:pb-1.5 max-sm:pt-2 short:min-h-0 short:gap-0.5 short:pb-1 short:pt-1 transition-shadow sm:max-w-[17rem]",
          isError ? STRUCTURE_ERROR_CLASS : "",
        ].join(" ")}
      >
        {Array.from({ length: maxCapacity }, (_, slot) => {
          const item = items[slot];
          return item ? (
            <div
              key={item.id}
              data-active={item.isTop || undefined}
              className="relative flex min-h-0 flex-[1_1_0px]"
            >
              <div
                ref={blockRef(item.id)}
                className={`flex w-full items-center justify-center rounded-lg text-base font-black tabular-nums max-sm:text-[clamp(11px,2dvh,16px)] max-sm:leading-none short:text-[11px] short:leading-none transition-all ${PIECE_BASE_CLASS} ${blockClass(item)}`}
                style={{ transitionDuration: `${stepTransitionMs}ms` }}
              >
                {item.value}
              </div>
              {item.isTop && (
                <span className="absolute left-full top-1/2 ml-5 -translate-y-1/2 rounded-lg border-2 border-edge bg-state-current px-1.5 text-xs font-extrabold leading-5 text-state-ink">
                  {t("visualizer.stack.topBadge")}
                </span>
              )}
            </div>
          ) : (
            <div
              key={`empty-${slot}`}
              className="min-h-0 flex-[1_1_0px] rounded-lg border-2 border-dashed border-outline-variant"
            />
          );
        })}
      </div>
    </div>
  );
}
