import type { CellHighlight, SortBarHighlight } from "../types/visualizer";

/**
 * Visual states shared by every visualizer, so a color means the same thing everywhere:
 * current = where the algorithm is looking, compare = being compared or moved,
 * pivot = pivot or leaving the structure, queued = waiting (queue, frontier, range bound),
 * done = finished, found or placed.
 */
export type PieceState = "idle" | "current" | "compare" | "pivot" | "queued" | "done";

/** Solid tactile piece: ink outline plus lit volume. Combine with a PIECE_STATE_CLASS fill. */
export const PIECE_BASE_CLASS = "border-2 border-edge depth";

export const PIECE_STATE_CLASS: Record<PieceState, string> = {
  idle: "bg-surface-container-lowest text-on-surface",
  current: "bg-state-current text-state-ink",
  compare: "bg-state-compare text-state-ink",
  pivot: "bg-state-pivot text-state-ink",
  queued: "bg-state-queued text-state-ink",
  done: "bg-state-done text-state-ink",
};

/** Placeholder piece: an empty slot or an element that is leaving. */
export const PIECE_GHOST_CLASS =
  "border-2 border-dashed border-outline bg-transparent text-on-surface-variant";

/** A highlighted piece rises slightly out of its row. */
export const PIECE_LIFT_CLASS = "-translate-y-1";

/** Legend swatch for each state (same fill as the pieces). */
export const STATE_SWATCH_CLASS: Record<PieceState, string> = {
  idle: "border-2 border-edge bg-state-idle",
  current: "border-2 border-edge bg-state-current",
  compare: "border-2 border-edge bg-state-compare",
  pivot: "border-2 border-edge bg-state-pivot",
  queued: "border-2 border-edge bg-state-queued",
  done: "border-2 border-edge bg-state-done",
};

/** SVG paint per state (CSS variables, so they follow the theme). */
export const STATE_SVG_FILL: Record<PieceState, string> = {
  idle: "var(--color-surface-container-lowest)",
  current: "var(--color-state-current)",
  compare: "var(--color-state-compare)",
  pivot: "var(--color-state-pivot)",
  queued: "var(--color-state-queued)",
  done: "var(--color-state-done)",
};

export const VISUALIZER_CELL_BASE_CLASS = PIECE_BASE_CLASS;

export const CODE_ACTIVE_LINE_CLASS =
  "border-code-accent bg-code-accent/15 font-semibold text-code-text";

export const ARRAY_INDEX_LABEL_CLASS =
  "mt-2 text-xs font-mono tabular-nums text-on-surface-variant";

/** Box around a data structure, with its title. */
export const STRUCTURE_FRAME_CLASS =
  "w-full rounded-2xl border-2 border-dashed border-outline-variant bg-surface-container-low/60";

export const STRUCTURE_TITLE_CLASS =
  "mb-3 text-center text-xs font-bold uppercase tracking-wider text-on-surface-variant max-sm:mb-1.5 short:hidden";

/** A full structure that gets one more element, or an empty one that is read. */
export const STRUCTURE_ERROR_CLASS = "ring-4 ring-error/60";

export const SORT_BAR_FILL_CLASS: Record<SortBarHighlight, string> = {
  default: "sort-bar-default",
  active: "sort-bar-active",
  comparing: "sort-bar-comparing",
  minimum: "sort-bar-comparing",
  swapping: "sort-bar-comparing",
  pivot: "sort-bar-pivot",
  sorted: "sort-bar-sorted",
};

export const BINARY_SEARCH_CELL_STYLES: Record<CellHighlight, string> = {
  default: PIECE_STATE_CLASS.idle,
  eliminated: [PIECE_STATE_CLASS.idle, "opacity-50"].join(" "),
  comparing: [PIECE_STATE_CLASS.compare, PIECE_LIFT_CLASS].join(" "),
  found: [PIECE_STATE_CLASS.done, PIECE_LIFT_CLASS].join(" "),
  sorted: PIECE_STATE_CLASS.done,
  minimum: PIECE_STATE_CLASS.compare,
  swapping: PIECE_STATE_CLASS.compare,
};

/** Element being moved during a shift. */
export const ARRAY_STRUCTURE_SHIFT_GLOW = PIECE_LIFT_CLASS;

/** Slot an element is moving out of. */
export const ARRAY_STRUCTURE_SHIFT_SOURCE_GLOW = "opacity-80";

const ARRAY_STRUCTURE_CELL_LAYOUT =
  "relative flex size-11 items-center justify-center rounded-xl transition-all sm:size-14 short:size-11";

