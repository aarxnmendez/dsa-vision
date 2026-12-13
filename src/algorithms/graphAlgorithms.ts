import { getAlgorithmT } from "../i18n/index";
import { compareNodeLabels, type NodeComparator } from "../utils/graphOrdering";
import type {
  Graph,
  GraphAlgorithmId,
  GraphEdge,
  GraphEdgeState,
  GraphNodeState,
  GraphStep,
  GraphStructureItem,
  GraphTraversal,
} from "../types/graph";

type AlgorithmT = ReturnType<typeof getAlgorithmT>;

interface Neighbor {
  to: string;
  edge: GraphEdge;
}

interface StepText {
  title: string;
  detail: string;
  explanation: string;
  codeKey: string;
  traversal?: GraphTraversal;
  isComplete?: boolean;
  isError?: boolean;
}

const INFINITY_LABEL = "∞";

/** Builds the sorted adjacency list (outgoing edges only for directed graphs). */
function buildAdjacency(graph: Graph, compare: NodeComparator): Map<string, Neighbor[]> {
  const adjacency = new Map<string, Neighbor[]>(
    graph.nodes.map((node) => [node.id, []]),
  );
  for (const edge of graph.edges) {
    adjacency.get(edge.from)?.push({ to: edge.to, edge });
    if (!graph.directed) {
      adjacency.get(edge.to)?.push({ to: edge.from, edge });
    }
  }
  for (const neighbors of adjacency.values()) {
    neighbors.sort((left, right) => compare(left.to, right.to));
  }
  return adjacency;
}

function edgeLabel(graph: Graph, edge: GraphEdge, from = edge.from, to = edge.to): string {
  return `${from}${graph.directed ? "→" : "–"}${to}`;
}

/** Records immutable snapshots of the evolving visual state. */
class StepRecorder {
  readonly steps: GraphStep[] = [];
  nodeStates: Record<string, GraphNodeState>;
  edgeStates: Record<string, GraphEdgeState>;
  nodeBadges: Record<string, string> = {};
  structure: GraphStructureItem[] = [];
  output: string[] = [];
  totalWeight: number | null = null;

  constructor(graph: Graph) {
    this.nodeStates = Object.fromEntries(
      graph.nodes.map((node) => [node.id, "default" as GraphNodeState]),
    );
    this.edgeStates = Object.fromEntries(
      graph.edges.map((edge) => [edge.id, "default" as GraphEdgeState]),
    );
  }

  push(text: StepText): void {
    this.steps.push({
      nodeStates: { ...this.nodeStates },
      edgeStates: { ...this.edgeStates },
      nodeBadges: { ...this.nodeBadges },
      structure: this.structure.map((item) => ({ ...item })),
      output: [...this.output],
      totalWeight: this.totalWeight,
      traversal: text.traversal ?? null,
      statusTitle: text.title,
      statusDetail: text.detail,
      stepExplanation: text.explanation,
      codeKey: text.codeKey,
      isComplete: text.isComplete ?? false,
      isError: text.isError ?? false,
    });
  }

  /** Dims edges that were never selected, so the final tree stands out. */
  settleUnusedEdges(): void {
    for (const [id, state] of Object.entries(this.edgeStates)) {
      if (state === "active") {
        this.edgeStates[id] = "rejected";
      }
    }
  }
}

