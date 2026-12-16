import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MAX_DATA_SIZE, MIN_DATA_SIZE } from "../../constants/dataLimits";
import type { CustomDatasetPayload } from "../../utils/customInput";
import { buttonLabelClass } from "../ui/buttonLabel";
import { Icon } from "../ui/Icon";
import { NumberField } from "../ui/NumberField";
import { RangeField } from "../ui/RangeField";
import { CustomInputModal } from "./CustomInputModal";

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
}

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
  arrayPlaceholder,
  embedded = false,
  sizeMin = MIN_DATA_SIZE,
  sizeMax = MAX_DATA_SIZE,
  sizeLabel,
}: DatasetSetupPanelProps) {
  const { t } = useTranslation("common");
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [customModalKey, setCustomModalKey] = useState(0);

  const openCustomModal = () => {
    setCustomModalKey((key) => key + 1);
    setIsCustomModalOpen(true);
  };

  const customModalInitialValues =
    array !== undefined ? array.join(", ") : "";

  const customModalInitialTarget =
    showTargetInput && target !== undefined ? String(target) : "";

  return (
    <>
      <div
        className={[
          "flex flex-col gap-3",
          embedded ? "" : "overflow-y-auto pr-2",
        ].join(" ")}
      >
        <div className="bg-surface-container-lowest p-4 rounded-2xl border-2 border-surface-variant flex flex-col gap-4">
          <RangeField
            label={sizeLabel ?? t("dataSetup.arraySize")}
            min={sizeMin}
            max={sizeMax}
            value={arraySize}
            onChange={onArraySizeChange}
          />

          {showTargetInput && onTargetChange !== undefined && target !== undefined && (
            <NumberField
              label={t("dataSetup.targetValue")}
              value={target}
              onChange={onTargetChange}
            />
          )}

          <div className="grid grid-cols-1 gap-3 pt-1 border-t-2 border-surface-container">
            <button
              type="button"
              onClick={onRandomize}
              className={[
                "bg-primary text-on-primary py-3 px-4 rounded-xl border-2 border-edge hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center gap-2 btn-3d w-full cursor-pointer",
                buttonLabelClass,
              ].join(" ")}
            >
              <Icon name="shuffle" className="text-[20px]" />
              {t("dataSetup.randomize")}
            </button>

            <button
              type="button"
              onClick={openCustomModal}
              className={[
                "bg-surface-container-low text-on-surface-variant py-3 px-4 rounded-xl border-2 border-edge hover:bg-surface-container flex items-center justify-center gap-2 btn-3d w-full cursor-pointer",
                buttonLabelClass,
              ].join(" ")}
            >
              <Icon name="edit_note" className="text-[20px]" />
              {t("dataSetup.customInput")}
            </button>
          </div>
        </div>
      </div>

      {isCustomModalOpen && (
        <CustomInputModal
          key={customModalKey}
          initialValues={customModalInitialValues}
          initialTarget={customModalInitialTarget}
          showTargetInput={showTargetInput}
          preserveArrayOrder={preserveArrayOrder}
          minElements={Math.max(sizeMin, 1)}
          maxElements={sizeMax}
          description={customInputDescription}
          arrayPlaceholder={arrayPlaceholder}
          onClose={() => setIsCustomModalOpen(false)}
          onApply={onApplyCustomDataset}
        />
      )}
    </>
  );
}
