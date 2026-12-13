import { getAlgorithmT } from "../i18n/index";
import {
  GRAPH_MAX_NODES,
  type Graph,
  type GraphEdge,
  type GraphEdgeState,
  type GraphNodeState,
  type GraphTraversal,
} from "../types/graph";
import {
  GRAPH_STRUCTURE_MIN_NODES,
  cellKey,
  type AdjacencyRow,
  type AdjacencyTone,
  type GraphOperationId,
  type GraphOperationParams,
  type GraphRepresentation,
  type GraphStructureStep,
} from "../types/graphStructure";
import { compareNodeLabels, labelModeOf, nodeLabel } from "../utils/graphOrdering";
import { findFreeSlot } from "../utils/randomGraph";

type AlgorithmT = ReturnType<typeof getAlgorithmT>;

interface StepOptions {
  title: string;
  detail: string;
  explanation: string;
  codeKey: string;
  rowTones?: Record<string, AdjacencyTone>;
  cellTones?: Record<string, AdjacencyTone>;
  nodeStates?: Record<string, GraphNodeState>;
  edgeStates?: Record<string, GraphEdgeState>;
  traversal?: GraphTraversal;
  result?: string;
  isComplete?: boolean;
  isError?: boolean;
}

interface Context {
  t: AlgorithmT;
  representation: GraphRepresentation;
  graph: Graph;
  rows: AdjacencyRow[];
  accesses: number;
  steps: GraphStructureStep[];
}

export function findEdge(graph: Graph, from: string, to: string): GraphEdge | undefined {
  return graph.edges.find(
    (edge) =>
      (edge.from === from && edge.to === to) ||
      (!graph.directed && edge.from === to && edge.to === from),
  );
}

export function buildAdjacencyRows(graph: Graph): AdjacencyRow[] {
  return [...graph.nodes]
    .sort((left, right) => compareNodeLabels(left.id, right.id))
    .map(({ id }) => ({
      id,
      neighbors: graph.edges
        .flatMap((edge) => {
          if (edge.from === id) {
            return [{ to: edge.to, weight: edge.weight }];
          }
          return !graph.directed && edge.to === id
            ? [{ to: edge.from, weight: edge.weight }]
            : [];
        })
        .sort((left, right) => compareNodeLabels(left.to, right.to)),
    }));
}

/** Smallest label not in use, so a removed node's name becomes available again. */
export function nextNodeLabel(graph: Graph): string | null {
  const mode = labelModeOf(graph);
  const used = new Set(graph.nodes.map((node) => node.id));
  for (let index = 0; index < GRAPH_MAX_NODES; index += 1) {
    const label = nodeLabel(index, mode);
    if (!used.has(label)) {
      return label;
    }
  }
  return null;
}

function cloneRows(rows: AdjacencyRow[]): AdjacencyRow[] {
  return rows.map((row) => ({
    id: row.id,
    neighbors: row.neighbors.map((entry) => ({ ...entry })),
  }));
}

function push(ctx: Context, options: StepOptions): void {
  ctx.steps.push({
    graph: ctx.graph,
    rows: cloneRows(ctx.rows),
    rowTones: options.rowTones ?? {},
    cellTones: options.cellTones ?? {},
    nodeStates: options.nodeStates ?? {},
    edgeStates: options.edgeStates ?? {},
    traversal: options.traversal ?? null,
    accesses: ctx.accesses,
    result: options.result ?? null,
    statusTitle: options.title,
    statusDetail: options.detail,
    stepExplanation: options.explanation,
    codeKey: options.codeKey,
    isComplete: options.isComplete ?? false,
    isError: options.isError ?? false,
  });
}

function rowOf(ctx: Context, id: string): AdjacencyRow {
  return ctx.rows.find((row) => row.id === id)!;
}

function withoutEdge(graph: Graph, edgeId: string): Graph {
  return { ...graph, edges: graph.edges.filter((edge) => edge.id !== edgeId) };
}

