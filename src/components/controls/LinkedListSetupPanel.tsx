import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import type {
  LinkedListOperationId,
  LinkedListType,
} from "../../types/linkedListStructure";
import { DatasetSetupPanel } from "./DatasetSetupPanel";
import { Select } from "../ui/Select";
import { NumberField } from "../ui/NumberField";
import { sectionLabelClass } from "../ui/sectionLabel";

interface LinkedListSetupPanelProps {
  values: number[];
  listSize: number;
  listType: LinkedListType;
  operation: LinkedListOperationId;
  operationIndex: number;
  operationValue: number;
  searchTarget: number;
  needsIndexInput: boolean;
  needsValueInput: boolean;
  needsSearchTarget: boolean;
  onListSizeChange: (size: number) => void;
  onRandomize: () => void;
  onApplyCustomDataset: (values: number[]) => void;
  onListTypeChange: (type: LinkedListType) => void;
  onOperationChange: (operation: LinkedListOperationId) => void;
  onOperationIndexChange: (index: number) => void;
  onOperationValueChange: (value: number) => void;
  onSearchTargetChange: (target: number) => void;
}

const LIST_TYPE_IDS: LinkedListType[] = ["singly", "doubly", "circular"];

const LIST_TYPE_LABEL_KEYS = {
  singly: "linkedList.types.singly",
  doubly: "linkedList.types.doubly",
  circular: "linkedList.types.circular",
} as const satisfies Record<LinkedListType, string>;

const OPERATION_IDS: LinkedListOperationId[] = [
  "insert-at-head",
  "insert-at-tail",
  "insert-at-index",
  "delete-head",
  "delete-tail",
  "delete-value",
  "search",
  "reverse",
];

const OPERATION_LABEL_KEYS = {
  "insert-at-head": "linkedList.operations.insertAtHead",
  "insert-at-tail": "linkedList.operations.insertAtTail",
  "insert-at-index": "linkedList.operations.insertAtIndex",
  "delete-head": "linkedList.operations.deleteHead",
  "delete-tail": "linkedList.operations.deleteTail",
  "delete-value": "linkedList.operations.deleteValue",
  search: "linkedList.operations.search",
  reverse: "linkedList.operations.reverse",
} as const satisfies Record<LinkedListOperationId, string>;

function operationCost(operation: LinkedListOperationId, listType: LinkedListType): string {
  const isConstant =
    operation === "insert-at-head" ||
    operation === "insert-at-tail" ||
    operation === "delete-head" ||
    (operation === "delete-tail" && listType === "doubly");
  return isConstant ? "O(1)" : "O(n)";
}

export function LinkedListSetupPanel({
  values,
  listSize,
  listType,
  operation,
  operationIndex,
  operationValue,
  searchTarget,
  needsIndexInput,
  needsValueInput,
  needsSearchTarget,
  onListSizeChange,
  onRandomize,
  onApplyCustomDataset,
  onListTypeChange,
  onOperationChange,
  onOperationIndexChange,
  onOperationValueChange,
  onSearchTargetChange,
}: LinkedListSetupPanelProps) {
  const { t } = useTranslation("structures");

  const operationOptions = useMemo(
    () =>
      OPERATION_IDS.map((id) => ({
        value: id,
        label: `${t(OPERATION_LABEL_KEYS[id])} · ${operationCost(id, listType)}`,
      })),
    [listType, t],
  );

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3 flex flex-col gap-3">
        <div className="flex flex-col gap-1.5">
          <span className={sectionLabelClass}>{t("linkedList.listType")}</span>
          <div className="grid grid-cols-3 gap-2">
            {LIST_TYPE_IDS.map((id) => {
              const isActive = listType === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onListTypeChange(id)}
                  aria-pressed={isActive}
                  className={[
                    "rounded-xl btn-3d btn-3d-sm border-2 border-edge px-2 py-2 text-center text-sm font-semibold cursor-pointer",
                    isActive
                      ? "bg-primary-fixed text-on-primary-fixed"
                      : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
                  ].join(" ")}
                >
                  {t(LIST_TYPE_LABEL_KEYS[id])}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="linked-list-operation-select" className={sectionLabelClass}>
            {t("linkedList.operation")}
          </label>
          <Select
            id="linked-list-operation-select"
            value={operation}
            options={operationOptions}
            onChange={onOperationChange}
            ariaLabel={t("linkedList.operationAria")}
          />
        </div>

        {needsIndexInput && (
          <NumberField
            label={t("linkedList.index")}
            value={operationIndex}
            min={0}
            max={values.length}
            onChange={onOperationIndexChange}
          />
        )}

        {needsValueInput && (
          <NumberField
            label={t("linkedList.valueToInsert")}
            value={operationValue}
            onChange={onOperationValueChange}
          />
        )}

        {needsSearchTarget && (
          <NumberField
            label={t("linkedList.searchTarget")}
            value={searchTarget}
            onChange={onSearchTargetChange}
          />
        )}
      </div>

      <DatasetSetupPanel
        embedded
        sizeLabel={t("linkedList.size")}
        arraySize={listSize}
        onArraySizeChange={onListSizeChange}
        onRandomize={onRandomize}
        preserveArrayOrder
        array={values}
        customInputDescription={t("linkedList.customInputDescription")}
        arrayPlaceholder="42, 17, 83, 5, 61"
        onApplyCustomDataset={({ array }) => onApplyCustomDataset(array)}
      />
    </div>
  );
}
