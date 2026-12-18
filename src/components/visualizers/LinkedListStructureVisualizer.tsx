import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type {
  LinkedListConnection,
  LinkedListConnectionState,
  LinkedListNodeHighlight,
  LinkedListNodeState,
  LinkedListPointer,
  LinkedListType,
} from "../../types/linkedListStructure";
import {
  LINKED_LIST_CONNECTION_STYLES,
  LINKED_LIST_NODE_APPEARANCE,
  STRUCTURE_FRAME_CLASS,
  STRUCTURE_TITLE_CLASS,
} from "../../constants/visualizerTokens";
import { useFollowActive } from "../../hooks/useFollowActive";
import { useStepMotion } from "../../hooks/useStepMotion";
import { celebrate, dropIn, leave, motionMs, pop, shake } from "../../utils/pieceMotion";
import {
  layoutLinkedList,
  linkedListLinkPath,
  LINK_ARROW_LENGTH,
  type LinkedListLayout,
  type NodePosition,
} from "../../utils/linkedListLayout";

interface LinkedListStructureVisualizerProps {
  listType: LinkedListType;
  nodes: LinkedListNodeState[];
  connections: LinkedListConnection[];
  pointers: LinkedListPointer[];
  stepTransitionMs?: number;
}

const ARROW_HALF_WIDTH = 5.5;
const TITLE_KEYS = {
  singly: "visualizer.linkedList.singlyTitle",
  doubly: "visualizer.linkedList.doublyTitle",
  circular: "visualizer.linkedList.circularTitle",
} as const;

function PointerPort({
  label,
  isNull,
  isDense,
}: {
  label: "next" | "prev";
  isNull: boolean;
  isDense: boolean;
}) {
  const { t } = useTranslation("structures");
  const text = isNull
    ? "visualizer.linkedList.portNull"
    : label === "prev"
      ? "visualizer.linkedList.portPrev"
      : "visualizer.linkedList.portNext";

  return (
    <span
      className={[
        "flex shrink-0 items-center justify-center border-edge bg-black/5 font-mono font-bold leading-none",
        isDense ? "w-6 text-[8px]" : "w-8 text-[10px]",
        label === "prev" ? "border-r-2" : "border-l-2",
        isNull ? "italic" : "",
      ].join(" ")}
    >
      {t(text)}
    </span>
  );
}

function LinkedListNode({
  node,
  hasPrev,
  pointerNames,
  position,
  layout,
  isActive,
  stepTransitionMs,
  motionRef,
}: {
  node: LinkedListNodeState;
  hasPrev: boolean;
  pointerNames: string[];
  position: NodePosition;
  layout: LinkedListLayout;
  isActive: boolean;
  stepTransitionMs: number;
  motionRef: (element: HTMLElement | null) => (() => void) | undefined;
}) {
  const { t } = useTranslation("structures");
  const { nodeWidth, nodeHeight, isDense } = layout;
  const role = node.showNewLabel
    ? t("visualizer.linkedList.nodeNew")
    : node.isHead
      ? t("visualizer.linkedList.nodeHead")
      : node.isTail
        ? t("visualizer.linkedList.nodeTail")
        : null;

  return (
    <div
      ref={motionRef}
      data-active={isActive || undefined}
      className="absolute scroll-my-8 transition-all"
      style={{
        left: position.x,
        top: position.y,
        width: nodeWidth,
        height: nodeHeight,
        transitionDuration: `${stepTransitionMs}ms`,
      }}
    >
      <div className="absolute inset-x-0 bottom-full mb-1.5 flex items-center justify-center gap-1 whitespace-nowrap text-[11px] font-extrabold leading-4">
        {role && <span className="text-on-surface-variant">{role}</span>}
        {pointerNames.map((name) => (
          <span
            key={name}
            className="rounded-md bg-inverse-surface px-1.5 font-mono text-inverse-on-surface"
          >
            {name}
          </span>
        ))}
      </div>
      <div
        className={`${LINKED_LIST_NODE_APPEARANCE[node.highlightState]} h-full overflow-hidden`}
        style={{ transitionDuration: `${stepTransitionMs}ms` }}
      >
        {hasPrev && <PointerPort label="prev" isNull={node.prevIsNull ?? true} isDense={isDense} />}
        <span
          className={`flex min-w-0 flex-1 items-center justify-center font-black tabular-nums ${isDense ? "text-sm" : "text-base"}`}
        >
          {node.value}
        </span>
        <PointerPort label="next" isNull={node.nextIsNull ?? true} isDense={isDense} />
      </div>
    </div>
  );
}

