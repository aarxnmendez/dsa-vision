import { useId, useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  GRAPH_MAX_NODES,
  GRAPH_MIN_NODES,
  type Graph,
  type GraphDirection,
  type GraphLabelMode,
} from "../../types/graph";
import {
  GRAPH_STRUCTURE_MAX_WEIGHT,
  type GraphOperationId,
  type GraphOperationParams,
  type GraphRepresentation,
} from "../../types/graphStructure";
import { Icon } from "../ui/Icon";
import { SegmentedChoice } from "../ui/SegmentedChoice";
import { Select } from "../ui/Select";
import { buttonLabelClass } from "../ui/buttonLabel";
import { sectionLabelClass } from "../ui/sectionLabel";

interface GraphStructureSetupPanelProps {
  graph: Graph;
  operation: GraphOperationId;
  representation: GraphRepresentation;
  params: GraphOperationParams;
  labelMode: GraphLabelMode;
  direction: GraphDirection;
  canApply: boolean;
  onApply: () => void;
  onRandomize: () => void;
  onNodeCountChange: (count: number) => void;
  onOperationChange: (operation: GraphOperationId) => void;
  onRepresentationChange: (representation: GraphRepresentation) => void;
  onDirectionChange: (direction: GraphDirection) => void;
  onWeightedChange: (weighted: boolean) => void;
  onLabelModeChange: (mode: GraphLabelMode) => void;
  onFromChange: (node: string) => void;
  onToChange: (node: string) => void;
  onWeightChange: (weight: number) => void;
}

const OPERATION_IDS: GraphOperationId[] = [
  "add-node",
  "remove-node",
  "add-edge",
  "remove-edge",
  "has-edge",
  "neighbors",
];

const OPERATION_LABEL_KEYS = {
  "add-node": "graph.operations.addNode",
  "remove-node": "graph.operations.removeNode",
  "add-edge": "graph.operations.addEdge",
  "remove-edge": "graph.operations.removeEdge",
  "has-edge": "graph.operations.hasEdge",
  neighbors: "graph.operations.neighbors",
} as const satisfies Record<GraphOperationId, string>;

const OPERATION_COST: Record<GraphRepresentation, Record<GraphOperationId, string>> = {
  list: {
    "add-node": "O(1)",
    "remove-node": "O(V + E)",
    "add-edge": "O(deg u)",
    "remove-edge": "O(deg u + deg v)",
    "has-edge": "O(deg u)",
    neighbors: "O(deg u)",
  },
  matrix: {
    "add-node": "O(V)",
    "remove-node": "O(V²)",
    "add-edge": "O(1)",
    "remove-edge": "O(1)",
    "has-edge": "O(1)",
    neighbors: "O(V)",
  },
};

const primaryButtonClass =
  "btn-3d flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-b-4 border-on-primary-fixed-variant bg-primary px-4 py-3 text-on-primary transition-colors hover:bg-primary-container hover:text-on-primary-container disabled:cursor-not-allowed disabled:opacity-50";

const compactFieldClass =
  "w-full rounded-xl border-2 border-surface-variant bg-surface px-3 py-2 font-body-md text-sm focus:border-primary focus:outline-none no-spinner";

function operationButtonClass(isActive: boolean): string {
  return [
    "flex min-h-[4.25rem] cursor-pointer flex-col justify-center rounded-xl border-2 px-3.5 py-3 text-left transition-colors",
    isActive
      ? "border-primary bg-primary-fixed text-primary"
      : "border-surface-variant bg-surface text-on-surface-variant hover:border-primary/40",
  ].join(" ");
}

