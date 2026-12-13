import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type {
  GraphOutputKind,
  GraphStep,
  GraphStructureItemTone,
  GraphStructureKind,
} from "../../types/graph";

interface GraphVisualizerProps {
  /** The drawn graph (see GraphStage). */
  stage: ReactNode;
  step?: GraphStep;
  structureKind: GraphStructureKind;
  outputKind: GraphOutputKind;
}

const STRUCTURE_TONE_CLASS: Record<GraphStructureItemTone, string> = {
  default: "border-slate-200 bg-white text-slate-800",
  active: "border-blue-500 bg-blue-50 text-blue-900",
  done: "border-emerald-500 bg-emerald-50 text-emerald-800",
  rejected: "border-slate-200 bg-slate-50 text-slate-400 line-through",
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

export type GraphLegendToken =
  | "current"
  | "frontier"
  | "visited"
  | "activeEdge"
  | "treeEdge"
  | "rejectedEdge"
  | "structureCurrent"
  | "structureTarget"
  | "structureDone"
  | "structureRemoved";

interface LegendItem {
  token: GraphLegendToken;
  swatch: string;
}

const LEGEND_ITEMS: LegendItem[] = [
  { token: "current", swatch: "rounded-full border-2 border-blue-500 bg-blue-50" },
  { token: "frontier", swatch: "rounded-full border-2 border-amber-500 bg-amber-50" },
  { token: "visited", swatch: "rounded-full border-2 border-emerald-500 bg-emerald-50" },
  { token: "activeEdge", swatch: "h-1 w-5 rounded bg-blue-500" },
  { token: "treeEdge", swatch: "h-1 w-5 rounded bg-emerald-500" },
  { token: "rejectedEdge", swatch: "h-0 w-5 border-t-2 border-dashed border-slate-300" },
];

const STRUCTURE_LEGEND_ITEMS: LegendItem[] = [
  { token: "structureCurrent", swatch: "rounded-full border-2 border-blue-500 bg-blue-50" },
  { token: "structureTarget", swatch: "rounded-full border-2 border-amber-500 bg-amber-50" },
  { token: "structureDone", swatch: "rounded-full border-2 border-emerald-500 bg-emerald-50" },
  { token: "structureRemoved", swatch: "rounded-full border-2 border-dashed border-orange-500 bg-orange-50" },
];

function LegendBar({ items }: { items: LegendItem[] }) {
  const { t } = useTranslation("structures");
  const { t: tCommon } = useTranslation("common");

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-xl border-2 border-surface-variant bg-surface-container-lowest px-4 py-3"
      aria-label={tCommon("aria.colorLegend")}
    >
      {items.map(({ token, swatch }) => (
        <span
          key={token}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700"
        >
          <span
            className={["shrink-0", swatch, swatch.includes("rounded-full") ? "size-4" : ""].join(" ")}
            aria-hidden="true"
          />
          {t(`legends.graph.${token}`)}
        </span>
      ))}
    </div>
  );
}

export function GraphLegendBar() {
  return <LegendBar items={LEGEND_ITEMS} />;
}

export function GraphStructureLegendBar() {
  return <LegendBar items={STRUCTURE_LEGEND_ITEMS} />;
}

function ChipList({
  items,
  emptyLabel,
}: {
  items: { label: string; tone: GraphStructureItemTone }[];
  emptyLabel: string;
}) {
  if (items.length === 0) {
    return <p className="text-xs italic text-on-surface-variant">{emptyLabel}</p>;
  }
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item, index) => (
        <li
          key={`${item.label}-${index}`}
          className={[
            "rounded-lg border-2 px-2 py-0.5 text-xs font-bold tabular-nums transition-colors",
            STRUCTURE_TONE_CLASS[item.tone],
          ].join(" ")}
        >
          {item.label}
        </li>
      ))}
    </ul>
  );
}

export function GraphVisualizer({
  stage,
  step,
  structureKind,
  outputKind,
}: GraphVisualizerProps) {
  const { t } = useTranslation("structures");

  return (
    <div className="flex w-full flex-col gap-4">
      {stage}

      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
        <section className="rounded-xl border-2 border-surface-variant bg-surface-container-low p-3">
          <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
            {t(STRUCTURE_TITLE_KEYS[structureKind])}
          </h3>
          <ChipList items={step?.structure ?? []} emptyLabel={t("graph.empty")} />
        </section>
        <section className="rounded-xl border-2 border-surface-variant bg-surface-container-low p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
              {t(OUTPUT_TITLE_KEYS[outputKind])}
            </h3>
            {step?.totalWeight !== null && step?.totalWeight !== undefined && (
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-800">
                {t("graph.totalWeight", { total: step.totalWeight })}
              </span>
            )}
          </div>
          <ChipList
            items={(step?.output ?? []).map((label) => ({ label, tone: "done" }))}
            emptyLabel={t("graph.empty")}
          />
        </section>
      </div>
    </div>
  );
}
