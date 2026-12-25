import { useTranslation } from "react-i18next";
import {
  HASH_MAX_ENTRIES,
  HASH_MAX_KEY_LENGTH,
  HASH_MIN_ENTRIES,
  HASH_MIN_VALUE,
  type HashPair,
  type HashTableOperationId,
} from "../../types/hashing";
import { cleanHashKey, parseHashPairs } from "../../utils/customInput";
import { KeyField } from "../ui/KeyField";
import { NumberField } from "../ui/NumberField";
import { ApplyResultButton } from "./ApplyResultButton";
import { CustomInputDialog } from "./CustomInputDialog";
import { DatasetControls } from "./DatasetControls";
import { OperationChoice } from "./OperationChoice";

interface HashTableSetupPanelProps {
  operation: HashTableOperationId;
  pairs: HashPair[];
  entryKey: string;
  value: number;
  canApply: boolean;
  onOperationChange: (operation: HashTableOperationId) => void;
  onKeyChange: (key: string) => void;
  onValueChange: (value: number) => void;
  onApply: () => void;
  onSizeChange: (size: number) => void;
  onRandomize: () => void;
  onApplyCustomPairs: (pairs: HashPair[]) => void;
}

const OPERATIONS: readonly HashTableOperationId[] = ["put", "get", "remove"];
const LIMITS = { minElements: HASH_MIN_ENTRIES, maxElements: HASH_MAX_ENTRIES };

export function HashTableSetupPanel({
  operation,
  pairs,
  entryKey,
  value,
  canApply,
  onOperationChange,
  onKeyChange,
  onValueChange,
  onApply,
  onSizeChange,
  onRandomize,
  onApplyCustomPairs,
}: HashTableSetupPanelProps) {
  const { t } = useTranslation("structures");

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <OperationChoice
          label={t("hashing.operation")}
          value={operation}
          options={OPERATIONS.map((id) => ({
            id,
            label: t(`hashing.table.operations.${id}`),
            note: t("hashing.averageCost"),
          }))}
          onChange={onOperationChange}
        />
        <KeyField
          label={t("hashing.table.key")}
          hint={t("hashing.table.keyHint", { max: HASH_MAX_KEY_LENGTH })}
          value={entryKey}
          clean={cleanHashKey}
          onChange={onKeyChange}
        />
        {operation === "put" && (
          <NumberField
            label={t("hashing.table.value")}
            value={value}
            min={HASH_MIN_VALUE}
            onChange={onValueChange}
          />
        )}
        {operation !== "get" && (
          <ApplyResultButton
            label={t("hashing.apply")}
            hint={t("hashing.table.applyHint", { min: HASH_MIN_ENTRIES, max: HASH_MAX_ENTRIES })}
            isEnabled={canApply}
            onApply={onApply}
          />
        )}
      </div>

      <DatasetControls
        sizeLabel={t("hashing.table.size")}
        size={pairs.length}
        sizeMin={HASH_MIN_ENTRIES}
        sizeMax={HASH_MAX_ENTRIES}
        onSizeChange={onSizeChange}
        onRandomize={onRandomize}
        renderDialog={(close) => (
          <CustomInputDialog
            description={t("hashing.table.customInputDescription")}
            fields={[
              {
                label: t("hashing.table.customInputLabel"),
                hint: t("hashing.table.customInputHint", {
                  min: HASH_MIN_ENTRIES,
                  max: HASH_MAX_ENTRIES,
                }),
                placeholder: "leo: 23, sara: 45, max: 61",
                initial: pairs.map((pair) => `${pair.key}: ${pair.value}`).join(", "),
              },
            ]}
            onClose={close}
            onSubmit={([text = ""]) => {
              const parsed = parseHashPairs(text, LIMITS);
              if ("error" in parsed) {
                return { field: 0, message: parsed.error };
              }
              onApplyCustomPairs(parsed.pairs);
              return null;
            }}
          />
        )}
      />
    </div>
  );
}
