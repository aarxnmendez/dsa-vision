import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  generateGraphOperationSteps,
  graphOperationMutates,
} from "../algorithms/graphOperations";
import {
  GRAPH_MAX_NODES,
  GRAPH_MIN_NODES,
  type Graph,
  type GraphDirection,
  type GraphLabelMode,
} from "../types/graph";
import {
  GRAPH_STRUCTURE_INITIAL_NODES,
  GRAPH_STRUCTURE_MAX_WEIGHT,
  type GraphOperationId,
  type GraphOperationParams,
  type GraphRepresentation,
} from "../types/graphStructure";
import { labelModeOf, relabelGraph } from "../utils/graphOrdering";
import {
  createRandomGraph,
  toDirection,
  toWeighted,
} from "../utils/randomGraph";
import { parseGraphStructureSnapshot } from "../utils/visualizerSnapshotParsers";
import { usePlayerControls } from "./usePlayerControls";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

/** A pair of nodes that lets the operation succeed: not joined yet to add an edge, joined otherwise. */
function suggestPair(
  graph: Graph,
  operation: GraphOperationId,
): Pick<GraphOperationParams, "from" | "to"> | null {
  if (operation !== "add-edge") {
    return graph.edges[0] ?? null;
  }
  const joined = (from: string, to: string) =>
    graph.edges.some(
      (edge) =>
        (edge.from === from && edge.to === to) ||
        (!graph.directed && edge.from === to && edge.to === from),
    );
  for (const { id: from } of graph.nodes) {
    const target = graph.nodes.find(({ id: to }) => to !== from && !joined(from, to));
    if (target) {
      return { from, to: target.id };
    }
  }
  return null;
}

/** Fills in nodes until the visitor picks some, and keeps them valid when the graph changes. */
function normalizeParams(
  graph: Graph,
  params: GraphOperationParams,
  operation: GraphOperationId,
): GraphOperationParams {
  if (!params.from && !params.to) {
    const pair = suggestPair(graph, operation);
    if (pair) {
      return { ...params, from: pair.from, to: pair.to };
    }
  }
  const ids = graph.nodes.map((node) => node.id);
  const from = ids.includes(params.from) ? params.from : ids[0]!;
  const to = ids.includes(params.to)
    ? params.to
    : (ids.find((id) => id !== from) ?? from);
  return from === params.from && to === params.to ? params : { ...params, from, to };
}

export function useGraphStructureVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot("graph", parseGraphStructureSnapshot);
  const [graph, setGraph] = useState(
    () =>
      restored?.graph ??
      createRandomGraph(GRAPH_STRUCTURE_INITIAL_NODES, {
        directed: false,
        weighted: false,
      }),
  );
  const [operation, setOperation] = useState<GraphOperationId>(
    restored?.operation ?? "add-edge",
  );
  const [representation, setRepresentation] = useState<GraphRepresentation>(
    restored?.representation ?? "list",
  );
  const [rawParams, setRawParams] = useState<GraphOperationParams>(
    restored?.params ?? { from: "", to: "", weight: 5 },
  );
  const params = useMemo(
    () => normalizeParams(graph, rawParams, operation),
    [graph, operation, rawParams],
  );
  usePersistSnapshot("graph", { graph, operation, representation, params });

  const steps = useMemo(
    () => generateGraphOperationSteps(operation, graph, params, representation),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [operation, graph, params, representation, i18n.language],
  );

  const player = usePlayerControls({
    totalSteps: steps.length,
    dataKey: JSON.stringify([operation, representation, params, graph]),
  });
  const currentStep =
    player.currentIndex >= 0 ? steps[player.currentIndex] : undefined;
  const lastStep = steps[steps.length - 1];
  const canApply =
    graphOperationMutates(operation) && lastStep !== undefined && lastStep.isComplete;

  const labelMode: GraphLabelMode = labelModeOf(graph);
  const direction: GraphDirection = graph.directed ? "directed" : "undirected";

  const createGraph = useCallback(
    (count: number) =>
      createRandomGraph(count, {
        directed: graph.directed,
        weighted: graph.weighted,
        labels: labelMode,
      }),
    [graph.directed, graph.weighted, labelMode],
  );

  const randomizeData = useCallback(() => {
    setGraph(createGraph(graph.nodes.length));
  }, [createGraph, graph.nodes.length]);

  const setNodeCount = useCallback(
    (count: number) =>
      setGraph(
        createGraph(Math.min(Math.max(count, GRAPH_MIN_NODES), GRAPH_MAX_NODES)),
      ),
    [createGraph],
  );

  const applyResult = useCallback(() => {
    if (canApply && lastStep) {
      setGraph(lastStep.graph);
    }
  }, [canApply, lastStep]);

  const setDirection = useCallback(
    (next: GraphDirection) => setGraph((current) => toDirection(current, next)),
    [],
  );

  const setWeighted = useCallback(
    (weighted: boolean) => setGraph((current) => toWeighted(current, weighted)),
    [],
  );

  const setLabelMode = useCallback(
    (mode: GraphLabelMode) => {
      const { graph: renamed, rename } = relabelGraph(graph, mode);
      setGraph(renamed);
      setRawParams((current) => ({
        ...current,
        from: rename(params.from),
        to: rename(params.to),
        weight: current.weight,
      }));
    },
    [graph, params.from, params.to],
  );

  const setFrom = useCallback(
    (from: string) => setRawParams({ ...params, from }),
    [params],
  );
  const setTo = useCallback(
    (to: string) => setRawParams({ ...params, to }),
    [params],
  );
  const setWeight = useCallback(
    (weight: number) =>
      setRawParams((current) => ({
        ...current,
        weight: Math.min(
          Math.max(Math.round(weight) || 1, 1),
          GRAPH_STRUCTURE_MAX_WEIGHT,
        ),
      })),
    [],
  );

  return {
    graph,
    operation,
    representation,
    params,
    labelMode,
    direction,
    steps,
    currentStep,
    canApply,
    applyResult,
    randomizeData,
    setNodeCount,
    setOperation,
    setRepresentation,
    setDirection,
    setWeighted,
    setLabelMode,
    setFrom,
    setTo,
    setWeight,
    ...player,
  };
}
