import { useMemo, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import type {
  Graph,
  GraphEdgeState,
  GraphNodeState,
  GraphTraversal,
} from "../../types/graph";
import {
  GRAPH_NODE_RADIUS,
  graphBadgePositions,
  graphEdgeGeometries,
  graphViewBox,
} from "../../utils/graphGeometry";
import { InfiniteCanvas } from "../visualizers/InfiniteCanvas";

const FONT_FAMILY = "var(--font-body-md, 'Nunito Sans', sans-serif)";
const DIMMED_OPACITY = 0.5;
/** Weights and badges carry values, so they stay readable when their node steps back. */
const DIMMED_LABEL_OPACITY = 0.75;

const INK = "var(--color-state-ink)";
const EDGE = "var(--color-edge)";

/** Node fills follow the shared visualizer states (frontier waits, visited is done). */
const NODE_STYLE: Record<GraphNodeState, { fill: string; text: string }> = {
  default: { fill: "var(--color-surface-container-lowest)", text: "var(--color-on-surface)" },
  frontier: { fill: "var(--color-state-queued)", text: INK },
  current: { fill: "var(--color-state-current)", text: INK },
  visited: { fill: "var(--color-state-done)", text: INK },
  removed: { fill: "var(--color-state-pivot)", text: INK },
};

/**
 * Highlighted edges are drawn as a colored core over an ink casing, so pale state colors
 * stay readable on both the light and the dark canvas.
 */
const EDGE_STYLE: Record<
  GraphEdgeState,
  { stroke: string; width: number; casing: boolean; dash?: string; opacity: number }
> = {
  default: { stroke: "var(--color-outline)", width: 2.5, casing: false, opacity: 1 },
  active: { stroke: "var(--color-state-current)", width: 4, casing: true, opacity: 1 },
  tree: { stroke: "var(--color-state-done)", width: 5, casing: true, opacity: 1 },
  rejected: { stroke: "var(--color-outline-variant)", width: 2, casing: false, dash: "5 5", opacity: 0.9 },
  removed: { stroke: "var(--color-state-pivot)", width: 4, casing: true, dash: "6 5", opacity: 1 },
};

const CASING_EXTRA_WIDTH = 3;

export interface GraphStageVisuals {
  nodeStates: Record<string, GraphNodeState>;
  edgeStates: Record<string, GraphEdgeState>;
  nodeBadges?: Record<string, string>;
  traversal: GraphTraversal | null;
  isComplete: boolean;
  isError: boolean;
}

interface GraphStageProps {
  graph: Graph;
  visuals?: GraphStageVisuals;
  /** Changes on every step so the traversal animation replays. */
  stepIndex: number;
  stepTransitionMs: number;
  isFocused: boolean;
  onFocusChange: (focused: boolean, byKeyboard?: boolean) => void;
}

function GraphScene({
  graph,
  visuals,
  stepIndex,
  stepTransitionMs,
}: Pick<GraphStageProps, "graph" | "visuals" | "stepIndex" | "stepTransitionMs">) {
  const { t } = useTranslation("structures");
  const geometries = useMemo(() => graphEdgeGeometries(graph), [graph]);
  const view = useMemo(() => graphViewBox(graph, geometries), [geometries, graph]);
  const badgePositions = useMemo(
    () => graphBadgePositions(graph, geometries),
    [geometries, graph],
  );

  const transition = `all ${stepTransitionMs}ms ease-in-out`;
  const traversal = visuals?.traversal ?? null;
  // Spotlight: once something is in play, everything untouched steps back.
  const isDimming =
    visuals !== undefined &&
    !visuals.isComplete &&
    !visuals.isError &&
    (Object.values(visuals.nodeStates).some((state) => state !== "default") ||
      Object.values(visuals.edgeStates).some((state) => state !== "default"));

  const traversedEdge = traversal
    ? graph.edges.find((edge) => edge.id === traversal.edgeId)
    : undefined;
  const traversedGeometry = traversedEdge
    ? geometries.get(traversedEdge.id)
    : undefined;
  const pulseNodeId =
    traversal?.to ??
    Object.entries(visuals?.nodeStates ?? {}).find(([, state]) => state === "current")?.[0];
  const pulseNode = visuals?.isComplete
    ? undefined
    : graph.nodes.find((node) => node.id === pulseNodeId);

  return (
    <svg
      className="infinite-canvas-vector-content block"
      style={
        { "--graph-step-ms": `${Math.max(stepTransitionMs, 160)}ms` } as CSSProperties
      }
      width={view.width}
      height={view.height}
      viewBox={`${view.x} ${view.y} ${view.width} ${view.height}`}
      role="img"
      aria-label={t("visualizer.graph.ariaLabel", {
        nodes: graph.nodes.length,
        edges: graph.edges.length,
      })}
    >
      {graph.edges.map((edge) => {
        const geometry = geometries.get(edge.id);
        if (!geometry) {
          return null;
        }
        const state = visuals?.edgeStates[edge.id] ?? "default";
        const style = EDGE_STYLE[state];
        return (
          <g
            key={edge.id}
            opacity={isDimming && state === "default" ? DIMMED_OPACITY : style.opacity}
            style={{ transition }}
          >
            {style.casing && (
              <path
                d={geometry.path}
                fill="none"
                stroke={EDGE}
                strokeWidth={style.width + CASING_EXTRA_WIDTH}
                strokeDasharray={style.dash}
                strokeLinecap="round"
              />
            )}
            <path
              d={geometry.path}
              fill="none"
              stroke={style.stroke}
              strokeWidth={style.width}
              strokeDasharray={style.dash}
              strokeLinecap="round"
              style={{ transition }}
            />
            {geometry.arrowPath && (
              <path
                d={geometry.arrowPath}
                fill={style.stroke}
                stroke={style.casing ? EDGE : style.stroke}
                strokeWidth={2}
                strokeLinejoin="round"
                style={{ transition }}
              />
            )}
          </g>
        );
      })}

      {traversal && traversedEdge && traversedGeometry && (
        <path
          key={`traversal-${stepIndex}`}
          className="graph-edge-draw"
          d={
            traversedEdge.from === traversal.from
              ? traversedGeometry.path
              : traversedGeometry.reversedPath
          }
          pathLength={1}
          fill="none"
          stroke={
            visuals?.edgeStates[traversedEdge.id] === "tree"
              ? "var(--color-state-done)"
              : "var(--color-state-current)"
          }
          strokeWidth={6}
        />
      )}

      {graph.weighted &&
        graph.edges.map((edge) => {
          const geometry = geometries.get(edge.id);
          if (!geometry) {
            return null;
          }
          const state = visuals?.edgeStates[edge.id] ?? "default";
          return (
            <g
              key={`weight-${edge.id}`}
              opacity={isDimming && state === "default" ? DIMMED_LABEL_OPACITY : 1}
              style={{ transition }}
            >
              <rect
                x={geometry.labelX - 12}
                y={geometry.labelY - 10}
                width={24}
                height={20}
                rx={6}
                fill="var(--color-surface-container-lowest)"
                stroke={EDGE_STYLE[state].casing ? EDGE : EDGE_STYLE[state].stroke}
                strokeWidth={2}
                style={{ transition }}
              />
              <text
                x={geometry.labelX}
                y={geometry.labelY}
                dy="0.35em"
                textAnchor="middle"
                fontSize={12}
                fontWeight={800}
                fill="var(--color-on-surface)"
                fontFamily={FONT_FAMILY}
              >
                {edge.weight}
              </text>
            </g>
          );
        })}

      {pulseNode && (
        <circle
          key={`pulse-${stepIndex}`}
          className="graph-node-pulse"
          cx={pulseNode.x}
          cy={pulseNode.y}
          r={GRAPH_NODE_RADIUS}
          fill="none"
          stroke={NODE_STYLE[visuals?.nodeStates[pulseNode.id] ?? "current"].fill}
          strokeWidth={5}
        />
      )}

      {graph.nodes.map((node) => {
        const state = visuals?.nodeStates[node.id] ?? "default";
        const style = NODE_STYLE[state];
        const badge = visuals?.nodeBadges?.[node.id];
        const badgeCenter = badgePositions.get(node.id);
        const isDimmed = isDimming && state === "default";
        return (
          <g key={node.id} className="graph-node-enter">
            <g opacity={isDimmed ? DIMMED_OPACITY : 1} style={{ transition }}>
              <circle
                cx={node.x}
                cy={node.y + 3}
                r={GRAPH_NODE_RADIUS}
                fill="var(--color-edge-shadow)"
              />
              <circle
                cx={node.x}
                cy={node.y}
                r={GRAPH_NODE_RADIUS}
                fill={style.fill}
                stroke={EDGE}
                strokeWidth={2.5}
                strokeDasharray={state === "removed" ? "5 4" : undefined}
                style={{ transition }}
              />
              <text
                x={node.x}
                y={node.y}
                dy="0.35em"
                textAnchor="middle"
                fontSize={16}
                fontWeight={800}
                fill={style.text}
                fontFamily={FONT_FAMILY}
              >
                {node.id}
              </text>
            </g>
            {badge !== undefined && badgeCenter && (
              <g
                transform={`translate(${badgeCenter.x} ${badgeCenter.y})`}
                opacity={isDimmed ? DIMMED_LABEL_OPACITY : 1}
                style={{ transition }}
              >
                <rect
                  x={-16}
                  y={-9}
                  width={32}
                  height={18}
                  rx={9}
                  fill="var(--color-inverse-surface)"
                  stroke={EDGE}
                  strokeWidth={1.5}
                />
                <text
                  dy="0.35em"
                  textAnchor="middle"
                  fontSize={badge === "∞" ? 15 : 12}
                  fontWeight={800}
                  fill="var(--color-inverse-on-surface)"
                  fontFamily={FONT_FAMILY}
                >
                  {badge}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function GraphStage({
  graph,
  visuals,
  stepIndex,
  stepTransitionMs,
  isFocused,
  onFocusChange,
}: GraphStageProps) {
  const view = useMemo(
    () => graphViewBox(graph, graphEdgeGeometries(graph)),
    [graph],
  );
  const sceneKey = graph.nodes.map(({ id, x, y }) => `${id}:${x}:${y}`).join();

  return (
    <InfiniteCanvas
      worldWidth={view.width}
      worldHeight={view.height}
      isFocused={isFocused}
      onFocusChange={onFocusChange}
      sceneKey={sceneKey}
    >
      <GraphScene
        graph={graph}
        visuals={visuals}
        stepIndex={stepIndex}
        stepTransitionMs={stepTransitionMs}
      />
    </InfiniteCanvas>
  );
}
