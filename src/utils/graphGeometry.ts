import type { Graph, GraphNode } from "../types/graph";

export const GRAPH_NODE_RADIUS = 22;

const GRAPH_VIEW_PADDING = 36;
/** Space between the tip of an arrow and the node it points at. */
const ARROW_GAP = 3;
const ARROW_LENGTH = 13;
const ARROW_HALF_WIDTH = 7.5;
/** Longer than any lattice neighbor: a straight line could cross another node. */
const LONG_EDGE_LENGTH = 160;
const LONG_EDGE_BEND = 0.32;
const PAIRED_EDGE_BEND = 44;

interface Point {
  x: number;
  y: number;
}

export interface EdgeGeometry {
  /** SVG path from → to; on directed edges it stops inside the arrowhead. */
  path: string;
  /** Same curve walked to → from. */
  reversedPath: string;
  /** Closed path of the arrowhead, or null on undirected edges. */
  arrowPath: string | null;
  labelX: number;
  labelY: number;
  /** Point both ends of the curve head for. */
  control: Point;
}

/** Point at some distance from `origin` on the way to `target`. */
function pointTowards(origin: Point, target: Point, distance: number): Point {
  const dx = target.x - origin.x;
  const dy = target.y - origin.y;
  const length = Math.hypot(dx, dy) || 1;
  return { x: origin.x + (dx / length) * distance, y: origin.y + (dy / length) * distance };
}

function arrowhead(tip: Point, from: Point): string {
  const base = pointTowards(tip, from, ARROW_LENGTH);
  const sideX = ((base.y - tip.y) / ARROW_LENGTH) * ARROW_HALF_WIDTH;
  const sideY = ((tip.x - base.x) / ARROW_LENGTH) * ARROW_HALF_WIDTH;
  return `M ${tip.x} ${tip.y} L ${base.x + sideX} ${base.y + sideY} L ${base.x - sideX} ${base.y - sideY} Z`;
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
  const control = {
    x: (from.x + to.x) / 2 + (-dy / length) * bend,
    y: (from.y + to.y) / 2 + (dx / length) * bend,
  };

  const start = pointTowards(from, control, GRAPH_NODE_RADIUS);
  const tip = pointTowards(to, control, GRAPH_NODE_RADIUS + (directed ? ARROW_GAP : 0));
  const end = directed ? pointTowards(tip, control, ARROW_LENGTH - 2) : tip;
  const curve = (a: Point, b: Point) =>
    bend === 0
      ? `M ${a.x} ${a.y} L ${b.x} ${b.y}`
      : `M ${a.x} ${a.y} Q ${control.x} ${control.y} ${b.x} ${b.y}`;

  return {
    path: curve(start, end),
    reversedPath: curve(end, start),
    arrowPath: directed ? arrowhead(tip, control) : null,
    labelX: start.x * 0.25 + control.x * 0.5 + tip.x * 0.25,
    labelY: start.y * 0.25 + control.y * 0.5 + tip.y * 0.25,
    control,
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

/** Sides for a node's badge, the favorite first, as angles in SVG space (y grows down). */
const BADGE_ANGLES = [-90, 90, -45, -135, 45, 135, 0, 180].map(
  (degrees) => (degrees * Math.PI) / 180,
);
/** An edge at this angle or more from the badge does not touch it. */
const CLEAR_ANGLE = (55 * Math.PI) / 180;
const BADGE_DISTANCE_X = GRAPH_NODE_RADIUS + 17;
const BADGE_DISTANCE_Y = GRAPH_NODE_RADIUS + 13;

function angleBetween(a: number, b: number): number {
  const difference = Math.abs(a - b) % (2 * Math.PI);
  return Math.min(difference, 2 * Math.PI - difference);
}

/** Center of each node's badge, on a side its edges leave free. */
export function graphBadgePositions(
  graph: Graph,
  geometries: Map<string, EdgeGeometry>,
): Map<string, Point> {
  return new Map(
    graph.nodes.map((node) => {
      const edgeAngles = graph.edges.flatMap((edge) => {
        const control = geometries.get(edge.id)?.control;
        return control && (edge.from === node.id || edge.to === node.id)
          ? [Math.atan2(control.y - node.y, control.x - node.x)]
          : [];
      });
      const clearance = (angle: number) =>
        Math.min(Math.PI, ...edgeAngles.map((edgeAngle) => angleBetween(angle, edgeAngle)));
      const angle =
        BADGE_ANGLES.find((candidate) => clearance(candidate) >= CLEAR_ANGLE) ??
        BADGE_ANGLES.reduce((best, candidate) =>
          clearance(candidate) > clearance(best) ? candidate : best,
        );
      return [
        node.id,
        {
          x: node.x + Math.cos(angle) * BADGE_DISTANCE_X,
          y: node.y + Math.sin(angle) * BADGE_DISTANCE_Y,
        },
      ];
    }),
  );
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
