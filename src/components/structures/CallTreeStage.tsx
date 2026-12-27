import { useLayoutEffect, useMemo, useRef, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { STATE_SVG_FILL } from "../../constants/visualizerTokens";
import type { FibonacciCall } from "../../types/techniques";
import {
  CALL_HEIGHT,
  CALL_WIDTH,
  callLevelEnds,
  callPoint,
  callWorldSize,
} from "../../utils/callTreeGeometry";
import { emergeFrom, motionMs, pop, shake } from "../../utils/pieceMotion";
import { InfiniteCanvas } from "../visualizers/InfiniteCanvas";

interface CallTreeStageProps {
  /** The calls made so far. */
  calls: FibonacciCall[];
  /** Every call of the lesson: the room the tree needs. */
  allCalls: FibonacciCall[];
  activeId: string | null;
  /** Identifies the number and the way to work it out. */
  sceneKey: string;
  /** Changes on every step, so the pulse of the active call plays again. */
  stepIndex: number;
  stepTransitionMs: number;
  isFocused: boolean;
  onFocusChange: (focused: boolean, byKeyboard?: boolean) => void;
}

const FONT_FAMILY = "var(--font-body-md, 'Nunito Sans', sans-serif)";
const EDGE = "var(--color-edge)";
const RADIUS = 13;
/** Scales and moves around its own box, as an HTML element would. */
const OWN_BOX = { transformBox: "fill-box", transformOrigin: "center" } as const;

/** A call comes out of the one that makes it, and hops when its answer arrives. */
function useCallMotion(calls: readonly FibonacciCall[], sceneKey: string, durationMs: number) {
  const pieces = useRef(new Map<string, SVGGElement>());
  const previous = useRef<{ sceneKey: string; calls: Map<string, FibonacciCall> } | null>(null);

  useLayoutEffect(() => {
    const last = previous.current;
    const now = new Map(calls.map((call) => [call.id, call]));
    previous.current = { sceneKey, calls: now };
    if (last?.sceneKey !== sceneKey) {
      return;
    }
    for (const call of calls) {
      const element = pieces.current.get(call.id);
      const before = last.calls.get(call.id);
      if (!element) {
        continue;
      }
      if (!before) {
        const parent = call.parentId === null ? undefined : now.get(call.parentId);
        if (parent) {
          const [from, to] = [callPoint(parent), callPoint(call)];
          emergeFrom(element, from.x - to.x, from.y - to.y, durationMs);
        }
      } else if (before.tone !== call.tone && call.tone === "pivot") {
        shake(element, durationMs);
      } else if (before.result !== call.result) {
        pop(element, durationMs);
      }
    }
  }, [calls, sceneKey, durationMs]);

  return (id: string) => (element: SVGGElement | null) => {
    if (element) {
      pieces.current.set(id, element);
    } else {
      pieces.current.delete(id);
    }
  };
}

/** From a call to one that it makes; it takes the color of the answer that comes back. */
function CallLink({ from, to }: { from: FibonacciCall; to: FibonacciCall }) {
  const [start, end] = [callPoint(from), callPoint(to)];
  const line = {
    x1: start.x,
    y1: start.y + CALL_HEIGHT / 2,
    x2: end.x,
    y2: end.y - CALL_HEIGHT / 2,
    strokeLinecap: "round",
  } as const;
  return (
    <g>
      <line {...line} stroke={EDGE} strokeWidth={6} />
      <line {...line} stroke={STATE_SVG_FILL[to.tone]} strokeWidth={3} />
    </g>
  );
}

function CallTree({
  calls,
  allCalls,
  activeId,
  sceneKey,
  stepIndex,
  stepTransitionMs,
}: Omit<CallTreeStageProps, "isFocused" | "onFocusChange">) {
  const { t } = useTranslation("structures");
  const pieceRef = useCallMotion(calls, sceneKey, motionMs(stepTransitionMs));
  const world = callWorldSize(allCalls);
  const byId = new Map(calls.map((call) => [call.id, call]));

  return (
    <svg
      className="infinite-canvas-vector-content block overflow-visible"
      style={{ "--graph-step-ms": `${Math.max(stepTransitionMs, 160)}ms` } as CSSProperties}
      width={world.width}
      height={world.height}
      viewBox={`0 0 ${world.width} ${world.height}`}
      role="img"
      aria-label={t("visualizer.callTree.ariaLabel", { count: calls.length })}
    >
      {calls.map((call) => {
        const parent = call.parentId === null ? undefined : byId.get(call.parentId);
        return parent && <CallLink key={call.id} from={parent} to={call} />;
      })}

      {calls.map((call) => {
        const { x, y } = callPoint(call);
        const ink = call.tone === "idle" ? "var(--color-on-surface)" : "var(--color-state-ink)";
        const box = {
          x: -CALL_WIDTH / 2,
          y: -CALL_HEIGHT / 2,
          width: CALL_WIDTH,
          height: CALL_HEIGHT,
          rx: RADIUS,
        };
        return (
          <g key={call.id} transform={`translate(${x} ${y})`}>
            {call.id === activeId && (
              <rect
                key={`pulse-${stepIndex}`}
                className="graph-node-pulse"
                {...box}
                fill="none"
                stroke={STATE_SVG_FILL[call.tone]}
                strokeWidth={5}
              />
            )}
            <g ref={pieceRef(call.id)} style={OWN_BOX}>
              <rect {...box} y={box.y + 3} fill="var(--color-edge-shadow)" />
              <rect
                {...box}
                fill={STATE_SVG_FILL[call.tone]}
                stroke={EDGE}
                strokeWidth={2.5}
                className="transition-[fill] duration-200"
              />
              <text
                y={-9}
                dy="0.35em"
                textAnchor="middle"
                fontSize={13}
                fontWeight={700}
                fill={ink}
                fontFamily={FONT_FAMILY}
              >
                F({call.n})
              </text>
              <text
                y={10}
                dy="0.35em"
                textAnchor="middle"
                fontSize={17}
                fontWeight={900}
                fill={ink}
                opacity={call.result === null ? 0.55 : 1}
                fontFamily={FONT_FAMILY}
              >
                {call.result ?? "?"}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/** The calls of a recursion as a tree, on a canvas that can be moved and opened full screen. */
export function CallTreeStage({ isFocused, onFocusChange, ...tree }: CallTreeStageProps) {
  const { calls, allCalls, activeId, sceneKey } = tree;
  const world = callWorldSize(allCalls);
  const levelEnds = useMemo(() => callLevelEnds(allCalls), [allCalls]);
  const active = calls.find(({ id }) => id === activeId);
  const followed = active && callPoint(active);

  return (
    <InfiniteCanvas
      worldWidth={world.width}
      worldHeight={world.height}
      followX={followed?.x}
      followY={followed?.y}
      items={levelEnds}
      sceneKey={sceneKey}
      isFocused={isFocused}
      onFocusChange={onFocusChange}
    >
      <CallTree {...tree} />
    </InfiniteCanvas>
  );
}