const ARRAY_STRUCTURE_PIECE = [ARRAY_STRUCTURE_CELL_LAYOUT, PIECE_BASE_CLASS].join(" ");

export const ARRAY_STRUCTURE_CELL_APPEARANCE: Record<
  import("../types/arrayStructure").ArrayStructureHighlight,
  string
> = {
  default: [ARRAY_STRUCTURE_PIECE, PIECE_STATE_CLASS.idle].join(" "),
  accessed: [ARRAY_STRUCTURE_PIECE, PIECE_STATE_CLASS.current, PIECE_LIFT_CLASS].join(" "),
  comparing: [ARRAY_STRUCTURE_PIECE, PIECE_STATE_CLASS.current, PIECE_LIFT_CLASS].join(" "),
  shifting: [ARRAY_STRUCTURE_PIECE, PIECE_STATE_CLASS.compare, PIECE_LIFT_CLASS].join(" "),
  "shift-source": [ARRAY_STRUCTURE_CELL_LAYOUT, PIECE_GHOST_CLASS, ARRAY_STRUCTURE_SHIFT_SOURCE_GLOW].join(" "),
  "shift-target": [ARRAY_STRUCTURE_PIECE, PIECE_STATE_CLASS.compare, PIECE_LIFT_CLASS].join(" "),
  deleted: [ARRAY_STRUCTURE_CELL_LAYOUT, "border-2 border-dashed border-edge bg-state-pivot/70 text-state-ink opacity-80"].join(" "),
  inserted: [ARRAY_STRUCTURE_PIECE, PIECE_STATE_CLASS.done, PIECE_LIFT_CLASS].join(" "),
  found: [ARRAY_STRUCTURE_PIECE, PIECE_STATE_CLASS.done, PIECE_LIFT_CLASS].join(" "),
  vacant: [ARRAY_STRUCTURE_CELL_LAYOUT, PIECE_GHOST_CLASS].join(" "),
};

export const ARRAY_STRUCTURE_POINTER_CELL_APPEARANCE: Record<
  "active" | "shift",
  string
> = {
  active: [ARRAY_STRUCTURE_PIECE, PIECE_STATE_CLASS.current, PIECE_LIFT_CLASS].join(" "),
  shift: [ARRAY_STRUCTURE_PIECE, PIECE_STATE_CLASS.compare, PIECE_LIFT_CLASS].join(" "),
};

export const LINKED_LIST_CONNECTION_STYLES: Record<
  import("../types/linkedListStructure").LinkedListConnectionState,
  { stroke: string; strokeWidth: number; strokeDasharray?: string }
> = {
  idle: {
    stroke: "var(--color-outline)",
    strokeWidth: 2,
  },
  traversing: {
    stroke: "var(--color-state-current)",
    strokeWidth: 3.5,
  },
  relinking: {
    stroke: "var(--color-state-done)",
    strokeWidth: 3.5,
  },
  breaking: {
    stroke: "var(--color-state-pivot)",
    strokeWidth: 3.5,
    strokeDasharray: "6 4",
  },
  active: {
    stroke: "var(--color-state-current)",
    strokeWidth: 3.5,
  },
};

const LINKED_LIST_NODE_LAYOUT =
  "relative flex items-stretch rounded-xl transition-all";

const LINKED_LIST_PIECE = [LINKED_LIST_NODE_LAYOUT, PIECE_BASE_CLASS].join(" ");

export const LINKED_LIST_NODE_APPEARANCE: Record<
  import("../types/linkedListStructure").LinkedListNodeHighlight,
  string
> = {
  default: [LINKED_LIST_PIECE, PIECE_STATE_CLASS.idle].join(" "),
  active: [LINKED_LIST_PIECE, PIECE_STATE_CLASS.current, PIECE_LIFT_CLASS].join(" "),
  accessed: [LINKED_LIST_PIECE, PIECE_STATE_CLASS.current].join(" "),
  creating: [LINKED_LIST_PIECE, PIECE_STATE_CLASS.queued, PIECE_LIFT_CLASS].join(" "),
  inserted: [LINKED_LIST_PIECE, PIECE_STATE_CLASS.done].join(" "),
  deleted: [
    LINKED_LIST_NODE_LAYOUT,
    "border-2 border-dashed border-edge bg-state-pivot/70 text-state-ink opacity-80",
  ].join(" "),
  found: [LINKED_LIST_PIECE, PIECE_STATE_CLASS.done, PIECE_LIFT_CLASS].join(" "),
};
