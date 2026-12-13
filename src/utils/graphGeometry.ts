import type { Graph, GraphNode } from "../types/graph";

export const GRAPH_NODE_RADIUS = 22;
export const GRAPH_VIEW_PADDING = 48;

const ARROW_GAP = 4;
/** Longer than any lattice neighbor: a straight line could cross another node. */
const LONG_EDGE_LENGTH = 160;
const LONG_EDGE_BEND = 0.32;
const PAIRED_EDGE_BEND = 44;

export interface EdgeGeometry {
  /** SVG path from → to. */
  path: string;
  /** Same curve walked to → from. */
  reversedPath: string;
  labelX: number;
  labelY: number;
}

function edgeGeometry(
  from: GraphNode,
  to: GraphNode,
  directed: boolean,
  hasReverse: boolean,
): EdgeGeometry {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy) || 1;
  const bend =
    length > LONG_EDGE_LENGTH
      ? length * LONG_EDGE_BEND
      : hasReverse
        ? PAIRED_EDGE_BEND
        : 0;
  // Perpendicular to the edge's own direction, so opposite edges bend apart.
  const controlX = (from.x + to.x) / 2 + (-dy / length) * bend;
  const controlY = (from.y + to.y) / 2 + (dx / length) * bend;

  const trim = (node: GraphNode, gap: number) => {
    const towardX = controlX - node.x;
    const towardY = controlY - node.y;
    const distance = Math.hypot(towardX, towardY) || 1;
    return {
      x: node.x + (towardX / distance) * gap,
      y: node.y + (towardY / distance) * gap,
    };
  };
  const start = trim(from, GRAPH_NODE_RADIUS);
  const end = trim(to, GRAPH_NODE_RADIUS + (directed ? ARROW_GAP : 0));
  const curve = (a: { x: number; y: number }, b: { x: number; y: number }) =>
    bend === 0
      ? `M ${a.x} ${a.y} L ${b.x} ${b.y}`
      : `M ${a.x} ${a.y} Q ${controlX} ${controlY} ${b.x} ${b.y}`;

  return {
    path: curve(start, end),
    reversedPath: curve(end, start),
    labelX: start.x * 0.25 + controlX * 0.5 + end.x * 0.25,
    labelY: start.y * 0.25 + controlY * 0.5 + end.y * 0.25,
  };
}

export function graphEdgeGeometries(graph: Graph): Map<string, EdgeGeometry> {
  const nodes = new Map(graph.nodes.map((node) => [node.id, node]));
  const directedPairs = new Set(graph.edges.map((edge) => `${edge.from}|${edge.to}`));
  const geometries = new Map<string, EdgeGeometry>();
  for (const edge of graph.edges) {
    const from = nodes.get(edge.from);
    const to = nodes.get(edge.to);
    if (from && to) {
      const hasReverse =
        graph.directed && directedPairs.has(`${edge.to}|${edge.from}`);
      geometries.set(edge.id, edgeGeometry(from, to, graph.directed, hasReverse));
    }
  }
  return geometries;
}

export function graphViewBox(graph: Graph, geometries: Map<string, EdgeGeometry>) {
  const xs = graph.nodes.map((node) => node.x);
  const ys = graph.nodes.map((node) => node.y);
  for (const geometry of geometries.values()) {
    xs.push(geometry.labelX);
    ys.push(geometry.labelY);
  }
  const x = Math.min(...xs) - GRAPH_VIEW_PADDING;
  const y = Math.min(...ys) - GRAPH_VIEW_PADDING;
  return {
    x,
    y,
    width: Math.max(...xs) + GRAPH_VIEW_PADDING - x,
    height: Math.max(...ys) + GRAPH_VIEW_PADDING - y,
  };
}
