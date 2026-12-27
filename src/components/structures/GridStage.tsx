import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  PIECE_BASE_CLASS,
  PIECE_STATE_CLASS,
  type PieceState,
} from "../../constants/visualizerTokens";
import type { ElementSize } from "../../hooks/useElementSize";
import { useFollowActive } from "../../hooks/useFollowActive";
import { useStepMotion } from "../../hooks/useStepMotion";
import type { GridFrame, GridHeader, GridLink, GridSlot } from "../../types/techniques";
import { slotKey } from "../../utils/grid";
import { gridLayout, type GridLayout } from "../../utils/gridLayout";
import { dropIn, flyFrom, motionMs, pop } from "../../utils/pieceMotion";
import { MeasuredStage } from "./MeasuredStage";

interface GridStageProps {
  frame: GridFrame;
  active: GridSlot | null;
  rowHeaders: GridHeader[];
  columnHeaders: GridHeader[];
  /** What the names of the rows need, from the narrowest to the widest. */
  rowHeaderWidth: readonly [min: number, max: number];
  /** What the columns stand for, in the corner of the table. */
  corner?: string;
  /** Identifies the data; a new table is drawn without moving the old one. */
  sceneKey: string;
  stepTransitionMs: number;
}

/** A table that is filled cell by cell, with an arrow from each cell that is used. */
export function GridStage({ sceneKey, ...table }: GridStageProps) {
  const { t } = useTranslation("structures");
  const { cells } = table.frame;
  const label = t("visualizer.grid.ariaLabel", {
    rows: cells.length,
    columns: cells[0]?.length ?? 0,
    count: cells.flat().filter(({ value }) => value !== null).length,
  });

  return (
    <MeasuredStage label={label}>
      {(view) => <Grid key={sceneKey} view={view} {...table} />}
    </MeasuredStage>
  );
}

function Grid({
  frame,
  active,
  rowHeaders,
  columnHeaders,
  rowHeaderWidth,
  corner,
  view,
  stepTransitionMs,
}: Omit<GridStageProps, "sceneKey"> & { view: ElementSize }) {
  const { cells, links, rowTones, columnTones } = frame;
  const boardRef = useRef<HTMLDivElement>(null);
  const [rows, columns] = [cells.length, cells[0]?.length ?? 0];
  const layout = useMemo(
    () => gridLayout(view, { rows, columns, rowHeader: rowHeaderWidth }),
    [view, rows, columns, rowHeaderWidth],
  );
  const travelMs = motionMs(stepTransitionMs);
  const activeKey = active ? slotKey(active) : undefined;
  useFollowActive(boardRef, activeKey);

  const filled = cells.flatMap((line, row) =>
    line.flatMap(({ value, tone }, column) =>
      value === null ? [] : [{ key: slotKey({ row, column }), row, column, value, tone }],
    ),
  );
  const cellRef = useStepMotion(
    new Map(filled.map((cell) => [cell.key, cell])),
    ({ value, tone }) => `${value}-${tone}`,
    (element, cell, last) => {
      if (last) {
        if (cell.tone !== "idle" && cell.key === activeKey) {
          pop(element, travelMs);
        }
        return;
      }
      // The value comes from the cell it has been taken from.
      const chosen = links.find((link) => link.isChosen && slotKey(link.to) === cell.key);
      const source =
        chosen && boardRef.current?.querySelector(`[data-cell="${slotKey(chosen.from)}"]`);
      if (source) {
        flyFrom(element, source.getBoundingClientRect(), travelMs, 0);
      } else {
        dropIn(element, travelMs, 16);
      }
    },
  );

  const isSmall = layout.cellWidth < 34 || layout.cellHeight < 28;
  const cellStyle = ({ row, column }: GridSlot) => {
    const { x, y } = layout.cellAt({ row, column });
    return { left: x, top: y, width: layout.cellWidth, height: layout.cellHeight };
  };

  return (
    <div ref={boardRef} className="relative w-full" style={{ height: layout.height }}>
      {corner && (
        <p
          className="absolute flex items-center justify-end pr-1 text-[11px] font-bold leading-none text-on-surface-variant"
          style={{
            left: layout.left,
            top: layout.top,
            width: layout.rowHeaderWidth,
            height: layout.columnHeaderHeight,
          }}
        >
          {corner}
        </p>
      )}
      {columnHeaders.map((header, column) => (
        <Header
          key={column}
          header={header}
          tone={columnTones[column] ?? "idle"}
          style={{
            left: layout.cellAt({ row: 0, column }).x,
            top: layout.top,
            width: layout.cellWidth,
            height: layout.columnHeaderHeight,
          }}
        />
      ))}
      {rowHeaders.map((header, row) => (
        <Header
          key={row}
          header={header}
          tone={rowTones[row] ?? "idle"}
          style={{
            left: layout.left,
            top: layout.cellAt({ row, column: 0 }).y,
            width: layout.rowHeaderWidth,
            height: layout.cellHeight,
          }}
        />
      ))}

      {cells.map((line, row) =>
        line.map((_, column) => (
          <span
            key={slotKey({ row, column })}
            className="absolute rounded-lg border-2 border-dashed border-outline-variant"
            style={cellStyle({ row, column })}
          />
        )),
      )}
      {filled.map(({ key, row, column, value, tone }) => (
        <div
          key={key}
          className="absolute"
          data-active={key === activeKey || undefined}
          style={{ ...cellStyle({ row, column }), zIndex: key === activeKey ? 1 : undefined }}
        >
          <div
            ref={cellRef(key)}
            data-cell={key}
            className={[
              "flex h-full w-full items-center justify-center rounded-lg font-black leading-none tabular-nums transition-colors duration-200",
              !isSmall ? "text-base" : value > 99 ? "text-[9px] tracking-tighter" : "text-xs",
              PIECE_BASE_CLASS,
              PIECE_STATE_CLASS[tone],
            ].join(" ")}
          >
            {value}
          </div>
        </div>
      ))}

      <Links links={links} layout={layout} />
    </div>
  );
}