function generateBfsSteps(
  graph: Graph,
  start: string,
  t: AlgorithmT,
  compare: NodeComparator,
): GraphStep[] {
  const recorder = new StepRecorder(graph);
  const adjacency = buildAdjacency(graph, compare);
  const discovered = new Set<string>([start]);
  const queue: string[] = [start];
  const syncQueue = () => {
    recorder.structure = queue.map((id) => ({ label: id, tone: "default" }));
  };

  recorder.nodeStates[start] = "frontier";
  syncQueue();
  recorder.push({
    title: t("graphAlgorithms.bfs.init.title", { start }),
    detail: t("graphAlgorithms.bfs.init.detail", { start }),
    explanation: t("graphAlgorithms.bfs.init.explanation", { start }),
    codeKey: "init",
  });

  while (queue.length > 0) {
    const node = queue.shift()!;
    recorder.nodeStates[node] = "current";
    recorder.output.push(node);
    syncQueue();
    recorder.push({
      title: t("graphAlgorithms.bfs.dequeue.title", { node }),
      detail: t("graphAlgorithms.bfs.dequeue.detail", { node }),
      explanation: t("graphAlgorithms.bfs.dequeue.explanation", { node }),
      codeKey: "dequeue",
    });

    for (const { to: neighbor, edge } of adjacency.get(node) ?? []) {
      if (!discovered.has(neighbor)) {
        discovered.add(neighbor);
        queue.push(neighbor);
        recorder.edgeStates[edge.id] = "tree";
        recorder.nodeStates[neighbor] = "frontier";
        syncQueue();
        recorder.push({
          title: t("graphAlgorithms.bfs.enqueue.title", { neighbor }),
          detail: t("graphAlgorithms.bfs.enqueue.detail", { node, neighbor }),
          explanation: t("graphAlgorithms.bfs.enqueue.explanation", { node, neighbor }),
          codeKey: "enqueue",
          traversal: { edgeId: edge.id, from: node, to: neighbor },
        });
      } else {
        const previous = recorder.edgeStates[edge.id];
        if (previous !== "tree") {
          recorder.edgeStates[edge.id] = "active";
        }
        recorder.push({
          title: t("graphAlgorithms.bfs.skip.title", { neighbor }),
          detail: t("graphAlgorithms.bfs.skip.detail", { neighbor }),
          explanation: t("graphAlgorithms.bfs.skip.explanation", { node, neighbor }),
          codeKey: "check",
          traversal: { edgeId: edge.id, from: node, to: neighbor },
        });
        if (previous !== "tree") {
          recorder.edgeStates[edge.id] = "rejected";
        }
      }
    }

    recorder.nodeStates[node] = "visited";
  }

  recorder.settleUnusedEdges();
  recorder.push({
    title: t("graphAlgorithms.bfs.done.title"),
    detail: t("graphAlgorithms.bfs.done.detail", {
      count: recorder.output.length,
      order: recorder.output.join(", "),
    }),
    explanation: t("graphAlgorithms.bfs.done.explanation"),
    codeKey: "done",
    isComplete: true,
  });
  return recorder.steps;
}

