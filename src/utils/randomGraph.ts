import type { Graph, GraphDirection, GraphEdge, GraphNode } from "../types/graph";
import { GRAPH_MAX_NODES, GRAPH_MIN_NODES, type GraphLabelMode } from "../types/graph";
import { compareNodeLabels, nodeLabel } from "./graphOrdering";

/**
 * Nodes sit on a triangular lattice (every other row shifted half a column), filled
 * row by row. Only lattice neighbors can be connected, so edges stay short and never
 * cross, and any row-by-row filling of the lattice is connected.
 */
const COLUMN_GAP = 140;
const ROW_GAP = 115;
const MAX_EDGE_LENGTH = 150;

function latticePositions(count: number): Array<[number, number]> {
  const columns = Math.ceil(Math.sqrt(count * 1.8));
  const positions: Array<[number, number]> = [];
  for (let row = 0; positions.length < count; row += 1) {
    const inRow = Math.min(columns, count - positions.length);
    // Center a partial last row while keeping it on the lattice.
    const firstColumn = Math.floor((columns - inRow) / 2);
    const shift = row % 2 === 1 ? COLUMN_GAP / 2 : 0;
    for (let column = firstColumn; column < firstColumn + inRow; column += 1) {
      positions.push([column * COLUMN_GAP + shift, row * ROW_GAP]);
    }
  }
  return positions;
}

const FREE_SLOT_ROWS = 4;
const FREE_SLOT_COLUMNS = 6;

/** Closest empty lattice slot to the existing nodes, for nodes added one by one. */
export function findFreeSlot(nodes: GraphNode[]): { x: number; y: number } {
  const taken = new Set(nodes.map((node) => `${node.x},${node.y}`));
  const centerX = nodes.reduce((sum, node) => sum + node.x, 0) / (nodes.length || 1);
  const centerY = nodes.reduce((sum, node) => sum + node.y, 0) / (nodes.length || 1);
  let best = { x: 0, y: 0 };
  let bestDistance = Infinity;
  for (let row = 0; row < FREE_SLOT_ROWS; row += 1) {
    for (let column = 0; column < FREE_SLOT_COLUMNS; column += 1) {
      const x = column * COLUMN_GAP + (row % 2 === 1 ? COLUMN_GAP / 2 : 0);
      const y = row * ROW_GAP;
      const distance = Math.hypot(x - centerX, y - centerY);
      if (!taken.has(`${x},${y}`) && distance < bestDistance) {
        best = { x, y };
        bestDistance = distance;
      }
    }
  }
  return best;
}

const EXTRA_EDGE_PROBABILITY = 0.4;
const MIN_WEIGHT = 1;
const MAX_WEIGHT = 15;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex]!, result[index]!];
  }
  return result;
}


/**
 * Returns whether an edge a-b keeps its a → b direction.
 * Acyclic: every edge points from lower to higher random rank (a DAG).
 * Otherwise: spanning-tree edges point away from node A, so A reaches every node,
 * and extra edges get a random direction (which can create cycles).
 */
function directedOrientation(
  count: number,
  treeEdges: Array<[number, number]>,
  acyclic: boolean,
): (a: number, b: number) => boolean {
  if (acyclic) {
    const rank = shuffle(Array.from({ length: count }, (_, index) => index));
    return (a, b) => rank[a]! < rank[b]!;
  }

  const neighbors = Array.from({ length: count }, () => [] as number[]);
  for (const [a, b] of treeEdges) {
    neighbors[a]!.push(b);
    neighbors[b]!.push(a);
  }
  const depth = Array.from({ length: count }, () => -1);
  depth[0] = 0;
  const queue = [0];
  while (queue.length > 0) {
    const node = queue.shift()!;
    for (const next of neighbors[node]!) {
      if (depth[next] === -1) {
        depth[next] = depth[node]! + 1;
        queue.push(next);
      }
    }
  }

  const isTreeEdge = new Set(treeEdges.map(([a, b]) => `${a}-${b}`));
  const extraDirection = new Map<string, boolean>();
  return (a, b) => {
    if (isTreeEdge.has(`${a}-${b}`)) {
      return depth[a]! < depth[b]!;
    }
    const key = `${a}-${b}`;
    if (!extraDirection.has(key)) {
      extraDirection.set(key, Math.random() < 0.5);
    }
    return extraDirection.get(key)!;
  };
}

export function createRandomGraph(
  nodeCount: number,
  options: {
    directed: boolean;
    weighted: boolean;
    acyclic?: boolean;
    labels?: GraphLabelMode;
  },
): Graph {
  const count = Math.min(Math.max(nodeCount, GRAPH_MIN_NODES), GRAPH_MAX_NODES);
  const positions = latticePositions(count);
  const labels = options.labels ?? "letters";
  const nodes: GraphNode[] = positions.map(([x, y], index) => ({
    id: nodeLabel(index, labels),
    x,
    y,
  }));

  const candidates: Array<[number, number]> = [];
  for (let a = 0; a < count; a += 1) {
    for (let b = a + 1; b < count; b += 1) {
      const [ax, ay] = positions[a]!;
      const [bx, by] = positions[b]!;
      if (Math.hypot(ax - bx, ay - by) <= MAX_EDGE_LENGTH) {
        candidates.push([a, b]);
      }
    }
  }

  // Random spanning tree first (keeps the graph connected), then optional extras.
  const parent = Array.from({ length: count }, (_, index) => index);
  const find = (index: number): number => {
    let root = index;
    while (parent[root] !== root) {
      root = parent[root]!;
    }
    return root;
  };

  const treeEdges: Array<[number, number]> = [];
  const extraEdges: Array<[number, number]> = [];
  for (const [a, b] of shuffle(candidates)) {
    const rootA = find(a);
    const rootB = find(b);
    if (rootA !== rootB) {
      parent[rootA] = rootB;
      treeEdges.push([a, b]);
    } else if (Math.random() < EXTRA_EDGE_PROBABILITY) {
      extraEdges.push([a, b]);
    }
  }

  const orient = directedOrientation(count, treeEdges, options.acyclic ?? false);

  const edges: GraphEdge[] = [...treeEdges, ...extraEdges]
    .map(([a, b]) => {
      const [from, to] = options.directed && !orient(a, b) ? [b, a] : [a, b];
      return {
        id: `${nodeLabel(from, labels)}-${nodeLabel(to, labels)}`,
        from: nodeLabel(from, labels),
        to: nodeLabel(to, labels),
        weight: options.weighted ? randomInt(MIN_WEIGHT, MAX_WEIGHT) : 1,
      };
    })
    .sort(
      (left, right) =>
        compareNodeLabels(left.from, right.from) || compareNodeLabels(left.to, right.to),
    );

  return { nodes, edges, directed: options.directed, weighted: options.weighted };
}

/** Undirected graphs keep a single edge per pair of nodes. */
export function toDirection(graph: Graph, direction: GraphDirection): Graph {
  if (direction === "directed") {
    return { ...graph, directed: true };
  }
  const seen = new Set<string>();
  return {
    ...graph,
    directed: false,
    edges: graph.edges.filter((edge) => {
      if (seen.has(`${edge.to}|${edge.from}`)) {
        return false;
      }
      seen.add(`${edge.from}|${edge.to}`);
      return true;
    }),
  };
}

export function toWeighted(graph: Graph, weighted: boolean): Graph {
  return {
    ...graph,
    weighted,
    edges: graph.edges.map((edge) => ({
      ...edge,
      weight: weighted ? randomInt(MIN_WEIGHT, MAX_WEIGHT) : 1,
    })),
  };
}
