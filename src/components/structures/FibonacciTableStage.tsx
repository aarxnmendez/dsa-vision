import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import type { ElementSize } from "../../hooks/useElementSize";
import type { StripCell, StripLink } from "../../types/techniques";
import { motionMs } from "../../utils/pieceMotion";
import { stripCellWidth, stripLayout } from "../../utils/stripLayout";
import { MeasuredStage } from "./MeasuredStage";
import { StripBoard } from "./StripBoard";

interface FibonacciTableStageProps {
  cells: StripCell[];
  links: StripLink[];
  /** Identifies the number that is worked out. */
  sceneKey: string;
  stepTransitionMs: number;
}

/** Each number is worked out with the two before it. */
const REACH = 2;
const LINK_HEIGHT = { min: 44, max: 116 };
/** The name of a cell, under it. */
const NAME_HEIGHT = 20;

/** The table of Fibonacci numbers, filled from the smallest one up. */
export function FibonacciTableStage({ sceneKey, ...table }: FibonacciTableStageProps) {
  const { t } = useTranslation("structures");
  const label = t("visualizer.strip.ariaLabel", {
    total: table.cells.length,
    count: table.cells.filter(({ value }) => value !== null).length,
  });

  return (
    <MeasuredStage label={label}>
      {(view) => <FibonacciTable key={sceneKey} view={view} {...table} />}
    </MeasuredStage>
  );
}

function FibonacciTable({
  cells,
  links,
  view,
  stepTransitionMs,
}: Omit<FibonacciTableStageProps, "sceneKey"> & { view: ElementSize }) {
  const count = cells.length;
  const layout = useMemo(() => {
    const cellHeight = stripCellWidth(view.width, count);
    const free = view.height - cellHeight - NAME_HEIGHT;
    const linkHeight = Math.max(LINK_HEIGHT.min, Math.min(LINK_HEIGHT.max, free * 0.6));
    return stripLayout({
      width: view.width,
      top: Math.max((free - linkHeight) / 2, 0),
      linkHeight,
      cellHeight,
      count,
      reach: REACH,
      hasTokens: false,
    });
  }, [view, count]);

  return (
    <div className="relative w-full" style={{ height: view.height }}>
      <StripBoard
        cells={cells}
        links={links}
        layout={layout}
        nameOf={(index) => `F(${index})`}
        travelMs={motionMs(stepTransitionMs)}
      />
    </div>
  );
}
