import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  PIECE_BASE_CLASS,
  PIECE_GHOST_CLASS,
  PIECE_STATE_CLASS,
} from "../../constants/visualizerTokens";
import type { ElementSize } from "../../hooks/useElementSize";
import { useFollowActive } from "../../hooks/useFollowActive";
import { useStepMotion } from "../../hooks/useStepMotion";
import type { SlotCell, SlotToken } from "../../types/hashing";
import {
  arcFrom,
  celebrate,
  dropIn,
  leave,
  motionMs,
  pop,
  shake,
} from "../../utils/pieceMotion";
import { slotLayout, type SlotLayout } from "../../utils/slotLayout";
import { MeasuredStage } from "./MeasuredStage";

interface OpenAddressingStageProps {
  cells: SlotCell[];
  /** The key that is looking for its slot, over the one it is at. */
  token: SlotToken | null;
  /** Slots of each jump, once it is known. */
  stride: number | null;
  /** Identifies the table and the operation; a new one is drawn without moving the old. */
  sceneKey: string;
  stepTransitionMs: number;
}

/** The slots of an open addressing table, and the way a key goes through them. */
export function OpenAddressingStage({ sceneKey, ...table }: OpenAddressingStageProps) {
  const { t } = useTranslation("structures");
  const label = t("visualizer.slots.ariaLabel", {
    count: table.cells.filter(({ content }) => typeof content === "number").length,
    capacity: table.cells.length,
  });

  return (
    <MeasuredStage label={label}>
      {(view) => <Slots key={sceneKey} view={view} {...table} />}
    </MeasuredStage>
  );
}

function Slots({
  cells,
  token,
  stride,
  view,
  stepTransitionMs,
}: Omit<OpenAddressingStageProps, "sceneKey"> & { view: ElementSize }) {
  const boardRef = useRef<HTMLDivElement>(null);
  const layout = useMemo(() => slotLayout(view, cells.length), [view, cells.length]);
  const { size, slotAt, tokenAt } = layout;
  const travelMs = motionMs(stepTransitionMs);
  useFollowActive(boardRef, token?.index);
  const textClass =
    size >= 50 ? "text-lg" : size >= 40 ? "text-base" : size >= 32 ? "text-sm" : "text-[10px]";

  const keyRef = useStepMotion(
    new Map(
      cells
        .filter(({ content }) => typeof content === "number")
        .map((cell) => [String(cell.content), cell]),
    ),
    ({ tone }) => tone,
    (element, { tone }, last) => {
      if (!last) {
        dropIn(element, travelMs, size);
      } else if (tone === "done") {
        celebrate(element, travelMs);
      } else if (tone === "pivot") {
        shake(element, travelMs);
      } else if (tone === "current") {
        pop(element, travelMs);
      }
    },
    ({ element, rect }) => leave(element, rect, { y: 36, scale: 0.6 }, travelMs),
  );
  const tokenRef = useStepMotion(
    new Map(token ? [["token", token]] : []),
    ({ index }) => index,
    (element, { index }, last) => {
      if (!last) {
        dropIn(element, travelMs, 24);
        return;
      }
      const from = tokenAt(last.index);
      const to = tokenAt(index);
      arcFrom(element, from.x - to.x, from.y - to.y, travelMs, 26);
    },
  );
  const path = cells
    .map(({ probe }, index) => ({ probe, index }))
    .filter(({ probe }) => probe !== null)
    .sort((a, b) => a.probe! - b.probe!)
    .map(({ index }) => index);

  return (
    <div
      ref={boardRef}
      className="relative w-full overflow-hidden"
      style={{ height: Math.max(layout.height, view.height) }}
    >
      {layout.jumps && stride !== null && (
        <Jumps path={path} stride={stride} layout={layout} width={view.width} />
      )}

      {cells.map(({ content, tone, probe }, index) => {
        const { x, y } = slotAt(index);
        const isActive = tone === "current";
        return (
          <div
            key={index}
            data-active={isActive || undefined}
            className="absolute"
            style={{ left: x, top: y, width: size }}
          >
            <div className="relative" style={{ height: size }}>
              <div
                className={[
                  "absolute inset-0 flex items-center justify-center rounded-xl transition-colors duration-200",
                  isActive
                    ? "border-2 border-state-current bg-state-current/20 text-on-surface"
                    : tone === "compare"
                      ? "border-2 border-dashed border-state-compare bg-state-compare/15 text-on-surface-variant"
                      : PIECE_GHOST_CLASS,
                ].join(" ")}
              >
                {content === "deleted" && <DeletionMark size={size} />}
              </div>
              {typeof content === "number" && (
                <div
                  key={content}
                  ref={keyRef(String(content))}
                  className={[
                    "absolute inset-0 flex items-center justify-center rounded-xl font-extrabold tabular-nums transition-colors duration-200",
                    textClass,
                    PIECE_BASE_CLASS,
                    PIECE_STATE_CLASS[tone],
                  ].join(" ")}
                >
                  {content}
                </div>
              )}
              {probe !== null && (
                <span
                  className={[
                    "absolute z-10 flex items-center justify-center rounded-full bg-on-surface font-black tabular-nums text-surface",
                    size >= 40 ? "-right-1.5 -top-1.5 size-[18px] text-[10px]" : "-right-1.5 -top-2 size-3.5 text-[9px]",
                  ].join(" ")}
                >
                  {probe}
                </span>
              )}
            </div>
            <span
              className={[
                "mt-0.5 block text-center font-mono text-xs tabular-nums",
                isActive ? "font-black text-on-surface" : "text-on-surface-variant",
              ].join(" ")}
            >
              {index}
            </span>
          </div>
        );
      })}

      {token && (
        <div
          className="absolute z-20"
          style={{ left: tokenAt(token.index).x, top: tokenAt(token.index).y, width: size, height: size }}
        >
          <div
            ref={tokenRef("token")}
            className={[
              "flex h-full w-full items-center justify-center rounded-xl font-extrabold tabular-nums",
              textClass,
              PIECE_BASE_CLASS,
              PIECE_STATE_CLASS.queued,
            ].join(" ")}
          >
            {token.value}
          </div>
        </div>
      )}
    </div>
  );
}