function generateDfsSteps(
  graph: Graph,
  start: string,
  t: AlgorithmT,
  compare: NodeComparator,
): GraphStep[] {
  const recorder = new StepRecorder(graph);
  const adjacency = buildAdjacency(graph, compare);
  const visited = new Set<string>();
  const callStack: string[] = [];
  const syncStack = () => {
    recorder.structure = [...callStack]
      .reverse()
      .map((id, index) => ({ label: id, tone: index === 0 ? "active" : "default" }));
  };

  recorder.push({
    title: t("graphAlgorithms.dfs.init.title", { start }),
    detail: t("graphAlgorithms.dfs.init.detail", { start }),
    explanation: t("graphAlgorithms.dfs.init.explanation", { start }),
    codeKey: "call",
  });

  const visit = (node: string) => {
    visited.add(node);
    const caller = callStack[callStack.length - 1];
    if (caller) {
      recorder.nodeStates[caller] = "frontier";
    }
    callStack.push(node);
    recorder.nodeStates[node] = "current";
    recorder.output.push(node);
    syncStack();
    recorder.push({
      title: t("graphAlgorithms.dfs.visit.title", { node }),
      detail: t("graphAlgorithms.dfs.visit.detail", { node }),
      explanation: t("graphAlgorithms.dfs.visit.explanation", { node }),
      codeKey: "visit",
    });

    for (const { to: neighbor, edge } of adjacency.get(node) ?? []) {
      if (!visited.has(neighbor)) {
        recorder.edgeStates[edge.id] = "tree";
        recorder.push({
          title: t("graphAlgorithms.dfs.recurse.title", { neighbor }),
          detail: t("graphAlgorithms.dfs.recurse.detail", { node, neighbor }),
          explanation: t("graphAlgorithms.dfs.recurse.explanation", { node, neighbor }),
          codeKey: "recurse",
          traversal: { edgeId: edge.id, from: node, to: neighbor },
        });
        visit(neighbor);
        recorder.nodeStates[node] = "current";
        syncStack();
      } else {
        const previous = recorder.edgeStates[edge.id];
        if (previous !== "tree") {
          recorder.edgeStates[edge.id] = "active";
        }
        recorder.push({
          title: t("graphAlgorithms.dfs.skip.title", { neighbor }),
          detail: t("graphAlgorithms.dfs.skip.detail", { neighbor }),
          explanation: t("graphAlgorithms.dfs.skip.explanation", { node, neighbor }),
          codeKey: "check",
          traversal: { edgeId: edge.id, from: node, to: neighbor },
        });
        if (previous !== "tree") {
          recorder.edgeStates[edge.id] = "rejected";
        }
      }
    }

    callStack.pop();
    recorder.nodeStates[node] = "visited";
    const parent = callStack[callStack.length - 1];
    if (parent) {
      recorder.nodeStates[parent] = "current";
    }
    syncStack();
    recorder.push({
      title: t("graphAlgorithms.dfs.backtrack.title", { node }),
      detail: parent
        ? t("graphAlgorithms.dfs.backtrack.detailToParent", { node, parent })
        : t("graphAlgorithms.dfs.backtrack.detailToRoot", { node }),
      explanation: t("graphAlgorithms.dfs.backtrack.explanation", { node }),
      codeKey: "return",
    });
  };

  visit(start);
  recorder.settleUnusedEdges();
  recorder.push({
    title: t("graphAlgorithms.dfs.done.title"),
    detail: t("graphAlgorithms.dfs.done.detail", {
      count: recorder.output.length,
      order: recorder.output.join(", "),
    }),
    explanation: t("graphAlgorithms.dfs.done.explanation"),
    codeKey: "done",
    isComplete: true,
  });
  return recorder.steps;
}

