import type { Graph, GraphLabelMode, GraphOrderMode } from "../types/graph";

export type NodeComparator = (left: string, right: string) => number;

const NUMERIC_LABEL = /^\d+$/;

/** Alphabetical for letters, smallest-first for numbers. */
export function compareNodeLabels(left: string, right: string): number {
  if (NUMERIC_LABEL.test(left) && NUMERIC_LABEL.test(right)) {
    return Number(left) - Number(right);
  }
  return left.localeCompare(right);
}

/**
 * Tie-break used whenever several nodes could be picked next. "random" follows a
 * fixed random priority per node, so the same graph always replays the same way.
 */
export function createNodeComparator(
  mode: GraphOrderMode,
  randomRank: Record<string, number>,
): NodeComparator {
  if (mode === "sorted") {
    return compareNodeLabels;
  }
  return (left, right) =>
    (randomRank[left] ?? 0) - (randomRank[right] ?? 0) ||
    compareNodeLabels(left, right);
}

export function createRandomRank(graph: Graph): Record<string, number> {
  const shuffled = graph.nodes.map((node) => node.id);
  // Fisher-Yates for an unbiased order.
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex]!, shuffled[index]!];
  }
  return Object.fromEntries(shuffled.map((id, index) => [id, index]));
}

export function nodeLabel(index: number, mode: GraphLabelMode): string {
  return mode === "numbers" ? String(index + 1) : String.fromCharCode(65 + index);
}

export function labelModeOf(graph: Graph): GraphLabelMode {
  return graph.nodes.length > 0 && NUMERIC_LABEL.test(graph.nodes[0]!.id)
    ? "numbers"
    : "letters";
}

/** Renames every node by position (A ↔ 1, B ↔ 2…) without changing the graph. */
export function relabelGraph(
  graph: Graph,
  mode: GraphLabelMode,
): { graph: Graph; rename: (id: string) => string } {
  const mapping = new Map(
    graph.nodes.map((node, index) => [node.id, nodeLabel(index, mode)]),
  );
  const rename = (id: string) => mapping.get(id) ?? id;
  return {
    rename,
    graph: {
      ...graph,
      nodes: graph.nodes.map((node) => ({ ...node, id: rename(node.id) })),
      edges: graph.edges.map((edge) => ({
        ...edge,
        id: `${rename(edge.from)}-${rename(edge.to)}`,
        from: rename(edge.from),
        to: rename(edge.to),
      })),
    },
  };
}
