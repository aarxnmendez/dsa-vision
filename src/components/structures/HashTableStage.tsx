import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { PIECE_BASE_CLASS, PIECE_STATE_CLASS } from "../../constants/visualizerTokens";
import type { ElementSize } from "../../hooks/useElementSize";
import { useFollowActive } from "../../hooks/useFollowActive";
import { useStepMotion } from "../../hooks/useStepMotion";
import type { ChainFrame, ChainSceneSize } from "../../types/hashing";
import { chainLayout } from "../../utils/chainLayout";
import {
  dropIn,
  emergeFrom,
  hopBar,
  leave,
  motionMs,
  pop,
  shake,
} from "../../utils/pieceMotion";
import { MeasuredStage } from "./MeasuredStage";

interface HashTableStageProps {
  frame: ChainFrame;
  /** Room for every step of the lesson, so its scale never changes halfway. */
  size: ChainSceneSize;
  /** Identifies the table and the operation; a new one is drawn without moving the old. */
  sceneKey: string;
  stepTransitionMs: number;
}

/** The buckets of a hash table, each one with the chain of pairs it holds. */
export function HashTableStage({ sceneKey, ...table }: HashTableStageProps) {
  const { t } = useTranslation("structures");
  const label = t("visualizer.hashTable.ariaLabel", {
    count: table.frame.entries.length,
    capacity: table.frame.capacity,
  });

  return (
    <MeasuredStage label={label}>
      {(view) => <HashTable key={sceneKey} view={view} {...table} />}
    </MeasuredStage>
  );
}

function HashTable({
  frame,
  size,
  view,
  stepTransitionMs,
}: Omit<HashTableStageProps, "sceneKey"> & { view: ElementSize }) {
  const { capacity, entries, activeBucket } = frame;
  const boardRef = useRef<HTMLDivElement>(null);
  const layout = useMemo(() => chainLayout(view, size), [view, size]);
  const travelMs = motionMs(stepTransitionMs);
  const slide = {
    transition: `left ${travelMs}ms ease-in-out, top ${travelMs}ms ease-in-out`,
  };
  useFollowActive(boardRef, activeBucket ?? undefined);

  const buckets = Array.from({ length: capacity }, (_, bucket) => bucket);
  const bucketRef = useStepMotion(
    new Map(buckets.map((bucket) => [String(bucket), bucket])),
    () => null,
    (element, bucket, last) => {
      // A bucket of the larger table comes out of the one whose pairs it shares.
      if (last === undefined) {
        const twin = layout.bucketAt(bucket - capacity / 2, capacity);
        const { x, y } = layout.bucketAt(bucket, capacity);
        emergeFrom(element, twin.x - x, twin.y - y, travelMs);
      }
    },
  );
  const entryRef = useStepMotion(
    new Map(entries.map((entry) => [entry.id, entry])),
    ({ bucket, tone }) => `${bucket}-${tone}`,
    (element, entry, last) => {
      if (!last) {
        dropIn(element, travelMs, 40);
      } else if (last.bucket !== entry.bucket) {
        hopBar(element, 2, travelMs);
      } else if (entry.tone === "pivot") {
        shake(element, travelMs);
      } else if (entry.tone !== "idle") {
        pop(element, travelMs);
      }
    },
    ({ element, rect }) => leave(element, rect, { y: 28, scale: 0.6 }, travelMs),
  );

  return (
    <div ref={boardRef} className="relative w-full" style={{ height: Math.max(layout.height, view.height) }}>
      {buckets.map((bucket) => {
        const { x, y } = layout.bucketAt(bucket, capacity);
        const isActive = bucket === activeBucket;
        return (
          <div
            key={bucket}
            ref={bucketRef(String(bucket))}
            data-active={isActive || undefined}
            className={[
              "absolute flex items-center rounded-xl border-2 pl-0.5 transition-colors duration-200",
              isActive
                ? "border-state-current bg-state-current/15"
                : "border-dashed border-outline-variant bg-surface-container-low/60",
            ].join(" ")}
            style={{ left: x, top: y, width: layout.bucketWidth, height: layout.bucketHeight, ...slide }}
          >
            <span
              className={[
                "flex items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums transition-colors duration-200",
                isActive ? "bg-state-current text-state-ink" : "text-on-surface-variant",
              ].join(" ")}
              style={{ width: layout.labelWidth, height: layout.entryHeight }}
            >
              {bucket}
            </span>
          </div>
        );
      })}

      {entries.map(({ id, bucket, position, key, value, tone }) => {
        const { x, y } = layout.entryAt(bucket, position, capacity);
        const link = x - layout.entryAt(bucket, 0, capacity).x;
        return (
          <div
            key={id}
            className="absolute"
            style={{ left: x, top: y, width: layout.entryWidth, height: layout.entryHeight, ...slide }}
          >
            {/* The link to the pair before it, which makes the bucket a chain. */}
            {position > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-full top-1/2 h-[3px] -translate-y-1/2 bg-edge"
                style={{ width: link / position - layout.entryWidth }}
              />
            )}
            <div
              ref={entryRef(id)}
              className={[
                "relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg font-extrabold leading-none transition-colors duration-200",
                layout.isSmallText ? "text-[11px]" : "text-sm",
                layout.valuePlace === "below" ? "flex-col gap-0.5" : "",
                PIECE_BASE_CLASS,
                PIECE_STATE_CLASS[tone],
              ].join(" ")}
            >
              <span className={layout.valuePlace === "beside" ? "flex-1 text-center" : ""}>
                {key}
              </span>
              {layout.valuePlace !== "none" && (
                <span
                  className={[
                    "tabular-nums opacity-80",
                    layout.isSmallText ? "text-[10px]" : "text-xs",
                    layout.valuePlace === "beside"
                      ? "flex h-full items-center justify-center border-l-2 border-edge/25 px-1"
                      : "",
                    layout.isSmallText ? "" : "min-w-7",
                  ].join(" ")}
                >
                  {value}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
