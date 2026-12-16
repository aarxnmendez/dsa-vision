import { useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { generateGraphSteps } from "../algorithms/graphAlgorithms";
import {
  GRAPH_ALGORITHM_CONFIG,
  GRAPH_DEFAULT_NODES,
  GRAPH_MAX_NODES,
  GRAPH_MIN_NODES,
  type Graph,
  type GraphAlgorithmId,
  type GraphDirection,
  type GraphLabelMode,
  type GraphOrderMode,
} from "../types/graph";
import {
  createNodeComparator,
  createRandomRank,
  labelModeOf,
  relabelGraph,
} from "../utils/graphOrdering";
import { createRandomGraph } from "../utils/randomGraph";
import { parseGraphSnapshot } from "../utils/visualizerSnapshotParsers";
import { usePlayerControls } from "./usePlayerControls";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

interface GraphData {
  graph: Graph;
  startNode: string;
  randomRank: Record<string, number>;
}

/** Keeps the start node at the same position when the node set changes. */
function startAtSamePosition(previous: Graph, next: Graph, startNode: string): string {
  const index = previous.nodes.findIndex((node) => node.id === startNode);
  return next.nodes[index]?.id ?? next.nodes[0]?.id ?? startNode;
}

export function useGraphVisualizer(algorithmId: GraphAlgorithmId) {
  const { i18n } = useTranslation();
  const config = GRAPH_ALGORITHM_CONFIG[algorithmId];
  const parse = useCallback(
    (raw: unknown) =>
      parseGraphSnapshot(raw, {
        directions: config.directions,
        weighted: config.weighted,
      }),
    [config.directions, config.weighted],
  );
  const restored = useRestoredSnapshot(algorithmId, parse);

  const [direction, setDirection] = useState<GraphDirection>(() =>
    restored
      ? restored.graph.directed
        ? "directed"
        : "undirected"
      : config.directions[0]!,
  );
  const [labelMode, setLabelMode] = useState<GraphLabelMode>(() =>
    restored ? labelModeOf(restored.graph) : "letters",
  );
  const [order, setOrder] = useState<GraphOrderMode>(restored?.order ?? "sorted");
  const [nodeCount, setNodeCount] = useState(
    restored?.nodeCount ?? GRAPH_DEFAULT_NODES,
  );

  const buildGraph = useCallback(
    (count: number, nextDirection: GraphDirection, labels: GraphLabelMode) =>
      createRandomGraph(count, {
        directed: nextDirection === "directed",
        weighted: config.weighted,
        acyclic: config.acyclic,
        labels,
      }),
    [config.acyclic, config.weighted],
  );

  const [data, setData] = useState<GraphData>(() => {
    if (restored) {
      return {
        graph: restored.graph,
        startNode: restored.startNode,
        randomRank: restored.randomRank ?? createRandomRank(restored.graph),
      };
    }
    const graph = buildGraph(GRAPH_DEFAULT_NODES, direction, labelMode);
    return {
      graph,
      startNode: graph.nodes[0]!.id,
      randomRank: createRandomRank(graph),
    };
  });
  const { graph, startNode, randomRank } = data;
  usePersistSnapshot(algorithmId, { nodeCount, graph, startNode, order, randomRank });

  const compare = useMemo(
    () => createNodeComparator(order, randomRank),
    [order, randomRank],
  );

  const steps = useMemo(
    () => generateGraphSteps(algorithmId, graph, startNode, compare),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [algorithmId, graph, startNode, compare, i18n.language],
  );

  const player = usePlayerControls({
    totalSteps: steps.length,
    dataKey: JSON.stringify([startNode, order, graph, randomRank]),
  });
  const { onReset } = player;

  const currentStep =
    player.currentIndex >= 0 ? steps[player.currentIndex] : undefined;

  const replaceGraph = useCallback((next: Graph) => {
    setData((current) => ({
      graph: next,
      startNode: startAtSamePosition(current.graph, next, current.startNode),
      randomRank: createRandomRank(next),
    }));
  }, []);

  const randomizeData = useCallback(() => {
    replaceGraph(buildGraph(nodeCount, direction, labelMode));
    onReset();
  }, [buildGraph, direction, labelMode, nodeCount, onReset, replaceGraph]);

  const handleNodeCountChange = useCallback(
    (count: number) => {
      const clamped = Math.min(Math.max(count, GRAPH_MIN_NODES), GRAPH_MAX_NODES);
      setNodeCount(clamped);
      replaceGraph(buildGraph(clamped, direction, labelMode));
      onReset();
    },
    [buildGraph, direction, labelMode, onReset, replaceGraph],
  );

  const handleDirectionChange = useCallback(
    (nextDirection: GraphDirection) => {
      if (!config.directions.includes(nextDirection)) {
        return;
      }
      setDirection(nextDirection);
      replaceGraph(buildGraph(nodeCount, nextDirection, labelMode));
      onReset();
    },
    [buildGraph, config.directions, labelMode, nodeCount, onReset, replaceGraph],
  );

  const handleLabelModeChange = useCallback(
    (nextMode: GraphLabelMode) => {
      setLabelMode(nextMode);
      setData((current) => {
        const { graph: renamed, rename } = relabelGraph(current.graph, nextMode);
        return {
          graph: renamed,
          startNode: rename(current.startNode),
          randomRank: Object.fromEntries(
            Object.entries(current.randomRank).map(([id, rank]) => [rename(id), rank]),
          ),
        };
      });
      onReset();
    },
    [onReset],
  );

  const handleOrderChange = useCallback(
    (nextOrder: GraphOrderMode) => {
      setOrder(nextOrder);
      if (nextOrder === "random") {
        setData((current) => ({
          ...current,
          randomRank: createRandomRank(current.graph),
        }));
      }
      onReset();
    },
    [onReset],
  );

  const handleStartNodeChange = useCallback(
    (node: string) => {
      setData((current) => ({ ...current, startNode: node }));
      onReset();
    },
    [onReset],
  );

  return {
    config,
    direction,
    labelMode,
    order,
    graph,
    nodeCount,
    startNode,
    steps,
    currentStep,
    randomizeData,
    setNodeCount: handleNodeCountChange,
    setDirection: handleDirectionChange,
    setLabelMode: handleLabelModeChange,
    setOrder: handleOrderChange,
    setStartNode: handleStartNodeChange,
    ...player,
  };
}