function pushInvalid(ctx: Context, title: string, detail: string, codeKey: string): void {
  push(ctx, {
    title,
    detail,
    explanation: ctx.t("graphStructure.invalid.explanation"),
    codeKey,
    isError: true,
  });
}

/** Looks up `to` in the row of `from`: entry by entry in a list, one cell in a matrix. */
function pushLookup(ctx: Context, from: string, to: string, codeKey: string): boolean {
  const { t } = ctx;
  const row = rowOf(ctx, from);
  const exists = row.neighbors.some((entry) => entry.to === to);
  const ends: Record<string, GraphNodeState> = { [from]: "current", [to]: "frontier" };

  if (ctx.representation === "matrix") {
    ctx.accesses += 1;
    push(ctx, {
      title: t("graphStructure.lookup.matrix.title", { from, to }),
      detail: exists
        ? t("graphStructure.lookup.matrix.found", { from, to })
        : t("graphStructure.lookup.matrix.missing", { from, to }),
      explanation: t("graphStructure.lookup.matrix.explanation"),
      codeKey,
      cellTones: { [cellKey(from, to)]: "active" },
      nodeStates: ends,
    });
    return exists;
  }

  if (row.neighbors.length === 0) {
    push(ctx, {
      title: t("graphStructure.lookup.list.emptyTitle", { from }),
      detail: t("graphStructure.lookup.list.emptyDetail", { from }),
      explanation: t("graphStructure.lookup.list.explanation", { from }),
      codeKey,
      rowTones: { [from]: "active" },
      nodeStates: ends,
    });
    return false;
  }

  for (const entry of row.neighbors) {
    ctx.accesses += 1;
    const matches = entry.to === to;
    const edge = findEdge(ctx.graph, from, entry.to)!;
    push(ctx, {
      title: t("graphStructure.lookup.list.title", { from, neighbor: entry.to }),
      detail: matches
        ? t("graphStructure.lookup.list.match", { neighbor: entry.to })
        : t("graphStructure.lookup.list.noMatch", { neighbor: entry.to, to }),
      explanation: t("graphStructure.lookup.list.explanation", { from }),
      codeKey,
      rowTones: { [from]: "active" },
      cellTones: { [cellKey(from, entry.to)]: matches ? "added" : "active" },
      nodeStates: { ...ends, [entry.to]: matches ? "visited" : "frontier" },
      edgeStates: { [edge.id]: matches ? "tree" : "active" },
      traversal: { edgeId: edge.id, from, to: entry.to },
    });
    if (matches) {
      return true;
    }
  }
  return false;
}

function addNodeSteps(ctx: Context): void {
  const { t } = ctx;
  const id = nextNodeLabel(ctx.graph);
  if (id === null || ctx.graph.nodes.length >= GRAPH_MAX_NODES) {
    pushInvalid(
      ctx,
      t("graphStructure.addNode.full.title"),
      t("graphStructure.addNode.full.detail", { max: GRAPH_MAX_NODES }),
      "addNode",
    );
    return;
  }

  push(ctx, {
    title: t("graphStructure.addNode.intro.title", { id }),
    detail: t("graphStructure.addNode.intro.detail"),
    explanation: t("graphStructure.addNode.intro.explanation"),
    codeKey: "addNode",
  });

  const before = ctx.graph.nodes.length;
  ctx.graph = {
    ...ctx.graph,
    nodes: [...ctx.graph.nodes, { id, ...findFreeSlot(ctx.graph.nodes) }],
  };
  ctx.rows = buildAdjacencyRows(ctx.graph);
  const isMatrix = ctx.representation === "matrix";
  ctx.accesses += isMatrix ? 2 * before + 1 : 1;
  const cellTones = isMatrix
    ? Object.fromEntries(
        ctx.rows.flatMap((row) => [
          [cellKey(row.id, id), "added" as const],
          [cellKey(id, row.id), "added" as const],
        ]),
      )
    : {};
  push(ctx, {
    title: t("graphStructure.addNode.done.title", { id }),
    detail: isMatrix
      ? t("graphStructure.addNode.done.matrixDetail", { id, count: 2 * before + 1 })
      : t("graphStructure.addNode.done.listDetail", { id }),
    explanation: isMatrix
      ? t("graphStructure.addNode.done.matrixExplanation")
      : t("graphStructure.addNode.done.listExplanation"),
    codeKey: "addNode",
    rowTones: { [id]: "added" },
    cellTones,
    nodeStates: { [id]: "visited" },
    isComplete: true,
  });
}

