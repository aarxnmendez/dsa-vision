import { useTranslation } from "react-i18next";
import type {
  GraphOutputKind,
  GraphStep,
  GraphStructureKind,
} from "../../types/graph";
import { ChipPanel, ChipPanels } from "./ChipPanel";

interface GraphStatePanelsProps {
  step?: GraphStep;
  structureKind: GraphStructureKind;
  outputKind: GraphOutputKind;
}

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

/** What the algorithm keeps while it runs: its queue or stack, and its result so far. */
export function GraphStatePanels({ step, structureKind, outputKind }: GraphStatePanelsProps) {
  const { t } = useTranslation("structures");

  return (
    <ChipPanels>
      <ChipPanel
        title={t(STRUCTURE_TITLE_KEYS[structureKind])}
        items={step?.structure ?? []}
        emptyLabel={t("graph.empty")}
      />
      <ChipPanel
        title={t(OUTPUT_TITLE_KEYS[outputKind])}
        items={(step?.output ?? []).map((label) => ({ label, tone: "done" }))}
        emptyLabel={t("graph.emptyOutput")}
        aside={
          typeof step?.totalWeight === "number" && (
            <span className="-my-0.5 shrink-0 rounded-full border-2 border-edge bg-state-done px-2 text-xs font-extrabold text-state-ink">
              <span className="max-sm:sr-only short:sr-only">{t("graph.totalWeight")}</span>{" "}
              {step.totalWeight}
            </span>
          )
        }
      />
    </ChipPanels>
  );
}
