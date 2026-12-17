import type {
  LinkedListConnection,
  LinkedListType,
} from "../types/linkedListStructure";

/** Length of the arrowhead drawn after the end of each path. */
export const LINK_ARROW_LENGTH = 10;

/** Room over a row for the names of the pointers. */
const ROW_TOP = 28;
/** Lists that need more rows than this are drawn with smaller nodes. */
const MAX_ROOMY_ROWS = 3;
const COMPACT_WIDTH = 480;
const BOTTOM_ROOM = 30;
const CIRCULAR_BOTTOM_ROOM = 40;
/** Free lane at each side for the links that change row or close the circle. */
const SIDE_LANE = 24;
const CIRCULAR_SIDE_LANE = 40;
const CORNER_RADIUS = 10;
const ELBOW = 14;
/** Doubly linked lists draw each pair of links as two parallel lanes. */
const PAIR_OFFSET = 9;
const PAIR_INNER_ELBOW = 14;
const PAIR_OUTER_ELBOW = 21;

interface NodeSize {
  nodeWidth: number;
  nodeHeight: number;
  gap: number;
  rowGap: number;
}

const ROOMY: NodeSize = { nodeWidth: 116, nodeHeight: 52, gap: 60, rowGap: 60 };
const COMPACT: NodeSize = { ...ROOMY, nodeWidth: 98, gap: 36 };
const DENSE: NodeSize = { nodeWidth: 72, nodeHeight: 38, gap: 22, rowGap: 50 };
/** A doubly linked node also shows its `prev`. */
const DENSE_DOUBLY: NodeSize = { ...DENSE, nodeWidth: 94 };

interface Point {
  x: number;
  y: number;
}

export interface NodePosition extends Point {
  index: number;
  row: number;
}

export interface LinkedListLayout {
  positions: Map<string, NodePosition>;
  nodeWidth: number;
  nodeHeight: number;
  rowGap: number;
  isDense: boolean;
  height: number;
  left: number;
  bottom: number;
}

/** Places the nodes in rows, read like text. */
export function layoutLinkedList(
  nodeIds: readonly string[],
  listType: LinkedListType,
  containerWidth: number,
): LinkedListLayout {
  const sideLane = listType === "circular" ? CIRCULAR_SIDE_LANE : SIDE_LANE;
  const available = containerWidth - 2 * sideLane;
  const nodesPerRow = ({ nodeWidth, gap }: NodeSize) =>
    Math.max(1, Math.floor((available + gap) / (nodeWidth + gap)));

  const roomy = containerWidth < COMPACT_WIDTH ? COMPACT : ROOMY;
  const isDense = nodeIds.length > MAX_ROOMY_ROWS * nodesPerRow(roomy);
  const size = isDense ? (listType === "doubly" ? DENSE_DOUBLY : DENSE) : roomy;
  const { nodeWidth, nodeHeight, gap, rowGap } = size;
  const perRow = nodesPerRow(size);
  const rowCount = Math.max(1, Math.ceil(nodeIds.length / perRow));
  const columns = Math.max(1, Math.min(perRow, nodeIds.length));
  const width = columns * nodeWidth + (columns - 1) * gap;
  const left = (containerWidth - width) / 2;
  const bottom = ROW_TOP + rowCount * nodeHeight + (rowCount - 1) * rowGap;

  return {
    positions: new Map(
      nodeIds.map((id, index) => {
        const row = Math.floor(index / perRow);
        return [
          id,
          {
            x: left + (index % perRow) * (nodeWidth + gap),
            y: ROW_TOP + row * (nodeHeight + rowGap),
            index,
            row,
          },
        ];
      }),
    ),
    nodeWidth,
    nodeHeight,
    rowGap,
    isDense,
    height: bottom + (listType === "circular" ? CIRCULAR_BOTTOM_ROOM : BOTTOM_ROOM),
    left,
    bottom,
  };
}