function removeNodeSteps(ctx: Context, id: string): void {
  const { t } = ctx;
  if (ctx.graph.nodes.length <= GRAPH_STRUCTURE_MIN_NODES) {
    pushInvalid(
      ctx,
      t("graphStructure.removeNode.last.title"),
      t("graphStructure.removeNode.last.detail"),
      "removeScan",
    );
    return;
  }

  const incident = ctx.graph.edges.filter((edge) => edge.from === id || edge.to === id);
  const marked: Record<string, GraphNodeState> = { [id]: "removed" };
  const markedEdges = Object.fromEntries(
    incident.map((edge) => [edge.id, "removed" as GraphEdgeState]),
  );
  push(ctx, {
    title: t("graphStructure.removeNode.intro.title", { id }),
    detail: t("graphStructure.removeNode.intro.detail", { id, count: incident.length }),
    explanation: t("graphStructure.removeNode.intro.explanation", { id }),
    codeKey: "removeScan",
    rowTones: { [id]: "removed" },
    nodeStates: marked,
    edgeStates: markedEdges,
  });

  const others = ctx.rows.filter((row) => row.id !== id).map((row) => row.id);
  if (ctx.representation === "list") {
    for (const rowId of others) {
      const row = rowOf(ctx, rowId);
      const contains = row.neighbors.some((entry) => entry.to === id);
      ctx.accesses += Math.max(row.neighbors.length, 1);
      push(ctx, {
        title: t("graphStructure.removeNode.scan.title", { row: rowId }),
        detail: contains
          ? t("graphStructure.removeNode.scan.found", { row: rowId, id })
          : t("graphStructure.removeNode.scan.missing", { row: rowId, id }),
        explanation: t("graphStructure.removeNode.scan.explanation", { id }),
        codeKey: "removeScan",
        rowTones: { [rowId]: "active", [id]: "removed" },
        cellTones: contains ? { [cellKey(rowId, id)]: "removed" } : {},
        nodeStates: { ...marked, [rowId]: "current" },
        edgeStates: markedEdges,
      });
      row.neighbors = row.neighbors.filter((entry) => entry.to !== id);
    }
    ctx.accesses += 1;
  } else {
    push(ctx, {
      title: t("graphStructure.removeNode.matrix.title", { id }),
      detail: t("graphStructure.removeNode.matrix.detail", { id }),
      explanation: t("graphStructure.removeNode.matrix.explanation"),
      codeKey: "removeScan",
      rowTones: { [id]: "removed" },
      cellTones: Object.fromEntries(
        ctx.rows.map((row) => [cellKey(row.id, id), "removed" as const]),
      ),
      nodeStates: marked,
      edgeStates: markedEdges,
    });
    ctx.accesses += ctx.rows.length * ctx.rows.length;
  }

  ctx.graph = {
    ...ctx.graph,
    nodes: ctx.graph.nodes.filter((node) => node.id !== id),
    edges: ctx.graph.edges.filter((edge) => edge.from !== id && edge.to !== id),
  };
  ctx.rows = buildAdjacencyRows(ctx.graph);
  push(ctx, {
    title: t("graphStructure.removeNode.done.title", { id }),
    detail: t("graphStructure.removeNode.done.detail", { id, count: incident.length }),
    explanation:
      ctx.representation === "list"
        ? t("graphStructure.removeNode.done.listExplanation")
        : t("graphStructure.removeNode.done.matrixExplanation"),
    codeKey: "removeDrop",
    isComplete: true,
  });
}