function generateTopologicalSortSteps(
  graph: Graph,
  t: AlgorithmT,
  compare: NodeComparator,
): GraphStep[] {
  const recorder = new StepRecorder(graph);
  const adjacency = buildAdjacency(graph, compare);
  const inDegree: Record<string, number> = Object.fromEntries(
    graph.nodes.map((node) => [node.id, 0]),
  );
  for (const edge of graph.edges) {
    inDegree[edge.to] = (inDegree[edge.to] ?? 0) + 1;
  }
  const syncBadges = () => {
    recorder.nodeBadges = Object.fromEntries(
      Object.entries(inDegree).map(([id, value]) => [id, String(value)]),
    );
  };
  const queue: string[] = [];
  const syncQueue = () => {
    recorder.structure = queue.map((id) => ({ label: id, tone: "default" }));
  };

  syncBadges();
  recorder.push({
    title: t("graphAlgorithms.topologicalSort.indegree.title"),
    detail: t("graphAlgorithms.topologicalSort.indegree.detail"),
    explanation: t("graphAlgorithms.topologicalSort.indegree.explanation"),
    codeKey: "indegree",
  });

  for (const id of graph.nodes.map((node) => node.id).sort(compare)) {
    if (inDegree[id] === 0) {
      queue.push(id);
      recorder.nodeStates[id] = "frontier";
    }
  }
  syncQueue();
  recorder.push({
    title: t("graphAlgorithms.topologicalSort.seed.title"),
    detail: t("graphAlgorithms.topologicalSort.seed.detail", {
      nodes: queue.join(", "),
    }),
    explanation: t("graphAlgorithms.topologicalSort.seed.explanation"),
    codeKey: "seed",
  });

  while (queue.length > 0) {
    const node = queue.shift()!;
    recorder.nodeStates[node] = "current";
    recorder.output.push(node);
    syncQueue();
    recorder.push({
      title: t("graphAlgorithms.topologicalSort.dequeue.title", { node }),
      detail: t("graphAlgorithms.topologicalSort.dequeue.detail", { node }),
      explanation: t("graphAlgorithms.topologicalSort.dequeue.explanation", { node }),
      codeKey: "dequeue",
    });

    for (const { to: neighbor, edge } of adjacency.get(node) ?? []) {
      inDegree[neighbor] = (inDegree[neighbor] ?? 0) - 1;
      recorder.edgeStates[edge.id] = "tree";
      syncBadges();
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);
        recorder.nodeStates[neighbor] = "frontier";
        syncQueue();
        recorder.push({
          title: t("graphAlgorithms.topologicalSort.enqueue.title", { neighbor }),
          detail: t("graphAlgorithms.topologicalSort.enqueue.detail", { node, neighbor }),
          explanation: t("graphAlgorithms.topologicalSort.enqueue.explanation", {
            neighbor,
          }),
          codeKey: "enqueue",
          traversal: { edgeId: edge.id, from: node, to: neighbor },
        });
      } else {
        recorder.push({
          title: t("graphAlgorithms.topologicalSort.decrement.title", {
            node,
            neighbor,
          }),
          detail: t("graphAlgorithms.topologicalSort.decrement.detail", {
            neighbor,
            inDegree: inDegree[neighbor],
          }),
          explanation: t("graphAlgorithms.topologicalSort.decrement.explanation", {
            neighbor,
            inDegree: inDegree[neighbor],
          }),
          codeKey: "decrement",
          traversal: { edgeId: edge.id, from: node, to: neighbor },
        });
      }
    }

    recorder.nodeStates[node] = "visited";
  }

  const hasCycle = recorder.output.length < graph.nodes.length;
  recorder.push(
    hasCycle
      ? {
          title: t("graphAlgorithms.topologicalSort.cycle.title"),
          detail: t("graphAlgorithms.topologicalSort.cycle.detail"),
          explanation: t("graphAlgorithms.topologicalSort.cycle.explanation"),
          codeKey: "done",
          isError: true,
        }
      : {
          title: t("graphAlgorithms.topologicalSort.done.title"),
          detail: t("graphAlgorithms.topologicalSort.done.detail", {
            order: recorder.output.join(", "),
          }),
          explanation: t("graphAlgorithms.topologicalSort.done.explanation"),
          codeKey: "done",
          isComplete: true,
        },
  );
  return recorder.steps;
}

