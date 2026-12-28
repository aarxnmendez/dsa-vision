import { describe, expect, test } from "vitest";
import { generateGraphSteps } from "../../src/algorithms/graphAlgorithms";
import { generateGraphOperationSteps } from "../../src/algorithms/graphOperations";
import type { Graph } from "../../src/types/graph";
import type {
  GraphOperationId,
  GraphRepresentation,
  GraphStructureStep,
} from "../../src/types/graphStructure";
import { createRandomGraph } from "../../src/utils/randomGraph";
import { oneOf, randomInt, repeat } from "../support/random";

const randomGraph = (directed: boolean, acyclic = false) =>
  createRandomGraph(randomInt(5, 14), { directed, weighted: true, acyclic });

const describeGraph = ({ edges, directed }: Graph) =>
  edges.map(({ from, to, weight }) => `${from}${directed ? "→" : "–"}${to} ${weight}`).join(", ");

/** Where each node leads to, in alphabetical order, and what it costs. */
function neighborsOf({ nodes, edges, directed }: Graph) {
  const neighbors = new Map(nodes.map(({ id }) => [id, new Map<string, number>()]));
  for (const { from, to, weight } of edges) {
    neighbors.get(from)!.set(to, weight);
    if (!directed) {
      neighbors.get(to)!.set(from, weight);
    }
  }
  return new Map(
    [...neighbors].map(([id, ends]) => [
      id,
      [...ends].sort(([a], [b]) => a.localeCompare(b)).map(([to, weight]) => ({ to, weight })),
    ]),
  );
}

/** Shortest distances by going through every edge again and again (Bellman-Ford). */
function distancesFrom(graph: Graph, start: string, costOf = (weight: number) => weight) {
  const neighbors = neighborsOf(graph);
  const distances = new Map(graph.nodes.map(({ id }) => [id, id === start ? 0 : Infinity]));
  graph.nodes.forEach(() => {
    for (const [from, ends] of neighbors) {
      for (const { to, weight } of ends) {
        distances.set(to, Math.min(distances.get(to)!, distances.get(from)! + costOf(weight)));
      }
    }
  });
  return distances;
}

const reachableFrom = (graph: Graph, start: string) =>
  [...distancesFrom(graph, start)].filter(([, distance]) => distance < Infinity).map(([id]) => id);

describe.each([
  ["undirected", false],
  ["directed", true],
])("%s graph", (_name, directed) => {
  test("BFS visits what it can reach, the nearest nodes first", () => {
    repeat(100, () => {
      const graph = randomGraph(directed);
      const start = oneOf(graph.nodes).id;
      const { output } = generateGraphSteps("bfs", graph, start).at(-1)!;
      const edgesAway = distancesFrom(graph, start, () => 1);
      const levels = output.map((id) => edgesAway.get(id)!);
      const context = `from ${start} in ${describeGraph(graph)}`;

      expect([...output].sort(), context).toEqual(reachableFrom(graph, start).sort());
      expect(levels, context).toEqual([...levels].sort((a, b) => a - b));
    });
  });

  test("DFS goes as deep as it can before it turns back", () => {
    repeat(100, () => {
      const graph = randomGraph(directed);
      const start = oneOf(graph.nodes).id;
      const neighbors = neighborsOf(graph);
      const expected: string[] = [];
      const visit = (id: string) => {
        expected.push(id);
        for (const { to } of neighbors.get(id)!) {
          if (!expected.includes(to)) {
            visit(to);
          }
        }
      };
      visit(start);

      expect(
        generateGraphSteps("dfs", graph, start).at(-1)!.output,
        `from ${start} in ${describeGraph(graph)}`,
      ).toEqual(expected);
    });
  });

  test("Dijkstra finds the shortest distances, and paths that add up to them", () => {
    repeat(100, () => {
      const graph = randomGraph(directed);
      const start = oneOf(graph.nodes).id;
      const neighbors = neighborsOf(graph);
      const { nodeBadges, output } = generateGraphSteps("dijkstra", graph, start).at(-1)!;
      const context = `from ${start} in ${describeGraph(graph)}`;

      for (const [id, distance] of distancesFrom(graph, start)) {
        const badge = distance === Infinity ? "∞" : String(distance);
        expect(nodeBadges[id], `${id} ${context}`).toBe(badge);
      }
      for (const line of output.filter((it) => !it.endsWith("∞"))) {
        const [, end, total, nodes] = /^(\w+) = (\d+) \((.+)\)$/.exec(line)!;
        const path = nodes!.split(" → ");
        const length = path
          .slice(1)
          .reduce(
            (sum, to, index) =>
              sum + neighbors.get(path[index]!)!.find((neighbor) => neighbor.to === to)!.weight,
            0,
          );
        expect([path[0], path.at(-1), length], `${line} ${context}`).toEqual([
          start,
          end,
          Number(total),
        ]);
      }
    });
  });
});