function addEdgeSteps(ctx: Context, { from, to, weight }: GraphOperationParams): void {
  const { t } = ctx;
  const label = `${from}${ctx.graph.directed ? "→" : "–"}${to}`;
  push(ctx, {
    title: t("graphStructure.addEdge.intro.title", { edge: label }),
    detail: t("graphStructure.addEdge.intro.detail"),
    explanation: t("graphStructure.addEdge.intro.explanation"),
    codeKey: "addCheck",
    nodeStates: { [from]: "current", [to]: "frontier" },
  });
  if (pushLookup(ctx, from, to, "addCheck")) {
    pushInvalid(
      ctx,
      t("graphStructure.addEdge.duplicate.title", { edge: label }),
      t("graphStructure.addEdge.duplicate.detail"),
      "addCheck",
    );
    return;
  }

  const stored = ctx.graph.weighted ? weight : 1;
  const edge: GraphEdge = { id: `${from}-${to}`, from, to, weight: stored };
  ctx.graph = { ...ctx.graph, edges: [...ctx.graph.edges, edge] };
  const final = buildAdjacencyRows(ctx.graph);
  const syncRow = (id: string) => {
    rowOf(ctx, id).neighbors = final.find((row) => row.id === id)!.neighbors;
  };
  const visual = {
    nodeStates: { [from]: "visited", [to]: "visited" } as Record<string, GraphNodeState>,
    edgeStates: { [edge.id]: "tree" } as Record<string, GraphEdgeState>,
  };

  syncRow(from);
  ctx.accesses += 1;
  push(ctx, {
    title: t("graphStructure.addEdge.insert.title", { row: from, neighbor: to }),
    detail:
      ctx.representation === "list"
        ? t("graphStructure.addEdge.insert.listDetail", { row: from, neighbor: to })
        : t("graphStructure.addEdge.insert.matrixDetail", {
            row: from,
            neighbor: to,
            value: stored,
          }),
    explanation: t("graphStructure.addEdge.insert.explanation"),
    codeKey: "addInsert",
    rowTones: { [from]: "active" },
    cellTones: { [cellKey(from, to)]: "added" },
    traversal: { edgeId: edge.id, from, to },
    ...visual,
  });
  if (!ctx.graph.directed) {
    syncRow(to);
    ctx.accesses += 1;
    push(ctx, {
      title: t("graphStructure.addEdge.mirror.title", { row: to, neighbor: from }),
      detail: t("graphStructure.addEdge.mirror.detail", { from, to }),
      explanation: t("graphStructure.addEdge.mirror.explanation"),
      codeKey: "addMirror",
      rowTones: { [to]: "active" },
      cellTones: { [cellKey(to, from)]: "added" },
      traversal: { edgeId: edge.id, from: to, to: from },
      ...visual,
    });
  }
  push(ctx, {
    title: t("graphStructure.addEdge.done.title", { edge: label }),
    detail: t("graphStructure.addEdge.done.detail", { accesses: ctx.accesses }),
    explanation:
      ctx.representation === "list"
        ? t("graphStructure.addEdge.done.listExplanation")
        : t("graphStructure.addEdge.done.matrixExplanation"),
    codeKey: ctx.graph.directed ? "addInsert" : "addMirror",
    ...visual,
    isComplete: true,
  });
}

