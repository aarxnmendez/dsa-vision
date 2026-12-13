import { useId, useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  GRAPH_MAX_NODES,
  GRAPH_MIN_NODES,
  type GraphAlgorithmConfig,
  type GraphDirection,
  type GraphLabelMode,
  type GraphOrderMode,
} from "../../types/graph";
import { Icon } from "../ui/Icon";
import { SegmentedChoice } from "../ui/SegmentedChoice";
import { Select } from "../ui/Select";
import { buttonLabelClass } from "../ui/buttonLabel";
import { sectionLabelClass } from "../ui/sectionLabel";

interface GraphSetupPanelProps {
  config: GraphAlgorithmConfig;
  direction: GraphDirection;
  labelMode: GraphLabelMode;
  order: GraphOrderMode;
  nodeCount: number;
  nodeIds: string[];
  startNode: string;
  onNodeCountChange: (count: number) => void;
  onStartNodeChange: (node: string) => void;
  onDirectionChange: (direction: GraphDirection) => void;
  onLabelModeChange: (mode: GraphLabelMode) => void;
  onOrderChange: (order: GraphOrderMode) => void;
  onRandomize: () => void;
}

function graphTypeKey(config: GraphAlgorithmConfig, direction: GraphDirection) {
  if (direction === "directed") {
    if (config.acyclic) {
      return "graph.types.directedAcyclic" as const;
    }
    return config.weighted
      ? ("graph.types.directedWeighted" as const)
      : ("graph.types.directed" as const);
  }
  return config.weighted
    ? ("graph.types.undirectedWeighted" as const)
    : ("graph.types.undirected" as const);
}

const DIRECTION_LABEL_KEYS = {
  undirected: "graph.direction.undirected",
  directed: "graph.direction.directed",
} as const satisfies Record<GraphDirection, string>;

const LABEL_MODE_KEYS = {
  letters: "graph.labels.letters",
  numbers: "graph.labels.numbers",
} as const satisfies Record<GraphLabelMode, string>;

const ORDER_KEYS = {
  sorted: "graph.order.sorted",
  random: "graph.order.random",
} as const satisfies Record<GraphOrderMode, string>;

export function GraphSetupPanel({
  config,
  direction,
  labelMode,
  order,
  nodeCount,
  nodeIds,
  startNode,
  onNodeCountChange,
  onStartNodeChange,
  onDirectionChange,
  onLabelModeChange,
  onOrderChange,
  onRandomize,
}: GraphSetupPanelProps) {
  const { t } = useTranslation("structures");
  const { t: tCommon } = useTranslation("common");
  const idPrefix = useId().replace(/:/g, "");

  const startOptions = useMemo(
    () => nodeIds.map((id) => ({ value: id, label: id })),
    [nodeIds],
  );

  const orderHint =
    order === "random"
      ? t("graph.order.randomHint")
      : labelMode === "numbers"
        ? t("graph.order.sortedHintNumbers")
        : t("graph.order.sortedHintLetters");

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-4 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <label htmlFor={`${idPrefix}-node-count`} className={sectionLabelClass}>
              {t("graph.nodeCount")}
            </label>
            <span className="rounded-xl bg-primary-container px-3 py-1 text-sm font-bold text-on-primary-container">
              {nodeCount}
            </span>
          </div>
          <input
            id={`${idPrefix}-node-count`}
            type="range"
            min={GRAPH_MIN_NODES}
            max={GRAPH_MAX_NODES}
            value={nodeCount}
            onChange={(event) => onNodeCountChange(Number(event.target.value))}
            className="h-3 w-full cursor-pointer appearance-none rounded-full border-2 border-surface-variant bg-surface-variant accent-primary"
          />
        </div>

        <div className="border-t-2 border-surface-container pt-3">
          <button
            type="button"
            onClick={onRandomize}
            className={[
              "btn-3d flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-b-4 border-on-primary-fixed-variant bg-primary px-4 py-3 text-on-primary transition-colors hover:bg-primary-container hover:text-on-primary-container",
              buttonLabelClass,
            ].join(" ")}
          >
            <Icon name="shuffle" className="text-[20px]" />
            {t("graph.randomize")}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        {config.needsStartNode && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${idPrefix}-start-node`} className={sectionLabelClass}>
              {t("graph.startNode")}
            </label>
            <Select
              id={`${idPrefix}-start-node`}
              value={startNode}
              options={startOptions}
              onChange={onStartNodeChange}
              ariaLabel={t("graph.startNode")}
            />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClass}>{t("graph.graphType")}</span>
          {config.directions.length > 1 && (
            <SegmentedChoice
              label={t("graph.graphType")}
              value={direction}
              options={config.directions}
              getLabel={(option) => t(DIRECTION_LABEL_KEYS[option])}
              onChange={onDirectionChange}
            />
          )}
          <p className="text-sm font-semibold text-on-surface">
            {t(graphTypeKey(config, direction))}
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClass}>{t("graph.labels.title")}</span>
          <SegmentedChoice
            label={t("graph.labels.title")}
            value={labelMode}
            options={["letters", "numbers"] as const}
            getLabel={(option) => t(LABEL_MODE_KEYS[option])}
            onChange={onLabelModeChange}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClass}>{t("graph.order.title")}</span>
          <SegmentedChoice
            label={t("graph.order.title")}
            value={order}
            options={["sorted", "random"] as const}
            getLabel={(option) => t(ORDER_KEYS[option])}
            onChange={onOrderChange}
          />
          <p className="text-xs text-on-surface-variant">{orderHint}</p>
        </div>

        <p className="text-xs text-on-surface-variant">{tCommon("idle.graphHint")}</p>
      </div>
    </div>
  );
}
