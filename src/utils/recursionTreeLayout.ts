import type { RecursionTreeLink, RecursionTreeNode } from "../types/recursionTree";

export interface RecursionLayoutNode {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
}

export interface RecursionTreeLayout {
  nodes: Map<string, RecursionLayoutNode>;
  width: number;
  height: number;
}

export const CELL_WIDTH = 40;
export const CELL_GAP = 6;
export const NODE_HORIZONTAL_PADDING = 16;
export const HORIZONTAL_GAP = 32;

const ROW_HEIGHT = 112;
const LEVEL_GAP = 32;
/** Hard shadow of each box, down and to the right. */
export const NODE_SHADOW_OFFSET = 4;
export const NODE_LABEL_HEIGHT = 20;
export const NODE_CELL_HEIGHT = 36;
export const NODE_VERTICAL_PADDING = 16;
export const NODE_BOX_HEIGHT =
  NODE_LABEL_HEIGHT + NODE_CELL_HEIGHT + NODE_VERTICAL_PADDING;

export function nodeBoxWidth(valuesLength: number): number {
  if (valuesLength <= 0) {
    return CELL_WIDTH + NODE_HORIZONTAL_PADDING;
  }

  return (
    valuesLength * CELL_WIDTH +
    (valuesLength - 1) * CELL_GAP +
    NODE_HORIZONTAL_PADDING
  );
}

export function layoutRecursionTree(
  nodes: RecursionTreeNode[],
  links: RecursionTreeLink[],
): RecursionTreeLayout {
  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  const childrenByParent = new Map<string, string[]>();

  for (const link of links) {
    const siblings = childrenByParent.get(link.fromId) ?? [];
    siblings.push(link.toId);
    childrenByParent.set(link.fromId, siblings);
  }

  for (const siblings of childrenByParent.values()) {
    siblings.sort((left, right) => {
      const leftNode = nodeById.get(left);
      const rightNode = nodeById.get(right);
      return (leftNode?.low ?? 0) - (rightNode?.low ?? 0);
    });
  }

  const positions = new Map<string, RecursionLayoutNode>();

  const measureSubtreeWidth = (id: string): number => {
    const node = nodeById.get(id);
    if (!node) {
      return 0;
    }

    const boxWidth = nodeBoxWidth(node.values.length);
    const children = childrenByParent.get(id) ?? [];

    if (children.length === 0) {
      return boxWidth;
    }

    const childrenSpan =
      children.reduce(
        (sum, childId) => sum + measureSubtreeWidth(childId),
        0,
      ) +
      HORIZONTAL_GAP * (children.length - 1);

    return Math.max(boxWidth, childrenSpan);
  };

  const placeNode = (id: string, depth: number, leftX: number): number => {
    const node = nodeById.get(id);
    if (!node) {
      return leftX;
    }

    const subtreeWidth = measureSubtreeWidth(id);
    const boxWidth = nodeBoxWidth(node.values.length);
    const x = leftX + (subtreeWidth - boxWidth) / 2;
    const y = depth * (ROW_HEIGHT + LEVEL_GAP);
    const centerX = x + boxWidth / 2;
    const centerY = y + NODE_BOX_HEIGHT / 2;

    positions.set(id, {
      id,
      x,
      y,
      width: boxWidth,
      height: NODE_BOX_HEIGHT,
      centerX,
      centerY,
    });

    const children = childrenByParent.get(id) ?? [];
    let cursor = leftX;

    for (const childId of children) {
      const childSubtreeWidth = measureSubtreeWidth(childId);
      placeNode(childId, depth + 1, cursor);
      cursor += childSubtreeWidth + HORIZONTAL_GAP;
    }

    return leftX + subtreeWidth;
  };

  const roots = nodes
    .filter((node) => !links.some((link) => link.toId === node.id))
    .sort((a, b) => a.low - b.low);

  if (roots.length === 0 && nodes.length > 0) {
    placeNode(nodes[0]!.id, 0, 0);
  } else {
    let cursor = 0;
    for (const root of roots) {
      const width = measureSubtreeWidth(root.id);
      placeNode(root.id, 0, cursor);
      cursor += width + HORIZONTAL_GAP;
    }
  }

  let maxX = 0;
  let maxY = 0;

  for (const layoutNode of positions.values()) {
    maxX = Math.max(maxX, layoutNode.x + layoutNode.width);
    maxY = Math.max(maxY, layoutNode.y + layoutNode.height);
  }

  return {
    nodes: positions,
    width: maxX + NODE_SHADOW_OFFSET,
    height: maxY + NODE_SHADOW_OFFSET,
  };
}

const ARROW_INSET = 7;
const START_INSET = 2;

/** Arrow from the bottom of a call to the top of the one it makes. */
export function recursionLinkPoints(from: RecursionLayoutNode, to: RecursionLayoutNode) {
  const startX = from.centerX;
  const startY = from.y + from.height;
  const dx = to.centerX - startX;
  const dy = to.y - startY;
  const length = Math.hypot(dx, dy) || 1;

  return {
    x1: startX + (dx / length) * START_INSET,
    y1: startY + (dy / length) * START_INSET,
    x2: to.centerX - (dx / length) * ARROW_INSET,
    y2: to.y - (dy / length) * ARROW_INSET,
  };
}
