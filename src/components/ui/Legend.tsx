import { useTranslation } from "react-i18next";
import {
  PIECE_GHOST_CLASS,
  STATE_SWATCH_CLASS,
  type PieceState,
} from "../../constants/visualizerTokens";

export interface LegendItem {
  label: string;
  /** Color of the pieces it explains; "ghost" is an empty or leaving piece. */
  state: PieceState | "ghost" | "faded";
  /** Shape of the pieces it explains: a cell or bar, a graph node or a graph edge. */
  shape?: "cell" | "node" | "edge";
}

const SHAPE_CLASS: Record<NonNullable<LegendItem["shape"]>, string> = {
  cell: "size-4 rounded-[5px]",
  node: "size-4 rounded-full",
  edge: "h-2.5 w-6 rounded-full",
};

function swatchClass({ state, shape = "cell" }: LegendItem): string {
  if (shape === "edge" && state === "ghost") {
    return "h-0 w-6 border-t-2 border-dashed border-outline";
  }
  const paint =
    state === "ghost"
      ? PIECE_GHOST_CLASS
      : state === "faded"
        ? `${STATE_SWATCH_CLASS.idle} opacity-40`
        : STATE_SWATCH_CLASS[state];
  return `${SHAPE_CLASS[shape]} ${paint}`;
}

/** What each color means in the visualizer beside it. */
export function Legend({ items }: { items: readonly LegendItem[] }) {
  const { t } = useTranslation("common");

  return (
    <ul
      aria-label={t("aria.colorLegend")}
      className="flex flex-wrap items-center gap-x-3.5 gap-y-1 lg:max-2xl:gap-x-2.5"
    >
      {items.map((item) => (
        <li
          key={item.label}
          className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-bold text-on-surface-variant lg:max-2xl:gap-1 lg:max-2xl:text-[11px]"
        >
          <span className={`shrink-0 ${swatchClass(item)}`} aria-hidden="true" />
          {item.label}
        </li>
      ))}
    </ul>
  );
}