function Header({
  header,
  tone,
  style,
}: {
  header: GridHeader;
  tone: PieceState;
  style: { left: number; top: number; width: number; height: number };
}) {
  const isTight = style.height < 32;
  return (
    <div
      className={[
        "absolute flex items-center justify-center overflow-hidden rounded-lg px-1 leading-none tabular-nums transition-colors duration-200",
        header.note && !isTight ? "flex-col gap-0.5" : "gap-1",
        tone === "idle" ? "text-on-surface-variant" : PIECE_STATE_CLASS[tone],
      ].join(" ")}
      style={style}
    >
      <span className={`font-black ${style.height < 22 ? "text-xs" : "text-sm"}`}>{header.title}</span>
      {header.note && (
        <span className="whitespace-nowrap text-[10px] font-bold sm:text-[11px]">{header.note}</span>
      )}
    </div>
  );
}

const ARROW = "M -7 -4.5 L 1 0 L -7 4.5 Z";

/** The chosen arrow is drawn over the other one, and in color. */
function Links({ links, layout }: { links: GridLink[]; layout: GridLayout }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-visible"
    >
      {[...links]
        .sort((a, b) => Number(a.isChosen) - Number(b.isChosen))
        .map((link) => {
          const { path, tip } = layout.linkPath(link);
          const color = link.isChosen ? "var(--color-edge)" : "var(--color-outline)";
          return (
            <g key={`${slotKey(link.from)}-${slotKey(link.to)}`}>
              <path
                d={path}
                fill="none"
                stroke={color}
                strokeWidth={link.isChosen ? 3 : 2}
                strokeDasharray={link.isChosen ? undefined : "3 3"}
                strokeLinejoin="round"
              />
              <path
                d={ARROW}
                fill={color}
                transform={`translate(${tip.x} ${tip.y}) rotate(${tip.angle})`}
              />
            </g>
          );
        })}
    </svg>
  );
}
