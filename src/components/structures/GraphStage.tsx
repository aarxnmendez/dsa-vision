import { useId, useMemo, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import type {
  Graph,
  GraphEdgeState,
  GraphNodeState,
  GraphTraversal,
} from "../../types/graph";
import {
  GRAPH_NODE_RADIUS,
  graphEdgeGeometries,
  graphViewBox,
} from "../../utils/graphGeometry";
import { InfiniteCanvas } from "../visualizers/InfiniteCanvas";

const FONT_FAMILY = "var(--font-body-md, 'Nunito Sans', sans-serif)";
const DIMMED_OPACITY = 0.4;

const NODE_STYLE: Record<GraphNodeState, { fill: string; stroke: string; text: string }> = {
  default: { fill: "#ffffff", stroke: "#cbd5e1", text: "#0f172a" },
  frontier: { fill: "#fffbeb", stroke: "#f59e0b", text: "#b45309" },
  current: { fill: "#eff6ff", stroke: "#3b82f6", text: "#1e3a8a" },
  visited: { fill: "#f0fdf4", stroke: "#22c55e", text: "#166534" },
  removed: { fill: "#fff7ed", stroke: "#f97316", text: "#c2410c" },
};

const EDGE_STYLE: Record<
  GraphEdgeState,
  { stroke: string; width: number; dash?: string; opacity: number }
> = {
  default: { stroke: "#94a3b8", width: 2, opacity: 1 },
  active: { stroke: "#3b82f6", width: 3.5, opacity: 1 },
  tree: { stroke: "#22c55e", width: 4, opacity: 1 },
  rejected: { stroke: "#cbd5e1", width: 1.5, dash: "5 5", opacity: 0.8 },
  removed: { stroke: "#f97316", width: 3, dash: "6 5", opacity: 1 },
};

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
  onFocusChange: (focused: boolean) => void;
}

function GraphScene({
  graph,
  visuals,
  stepIndex,
  stepTransitionMs,
}: Pick<GraphStageProps, "graph" | "visuals" | "stepIndex" | "stepTransitionMs">) {
  const { t } = useTranslation("structures");
  const markerPrefix = `graph-arrow-${useId().replace(/:/g, "")}`;
  const geometries = useMemo(() => graphEdgeGeometries(graph), [graph]);
  const view = useMemo(() => graphViewBox(graph, geometries), [geometries, graph]);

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
      {graph.directed && (
        <defs>
          {(Object.keys(EDGE_STYLE) as GraphEdgeState[]).map((state) => (
            <marker
              key={state}
              id={`${markerPrefix}-${state}`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="12"
              markerHeight="12"
              markerUnits="userSpaceOnUse"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill={EDGE_STYLE[state].stroke} />
            </marker>
          ))}
        </defs>
      )}

      {graph.edges.map((edge) => {
        const geometry = geometries.get(edge.id);
        if (!geometry) {
          return null;
        }
        const state = visuals?.edgeStates[edge.id] ?? "default";
        const style = EDGE_STYLE[state];
        return (
          <path
            key={edge.id}
            d={geometry.path}
            fill="none"
            stroke={style.stroke}
            strokeWidth={style.width}
            strokeDasharray={style.dash}
            strokeLinecap="round"
            opacity={isDimming && state === "default" ? DIMMED_OPACITY : style.opacity}
            markerEnd={graph.directed ? `url(#${markerPrefix}-${state})` : undefined}
            style={{ transition }}
          />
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
            visuals?.edgeStates[traversedEdge.id] === "tree" ? "#16a34a" : "#2563eb"
          }
          strokeWidth={5}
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
              opacity={isDimming && state === "default" ? DIMMED_OPACITY + 0.2 : 1}
              style={{ transition }}
            >
              <rect
                x={geometry.labelX - 12}
                y={geometry.labelY - 10}
                width={24}
                height={20}
                rx={6}
                fill="#ffffff"
                stroke={EDGE_STYLE[state].stroke}
                strokeWidth={1.5}
                style={{ transition }}
              />
              <text
                x={geometry.labelX}
                y={geometry.labelY}
                dy="0.35em"
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill="#334155"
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
          stroke={NODE_STYLE[visuals?.nodeStates[pulseNode.id] ?? "current"].stroke}
          strokeWidth={4}
        />
      )}

      {graph.nodes.map((node) => {
        const state = visuals?.nodeStates[node.id] ?? "default";
        const style = NODE_STYLE[state];
        const badge = visuals?.nodeBadges?.[node.id];
        return (
          <g
            key={node.id}
            className="graph-node-enter"
            opacity={isDimming && state === "default" ? DIMMED_OPACITY : 1}
            style={{ transition }}
          >
            <circle
              cx={node.x}
              cy={node.y}
              r={GRAPH_NODE_RADIUS}
              fill={style.fill}
              stroke={style.stroke}
              strokeWidth={state === "default" ? 2 : 3}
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
            {badge !== undefined && (
              <g>
                <rect
                  x={node.x - 16}
                  y={node.y - GRAPH_NODE_RADIUS - 22}
                  width={32}
                  height={18}
                  rx={9}
                  fill="#eef2ff"
                  stroke="#a5b4fc"
                  strokeWidth={1}
                />
                <text
                  x={node.x}
                  y={node.y - GRAPH_NODE_RADIUS - 13}
                  dy="0.35em"
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight={800}
                  fill="#3730a3"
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

  return (
    <div
      className={`flex min-h-0 flex-col ${isFocused ? "flex-1" : "h-[min(52vh,420px)] shrink-0"}`}
    >
      <InfiniteCanvas
        worldWidth={view.width}
        worldHeight={view.height}
        sceneKey={JSON.stringify(graph)}
        isFocused={isFocused}
        onFocusChange={onFocusChange}
      >
        <GraphScene
          graph={graph}
          visuals={visuals}
          stepIndex={stepIndex}
          stepTransitionMs={stepTransitionMs}
        />
      </InfiniteCanvas>
    </div>
  );
}
