import { useId } from "react";
import {
  RECURSION_FRAME_STYLE,
  recursionCellPaint,
} from "../../constants/recursionTreeStyles";
import type { RecursionTreeLink, RecursionTreeNode } from "../../types/recursionTree";
import {
  CELL_GAP,
  CELL_WIDTH,
  NODE_BOX_HEIGHT,
  NODE_CELL_HEIGHT,
  NODE_HORIZONTAL_PADDING,
  NODE_LABEL_HEIGHT,
  NODE_SHADOW_OFFSET,
  NODE_VERTICAL_PADDING,
  recursionLinkPoints,
  type RecursionTreeLayout,
} from "../../utils/recursionTreeLayout";

interface RecursionTreeVisualizerProps {
  nodes: RecursionTreeNode[];
  links: RecursionTreeLink[];
  layout: RecursionTreeLayout;
}

const FONT_FAMILY = "var(--font-body-md, 'Nunito Sans', sans-serif)";
const CELL_RADIUS = 7;
const NODE_RADIUS = 12;
const LABEL_BASELINE = NODE_VERTICAL_PADDING / 2 + 11;
const CELLS_TOP = NODE_VERTICAL_PADDING / 2 + NODE_LABEL_HEIGHT + 2;

/** Calls of a divide-and-conquer sort as a tree: each box is the slice one call handles. */
export function RecursionTreeVisualizer({
  nodes,
  links,
  layout,
}: RecursionTreeVisualizerProps) {
  const arrowId = `recursion-arrow-${useId().replace(/:/g, "")}`;

  return (
    <svg
      className="infinite-canvas-vector-content block"
      width={layout.width}
      height={layout.height}
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      aria-hidden="true"
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="12"
          markerHeight="12"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-outline)" />
        </marker>
      </defs>

      {links.map((link) => {
        const from = layout.nodes.get(link.fromId);
        const to = layout.nodes.get(link.toId);
        return (
          from &&
          to && (
            <line
              key={`${link.fromId}-${link.toId}`}
              {...recursionLinkPoints(from, to)}
              stroke="var(--color-outline)"
              strokeWidth={2.5}
              markerEnd={`url(#${arrowId})`}
            />
          )
        );
      })}

      {nodes.map((node) => {
        const position = layout.nodes.get(node.id);
        if (!position) {
          return null;
        }
        const frame = RECURSION_FRAME_STYLE[node.nodeHighlight];

        return (
          <g key={node.id} transform={`translate(${position.x} ${position.y})`}>
            <rect
              x={NODE_SHADOW_OFFSET}
              y={NODE_SHADOW_OFFSET}
              width={position.width}
              height={NODE_BOX_HEIGHT}
              rx={NODE_RADIUS}
              fill="var(--color-edge-shadow)"
            />
            <rect
              width={position.width}
              height={NODE_BOX_HEIGHT}
              rx={NODE_RADIUS}
              fill="var(--color-surface-container-lowest)"
              stroke={frame.stroke}
              strokeWidth={frame.strokeWidth}
            />
            <text
              x={NODE_HORIZONTAL_PADDING / 2}
              y={LABEL_BASELINE}
              fill="var(--color-on-surface-variant)"
              fontSize={11}
              fontWeight={700}
              fontFamily={FONT_FAMILY}
            >
              [{node.low}..{node.high}]
            </text>
            {node.values.map((value, index) => {
              const paint = recursionCellPaint(node.cellHighlights[index] ?? "default");
              const x = NODE_HORIZONTAL_PADDING / 2 + index * (CELL_WIDTH + CELL_GAP);
              return (
                <g key={index}>
                  <rect
                    x={x}
                    y={CELLS_TOP}
                    width={CELL_WIDTH}
                    height={NODE_CELL_HEIGHT}
                    rx={CELL_RADIUS}
                    fill={paint.fill}
                    stroke="var(--color-edge)"
                    strokeWidth={2}
                  />
                  <text
                    x={x + CELL_WIDTH / 2}
                    y={CELLS_TOP + NODE_CELL_HEIGHT / 2}
                    dy="0.35em"
                    textAnchor="middle"
                    fill={paint.text}
                    fontSize={15}
                    fontWeight={800}
                    fontFamily={FONT_FAMILY}
                  >
                    {value}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
