import type { CellHighlight, SortBarHighlight } from "../types/visualizer";

/**
 * Visual states shared by every visualizer, so a color means the same thing everywhere:
 * current = where the algorithm is looking, compare = being compared or moved,
 * pivot = pivot or leaving the structure, queued = waiting (queue, frontier, range bound),
 * done = finished, found or placed.
 */
export type PieceState = "idle" | "current" | "compare" | "pivot" | "queued" | "done";

export const PIECE_STATE_CLASS: Record<PieceState, string> = {
  idle: "bg-surface-container-lowest text-on-surface",
  current: "bg-state-current text-state-ink",
  compare: "bg-state-compare text-state-ink",
  pivot: "bg-state-pivot text-state-ink",
  queued: "bg-state-queued text-state-ink",
  done: "bg-state-done text-state-ink",
};

/** Solid tactile piece: ink outline plus lit volume. Combine with a PIECE_STATE_CLASS fill. */
export const PIECE_BASE_CLASS = "border-2 border-edge depth";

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

const ARRAY_STRUCTURE_CELL_LAYOUT =
  "relative flex size-11 items-center justify-center rounded-xl transition-all sm:size-14 short:size-11";

const ARRAY_STRUCTURE_PIECE = [ARRAY_STRUCTURE_CELL_LAYOUT, PIECE_BASE_CLASS].join(" ");

export const VISUALIZER_CELL_BASE_CLASS = PIECE_BASE_CLASS;

export const CODE_ACTIVE_LINE_CLASS =
  "border-code-accent bg-code-accent/15 font-semibold text-code-text";

export const ARRAY_INDEX_LABEL_CLASS =
  "mt-2 text-xs font-mono tabular-nums text-on-surface-variant";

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

export const LINKED_LIST_TIME_INFO = {
  title: "Pointer-Based Complexity",
  text: "With head and tail pointers, insert at head and insert at tail are O(1). Delete at head is also O(1). Delete at tail stays O(n) in singly linked lists because you must walk to the penultimate node; doubly linked lists achieve O(1) tail deletion. Search, access by index, and reverse remain O(n).",
};

export const LINKED_LIST_SPACE_INFO = {
  title: "Node Overhead",
  text: "Each node stores a value plus pointer(s). Doubly linked lists use extra space for prev links but enable O(1) backward traversal.",
};

export const LINKED_LIST_CONNECTION_STYLES: Record<
  import("../types/linkedListStructure").LinkedListConnectionState,
  { stroke: string; strokeWidth: number; strokeDasharray?: string; className: string }
> = {
  idle: {
    stroke: "#94a3b8",
    strokeWidth: 2,
    className: "opacity-80",
  },
  traversing: {
    stroke: "#06b6d4",
    strokeWidth: 3,
    className: "drop-shadow-[0_0_8px_rgba(6,182,212,0.65)]",
  },
  relinking: {
    stroke: "#10b981",
    strokeWidth: 3,
    className: "drop-shadow-[0_0_10px_rgba(16,185,129,0.55)]",
  },
  breaking: {
    stroke: "#f97316",
    strokeWidth: 3,
    strokeDasharray: "6 4",
    className: "drop-shadow-[0_0_8px_rgba(249,115,22,0.45)]",
  },
  active: {
    stroke: "#3b82f6",
    strokeWidth: 3,
    className: "drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]",
  },
};

const LINKED_LIST_NODE_LAYOUT =
  "relative flex items-stretch rounded-xl border-2 transition-all shadow-sm";

export const LINKED_LIST_PORT_NULL_LABEL_CLASS =
  "font-mono text-[10px] tracking-tight text-slate-400 dark:text-slate-500 opacity-80 select-none";

export const LINKED_LIST_NODE_APPEARANCE: Record<
  import("../types/linkedListStructure").LinkedListNodeHighlight,
  string
> = {
  default: [LINKED_LIST_NODE_LAYOUT, "border-slate-200 bg-white"].join(" "),
  active: [
    LINKED_LIST_NODE_LAYOUT,
    "border-blue-500 bg-blue-50/60 scale-105",
    BINARY_SEARCH_CELL_STYLES.comparing,
  ].join(" "),
  accessed: [
    LINKED_LIST_NODE_LAYOUT,
    "border-blue-400 bg-blue-50/50",
  ].join(" "),
  comparing: [
    LINKED_LIST_NODE_LAYOUT,
    "border-blue-500 bg-blue-50/60",
    BINARY_SEARCH_CELL_STYLES.comparing,
  ].join(" "),
  creating: [
    LINKED_LIST_NODE_LAYOUT,
    "border-amber-500 bg-white dark:bg-surface-container-lowest",
    "text-amber-600 ring-2 ring-amber-400/30",
  ].join(" "),
  inserted: [
    LINKED_LIST_NODE_LAYOUT,
    "border-emerald-500 bg-white dark:bg-surface-container-lowest",
    "text-emerald-600 ring-2 ring-emerald-400/20",
    BINARY_SEARCH_CELL_STYLES.found,
  ].join(" "),
  deleted: [
    LINKED_LIST_NODE_LAYOUT,
    "border-dashed border-amber-500 bg-white dark:bg-surface-container-lowest opacity-80",
    "text-amber-600 ring-2 ring-amber-400/20",
  ].join(" "),
  found: [
    LINKED_LIST_NODE_LAYOUT,
    "border-emerald-500 bg-white dark:bg-surface-container-lowest",
    "text-emerald-600 ring-2 ring-emerald-400/30",
    BINARY_SEARCH_CELL_STYLES.found,
  ].join(" "),
};

export const LINKED_LIST_LEGEND_ITEMS = [
  { id: "active", swatch: "border border-blue-500 bg-blue-50" },
  {
    id: "newNode",
    swatch: "border border-amber-500 bg-white ring-2 ring-amber-400/30",
  },
  { id: "relinking", swatch: "border border-emerald-500 bg-emerald-50" },
  {
    id: "breaking",
    swatch: "border border-dashed border-amber-500 bg-amber-50",
  },
  { id: "idleLink", swatch: "border border-slate-300 bg-slate-50" },
] as const;
