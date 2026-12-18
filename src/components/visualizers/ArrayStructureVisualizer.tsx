import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { useFollowActive } from "../../hooks/useFollowActive";
import { useStepMotion } from "../../hooks/useStepMotion";
import { celebrate, dropIn, flyFrom, motionMs, pop, shake } from "../../utils/pieceMotion";
import type { ArrayStructureCellState } from "../../types/arrayStructure";
import type { ArrayPointer } from "../../types/visualizer";
import {
  ARRAY_INDEX_LABEL_CLASS,
  ARRAY_STRUCTURE_CELL_APPEARANCE,
  ARRAY_STRUCTURE_POINTER_CELL_APPEARANCE,
  STRUCTURE_FRAME_CLASS,
  STRUCTURE_TITLE_CLASS,
} from "../../constants/visualizerTokens";
import { ChevronIcon } from "../ui/ChevronIcon";

interface ArrayStructureVisualizerProps {
  cells: ArrayStructureCellState[];
  capacity: number;
  pointers: ArrayPointer[];
  stepTransitionMs?: number;
}

/** `i` reads a cell and `j` moves one; no other pointer appears in these operations. */
const isMovePointer = (pointer: ArrayPointer) => pointer.id === "j";

function cellAppearance(
  { highlight }: ArrayStructureCellState,
  pointer: ArrayPointer | undefined,
): string {
  const isPlain = highlight === "default" || highlight === "vacant";
  return pointer && isPlain
    ? ARRAY_STRUCTURE_POINTER_CELL_APPEARANCE[isMovePointer(pointer) ? "shift" : "active"]
    : ARRAY_STRUCTURE_CELL_APPEARANCE[highlight];
}

function PointerLabel({ pointer }: { pointer: ArrayPointer }) {
  return (
    <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-0.5 flex -translate-x-1/2 flex-col items-center">
      <span
        className={[
          "whitespace-nowrap rounded-lg border-2 border-edge px-1.5 text-xs font-extrabold leading-5 text-state-ink",
          isMovePointer(pointer) ? "bg-state-compare" : "bg-state-current",
        ].join(" ")}
      >
        {pointer.id}
      </span>
      <ChevronIcon direction="left" className="size-4 -rotate-90 text-on-surface" />
    </div>
  );
}

interface CellMotionState {
  value: number | null;
  highlight: ArrayStructureCellState["highlight"];
  pointer: ArrayPointer["id"] | null;
}

const cellSignature = ({ value, highlight, pointer }: CellMotionState) =>
  `${value}|${highlight}|${pointer}`;

export function ArrayStructureVisualizer({
  cells,
  capacity,
  pointers,
  stepTransitionMs = 200,
}: ArrayStructureVisualizerProps) {
  const { t } = useTranslation("structures");
  const displayCells: ArrayStructureCellState[] = [
    ...cells,
    ...Array.from({ length: Math.max(capacity - cells.length, 0) }, () => ({
      value: null,
      highlight: "vacant" as const,
    })),
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndex = pointers[0]?.index;
  useFollowActive(containerRef, activeIndex);

  const cellStates = new Map<string, CellMotionState>(
    displayCells.map((cell, index) => [
      String(index),
      {
        value: cell.value,
        highlight: cell.highlight,
        pointer: pointers.find((pointer) => pointer.index === index)?.id ?? null,
      },
    ]),
  );
  const sourceIndex = displayCells.findIndex((cell) => cell.highlight === "shift-source");
  const cellRef = useStepMotion(cellStates, cellSignature, (element, cell, previous) => {
    const duration = motionMs(stepTransitionMs);
    const valueChanged = previous !== undefined && previous.value !== cell.value;
    if (cell.highlight === "shift-target" && valueChanged) {
      const source = containerRef.current?.querySelector(`[data-cell="${sourceIndex}"]`);
      if (source) {
        flyFrom(element, source.getBoundingClientRect(), duration);
      }
    } else if (cell.highlight === "inserted" && valueChanged) {
      dropIn(element, duration);
    } else if (cell.highlight === "deleted" && previous?.highlight !== "deleted") {
      shake(element, duration);
    } else if (cell.highlight === "found" && previous?.highlight !== "found") {
      celebrate(element, duration);
    } else if (
      (cell.highlight === "accessed" || cell.highlight === "comparing" || cell.pointer) &&
      (previous?.highlight !== cell.highlight || previous.pointer !== cell.pointer)
    ) {
      pop(element, duration);
    }
  });

  return (
    <div ref={containerRef} className="flex w-full min-w-0 flex-col items-center">
      <div className={`${STRUCTURE_FRAME_CLASS} max-w-4xl px-2 py-4 max-sm:py-2.5 sm:px-6 short:px-2 short:py-1`}>
        <p className={STRUCTURE_TITLE_CLASS}>
          {t("visualizer.array.memoryTitle", { count: capacity })}
        </p>

        {/* Every row keeps room over it for a pointer. */}
        <div className="flex flex-wrap justify-center gap-x-2 sm:gap-x-3 md:gap-x-4 short:gap-x-2">
          {displayCells.map((cell, index) => {
            const pointer = pointers.find((candidate) => candidate.index === index);

            return (
              <div
                key={index}
                data-active={index === activeIndex || undefined}
                className="flex shrink-0 scroll-my-3 flex-col items-center pt-11 short:pt-10"
              >
                <div className="relative">
                  {pointer && <PointerLabel pointer={pointer} />}
                  <div
                    ref={cellRef(String(index))}
                    data-cell={index}
                    className={cellAppearance(cell, pointer)}
                    style={{ transitionDuration: `${stepTransitionMs}ms` }}
                  >
                    <span className="text-sm font-black tabular-nums sm:text-base">
                      {cell.value ?? "·"}
                    </span>
                  </div>
                </div>
                <span className={ARRAY_INDEX_LABEL_CLASS}>[{index}]</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