function removeEdgeSteps(ctx: Context, { from, to }: GraphOperationParams): void {
  const { t } = ctx;
  const label = `${from}${ctx.graph.directed ? "→" : "–"}${to}`;
  push(ctx, {
    title: t("graphStructure.removeEdge.intro.title", { edge: label }),
    detail: t("graphStructure.removeEdge.intro.detail"),
    explanation: t("graphStructure.removeEdge.intro.explanation"),
    codeKey: "deleteEntry",
    nodeStates: { [from]: "current", [to]: "frontier" },
  });
  if (!pushLookup(ctx, from, to, "deleteEntry")) {
    pushInvalid(
      ctx,
      t("graphStructure.removeEdge.missing.title", { edge: label }),
      t("graphStructure.removeEdge.missing.detail"),
      "deleteEntry",
    );
    return;
  }

  const edge = findEdge(ctx.graph, from, to)!;
  const visual = {
    nodeStates: { [from]: "current", [to]: "frontier" } as Record<string, GraphNodeState>,
    edgeStates: { [edge.id]: "removed" } as Record<string, GraphEdgeState>,
  };
  const drop = (row: string, neighbor: string) => {
    const target = rowOf(ctx, row);
    target.neighbors = target.neighbors.filter((entry) => entry.to !== neighbor);
  };

  ctx.accesses += 1;
  push(ctx, {
    title: t("graphStructure.removeEdge.drop.title", { row: from, neighbor: to }),
    detail: t("graphStructure.removeEdge.drop.detail", { row: from, neighbor: to }),
    explanation: t("graphStructure.removeEdge.drop.explanation"),
    codeKey: "deleteEntry",
    rowTones: { [from]: "active" },
    cellTones: { [cellKey(from, to)]: "removed" },
    ...visual,
  });
  drop(from, to);
  if (!ctx.graph.directed) {
    const index = rowOf(ctx, to).neighbors.findIndex((entry) => entry.to === from);
    ctx.accesses += ctx.representation === "list" ? index + 2 : 1;
    push(ctx, {
      title: t("graphStructure.removeEdge.drop.title", { row: to, neighbor: from }),
      detail: t("graphStructure.removeEdge.mirror.detail", { from, to }),
      explanation: t("graphStructure.removeEdge.mirror.explanation"),
      codeKey: "deleteMirror",
      rowTones: { [to]: "active" },
      cellTones: { [cellKey(to, from)]: "removed" },
      ...visual,
    });
  }
  ctx.graph = withoutEdge(ctx.graph, edge.id);
  ctx.rows = buildAdjacencyRows(ctx.graph);
  push(ctx, {
    title: t("graphStructure.removeEdge.done.title", { edge: label }),
    detail: t("graphStructure.removeEdge.done.detail", { accesses: ctx.accesses }),
    explanation:
      ctx.representation === "list"
        ? t("graphStructure.removeEdge.done.listExplanation")
        : t("graphStructure.removeEdge.done.matrixExplanation"),
    codeKey: ctx.graph.directed ? "deleteEntry" : "deleteMirror",
    isComplete: true,
  });
}

function hasEdgeSteps(ctx: Context, { from, to }: GraphOperationParams): void {
  const { t } = ctx;
  push(ctx, {
    title: t("graphStructure.hasEdge.intro.title", { from, to }),
    detail:
      ctx.representation === "list"
        ? t("graphStructure.hasEdge.intro.listDetail", { from })
        : t("graphStructure.hasEdge.intro.matrixDetail", { from, to }),
    explanation: t("graphStructure.hasEdge.intro.explanation"),
    codeKey: "scan",
    nodeStates: { [from]: "current", [to]: "frontier" },
  });
  const exists = pushLookup(ctx, from, to, "scan");
  const edge = findEdge(ctx.graph, from, to);
  push(ctx, {
    title: exists
      ? t("graphStructure.hasEdge.yes.title", { from, to })
      : t("graphStructure.hasEdge.no.title", { from, to }),
    detail: t("graphStructure.hasEdge.cost", { accesses: ctx.accesses }),
    explanation:
      ctx.representation === "list"
        ? t("graphStructure.hasEdge.listExplanation")
        : t("graphStructure.hasEdge.matrixExplanation"),
    codeKey: "scan",
    nodeStates: {
      [from]: exists ? "visited" : "current",
      [to]: exists ? "visited" : "frontier",
    },
    edgeStates: exists && edge ? { [edge.id]: "tree" } : {},
    result: exists ? t("graphStructure.hasEdge.true") : t("graphStructure.hasEdge.false"),
    isComplete: true,
  });
}

