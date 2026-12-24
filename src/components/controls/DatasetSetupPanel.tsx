import { useTranslation } from "react-i18next";
import { MAX_DATA_SIZE, MIN_DATA_SIZE } from "../../constants/dataLimits";
import {
  parseCustomArrayInput,
  parseOptionalTarget,
  type CustomDatasetPayload,
} from "../../utils/customInput";
import { NumberField } from "../ui/NumberField";
import { CustomInputDialog } from "./CustomInputDialog";
import { DatasetControls } from "./DatasetControls";

interface DatasetSetupPanelProps {
  arraySize: number;
  onArraySizeChange: (size: number) => void;
  onRandomize: () => void;
  onApplyCustomDataset: (payload: CustomDatasetPayload) => void;
  showTargetInput?: boolean;
  array?: number[];
  target?: number;
  onTargetChange?: (target: number) => void;
  preserveArrayOrder?: boolean;
  customInputDescription?: string;
  arrayPlaceholder?: string;
  embedded?: boolean;
  sizeMin?: number;
  sizeMax?: number;
  sizeLabel?: string;
  /** Lowest value that can be typed, when the lesson has its own. */
  valueMin?: number;
}

const DEFAULT_PLACEHOLDER = "4, 10, 18, 23, 42, 55";

/** The data of a lesson that works on a row of numbers. */
export function DatasetSetupPanel({
  arraySize,
  onArraySizeChange,
  onRandomize,
  onApplyCustomDataset,
  showTargetInput = false,
  array,
  target,
  onTargetChange,
  preserveArrayOrder = false,
  customInputDescription,
  arrayPlaceholder = DEFAULT_PLACEHOLDER,
  embedded = false,
  sizeMin = MIN_DATA_SIZE,
  sizeMax = MAX_DATA_SIZE,
  sizeLabel,
  valueMin,
}: DatasetSetupPanelProps) {
  const { t } = useTranslation("common");
  const minElements = Math.max(sizeMin, 1);

  const applyTexts = ([valuesText = "", targetText = ""]: string[]) => {
    const values = parseCustomArrayInput(valuesText, {
      minElements,
      maxElements: sizeMax,
      preserveOrder: preserveArrayOrder,
      valueMin,
    });
    if ("error" in values) {
      return { field: 0, message: values.error };
    }
    const parsedTarget = showTargetInput ? parseOptionalTarget(targetText) : {};
    if ("error" in parsedTarget) {
      return { field: 1, message: parsedTarget.error };
    }
    onApplyCustomDataset({ array: values.array, target: parsedTarget.target });
    return null;
  };

  return (
    <div
      className={["flex flex-col gap-3", embedded ? "" : "overflow-y-auto pr-2"].join(" ")}
    >
      <DatasetControls
        sizeLabel={sizeLabel ?? t("dataSetup.arraySize")}
        size={arraySize}
        sizeMin={sizeMin}
        sizeMax={sizeMax}
        onSizeChange={onArraySizeChange}
        onRandomize={onRandomize}
        renderDialog={(close) => (
          <CustomInputDialog
            description={customInputDescription}
            fields={[
              {
                label: t("dataSetup.arrayValues"),
                hint: t("dataSetup.arrayValuesHint", { min: minElements, max: sizeMax }),
                placeholder: arrayPlaceholder,
                initial: array?.join(", ") ?? "",
              },
              ...(showTargetInput
                ? [
                    {
                      label: t("dataSetup.targetOptional"),
                      placeholder: t("dataSetup.targetPlaceholder"),
                      initial: target === undefined ? "" : String(target),
                    },
                  ]
                : []),
            ]}
            onClose={close}
            onSubmit={applyTexts}
          />
        )}
      >
        {showTargetInput && onTargetChange !== undefined && target !== undefined && (
          <NumberField
            label={t("dataSetup.targetValue")}
            value={target}
            onChange={onTargetChange}
          />
        )}
      </DatasetControls>
    </div>
  );
}
