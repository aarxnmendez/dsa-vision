import {
  PIECE_BASE_CLASS,
  PIECE_GHOST_CLASS,
  PIECE_STATE_CLASS,
  STATE_SVG_FILL,
} from "../../constants/visualizerTokens";
import { useStepMotion } from "../../hooks/useStepMotion";
import type { StripCell, StripLink } from "../../types/techniques";
import { dropIn, pop } from "../../utils/pieceMotion";
import type { StripLayout } from "../../utils/stripLayout";

interface StripBoardProps {
  cells: StripCell[];
  links: StripLink[];
  layout: StripLayout;
  /** What is written under each cell. */
  nameOf: (index: number) => string;
  travelMs: number;
}

/** The chosen links are drawn over the others. */
const LINK_ORDER = (link: StripLink) => (link.tone === "idle" ? 0 : 1);

/** A row of cells, and the links from the ones that are used to the one worked out with them. */
export function StripBoard({ cells, links, layout, nameOf, travelMs }: StripBoardProps) {
  const { cellWidth, cellHeight, cellTop, tokenSize } = layout;
  const isSmall = cellWidth < 34;

  const cellRef = useStepMotion(
    new Map(cells.map((cell, index) => [String(index), cell])),
    ({ value, tone }) => `${value}-${tone}`,
    (element, cell, last) => {
      if (cell.value === null) {
        return;
      }
      if (last && last.value === null) {
        dropIn(element, travelMs, 28);
      } else if (cell.tone !== "idle") {
        pop(element, travelMs);
      }
    },
  );

  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 w-full overflow-visible"
        height={cellTop}
      >
        {[...links]
          .sort((a, b) => LINK_ORDER(a) - LINK_ORDER(b))
          .map((link) => {
            const { path, tipX, tipY } = layout.linkPath(link);
            const isChosen = link.tone !== "idle";
            const color = isChosen ? STATE_SVG_FILL[link.tone] : "var(--color-outline)";
            return (
              <g key={`${link.from}-${link.to}`} fill="none" strokeLinecap="round">
                {isChosen && <path d={path} stroke="var(--color-edge)" strokeWidth={6.5} />}
                <path d={path} stroke={color} strokeWidth={isChosen ? 3.5 : 2} />
                <path
                  d={`M ${tipX - 6} ${tipY - 7} L ${tipX + 6} ${tipY - 7} L ${tipX} ${tipY + 2} Z`}
                  fill={color}
                  stroke={isChosen ? "var(--color-edge)" : color}
                  strokeWidth={1.5}
                  strokeLinejoin="round"
                />
              </g>
            );
          })}
      </svg>

      {links.map((link) => {
        const { tokenX, tokenY } = layout.linkPath(link);
        return (
          link.label !== undefined && (
            <span
              key={`${link.from}-${link.to}`}
              className={[
                "absolute flex items-center justify-center rounded-full border-2 border-edge font-black leading-none tabular-nums",
                tokenSize < 24 ? "text-[10px]" : "text-xs",
                PIECE_STATE_CLASS[link.tone],
              ].join(" ")}
              style={{ left: tokenX, top: tokenY, width: tokenSize, height: tokenSize }}
            >
              {link.label}
            </span>
          )
        );
      })}

      {cells.map(({ value, tone }, index) => (
        <div
          key={index}
          className="absolute"
          style={{ left: layout.cellLeft(index), top: cellTop, width: cellWidth }}
        >
          <div
            ref={cellRef(String(index))}
            className={[
              "flex w-full items-center justify-center font-black tabular-nums transition-colors duration-200",
              isSmall ? "rounded-md text-xs" : "rounded-xl text-lg",
              value === null ? PIECE_GHOST_CLASS : `${PIECE_BASE_CLASS} ${PIECE_STATE_CLASS[tone]}`,
            ].join(" ")}
            style={{ height: cellHeight }}
          >
            {value}
          </div>
          <p
            className={[
              "mt-1.5 text-center font-mono font-bold leading-none tabular-nums text-on-surface-variant",
              isSmall ? "text-[10px]" : "text-xs",
            ].join(" ")}
          >
            {nameOf(index)}
          </p>
        </div>
      ))}
    </>
  );
}
