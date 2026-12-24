import { useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { buttonLabelClass } from "../ui/buttonLabel";
import { Icon } from "../ui/Icon";
import { RangeField } from "../ui/RangeField";

interface DatasetControlsProps {
  sizeLabel: string;
  size: number;
  sizeMin: number;
  sizeMax: number;
  onSizeChange: (size: number) => void;
  onRandomize: () => void;
  /** The dialog to type the data; it is only asked for while it is open. */
  renderDialog: (close: () => void) => ReactNode;
  /** Any other field of the data, under its size. */
  children?: ReactNode;
}

/** Size of the data of a lesson, and the buttons to draw it at random or type it. */
export function DatasetControls({
  sizeLabel,
  size,
  sizeMin,
  sizeMax,
  onSizeChange,
  onRandomize,
  renderDialog,
  children,
}: DatasetControlsProps) {
  const { t } = useTranslation("common");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <div className="bg-surface-container-lowest p-4 rounded-2xl border-2 border-surface-variant flex flex-col gap-4">
        <RangeField
          label={sizeLabel}
          min={sizeMin}
          max={sizeMax}
          value={size}
          onChange={onSizeChange}
        />

        {children}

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
            onClick={() => setIsDialogOpen(true)}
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

      {isDialogOpen && renderDialog(() => setIsDialogOpen(false))}
    </>
  );
}
