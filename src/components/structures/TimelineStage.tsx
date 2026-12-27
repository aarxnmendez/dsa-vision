import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { PIECE_BASE_CLASS, PIECE_STATE_CLASS } from "../../constants/visualizerTokens";
import type { ElementSize } from "../../hooks/useElementSize";
import { useFollowActive } from "../../hooks/useFollowActive";
import { useStepMotion } from "../../hooks/useStepMotion";
import type { ActivityBar, HourRange } from "../../types/techniques";
import { flyFrom, motionMs, pop, shake, sink } from "../../utils/pieceMotion";
import { timelineLayout } from "../../utils/timelineLayout";
import { MeasuredStage } from "./MeasuredStage";

interface TimelineStageProps {
  /** From top to bottom, in the order they are looked at. */
  bars: ActivityBar[];
  chosen: string[];
  /** Hours in which the room is no longer free. */
  busy: HourRange[];
  /** Identifies the activities and the rule; new ones are drawn without moving the old. */
  sceneKey: string;
  stepTransitionMs: number;
}

const hoursOf = ({ start, end }: HourRange) => `${start}–${end}`;

/** The hours of the day, a row for each activity and, at the bottom, who gets the room. */
export function TimelineStage({ sceneKey, ...scene }: TimelineStageProps) {
  const { t } = useTranslation("structures");
  const label = t("visualizer.timeline.ariaLabel", {
    count: scene.chosen.length,
    total: scene.bars.length,
  });

  return (
    <MeasuredStage label={label}>
      {(view) => <Timeline key={sceneKey} view={view} {...scene} />}
    </MeasuredStage>
  );
}

function Timeline({
  bars,
  chosen,
  busy,
  view,
  stepTransitionMs,
}: Omit<TimelineStageProps, "sceneKey"> & { view: ElementSize }) {
  const { t } = useTranslation("structures");
  const boardRef = useRef<HTMLDivElement>(null);
  const layout = useMemo(() => timelineLayout(view, bars), [view, bars]);
  const travelMs = motionMs(stepTransitionMs);
  const { room, track } = layout;
  useFollowActive(boardRef, bars.find(({ tone }) => tone !== "idle" && tone !== "done")?.id);

  const barRef = useStepMotion(
    new Map(bars.map((bar) => [bar.id, bar])),
    ({ tone, isFaded }) => `${tone}-${isFaded}`,
    (element, { tone, isFaded }) => {
      if (tone === "current") {
        pop(element, travelMs);
      } else if (tone === "compare") {
        shake(element, travelMs);
      } else if (isFaded) {
        sink(element, travelMs);
      }
    },
  );
  const roomRef = useStepMotion(
    new Map(chosen.map((id) => [id, id])),
    (id) => id,
    (element, id) => {
      const source = boardRef.current?.querySelector(`[data-bar="${id}"]`);
      if (source) {
        flyFrom(element, source.getBoundingClientRect(), travelMs, 0);
      }
    },
  );

  return (
    <div ref={boardRef} className="relative w-full" style={{ height: layout.height }}>
      {layout.hours.map(({ hour, x, isLabelled }) => (
        <div key={hour}>
          <span
            className={`absolute w-px ${isLabelled ? "bg-outline-variant" : "bg-surface-variant"}`}
            style={{ left: x, top: track.top, height: track.bottom - track.top }}
          />
          {isLabelled && (
            <span
              className="absolute w-5 -translate-x-1/2 text-center font-mono text-[11px] font-bold leading-none tabular-nums text-on-surface-variant"
              style={{ left: x, top: track.top - 14 }}
            >
              {hour}
            </span>
          )}
        </div>
      ))}

      {busy.map((range) => {
        const { left, width } = layout.spanOf(range);
        return (
          <span
            key={`${range.start}-${range.end}`}
            className="absolute rounded-md bg-state-done/20"
            style={{ left, width, top: track.top, height: room.top - track.top }}
          />
        );
      })}

      {bars.map((bar, position) => {
        const { left, width } = layout.spanOf(bar);
        return (
          <div
            key={bar.id}
            className="absolute"
            data-active={(bar.tone !== "idle" && bar.tone !== "done") || undefined}
            style={{
              left,
              width,
              top: layout.rowTop(position),
              height: layout.barHeight,
              transition: `top ${travelMs}ms ease-in-out`,
            }}
          >
            <Bar
              bar={bar}
              isLow={layout.barHeight < 20}
              notePlace={layout.notePlace(bar)}
              motionRef={barRef(bar.id)}
            />
          </div>
        );
      })}

      <h3
        className="absolute left-2.5 text-[11px] font-extrabold leading-none text-on-surface-variant sm:text-xs"
        style={{ top: room.titleTop }}
      >
        {t("techniques.activities.room")}
      </h3>
      <div
        className="absolute inset-x-0 rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-low/60"
        style={{ top: room.top, height: room.height }}
      />
      {bars
        .filter(({ id }) => chosen.includes(id))
        .map((bar) => {
          const { left, width } = layout.spanOf(bar);
          return (
            <div
              key={bar.id}
              className="absolute"
              style={{ left, width, top: room.barTop, height: layout.barHeight }}
            >
              <Bar
                bar={{ ...bar, tone: "done", isFaded: false }}
                isLow={layout.barHeight < 20}
                notePlace="none"
                motionRef={roomRef(bar.id)}
              />
            </div>
          );
        })}
    </div>
  );
}

interface BarProps {
  bar: ActivityBar;
  /** Too low for text of the usual size. */
  isLow: boolean;
  notePlace: "inside" | "right" | "left" | "none";
  motionRef: (element: HTMLElement | null) => (() => void) | undefined;
}

function Bar({ bar, isLow, notePlace, motionRef }: BarProps) {
  return (
    <div
      ref={motionRef}
      data-bar={notePlace === "none" ? undefined : bar.id}
      className={[
        "relative flex h-full w-full items-center justify-center gap-2 font-extrabold leading-none transition-[background-color,opacity] duration-200",
        isLow ? "rounded-md" : "rounded-lg",
        PIECE_BASE_CLASS,
        PIECE_STATE_CLASS[bar.tone],
        bar.isFaded ? "opacity-35" : "",
      ].join(" ")}
    >
      <span className={isLow ? "text-[10px]" : "text-sm"}>{bar.id}</span>
      {notePlace !== "none" && (
        <span
          className={[
            "whitespace-nowrap font-bold tabular-nums",
            isLow ? "text-[10px]" : "text-[11px]",
            notePlace === "inside"
              ? "opacity-75"
              : `absolute text-on-surface-variant ${notePlace === "right" ? "left-full pl-1.5" : "right-full pr-1.5"}`,
          ].join(" ")}
        >
          {hoursOf(bar)}
        </span>
      )}
    </div>
  );
}