function neighborsSteps(ctx: Context, id: string): void {
  const { t } = ctx;
  const row = rowOf(ctx, id);
  push(ctx, {
    title: t("graphStructure.neighbors.intro.title", { id }),
    detail:
      ctx.representation === "list"
        ? t("graphStructure.neighbors.intro.listDetail", { id })
        : t("graphStructure.neighbors.intro.matrixDetail", { id }),
    explanation: t("graphStructure.neighbors.intro.explanation"),
    codeKey: "neighbors",
    rowTones: { [id]: "active" },
    nodeStates: { [id]: "current" },
  });

  const found: string[] = [];
  const nodeStates: Record<string, GraphNodeState> = { [id]: "current" };
  const edgeStates: Record<string, GraphEdgeState> = {};
  const candidates =
    ctx.representation === "list"
      ? row.neighbors.map((entry) => entry.to)
      : ctx.rows.map((item) => item.id);

  for (const candidate of candidates) {
    ctx.accesses += 1;
    const edge = row.neighbors.some((entry) => entry.to === candidate)
      ? findEdge(ctx.graph, id, candidate)
      : undefined;
    if (edge) {
      found.push(candidate);
      nodeStates[candidate] = "visited";
      edgeStates[edge.id] = "tree";
    }
    push(ctx, {
      title: edge
        ? t("graphStructure.neighbors.found.title", { neighbor: candidate })
        : t("graphStructure.neighbors.skip.title", { row: id, column: candidate }),
      detail: edge
        ? t("graphStructure.neighbors.found.detail", { id, neighbor: candidate })
        : t("graphStructure.neighbors.skip.detail", { id, neighbor: candidate }),
      explanation:
        ctx.representation === "list"
          ? t("graphStructure.neighbors.listExplanation")
          : t("graphStructure.neighbors.matrixExplanation"),
      codeKey: "neighbors",
      rowTones: { [id]: "active" },
      cellTones: { [cellKey(id, candidate)]: edge ? "added" : "active" },
      nodeStates: { ...nodeStates },
      edgeStates: { ...edgeStates },
      traversal: edge ? { edgeId: edge.id, from: id, to: candidate } : undefined,
      result: found.join(", ") || undefined,
    });
  }

  push(ctx, {
    title: t("graphStructure.neighbors.done.title", { id, count: found.length }),
    detail: t("graphStructure.neighbors.done.detail", { accesses: ctx.accesses }),
    explanation:
      ctx.representation === "list"
        ? t("graphStructure.neighbors.listExplanation")
        : t("graphStructure.neighbors.matrixExplanation"),
    codeKey: "neighbors",
    rowTones: { [id]: "active" },
    nodeStates: { ...nodeStates },
    edgeStates: { ...edgeStates },
    result: found.join(", ") || t("graphStructure.neighbors.none"),
    isComplete: true,
  });
}

export function generateGraphOperationSteps(
  operation: GraphOperationId,
  graph: Graph,
  params: GraphOperationParams,
  representation: GraphRepresentation,
): GraphStructureStep[] {
  const t = getAlgorithmT();
  const ctx: Context = {
    t,
    representation,
    graph,
    rows: buildAdjacencyRows(graph),
    accesses: 0,
    steps: [],
  };

  const needsPair =
    operation === "add-edge" || operation === "remove-edge" || operation === "has-edge";
  if (needsPair && params.from === params.to) {
    pushInvalid(
      ctx,
      t("graphStructure.invalid.selfLoopTitle"),
      t("graphStructure.invalid.selfLoopDetail"),
      operation === "add-edge" ? "addCheck" : operation === "remove-edge" ? "deleteEntry" : "scan",
    );
    return ctx.steps;
  }

  switch (operation) {
    case "add-node":
      addNodeSteps(ctx);
      break;
    case "remove-node":
      removeNodeSteps(ctx, params.from);
      break;
    case "add-edge":
      addEdgeSteps(ctx, params);
      break;
    case "remove-edge":
      removeEdgeSteps(ctx, params);
      break;
    case "has-edge":
      hasEdgeSteps(ctx, params);
      break;
    case "neighbors":
      neighborsSteps(ctx, params.from);
      break;
    default: {
      const _exhaustive: never = operation;
      return _exhaustive;
    }
  }
  return ctx.steps;
}

/** Operations whose final step leaves a different graph behind. */
export function graphOperationMutates(operation: GraphOperationId): boolean {
  return operation !== "has-edge" && operation !== "neighbors";
}
