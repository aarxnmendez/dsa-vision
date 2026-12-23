import { useLayoutEffect, useRef } from "react";
import type { TreeFrame, TreeFrameNode } from "../types/tree";
import {
  canAnimate,
  carryTo,
  dropIn,
  pop,
  shake,
  vanish,
} from "../utils/pieceMotion";
import { treeSlotPoint, type Point } from "../utils/treeGeometry";

interface Segment {
  from: Point;
  to: Point;
}

interface Snapshot {
  frame: TreeFrame;
  sceneKey: string;
}

/** How far two nodes that trade places step aside, so they go round each other. */
const SWAP_BOW = 27;

const easeInOut = (share: number) =>
  share < 0.5 ? 4 * share ** 3 : 1 - (-2 * share + 2) ** 3 / 2;

const between = (from: Point, to: Point, share: number): Point => ({
  x: from.x + (to.x - from.x) * share,
  y: from.y + (to.y - from.y) * share,
});

const isSamePoint = (a: Point, b: Point) =>
  Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) < 0.5;

const translate = ({ x, y }: Point) => `translate(${x} ${y})`;

function drawSegment(element: SVGGElement, { from, to }: Segment): void {
  for (const line of element.querySelectorAll("line")) {
    line.setAttribute("x1", String(from.x));
    line.setAttribute("y1", String(from.y));
    line.setAttribute("x2", String(to.x));
    line.setAttribute("y2", String(to.y));
  }
}

/**
 * Moves the nodes of a tree to their new places, with their edges attached all the way.
 * Both are drawn at their final place by React; this takes them back to where they were
 * and walks them there. A new node falls in, one that is gone fades out, and a value
 * copied from another node flies from it.
 */
