import { useTranslation } from "react-i18next";
import {
  SET_LIST_MAX_SIZE,
  SET_LIST_MIN_SIZE,
  SET_MAX_SIZE,
  SET_MIN_SIZE,
  type SetOperationId,
} from "../../types/hashing";
import { parseCustomArrayInput } from "../../utils/customInput";
import { CustomInputDialog, type CustomInputError } from "./CustomInputDialog";
import { DatasetControls } from "./DatasetControls";
import { OperationChoice } from "./OperationChoice";

interface SetSetupPanelProps {
  operation: SetOperationId;
  list: number[];
  first: number[];
  second: number[];
  onOperationChange: (operation: SetOperationId) => void;
  onSizeChange: (size: number) => void;
  onRandomize: () => void;
  onApplyCustomList: (values: number[]) => void;
  onApplyCustomPair: (first: number[], second: number[]) => void;
}

const OPERATIONS: readonly SetOperationId[] = ["unique", "union", "intersection", "difference"];

export function SetSetupPanel({
  operation,
  list,
  first,
  second,
  onOperationChange,
  onSizeChange,
  onRandomize,
  onApplyCustomList,
  onApplyCustomPair,
}: SetSetupPanelProps) {
  const { t } = useTranslation(["structures", "common"]);
  const isList = operation === "unique";
  const limits = isList
    ? { minElements: SET_LIST_MIN_SIZE, maxElements: SET_LIST_MAX_SIZE }
    : { minElements: SET_MIN_SIZE, maxElements: SET_MAX_SIZE };
  const hint = t("common:dataSetup.arrayValuesHint", {
    min: limits.minElements,
    max: limits.maxElements,
  });

  const applyTexts = (texts: string[]): CustomInputError | null => {
    const values: number[][] = [];
    for (const [field, text] of texts.entries()) {
      const parsed = parseCustomArrayInput(text, { ...limits, preserveOrder: true });
      if ("error" in parsed) {
        return { field, message: parsed.error };
      }
      values.push(parsed.array);
    }
    const [one = [], other = []] = values;
    if (isList) {
      onApplyCustomList(one);
    } else {
      onApplyCustomPair(one, other);
    }
    return null;
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <OperationChoice
          label={t("hashing.operation")}
          value={operation}
          options={OPERATIONS.map((id) => ({
            id,
            label: t(`hashing.set.operations.${id}`),
            note: t(`hashing.set.notes.${id}`),
          }))}
          onChange={onOperationChange}
        />
      </div>

      <DatasetControls
        sizeLabel={t(isList ? "hashing.set.listSize" : "hashing.set.setSize")}
        size={isList ? list.length : first.length}
        sizeMin={limits.minElements}
        sizeMax={limits.maxElements}
        onSizeChange={onSizeChange}
        onRandomize={onRandomize}
        renderDialog={(close) => (
          <CustomInputDialog
            description={t(isList ? "hashing.set.listDescription" : "hashing.set.pairDescription")}
            fields={
              isList
                ? [{ label: t("hashing.set.list"), hint, initial: list.join(", ") }]
                : [
                    { label: t("hashing.set.setA"), hint, initial: first.join(", ") },
                    { label: t("hashing.set.setB"), hint, initial: second.join(", ") },
                  ]
            }
            onClose={close}
            onSubmit={applyTexts}
          />
        )}
      />
    </div>
  );
}
