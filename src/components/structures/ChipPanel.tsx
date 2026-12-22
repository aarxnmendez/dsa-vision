import { useEffect, useRef, type ReactNode } from "react";
import type { GraphStructureItem, GraphStructureItemTone } from "../../types/graph";

/** Items waiting in the queue, stack or edge list share the "queued" color with frontier nodes. */
const CHIP_TONE_CLASS: Record<GraphStructureItemTone, string> = {
  default: "border-edge bg-state-queued text-state-ink",
  active: "border-edge bg-state-current text-state-ink",
  done: "border-edge bg-state-done text-state-ink",
  rejected: "border-outline-variant bg-transparent text-on-surface-variant line-through",
};

/**
 * A fixed number of rows of chips, scrolled to the one in play, so the stage never
 * changes height.
 */
function ChipList({
  items,
  emptyLabel,
}: {
  items: readonly GraphStructureItem[];
  emptyLabel: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const activeIndex = items.findIndex((item) => item.tone === "active");
  const shownIndex = activeIndex === -1 ? items.length - 1 : activeIndex;

  useEffect(() => {
    const list = listRef.current;
    const chip = list?.children[shownIndex];
    if (list && chip instanceof HTMLElement) {
      list.scrollTop = chip.offsetTop;
    }
  }, [shownIndex, items.length]);

  return (
    <ul
      ref={listRef}
      className="relative flex h-[3.625rem] flex-wrap content-start gap-1.5 overflow-y-auto lg:h-[clamp(3.625rem,22dvh-5rem,7.75rem)]"
    >
      {items.length === 0 && (
        <li className="text-xs italic text-on-surface-variant">{emptyLabel}</li>
      )}
      {items.map((item, index) => (
        <li
          key={`${item.label}-${index}`}
          className={[
            "inline-flex min-h-[1.625rem] max-w-full items-center rounded-lg border-2 px-2 text-xs font-bold tabular-nums transition-colors",
            CHIP_TONE_CLASS[item.tone],
          ].join(" ")}
        >
          {item.label}
        </li>
      ))}
    </ul>
  );
}

interface ChipPanelProps {
  title: string;
  items: readonly GraphStructureItem[];
  emptyLabel: string;
  /** A figure beside the title. */
  aside?: ReactNode;
}

/** A named list the algorithm keeps while it runs: a queue, a stack or its result so far. */
export function ChipPanel({ title, items, emptyLabel, aside }: ChipPanelProps) {
  return (
    <section className="flex min-w-0 flex-col gap-2 rounded-xl border-2 border-surface-variant bg-surface-container-low p-2.5 sm:p-3">
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-[11px] font-bold uppercase leading-tight tracking-wider text-on-surface-variant">
          {title}
        </h2>
        {aside}
      </div>
      <ChipList items={items} emptyLabel={emptyLabel} />
    </section>
  );
}

/** Two of those lists, beside each other or, on a low screen, beside the stage. */
export function ChipPanels({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full shrink-0 grid-cols-2 gap-2 sm:gap-3 short:w-44 short:grid-cols-1 short:content-start">
      {children}
    </div>
  );
}