/** What is left of a deleted key: a cross, where nothing is stored but searches go on. */
function DeletionMark({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size * 0.5}
      height={size * 0.5}
      aria-hidden="true"
      className="text-state-pivot"
    >
      <path d="M5 5 19 19 M19 5 5 19" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** How low an arc gets when it goes to the next slot, and across the whole table. */
const JUMP_DEPTH = { min: 26, max: 78 };

/** The jumps from one probe to the next, as arcs under the slots. */
function Jumps({
  path,
  stride,
  layout,
  width,
}: {
  path: readonly number[];
  stride: number;
  layout: SlotLayout;
  width: number;
}) {
  const { jumps, size, slotAt } = layout;
  if (!jumps) {
    return null;
  }
  const centerOf = (index: number) => slotAt(index).x + size / 2;

  return (
    <svg
      width={width}
      height={jumps.height}
      aria-hidden="true"
      className="absolute left-0"
      style={{ top: jumps.top }}
    >
      {path.slice(1).map((index, position) => {
        const from = path[position]!;
        const isLast = position === path.length - 2;
        const side = Math.sign(index - from);
        const x1 = centerOf(from) + side * 5;
        const x2 = centerOf(index) - side * 5;
        const span = Math.abs(index - from) / layout.capacity;
        const depth = JUMP_DEPTH.min + (JUMP_DEPTH.max - JUMP_DEPTH.min) * span;
        const color = isLast ? "var(--color-state-current)" : "var(--color-outline)";
        // The control points of the curve are a third lower than it gets.
        const low = depth * (4 / 3);
        return (
          <g key={position}>
            <path
              d={`M ${x1} 4 C ${x1} ${low} ${x2} ${low} ${x2} 9`}
              fill="none"
              stroke={color}
              strokeWidth={isLast ? 3 : 2}
              strokeLinecap="round"
            />
            <path d={`M ${x2 - 5} 10 L ${x2} 3 L ${x2 + 5} 10 Z`} fill={color} />
            <text
              x={(x1 + x2) / 2}
              y={depth + 15}
              textAnchor="middle"
              className="text-xs font-black tabular-nums"
              fill={isLast ? "var(--color-on-surface)" : "var(--color-on-surface-variant)"}
            >
              +{stride}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