export function useTreeMotion(
  frame: TreeFrame,
  sceneKey: string,
  durationMs: number,
) {
  const svgRef = useRef<SVGSVGElement>(null);
  const slots = useRef(new Map<string, SVGGElement>());
  const pieces = useRef(new Map<string, SVGGElement>());
  const values = useRef(new Map<string, SVGTextElement>());
  const edges = useRef(new Map<string, SVGGElement>());
  /** Pieces React has let go of in this render; the ones that are gone draw their way out. */
  const departed = useRef(new Map<string, SVGGElement>());
  /** Where everything is right now, halfway through a movement included. */
  const shownNodes = useRef(new Map<string, Point>());
  const shownEdges = useRef(new Map<string, Segment>());
  const previous = useRef<Snapshot | null>(null);

  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = { frame, sceneKey };
    const gone = departed.current;
    departed.current = new Map();

    const nodeGoals = new Map(frame.nodes.map((node) => [node.id, treeSlotPoint(node)]));
    const edgeGoals = new Map(
      frame.edges.map((edge) => [edge.id, { from: treeSlotPoint(edge.from), to: treeSlotPoint(edge.to) }]),
    );
    const nodeStarts = shownNodes.current;
    const edgeStarts = shownEdges.current;
    const isNewScene = !before || before.sceneKey !== sceneKey;

    const settle = () => {
      nodeGoals.forEach((point, id) => slots.current.get(id)?.setAttribute("transform", translate(point)));
      edgeGoals.forEach((segment, id) => {
        const element = edges.current.get(id);
        if (element) {
          drawSegment(element, segment);
        }
      });
      shownNodes.current = nodeGoals;
      shownEdges.current = edgeGoals;
    };

    if (isNewScene || before.frame === frame || !canAnimate()) {
      settle();
      return;
    }

    const lastById = new Map(before.frame.nodes.map((node) => [node.id, node]));
    for (const node of frame.nodes) {
      playPiece(node, lastById.get(node.id), before.frame);
    }
    lastById.forEach((node, id) => {
      const element = gone.get(id);
      const from = nodeStarts.get(id);
      if (!nodeGoals.has(id) && element && from && svgRef.current && !node.isToken) {
        const isReplaced = [...nodeGoals.values()].some((goal) => isSamePoint(goal, from));
        vanish(element, svgRef.current, from, isReplaced ? "up" : "down", durationMs);
      }
    });

    /** A node whose place is taken by the one that was in its new place. */
    const isSwap = (id: string, from: Point, to: Point) =>
      [...nodeGoals].some(([other, goal]) => {
        const start = nodeStarts.get(other);
        return other !== id && start && isSamePoint(goal, from) && isSamePoint(start, to);
      });
    const nodeMoves = [...nodeGoals].map(([id, to]) => {
      const from = nodeStarts.get(id) ?? to;
      const length = Math.hypot(to.x - from.x, to.y - from.y);
      const bow = length > 1 && isSwap(id, from, to) ? SWAP_BOW : 0;
      // Perpendicular to the way, so each one passes on its own side.
      const aside = { x: (-(to.y - from.y) / (length || 1)) * bow, y: ((to.x - from.x) / (length || 1)) * bow };
      return { id, from, to, aside };
    });
    const lastParents = new Map(before.frame.edges.map((edge) => [edge.id, edge.parentId]));

    const draw = (progress: number) => {
      const share = easeInOut(progress);
      const side = Math.sin(Math.PI * share);
      const nodesNow = new Map<string, Point>();
      for (const { id, from, to, aside } of nodeMoves) {
        const point = between(from, to, share);
        point.x += aside.x * side;
        point.y += aside.y * side;
        nodesNow.set(id, point);
        slots.current.get(id)?.setAttribute("transform", translate(point));
      }
      // An edge follows the nodes it joins. One that changes parent slides between the two.
      const edgesNow = new Map<string, Segment>();
      for (const { id, parentId } of frame.edges) {
        const goal = edgeGoals.get(id)!;
        const lastParent = lastParents.get(id);
        const from = nodesNow.get(parentId) ?? goal.from;
        const lastFrom =
          lastParent === undefined || lastParent === parentId
            ? from
            : (nodesNow.get(lastParent) ?? edgeStarts.get(id)?.from ?? from);
        const segment = {
          from: between(lastFrom, from, share),
          to: nodesNow.get(id) ?? goal.to,
        };
        edgesNow.set(id, segment);
        const element = edges.current.get(id);
        if (element) {
          drawSegment(element, segment);
        }
      }
      shownNodes.current = nodesNow;
      shownEdges.current = edgesNow;
    };

    let request = 0;
    const startedAt = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - startedAt) / durationMs, 0), 1);
      draw(progress);
      if (progress < 1) {
        request = requestAnimationFrame(tick);
      }
    };
    draw(0);
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);

    function playPiece(node: TreeFrameNode, last: TreeFrameNode | undefined, lastFrame: TreeFrame) {
      const piece = pieces.current.get(node.id);
      if (!piece) {
        return;
      }
      if (!last) {
        dropIn(piece, durationMs, 40);
        return;
      }
      if (last.value !== node.value) {
        const source = lastFrame.nodes.find(
          (other) => other.id !== node.id && other.value === node.value,
        );
        const copied = source && pieces.current.get(source.id);
        const from = source && nodeStarts.get(source.id);
        const to = nodeGoals.get(node.id);
        const text = values.current.get(node.id);
        if (copied && from && to && text && svgRef.current) {
          carryTo(copied, svgRef.current, from, to, text, durationMs);
        }
      } else if (last.tone !== node.tone && node.tone === "pivot") {
        shake(piece, durationMs);
      } else if (last.tone !== node.tone && node.tone !== "idle" && !node.isToken) {
        pop(piece, durationMs);
      }
    }
  }, [frame, sceneKey, durationMs]);

  const register =
    <Element extends SVGElement>(map: { current: Map<string, Element> }, id: string) =>
    (element: Element | null) => {
      if (element) {
        map.current.set(id, element);
      } else {
        map.current.delete(id);
      }
    };

  return {
    svgRef,
    slotRef: (id: string) => register(slots, id),
    valueRef: (id: string) => register(values, id),
    edgeRef: (id: string) => register(edges, id),
    pieceRef: (id: string) => (element: SVGGElement | null) => {
      const last = pieces.current.get(id);
      if (!element && last) {
        departed.current.set(id, last);
      }
      register(pieces, id)(element);
    },
  };
}
