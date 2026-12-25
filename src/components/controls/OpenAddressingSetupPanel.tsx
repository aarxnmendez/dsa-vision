import { useTranslation } from "react-i18next";
import {
  OPEN_MAX_KEYS,
  OPEN_MIN_KEY,
  OPEN_MIN_KEYS,
  type OpenAddressingOperationId,
  type ProbingKind,
} from "../../types/hashing";
import { NumberField } from "../ui/NumberField";
import { sectionLabelClass } from "../ui/sectionLabel";
import { SegmentedChoice } from "../ui/SegmentedChoice";
import { ApplyResultButton } from "./ApplyResultButton";
import { DatasetSetupPanel } from "./DatasetSetupPanel";
import { OperationChoice } from "./OperationChoice";

interface OpenAddressingSetupPanelProps {
  operation: OpenAddressingOperationId;
  kind: ProbingKind;
  keys: number[];
  entryKey: number;
  canApply: boolean;
  onOperationChange: (operation: OpenAddressingOperationId) => void;
  onKindChange: (kind: ProbingKind) => void;
  onKeyChange: (key: number) => void;
  onApply: () => void;
  onSizeChange: (size: number) => void;
  onRandomize: () => void;
  onApplyCustomKeys: (keys: number[]) => void;
}

const OPERATIONS: readonly OpenAddressingOperationId[] = ["insert", "search", "delete"];
const KINDS: readonly ProbingKind[] = ["linear", "double"];

export function OpenAddressingSetupPanel({
  operation,
  kind,
  keys,
  entryKey,
  canApply,
  onOperationChange,
  onKindChange,
  onKeyChange,
  onApply,
  onSizeChange,
  onRandomize,
  onApplyCustomKeys,
}: OpenAddressingSetupPanelProps) {
  const { t } = useTranslation("structures");

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <OperationChoice
          label={t("hashing.operation")}
          value={operation}
          options={OPERATIONS.map((id) => ({
            id,
            label: t(`hashing.open.operations.${id}`),
            note: t("hashing.averageCost"),
          }))}
          onChange={onOperationChange}
        />
        <NumberField
          label={t(`hashing.open.key.${operation}`)}
          value={entryKey}
          min={OPEN_MIN_KEY}
          onChange={onKeyChange}
        />
        {operation !== "search" && (
          <ApplyResultButton
            label={t("hashing.apply")}
            hint={t("hashing.open.applyHint", { min: OPEN_MIN_KEYS, max: OPEN_MAX_KEYS })}
            isEnabled={canApply}
            onApply={onApply}
          />
        )}
      </div>

      <div className="flex flex-col gap-1.5 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <span className={sectionLabelClass}>{t("hashing.open.kind.title")}</span>
        <SegmentedChoice
          label={t("hashing.open.kind.title")}
          value={kind}
          options={KINDS}
          getLabel={(option) => t(`hashing.open.kind.${option}`)}
          onChange={onKindChange}
        />
        <p className="text-xs text-on-surface-variant">{t(`hashing.open.kindHint.${kind}`)}</p>
      </div>

      <DatasetSetupPanel
        embedded
        preserveArrayOrder
        sizeLabel={t("hashing.open.size")}
        sizeMin={OPEN_MIN_KEYS}
        sizeMax={OPEN_MAX_KEYS}
        valueMin={OPEN_MIN_KEY}
        arraySize={keys.length}
        array={keys}
        customInputDescription={t("hashing.open.customInputDescription")}
        arrayPlaceholder="5, 16, 27, 38"
        onArraySizeChange={onSizeChange}
        onRandomize={onRandomize}
        onApplyCustomDataset={({ array }) => onApplyCustomKeys(array)}
      />
    </div>
  );
}
