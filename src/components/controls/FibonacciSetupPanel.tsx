import { useTranslation } from "react-i18next";
import { FIBONACCI_MAX_N, FIBONACCI_MIN_N, type FibonacciMode } from "../../types/techniques";
import { RangeField } from "../ui/RangeField";
import { OperationChoice } from "./OperationChoice";

interface FibonacciSetupPanelProps {
  mode: FibonacciMode;
  n: number;
  onModeChange: (mode: FibonacciMode) => void;
  onNumberChange: (n: number) => void;
}

const MODES: readonly FibonacciMode[] = ["naive", "memo", "table"];

export function FibonacciSetupPanel({
  mode,
  n,
  onModeChange,
  onNumberChange,
}: FibonacciSetupPanelProps) {
  const { t } = useTranslation("structures");

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <OperationChoice
          label={t("techniques.fibonacci.mode")}
          value={mode}
          options={MODES.map((id) => ({
            id,
            label: t(`techniques.fibonacci.modes.${id}`),
            note: t(`techniques.fibonacci.notes.${id}`),
          }))}
          onChange={onModeChange}
        />
      </div>
      <div className="rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-4">
        <RangeField
          label={t("techniques.fibonacci.number")}
          value={n}
          min={FIBONACCI_MIN_N}
          max={FIBONACCI_MAX_N}
          onChange={onNumberChange}
        />
      </div>
    </div>
  );
}