function roundedPath(points: Point[]): string {
  return points.reduce((path, current, index) => {
    const previous = points[index - 1];
    const next = points[index + 1];
    if (!previous) {
      return `M ${current.x} ${current.y}`;
    }
    const inLength = Math.hypot(current.x - previous.x, current.y - previous.y);
    const outLength = next ? Math.hypot(next.x - current.x, next.y - current.y) : 0;
    const radius = Math.min(CORNER_RADIUS, inLength / 2, outLength / 2);
    if (!next || radius === 0) {
      return `${path} L ${current.x} ${current.y}`;
    }
    const before = {
      x: current.x - ((current.x - previous.x) / inLength) * radius,
      y: current.y - ((current.y - previous.y) / inLength) * radius,
    };
    const after = {
      x: current.x + ((next.x - current.x) / outLength) * radius,
      y: current.y + ((next.y - current.y) / outLength) * radius,
    };
    return `${path} L ${before.x} ${before.y} Q ${current.x} ${current.y} ${after.x} ${after.y}`;
  }, "");
}

/** Path of a link between the facing sides of two nodes; it stops where its arrow starts. */
export function linkedListLinkPath(
  layout: LinkedListLayout,
  from: NodePosition,
  to: NodePosition,
  label: LinkedListConnection["label"],
  { closesCircle, isPaired }: { closesCircle: boolean; isPaired: boolean },
): string {
  const { nodeWidth, nodeHeight, rowGap, left, bottom } = layout;
  const pairOffset = isPaired ? (label === "next" ? -PAIR_OFFSET : PAIR_OFFSET) : 0;
  const fromY = from.y + nodeHeight / 2 + pairOffset;
  const toY = to.y + nodeHeight / 2 + pairOffset;

  if (closesCircle) {
    const outX = from.x + nodeWidth + ELBOW;
    const laneX = left - CIRCULAR_SIDE_LANE + 6;
    const laneY = bottom + CIRCULAR_BOTTOM_ROOM / 2;
    if (to.x > left) {
      // A node that is not linked yet stands before the head: reach the head from below.
      const centerX = to.x + nodeWidth / 2;
      const underY = to.y + nodeHeight;
      const isLastRow = underY === bottom;
      // Right over the lane that links this row with the next one.
      const underLaneY = underY + rowGap / 2 - 13;
      return roundedPath([
        { x: from.x + nodeWidth, y: fromY },
        { x: outX, y: fromY },
        { x: outX, y: laneY },
        ...(isLastRow
          ? []
          : [
              { x: laneX, y: laneY },
              { x: laneX, y: underLaneY },
            ]),
        { x: centerX, y: isLastRow ? laneY : underLaneY },
        { x: centerX, y: underY + LINK_ARROW_LENGTH },
      ]);
    }
    return roundedPath([
      { x: from.x + nodeWidth, y: fromY },
      { x: outX, y: fromY },
      { x: outX, y: laneY },
      { x: laneX, y: laneY },
      { x: laneX, y: toY },
      { x: to.x - LINK_ARROW_LENGTH, y: toY },
    ]);
  }

  const goesForward = to.index > from.index;
  const side = goesForward ? 1 : -1;
  const start = { x: goesForward ? from.x + nodeWidth : from.x, y: fromY };
  const edgeX = goesForward ? to.x : to.x + nodeWidth;
  const end = { x: edgeX - side * LINK_ARROW_LENGTH, y: toY };

  if (from.row === to.row && Math.abs(to.index - from.index) === 1) {
    return roundedPath([start, end]);
  }

  // Around the nodes in between, or through the space between two rows. In a pair, `next`
  // uses the lane further down, so the two links never cross.
  const laneY =
    from.row === to.row
      ? from.y + nodeHeight + (isPaired && label === "next" ? 24 : 14)
      : Math.max(from.y, to.y) - rowGap / 2 - (isPaired ? 10 : 6) - pairOffset;
  const elbowAt = (node: NodePosition, unpaired: number) => {
    if (!isPaired) {
      return unpaired;
    }
    const isLaneBelow = laneY > node.y;
    return isLaneBelow === (label === "next") ? PAIR_OUTER_ELBOW : PAIR_INNER_ELBOW;
  };
  const outX = start.x + side * elbowAt(from, ELBOW);
  const inX = edgeX - side * elbowAt(to, ELBOW + LINK_ARROW_LENGTH - 4);
  return roundedPath([
    start,
    { x: outX, y: start.y },
    { x: outX, y: laneY },
    { x: inX, y: laneY },
    { x: inX, y: end.y },
    end,
  ]);
}
