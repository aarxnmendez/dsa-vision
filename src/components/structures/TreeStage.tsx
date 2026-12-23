import { useMemo, type CSSProperties, type Ref } from "react";
import { useTranslation } from "react-i18next";
import { STATE_SVG_FILL } from "../../constants/visualizerTokens";
import { useTreeMotion } from "../../hooks/useTreeMotion";
import type {
  TreeEdgeTone,
  TreeFrame,
  TreeFrameNode,
  TreeSceneSize,
} from "../../types/tree";
import type { WorldItem } from "../../utils/canvasView";
import { motionMs } from "../../utils/pieceMotion";
import {
  TREE_NODE_RADIUS,
  TREE_TOKEN_RADIUS,
  treeSlotPoint,
  treeWorldSize,
} from "../../utils/treeGeometry";
import { InfiniteCanvas } from "../visualizers/InfiniteCanvas";

const FONT_FAMILY = "var(--font-body-md, 'Nunito Sans', sans-serif)";
const EDGE = "var(--color-edge)";
const FADED_OPACITY = 0.28;
/** Scales and moves around its own box, as an HTML element would. */
const OWN_BOX = { transformBox: "fill-box", transformOrigin: "center" } as const;

/** A lit edge is a colored core over an ink casing, as in the graphs. */
const EDGE_STYLE: Record<
  TreeEdgeTone,
  { stroke: string; width: number; casing: boolean; dash?: string }
> = {
  idle: { stroke: "var(--color-outline)", width: 2.5, casing: false },
  current: { stroke: "var(--color-state-current)", width: 4, casing: true },
  done: { stroke: "var(--color-state-done)", width: 5, casing: true },
  pivot: { stroke: "var(--color-state-pivot)", width: 4, casing: true, dash: "6 5" },
  empty: { stroke: "var(--color-outline)", width: 2.5, casing: false, dash: "5 6" },
};
const CASING_EXTRA_WIDTH = 3;

interface TreeStageProps {
  frame: TreeFrame;
  /** Room for every step of the lesson, so its scale never changes halfway. */
  size: TreeSceneSize;
  /** Where each level ends, so the buttons of the canvas cover no node. */
  levelEnds: WorldItem[];
  /** Identifies the tree and the operation; new ones are drawn without moving the old. */
  sceneKey: string;
  /** Changes on every step, so the pulse of the current node plays again. */
  stepIndex: number;
  stepTransitionMs: number;
  isFocused: boolean;
  onFocusChange: (focused: boolean, byKeyboard?: boolean) => void;
}

/** Side of the node its badge goes to: away from the edge that comes from its parent. */
function badgeSides(frame: TreeFrame): Map<string, 1 | -1> {
  return new Map(
    frame.edges.map((edge) => [
      `${edge.to.column}:${edge.to.level}`,
      edge.to.column < edge.from.column ? -1 : 1,
    ]),
  );
}

/** Short figure on the edge of a node, on one side of it. */
function CornerBadge({
  text,
  side,
  isAlert = false,
}: {
  text: string;
  side: 1 | -1;
  isAlert?: boolean;
}) {
  return (
    <g transform={`translate(${side * 21} -21)`}>
      <rect
        x={-13}
        y={-9}
        width={26}
        height={18}
        rx={9}
        fill={isAlert ? "var(--color-error)" : "var(--color-inverse-surface)"}
        stroke={EDGE}
        strokeWidth={1.5}
      />
      <text
        dy="0.35em"
        textAnchor="middle"
        fontSize={12}
        fontWeight={800}
        fill={isAlert ? "#ffffff" : "var(--color-inverse-on-surface)"}
        fontFamily={FONT_FAMILY}
      >
        {text}
      </text>
    </g>
  );
}

function TreeNode({
  node,
  badgeSide,
  valueRef,
}: {
  node: TreeFrameNode;
  badgeSide: 1 | -1;
  valueRef: Ref<SVGTextElement>;
}) {
  const radius = node.isToken ? TREE_TOKEN_RADIUS : TREE_NODE_RADIUS;
  const text = String(node.value);

  return (
    <>
      <circle cy={3} r={radius} fill="var(--color-edge-shadow)" />
      <circle
        r={radius}
        fill={STATE_SVG_FILL[node.tone]}
        stroke={EDGE}
        strokeWidth={2.5}
        strokeDasharray={node.isToken || node.tone === "pivot" ? "5 4" : undefined}
        className="transition-[fill] duration-200"
      />
      {node.badge !== undefined && (
        <CornerBadge text={node.badge} side={badgeSide} isAlert={node.isBadgeAlert} />
      )}
      <text
        ref={valueRef}
        style={OWN_BOX}
        dy="0.35em"
        textAnchor="middle"
        fontSize={(node.isToken ? 14 : 16) - Math.max(0, text.length - 3) * 2}
        fontWeight={800}
        fill={node.tone === "idle" ? "var(--color-on-surface)" : "var(--color-state-ink)"}
        fontFamily={FONT_FAMILY}
      >
        {text}
      </text>
    </>
  );
}

