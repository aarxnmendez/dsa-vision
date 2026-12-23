import { useTranslation } from "react-i18next";
import {
  TREE_MAX_SIZE,
  TREE_MIN_SIZE,
  type InsertionOrder,
  type SearchTreeKind,
  type SearchTreeOperationId,
} from "../../types/tree";
import { NumberField } from "../ui/NumberField";
import { sectionLabelClass } from "../ui/sectionLabel";
import { SegmentedChoice } from "../ui/SegmentedChoice";
import { ApplyResultButton } from "./ApplyResultButton";
import { DatasetSetupPanel } from "./DatasetSetupPanel";
import { OperationChoice } from "./OperationChoice";

interface SearchTreeSetupPanelProps {
  kind: SearchTreeKind;
  operations: readonly SearchTreeOperationId[];
  /** What any of the operations costs. */
  cost: string;
  operation: SearchTreeOperationId;
  values: number[];
  value: number;
  order: InsertionOrder;
  canApply: boolean;
  onOperationChange: (operation: SearchTreeOperationId) => void;
  onValueChange: (value: number) => void;
  onOrderChange: (order: InsertionOrder) => void;
  onApply: () => void;
  onSizeChange: (size: number) => void;
  onRandomize: () => void;
  onApplyCustomDataset: (values: number[]) => void;
}

const VALUE_LABEL_KEYS = {
  search: "tree.value.search",
  insert: "tree.value.insert",
  delete: "tree.value.delete",
} as const;

export function SearchTreeSetupPanel({
  kind,
  operations,
  cost,
  operation,
  values,
  value,
  order,
  canApply,
  onOperationChange,
  onValueChange,
  onOrderChange,
  onApply,
  onSizeChange,
  onRandomize,
  onApplyCustomDataset,
}: SearchTreeSetupPanelProps) {
  const { t } = useTranslation("structures");
  const hasValue = operation === "search" || operation === "insert" || operation === "delete";
  const mutates = operation === "insert" || operation === "delete";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <OperationChoice
          label={t("tree.operation")}
          value={operation}
          options={operations.map((id) => ({
            id,
            label: t(`tree.operations.${id}`),
            note: cost,
          }))}
          onChange={onOperationChange}
        />
        {hasValue && (
          <NumberField
            label={t(VALUE_LABEL_KEYS[operation])}
            value={value}
            onChange={onValueChange}
          />
        )}
        {mutates && (
          <ApplyResultButton
            label={t("tree.apply")}
            hint={t("tree.applyHint", { min: TREE_MIN_SIZE, max: TREE_MAX_SIZE })}
            isEnabled={canApply}
            onApply={onApply}
          />
        )}
      </div>

      <DatasetSetupPanel
        embedded
        preserveArrayOrder
        sizeLabel={t("tree.size")}
        sizeMin={TREE_MIN_SIZE}
        sizeMax={TREE_MAX_SIZE}
        arraySize={values.length}
        array={values}
        customInputDescription={t("tree.customInputDescription")}
        arrayPlaceholder="50, 30, 70, 20, 40"
        onArraySizeChange={onSizeChange}
        onRandomize={onRandomize}
        onApplyCustomDataset={({ array }) => onApplyCustomDataset(array)}
      />

      <div className="flex flex-col gap-1.5 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <span className={sectionLabelClass}>{t("tree.order.title")}</span>
        <SegmentedChoice
          label={t("tree.order.title")}
          value={order}
          options={["random", "sorted"] as const}
          getLabel={(option) => t(`tree.order.${option}`)}
          onChange={onOrderChange}
        />
        <p className="text-xs text-on-surface-variant">{t(`tree.order.hint.${kind}`)}</p>
      </div>
    </div>
  );
}