function generateKruskalSteps(
  graph: Graph,
  t: AlgorithmT,
  compare: NodeComparator,
): GraphStep[] {
  const recorder = new StepRecorder(graph);
  const sorted = [...graph.edges].sort(
    (left, right) =>
      left.weight - right.weight ||
      compare(left.from, right.from) ||
      compare(left.to, right.to),
  );
  const parent: Record<string, string> = Object.fromEntries(
    graph.nodes.map((node) => [node.id, node.id]),
  );
  const find = (id: string): string => {
    let root = id;
    while (parent[root] !== root) {
      root = parent[root]!;
    }
    return root;
  };

  recorder.totalWeight = 0;
  recorder.structure = sorted.map((edge) => ({
    label: `${edgeLabel(graph, edge)} · ${edge.weight}`,
    tone: "default",
  }));
  recorder.push({
    title: t("graphAlgorithms.kruskal.sort.title"),
    detail: t("graphAlgorithms.kruskal.sort.detail", { count: sorted.length }),
    explanation: t("graphAlgorithms.kruskal.sort.explanation"),
    codeKey: "sort",
  });

  let accepted = 0;
  for (const [index, edge] of sorted.entries()) {
    if (accepted === graph.nodes.length - 1) {
      break;
    }
    const label = edgeLabel(graph, edge);
    const params = { edge: label, weight: edge.weight, from: edge.from, to: edge.to };
    const rootFrom = find(edge.from);
    const rootTo = find(edge.to);
    if (rootFrom !== rootTo) {
      parent[rootFrom] = rootTo;
      accepted += 1;
      recorder.edgeStates[edge.id] = "tree";
      recorder.nodeStates[edge.from] = "visited";
      recorder.nodeStates[edge.to] = "visited";
      recorder.structure[index]!.tone = "done";
      recorder.output.push(`${label} (${edge.weight})`);
      recorder.totalWeight += edge.weight;
      recorder.push({
        title: t("graphAlgorithms.kruskal.add.title", params),
        detail: t("graphAlgorithms.kruskal.add.detail", params),
        explanation: t("graphAlgorithms.kruskal.add.explanation", params),
        codeKey: "union",
          traversal: { edgeId: edge.id, from: edge.from, to: edge.to },
      });
    } else {
      recorder.edgeStates[edge.id] = "rejected";
      recorder.structure[index]!.tone = "rejected";
      recorder.push({
        title: t("graphAlgorithms.kruskal.skip.title", params),
        detail: t("graphAlgorithms.kruskal.skip.detail", params),
        explanation: t("graphAlgorithms.kruskal.skip.explanation", params),
        codeKey: "skip",
          traversal: { edgeId: edge.id, from: edge.from, to: edge.to },
      });
    }
  }

  recorder.push({
    title: t("graphAlgorithms.kruskal.done.title"),
    detail: t("graphAlgorithms.kruskal.done.detail", {
      count: accepted,
      total: recorder.totalWeight,
    }),
    explanation: t("graphAlgorithms.kruskal.done.explanation", {
      count: accepted,
      nodes: graph.nodes.length,
    }),
    codeKey: "done",
    isComplete: true,
  });
  return recorder.steps;
}

interface QueuedEdge {
  edge: GraphEdge;
  from: string;
  to: string;
}

function generatePrimSteps(
  graph: Graph,
  start: string,
  t: AlgorithmT,
  compare: NodeComparator,
): GraphStep[] {
  const recorder = new StepRecorder(graph);
  const adjacency = buildAdjacency(graph, compare);
  const inTree = new Set<string>([start]);
  let queue: QueuedEdge[] = [];
  const pushEdgesFrom = (node: string) => {
    for (const { to, edge } of adjacency.get(node) ?? []) {
      if (!inTree.has(to)) {
        queue.push({ edge, from: node, to });
        recorder.nodeStates[to] = "frontier";
      }
    }
    queue.sort(
      (left, right) =>
        left.edge.weight - right.edge.weight ||
        compare(left.from, right.from) ||
        compare(left.to, right.to),
    );
  };
  const syncQueue = () => {
    recorder.structure = queue.map((item) => ({
      label: `${edgeLabel(graph, item.edge, item.from, item.to)} · ${item.edge.weight}`,
      tone: "default",
    }));
  };

  recorder.totalWeight = 0;
  recorder.nodeStates[start] = "visited";
  pushEdgesFrom(start);
  syncQueue();
  recorder.push({
    title: t("graphAlgorithms.prim.init.title", { start }),
    detail: t("graphAlgorithms.prim.init.detail", { start }),
    explanation: t("graphAlgorithms.prim.init.explanation", { start }),
    codeKey: "init",
  });

  while (queue.length > 0 && inTree.size < graph.nodes.length) {
    const [next, ...rest] = queue;
    queue = rest;
    const { edge, from, to } = next!;
    const label = edgeLabel(graph, edge, from, to);
    const params = { edge: label, weight: edge.weight, from, to };

    if (inTree.has(to)) {
      if (recorder.edgeStates[edge.id] !== "tree") {
        recorder.edgeStates[edge.id] = "rejected";
      }
      syncQueue();
      recorder.push({
        title: t("graphAlgorithms.prim.skip.title", params),
        detail: t("graphAlgorithms.prim.skip.detail", params),
        explanation: t("graphAlgorithms.prim.skip.explanation", params),
        codeKey: "skip",
          traversal: { edgeId: edge.id, from, to },
      });
      continue;
    }

    inTree.add(to);
    recorder.edgeStates[edge.id] = "tree";
    recorder.nodeStates[to] = "visited";
    recorder.output.push(`${label} (${edge.weight})`);
    recorder.totalWeight += edge.weight;
    pushEdgesFrom(to);
    syncQueue();
    recorder.push({
      title: t("graphAlgorithms.prim.add.title", params),
      detail: t("graphAlgorithms.prim.add.detail", params),
      explanation: t("graphAlgorithms.prim.add.explanation", params),
      codeKey: "add",
          traversal: { edgeId: edge.id, from, to },
    });
  }

  for (const edge of graph.edges) {
    if (recorder.edgeStates[edge.id] === "default") {
      recorder.edgeStates[edge.id] = "rejected";
    }
  }
  queue = [];
  syncQueue();
  recorder.push({
    title: t("graphAlgorithms.prim.done.title"),
    detail: t("graphAlgorithms.prim.done.detail", {
      count: recorder.output.length,
      total: recorder.totalWeight,
    }),
    explanation: t("graphAlgorithms.prim.done.explanation"),
    codeKey: "done",
    isComplete: true,
  });
  return recorder.steps;
}

