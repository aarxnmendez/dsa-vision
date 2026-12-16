import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import type {
  GraphOutputKind,
  GraphStep,
  GraphStructureItemTone,
  GraphStructureKind,
} from "../../types/graph";

interface GraphStatePanelsProps {
  step?: GraphStep;
  structureKind: GraphStructureKind;
  outputKind: GraphOutputKind;
}

/** Items waiting in the queue, stack or edge list share the "queued" color with frontier nodes. */
const STRUCTURE_TONE_CLASS: Record<GraphStructureItemTone, string> = {
  default: "border-edge bg-state-queued text-state-ink",
  active: "border-edge bg-state-current text-state-ink",
  done: "border-edge bg-state-done text-state-ink",
  rejected: "border-outline-variant bg-transparent text-on-surface-variant line-through",
};

const STRUCTURE_TITLE_KEYS = {
  queue: "graph.structure.queue",
  callStack: "graph.structure.callStack",
  priorityQueue: "graph.structure.priorityQueue",
  sortedEdges: "graph.structure.sortedEdges",
} as const satisfies Record<GraphStructureKind, string>;

const OUTPUT_TITLE_KEYS = {
  visitOrder: "graph.output.visitOrder",
  topologicalOrder: "graph.output.topologicalOrder",
  mstEdges: "graph.output.mstEdges",
  shortestPaths: "graph.output.shortestPaths",
} as const satisfies Record<GraphOutputKind, string>;

/**
 * A fixed number of rows of chips, scrolled to the one in play, so the stage never
 * changes height.
 */
function ChipList({
  items,
  emptyLabel,
}: {
  items: { label: string; tone: GraphStructureItemTone }[];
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
            STRUCTURE_TONE_CLASS[item.tone],
          ].join(" ")}
        >
          {item.label}
        </li>
      ))}
    </ul>
  );
}

const PANEL_CLASS =
  "flex min-w-0 flex-col gap-2 rounded-xl border-2 border-surface-variant bg-surface-container-low p-2.5 sm:p-3";

const PANEL_TITLE_CLASS =
  "text-[11px] font-bold uppercase leading-tight tracking-wider text-on-surface-variant";

/** What the algorithm keeps while it runs: its queue or stack, and its result so far. */
export function GraphStatePanels({ step, structureKind, outputKind }: GraphStatePanelsProps) {
  const { t } = useTranslation("structures");

  return (
    <div className="grid w-full shrink-0 grid-cols-2 gap-2 sm:gap-3 short:w-44 short:grid-cols-1 short:content-start">
      <section className={PANEL_CLASS}>
        <h2 className={PANEL_TITLE_CLASS}>{t(STRUCTURE_TITLE_KEYS[structureKind])}</h2>
        <ChipList items={step?.structure ?? []} emptyLabel={t("graph.empty")} />
      </section>
      <section className={PANEL_CLASS}>
        <div className="flex items-start justify-between gap-2">
          <h2 className={PANEL_TITLE_CLASS}>{t(OUTPUT_TITLE_KEYS[outputKind])}</h2>
          {typeof step?.totalWeight === "number" && (
            <span className="-my-0.5 shrink-0 rounded-full border-2 border-edge bg-state-done px-2 text-xs font-extrabold text-state-ink">
              <span className="max-sm:sr-only short:sr-only">{t("graph.totalWeight")}</span> {step.totalWeight}
            </span>
          )}
        </div>
        <ChipList
          items={(step?.output ?? []).map((label) => ({ label, tone: "done" }))}
          emptyLabel={t("graph.emptyOutput")}
        />
      </section>
    </div>
  );
}