const highlightOf = (highlight: LinkedListNodeHighlight) => highlight;

export function LinkedListStructureVisualizer({
  listType,
  nodes,
  connections,
  pointers,
  stepTransitionMs = 200,
}: LinkedListStructureVisualizerProps) {
  const { t } = useTranslation("structures");
  const markerPrefix = `list-arrow-${useId().replace(/:/g, "")}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // Measured before the first paint: the height depends on how many nodes fit in a row.
  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return;
    }

    const measure = () => setContainerWidth(element.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const layout = useMemo(
    () => layoutLinkedList(nodes.map((node) => node.id), listType, containerWidth),
    [containerWidth, listType, nodes],
  );
  const activeId = nodes.findLast((node) => node.highlightState !== "default")?.id;

  useFollowActive(containerRef, activeId);

  /*
   * A created node drops into place, a visited one hops, and a deleted one shakes and then
   * falls out of the list.
   */
  const nodeRef = useStepMotion(
    new Map(nodes.map((node) => [node.id, node.highlightState])),
    highlightOf,
    (element, highlight, previous) => {
      const duration = motionMs(stepTransitionMs);
      if (previous === undefined || highlight === "creating") {
        dropIn(element, duration, 40);
      } else if (highlight === "found") {
        celebrate(element, duration);
      } else if (highlight === "deleted") {
        shake(element, duration);
      } else if (highlight === "active" || highlight === "accessed" || highlight === "inserted") {
        pop(element, duration);
      }
    },
    ({ element, rect }) => {
      leave(element, rect, { y: 70, rotate: 12, scale: 0.7 }, motionMs(stepTransitionMs));
    },
  );

  const headId = nodes.find((node) => node.isHead)?.id;
  const tailId = nodes.find((node) => node.isTail)?.id;

  const closesCircle = ({ label, sourceId, targetId, state }: LinkedListConnection) =>
    listType === "circular" &&
    label === "next" &&
    (sourceId === targetId ||
      (targetId === headId && (sourceId === tailId || state === "active")));

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-3">
      <div className={`${STRUCTURE_FRAME_CLASS} max-w-5xl px-2 py-4 sm:px-4 short:py-1`}>
        <p className={STRUCTURE_TITLE_CLASS}>{t(TITLE_KEYS[listType])}</p>

        <div ref={containerRef} className="relative w-full" style={{ height: layout.height }}>
          {containerWidth > 0 && (
            <>
              <svg
                className="pointer-events-none absolute inset-0 size-full"
                aria-hidden="true"
              >
                <defs>
                  {(
                    Object.keys(LINKED_LIST_CONNECTION_STYLES) as LinkedListConnectionState[]
                  ).map((state) => (
                    <marker
                      key={state}
                      id={`${markerPrefix}-${state}`}
                      markerWidth={LINK_ARROW_LENGTH}
                      markerHeight={ARROW_HALF_WIDTH * 2}
                      refX={1}
                      refY={ARROW_HALF_WIDTH}
                      orient="auto"
                      markerUnits="userSpaceOnUse"
                    >
                      <path
                        d={`M0,0 L${LINK_ARROW_LENGTH},${ARROW_HALF_WIDTH} L0,${ARROW_HALF_WIDTH * 2} Z`}
                        fill={LINKED_LIST_CONNECTION_STYLES[state].stroke}
                      />
                    </marker>
                  ))}
                </defs>

                {connections.map((connection) => {
                  const from = layout.positions.get(connection.sourceId);
                  const to = layout.positions.get(connection.targetId);
                  if (!from || !to) {
                    return null;
                  }

                  return (
                    <path
                      key={connection.id}
                      d={linkedListLinkPath(layout, from, to, connection.label, {
                        closesCircle: closesCircle(connection),
                        isPaired: listType === "doubly",
                      })}
                      fill="none"
                      {...LINKED_LIST_CONNECTION_STYLES[connection.state]}
                      strokeLinejoin="round"
                      markerEnd={`url(#${markerPrefix}-${connection.state})`}
                    />
                  );
                })}
              </svg>

              {nodes.map((node) => {
                const position = layout.positions.get(node.id);
                return (
                  position && (
                    <LinkedListNode
                      key={node.id}
                      node={node}
                      hasPrev={listType === "doubly"}
                      pointerNames={pointers
                        .filter(({ id, nodeId }) => nodeId === node.id && id !== "head" && id !== "tail")
                        .map(({ id }) => id)}
                      position={position}
                      layout={layout}
                isActive={node.id === activeId}
                      stepTransitionMs={stepTransitionMs}
                      motionRef={nodeRef(node.id)}
                    />
                  )
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