describe("topological sort", () => {
  test("puts every node after the ones that point to it", () => {
    repeat(100, () => {
      const graph = randomGraph(true, true);
      const last = generateGraphSteps("topological-sort", graph, "A").at(-1)!;
      const position = new Map(last.output.map((id, index) => [id, index]));

      expect(last.isComplete).toBe(true);
      expect(position.size).toBe(graph.nodes.length);
      for (const { from, to } of graph.edges) {
        expect(position.get(from), describeGraph(graph)).toBeLessThan(position.get(to)!);
      }
    });
  });

  test("notices that there is a cycle", () => {
    const graph = createRandomGraph(5, { directed: true, weighted: false, acyclic: true });
    const { from, to } = graph.edges[0]!;
    const withCycle = {
      ...graph,
      edges: [...graph.edges, { id: `${to}-${from}`, from: to, to: from, weight: 1 }],
    };
    expect(generateGraphSteps("topological-sort", withCycle, "A").at(-1)!.isError).toBe(true);
  });
});

test.each(["kruskal", "prim"] as const)("%s finds a minimum spanning tree", (algorithm) => {
  repeat(100, () => {
    const graph = randomGraph(false);
    const last = generateGraphSteps(algorithm, graph, oneOf(graph.nodes).id).at(-1)!;
    const isChosen = (id: string) => last.edgeStates[id] === "tree";
    const tree = { ...graph, edges: graph.edges.filter((edge) => isChosen(edge.id)) };
    const context = describeGraph(graph);

    expect(tree.edges.length, context).toBe(graph.nodes.length - 1);
    expect(reachableFrom(tree, "A").length, context).toBe(graph.nodes.length);
    expect(last.totalWeight).toBe(tree.edges.reduce((sum, edge) => sum + edge.weight, 0));

    // It is the smallest one if no edge left out is lighter than the path that replaces it.
    const neighbors = neighborsOf(tree);
    const heaviestTo = (end: string, from: string, before = ""): number => {
      if (from === end) {
        return 0;
      }
      return Math.min(
        ...neighbors
          .get(from)!
          .filter(({ to }) => to !== before)
          .map(({ to, weight }) => Math.max(weight, heaviestTo(end, to, from))),
        Infinity,
      );
    };
    for (const { id, from, to, weight } of graph.edges.filter((edge) => !isChosen(edge.id))) {
      expect(weight, `${id} in ${context}`).toBeGreaterThanOrEqual(heaviestTo(to, from));
    }
  });
});

describe.each<GraphRepresentation>(["list", "matrix"])("graph kept as a %s", (representation) => {
  const play = (operation: GraphOperationId, graph: Graph, from: string, to: string) =>
    generateGraphOperationSteps(operation, graph, { from, to, weight: 3 }, representation).at(-1)!;

  const expectRowsToMatch = ({ graph, rows }: GraphStructureStep, context: string) => {
    const kept = new Map(rows.map((row) => [row.id, row.neighbors]));
    expect(kept, context).toEqual(neighborsOf(graph));
  };

  test("edges are added, found and removed", () => {
    repeat(100, () => {
      const directed = Math.random() < 0.5;
      const graph = randomGraph(directed);
      const from = oneOf(graph.nodes).id;
      const to = oneOf(graph.nodes.filter((node) => node.id !== from)).id;
      const neighbors = neighborsOf(graph).get(from)!.map((neighbor) => neighbor.to);
      const isThere = neighbors.includes(to);
      const context = `${from} and ${to} in ${describeGraph(graph)}`;

      const added = play("add-edge", graph, from, to);
      expect(added.isError, context).toBe(isThere);
      expect(added.graph.edges.length, context).toBe(graph.edges.length + (isThere ? 0 : 1));
      expectRowsToMatch(added, context);

      const removed = play("remove-edge", graph, from, to);
      expect(removed.isError, context).toBe(!isThere);
      expect(removed.graph.edges.length, context).toBe(graph.edges.length - (isThere ? 1 : 0));
      expectRowsToMatch(removed, context);

      const isMarked = Object.values(play("has-edge", graph, from, to).edgeStates).includes("tree");
      expect(isMarked, context).toBe(isThere);
      if (neighbors.length > 0) {
        expect(play("neighbors", graph, from, to).result, context).toBe(neighbors.join(", "));
      }
    });
  });

  test("nodes are added on their own and removed with their edges", () => {
    repeat(100, () => {
      const graph = randomGraph(Math.random() < 0.5);
      const { id } = oneOf(graph.nodes);
      const context = `${id} in ${describeGraph(graph)}`;

      const added = play("add-node", graph, id, id);
      expect(added.graph.nodes.length, context).toBe(graph.nodes.length + 1);
      expect(added.graph.edges, context).toEqual(graph.edges);
      expectRowsToMatch(added, context);

      const removed = play("remove-node", graph, id, id);
      expect(removed.graph.nodes.map((node) => node.id), context).not.toContain(id);
      expect(removed.graph.edges, context).toEqual(
        graph.edges.filter((edge) => edge.from !== id && edge.to !== id),
      );
      expectRowsToMatch(removed, context);
    });
  });
});
