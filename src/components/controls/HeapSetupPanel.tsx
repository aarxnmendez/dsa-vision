import { useTranslation } from "react-i18next";
import {
  TREE_MAX_SIZE,
  TREE_MIN_SIZE,
  type HeapKind,
  type HeapOperationId,
} from "../../types/tree";
import { NumberField } from "../ui/NumberField";
import { sectionLabelClass } from "../ui/sectionLabel";
import { SegmentedChoice } from "../ui/SegmentedChoice";
import { ApplyResultButton } from "./ApplyResultButton";
import { DatasetSetupPanel } from "./DatasetSetupPanel";
import { OperationChoice } from "./OperationChoice";

interface HeapSetupPanelProps {
  kind: HeapKind;
  operation: HeapOperationId;
  values: number[];
  value: number;
  canApply: boolean;
  onKindChange: (kind: HeapKind) => void;
  onOperationChange: (operation: HeapOperationId) => void;
  onValueChange: (value: number) => void;
  onApply: () => void;
  onSizeChange: (size: number) => void;
  onRandomize: () => void;
  onApplyCustomDataset: (values: number[]) => void;
}

const OPERATIONS: readonly { id: HeapOperationId; cost: string }[] = [
  { id: "insert", cost: "O(log n)" },
  { id: "extract", cost: "O(log n)" },
  { id: "peek", cost: "O(1)" },
  { id: "build", cost: "O(n)" },
];

export function HeapSetupPanel({
  kind,
  operation,
  values,
  value,
  canApply,
  onKindChange,
  onOperationChange,
  onValueChange,
  onApply,
  onSizeChange,
  onRandomize,
  onApplyCustomDataset,
}: HeapSetupPanelProps) {
  const { t } = useTranslation("structures");
  const mutates = operation === "insert" || operation === "extract";

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <span className={sectionLabelClass}>{t("tree.heap.kind")}</span>
        <SegmentedChoice
          label={t("tree.heap.kind")}
          value={kind}
          options={["max", "min"] as const}
          getLabel={(option) => t(`tree.heap.kinds.${option}`)}
          onChange={onKindChange}
        />
        <p className="text-xs text-on-surface-variant">{t(`tree.heap.kindHint.${kind}`)}</p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <OperationChoice
          label={t("tree.operation")}
          value={operation}
          options={OPERATIONS.map(({ id, cost }) => ({
            id,
            label: t(`tree.heap.operations.${id}`),
            note: cost,
          }))}
          onChange={onOperationChange}
        />
        {operation === "insert" && (
          <NumberField label={t("tree.value.insert")} value={value} onChange={onValueChange} />
        )}
        {mutates && (
          <ApplyResultButton
            label={t("tree.heap.apply")}
            hint={t("tree.heap.applyHint", { min: TREE_MIN_SIZE, max: TREE_MAX_SIZE })}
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
        customInputDescription={t("tree.heap.customInputDescription")}
        arrayPlaceholder="50, 30, 70, 20, 40"
        onArraySizeChange={onSizeChange}
        onRandomize={onRandomize}
        onApplyCustomDataset={({ array }) => onApplyCustomDataset(array)}
      />
    </div>
  );
}