export function GraphStructureSetupPanel({
  graph,
  operation,
  representation,
  params,
  labelMode,
  direction,
  canApply,
  onApply,
  onRandomize,
  onNodeCountChange,
  onOperationChange,
  onRepresentationChange,
  onDirectionChange,
  onWeightedChange,
  onLabelModeChange,
  onFromChange,
  onToChange,
  onWeightChange,
}: GraphStructureSetupPanelProps) {
  const { t } = useTranslation("structures");
  const idPrefix = useId().replace(/:/g, "");
  const nodeOptions = useMemo(
    () => graph.nodes.map((node) => ({ value: node.id, label: node.id })),
    [graph.nodes],
  );

  const needsPair =
    operation === "add-edge" || operation === "remove-edge" || operation === "has-edge";
  const needsNode = operation === "remove-node" || operation === "neighbors";
  const mutates = operation !== "has-edge" && operation !== "neighbors";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-4 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <label htmlFor={`${idPrefix}-node-count`} className={sectionLabelClass}>
              {t("graph.nodeCount")}
            </label>
            <span className="rounded-xl bg-primary-container px-3 py-1 text-sm font-bold text-on-primary-container">
              {graph.nodes.length}
            </span>
          </div>
          <input
            id={`${idPrefix}-node-count`}
            type="range"
            min={GRAPH_MIN_NODES}
            max={GRAPH_MAX_NODES}
            value={graph.nodes.length}
            onChange={(event) => onNodeCountChange(Number(event.target.value))}
            className="h-3 w-full cursor-pointer appearance-none rounded-full border-2 border-surface-variant bg-surface-variant accent-primary"
          />
        </div>
        <div className="border-t-2 border-surface-container pt-3">
          <button
            type="button"
            onClick={onRandomize}
            className={[primaryButtonClass, buttonLabelClass].join(" ")}
          >
            <Icon name="shuffle" className="text-[20px]" />
            {t("graph.randomize")}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClass}>{t("graph.representation.title")}</span>
          <SegmentedChoice
            label={t("graph.representation.title")}
            value={representation}
            options={["list", "matrix"] as const}
            getLabel={(option) =>
              option === "list"
                ? t("graph.representation.list")
                : t("graph.representation.matrix")
            }
            onChange={onRepresentationChange}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClass}>{t("graph.operations.title")}</span>
          <div className="grid grid-cols-2 gap-2.5">
            {OPERATION_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onOperationChange(id)}
                aria-pressed={operation === id}
                className={operationButtonClass(operation === id)}
              >
                <span className="block text-sm font-bold leading-snug">
                  {t(OPERATION_LABEL_KEYS[id])}
                </span>
                <span className="mt-1 block text-[11px] leading-relaxed opacity-80">
                  {OPERATION_COST[representation][id]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {needsNode && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${idPrefix}-node`} className={sectionLabelClass}>
              {t("graph.node")}
            </label>
            <Select
              id={`${idPrefix}-node`}
              value={params.from}
              options={nodeOptions}
              onChange={onFromChange}
              ariaLabel={t("graph.node")}
            />
          </div>
        )}

        {needsPair && (
          <div className="grid grid-cols-2 gap-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${idPrefix}-from`} className={sectionLabelClass}>
                {t("graph.from")}
              </label>
              <Select
                id={`${idPrefix}-from`}
                value={params.from}
                options={nodeOptions}
                onChange={onFromChange}
                ariaLabel={t("graph.from")}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`${idPrefix}-to`} className={sectionLabelClass}>
                {t("graph.to")}
              </label>
              <Select
                id={`${idPrefix}-to`}
                value={params.to}
                options={nodeOptions}
                onChange={onToChange}
                ariaLabel={t("graph.to")}
              />
            </div>
          </div>
        )}

        {operation === "add-edge" && graph.weighted && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${idPrefix}-weight`} className={sectionLabelClass}>
              {t("graph.weight")}
            </label>
            <input
              id={`${idPrefix}-weight`}
              type="number"
              min={1}
              max={GRAPH_STRUCTURE_MAX_WEIGHT}
              value={params.weight}
              onChange={(event) => onWeightChange(Number(event.target.value))}
              className={compactFieldClass}
            />
          </div>
        )}

        {mutates && (
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={onApply}
              disabled={!canApply}
              className={[primaryButtonClass, buttonLabelClass].join(" ")}
            >
              <Icon name="check" className="text-[20px]" />
              {t("graph.apply")}
            </button>
            <p className="text-xs text-on-surface-variant">{t("graph.applyHint")}</p>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClass}>{t("graph.graphType")}</span>
          <SegmentedChoice
            label={t("graph.graphType")}
            value={direction}
            options={["undirected", "directed"] as const}
            getLabel={(option) =>
              option === "directed"
                ? t("graph.direction.directed")
                : t("graph.direction.undirected")
            }
            onChange={onDirectionChange}
          />
          <SegmentedChoice
            label={t("graph.weights.title")}
            value={graph.weighted ? "weighted" : "unweighted"}
            options={["unweighted", "weighted"] as const}
            getLabel={(option) =>
              option === "weighted"
                ? t("graph.weights.weighted")
                : t("graph.weights.unweighted")
            }
            onChange={(option) => onWeightedChange(option === "weighted")}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClass}>{t("graph.labels.title")}</span>
          <SegmentedChoice
            label={t("graph.labels.title")}
            value={labelMode}
            options={["letters", "numbers"] as const}
            getLabel={(option) =>
              option === "letters"
                ? t("graph.labels.letters")
                : t("graph.labels.numbers")
            }
            onChange={onLabelModeChange}
          />
        </div>
      </div>
    </div>
  );
}