function generateDijkstraSteps(
  graph: Graph,
  start: string,
  t: AlgorithmT,
  compare: NodeComparator,
): GraphStep[] {
  const recorder = new StepRecorder(graph);
  const adjacency = buildAdjacency(graph, compare);
  const distance: Record<string, number> = Object.fromEntries(
    graph.nodes.map((node) => [node.id, Infinity]),
  );
  const previous: Record<string, { node: string; edge: GraphEdge } | undefined> = {};
  const settled = new Set<string>();
  let queue: Array<{ node: string; distance: number }> = [];
  const formatDistance = (value: number) =>
    Number.isFinite(value) ? String(value) : INFINITY_LABEL;
  const syncBadges = () => {
    recorder.nodeBadges = Object.fromEntries(
      Object.entries(distance).map(([id, value]) => [id, formatDistance(value)]),
    );
  };
  const syncQueue = () => {
    queue.sort(
      (left, right) => left.distance - right.distance || compare(left.node, right.node),
    );
    recorder.structure = queue.map((item) => ({
      label: `${item.node} · ${item.distance}`,
      tone: "default",
    }));
  };

  distance[start] = 0;
  queue.push({ node: start, distance: 0 });
  recorder.nodeStates[start] = "frontier";
  syncBadges();
  syncQueue();
  recorder.push({
    title: t("graphAlgorithms.dijkstra.init.title", { start }),
    detail: t("graphAlgorithms.dijkstra.init.detail", { start }),
    explanation: t("graphAlgorithms.dijkstra.init.explanation", { start }),
    codeKey: "init",
  });

  while (queue.length > 0) {
    const [entry, ...rest] = queue;
    queue = rest;
    const { node, distance: queuedDistance } = entry!;

    if (settled.has(node) || queuedDistance > distance[node]!) {
      syncQueue();
      recorder.push({
        title: t("graphAlgorithms.dijkstra.skip.title", { node }),
        detail: t("graphAlgorithms.dijkstra.skip.detail", {
          node,
          queued: queuedDistance,
          best: distance[node],
        }),
        explanation: t("graphAlgorithms.dijkstra.skip.explanation", { node }),
        codeKey: "skip",
      });
      continue;
    }

    settled.add(node);
    recorder.nodeStates[node] = "current";
    syncQueue();
    recorder.push({
      title: t("graphAlgorithms.dijkstra.settle.title", { node, distance: queuedDistance }),
      detail: t("graphAlgorithms.dijkstra.settle.detail", { node, distance: queuedDistance }),
      explanation: t("graphAlgorithms.dijkstra.settle.explanation", { node }),
      codeKey: "pop",
    });

    for (const { to: neighbor, edge } of adjacency.get(node) ?? []) {
      if (settled.has(neighbor)) {
        continue;
      }
      const candidate = distance[node]! + edge.weight;
      const old = distance[neighbor]!;
      const params = {
        node,
        neighbor,
        distance: distance[node],
        weight: edge.weight,
        candidate,
        old: formatDistance(old),
      };
      if (candidate < old) {
        const replaced = previous[neighbor];
        if (replaced) {
          recorder.edgeStates[replaced.edge.id] = "rejected";
        }
        distance[neighbor] = candidate;
        previous[neighbor] = { node, edge };
        recorder.edgeStates[edge.id] = "tree";
        recorder.nodeStates[neighbor] = "frontier";
        queue.push({ node: neighbor, distance: candidate });
        syncBadges();
        syncQueue();
        recorder.push({
          title: t("graphAlgorithms.dijkstra.relax.title", { node, neighbor }),
          detail: t("graphAlgorithms.dijkstra.relax.detail", params),
          explanation: t("graphAlgorithms.dijkstra.relax.explanation", params),
          codeKey: "update",
          traversal: { edgeId: edge.id, from: node, to: neighbor },
        });
      } else {
        const before = recorder.edgeStates[edge.id];
        recorder.edgeStates[edge.id] = "active";
        recorder.push({
          title: t("graphAlgorithms.dijkstra.keep.title", { neighbor }),
          detail: t("graphAlgorithms.dijkstra.keep.detail", params),
          explanation: t("graphAlgorithms.dijkstra.keep.explanation", params),
          codeKey: "relax",
          traversal: { edgeId: edge.id, from: node, to: neighbor },
        });
        recorder.edgeStates[edge.id] = before === "tree" ? "tree" : "rejected";
      }
    }

    recorder.nodeStates[node] = "visited";
  }

  for (const edge of graph.edges) {
    if (recorder.edgeStates[edge.id] === "default") {
      recorder.edgeStates[edge.id] = "rejected";
    }
  }
  recorder.output = graph.nodes
    .filter((node) => node.id !== start)
    .map((node) => {
      if (!Number.isFinite(distance[node.id])) {
        return `${node.id}: ${INFINITY_LABEL}`;
      }
      const path: string[] = [node.id];
      let cursor = previous[node.id];
      while (cursor) {
        path.unshift(cursor.node);
        cursor = previous[cursor.node];
      }
      return `${node.id} = ${distance[node.id]} (${path.join(" → ")})`;
    });
  recorder.push({
    title: t("graphAlgorithms.dijkstra.done.title"),
    detail: t("graphAlgorithms.dijkstra.done.detail", { start }),
    explanation: t("graphAlgorithms.dijkstra.done.explanation"),
    codeKey: "done",
    isComplete: true,
  });
  return recorder.steps;
}

export function generateGraphSteps(
  algorithmId: GraphAlgorithmId,
  graph: Graph,
  startNode: string,
  compare: NodeComparator = compareNodeLabels,
): GraphStep[] {
  const t = getAlgorithmT();
  const start = graph.nodes.some((node) => node.id === startNode)
    ? startNode
    : (graph.nodes[0]?.id ?? "A");

  switch (algorithmId) {
    case "bfs":
      return generateBfsSteps(graph, start, t, compare);
    case "dfs":
      return generateDfsSteps(graph, start, t, compare);
    case "topological-sort":
      return generateTopologicalSortSteps(graph, t, compare);
    case "kruskal":
      return generateKruskalSteps(graph, t, compare);
    case "prim":
      return generatePrimSteps(graph, start, t, compare);
    case "dijkstra":
      return generateDijkstraSteps(graph, start, t, compare);
    default: {
      const _exhaustive: never = algorithmId;
      return _exhaustive;
    }
  }
}