function TreeScene({
  frame,
  size,
  sceneKey,
  stepIndex,
  stepTransitionMs,
}: Omit<TreeStageProps, "levelEnds" | "isFocused" | "onFocusChange">) {
  const { t } = useTranslation("structures");
  const { svgRef, slotRef, pieceRef, valueRef, edgeRef } = useTreeMotion(
    frame,
    sceneKey,
    motionMs(stepTransitionMs),
  );
  const world = treeWorldSize(size);
  const sides = useMemo(() => badgeSides(frame), [frame]);
  const nodeCount = frame.nodes.filter((node) => !node.isToken).length;
  const fade = { transition: `opacity ${stepTransitionMs}ms ease-in-out` };

  return (
    <svg
      ref={svgRef}
      className="infinite-canvas-vector-content block overflow-visible"
      style={{ "--graph-step-ms": `${Math.max(stepTransitionMs, 160)}ms` } as CSSProperties}
      width={world.width}
      height={world.height}
      viewBox={`0 0 ${world.width} ${world.height}`}
      role="img"
      aria-label={t("visualizer.tree.ariaLabel", { count: nodeCount })}
    >
      {frame.edges.map((edge) => {
        const style = EDGE_STYLE[edge.tone];
        const from = treeSlotPoint(edge.from);
        const to = treeSlotPoint(edge.to);
        const line = { x1: from.x, y1: from.y, x2: to.x, y2: to.y, strokeLinecap: "round" } as const;
        return (
          <g
            key={edge.id}
            ref={edgeRef(edge.id)}
            opacity={edge.isFaded ? FADED_OPACITY : 1}
            style={fade}
          >
            <line
              {...line}
              stroke={EDGE}
              strokeWidth={style.width + CASING_EXTRA_WIDTH}
              strokeDasharray={style.dash}
              visibility={style.casing ? "visible" : "hidden"}
            />
            <line
              {...line}
              stroke={style.stroke}
              strokeWidth={style.width}
              strokeDasharray={style.dash}
            />
          </g>
        );
      })}

      {frame.nodes.map((node) => {
        const point = treeSlotPoint(node);
        return (
          <g
            key={node.id}
            ref={slotRef(node.id)}
            transform={`translate(${point.x} ${point.y})`}
          >
            {node.id === frame.focusId && (
              <circle
                key={`pulse-${stepIndex}`}
                className="graph-node-pulse"
                r={TREE_NODE_RADIUS}
                fill="none"
                stroke={STATE_SVG_FILL[node.tone === "idle" ? "current" : node.tone]}
                strokeWidth={5}
              />
            )}
            <g ref={pieceRef(node.id)} style={OWN_BOX}>
              {/* Hides the edges, which end at its center, even when the node steps back. */}
              <circle
                r={node.isToken ? TREE_TOKEN_RADIUS : TREE_NODE_RADIUS}
                fill="var(--color-surface-container-low)"
              />
              <g opacity={node.isFaded ? FADED_OPACITY : 1} style={fade}>
                <TreeNode
                  node={node}
                  badgeSide={sides.get(`${node.column}:${node.level}`) ?? 1}
                  valueRef={valueRef(node.id)}
                />
              </g>
            </g>
          </g>
        );
      })}

      {frame.places?.map((place) => {
        const point = treeSlotPoint(place);
        return (
          <g key={place.label} transform={`translate(${point.x} ${point.y})`}>
            <CornerBadge
              text={place.label}
              side={sides.get(`${place.column}:${place.level}`) ?? 1}
            />
          </g>
        );
      })}

      {nodeCount === 0 && (
        <text
          x={world.width / 2}
          y={world.height / 2}
          dy="0.35em"
          textAnchor="middle"
          fontSize={14}
          fontWeight={700}
          fill="var(--color-on-surface-variant)"
          fontFamily={FONT_FAMILY}
        >
          {t("visualizer.tree.empty")}
        </text>
      )}
    </svg>
  );
}

/** A binary tree on a canvas that can be moved, zoomed and opened full screen. */
export function TreeStage({ levelEnds, isFocused, onFocusChange, ...scene }: TreeStageProps) {
  const { frame, size, sceneKey } = scene;
  const world = treeWorldSize(size);
  const focus = frame.nodes.find((node) => node.id === frame.focusId);
  const followed = focus && treeSlotPoint(focus);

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
      <TreeScene {...scene} />
    </InfiniteCanvas>
  );
}
