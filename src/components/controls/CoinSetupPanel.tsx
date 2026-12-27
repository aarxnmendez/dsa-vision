import { useTranslation } from "react-i18next";
import {
  COIN_MAX_AMOUNT,
  COIN_MAX_KINDS,
  COIN_MIN_AMOUNT,
  COIN_MIN_KINDS,
  type CoinInput,
  type CoinMode,
} from "../../types/techniques";
import { parseCustomArrayInput, parseSingleNumber } from "../../utils/customInput";
import { NumberField } from "../ui/NumberField";
import { CustomInputDialog, type CustomInputError } from "./CustomInputDialog";
import { DatasetControls } from "./DatasetControls";
import { OperationChoice } from "./OperationChoice";

interface CoinSetupPanelProps extends CoinInput {
  mode: CoinMode;
  onModeChange: (mode: CoinMode) => void;
  onKindsChange: (kinds: number) => void;
  onAmountChange: (amount: number) => void;
  onRandomize: () => void;
  onApplyCustomInput: (input: CoinInput) => void;
}

const MODES: readonly CoinMode[] = ["greedy", "dynamic"];

export function CoinSetupPanel({
  mode,
  coins,
  amount,
  onModeChange,
  onKindsChange,
  onAmountChange,
  onRandomize,
  onApplyCustomInput,
}: CoinSetupPanelProps) {
  const { t } = useTranslation("structures");

  const applyTexts = ([coinsText = "", amountText = ""]: string[]): CustomInputError | null => {
    const kinds = parseCustomArrayInput(coinsText, {
      minElements: COIN_MIN_KINDS,
      maxElements: COIN_MAX_KINDS,
      valueMin: COIN_MIN_AMOUNT,
      valueMax: COIN_MAX_AMOUNT,
    });
    if ("error" in kinds) {
      return { field: 0, message: kinds.error };
    }
    const total = parseSingleNumber(amountText, COIN_MIN_AMOUNT, COIN_MAX_AMOUNT);
    if ("error" in total) {
      return { field: 1, message: total.error };
    }
    onApplyCustomInput({ coins: kinds.array, amount: total.value });
    return null;
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-2xl border-2 border-surface-variant bg-surface-container-lowest p-3">
        <OperationChoice
          label={t("techniques.coins.mode")}
          value={mode}
          options={MODES.map((id) => ({
            id,
            label: t(`techniques.coins.modes.${id}`),
            note: t(`techniques.coins.notes.${id}`),
          }))}
          onChange={onModeChange}
        />
      </div>

      <DatasetControls
        sizeLabel={t("techniques.coins.kinds")}
        size={coins.length}
        sizeMin={COIN_MIN_KINDS}
        sizeMax={COIN_MAX_KINDS}
        onSizeChange={onKindsChange}
        onRandomize={onRandomize}
        renderDialog={(close) => (
          <CustomInputDialog
            description={t("techniques.coins.description")}
            fields={[
              {
                label: t("techniques.coins.list"),
                hint: t("techniques.coins.listHint", {
                  min: COIN_MIN_KINDS,
                  max: COIN_MAX_KINDS,
                  from: COIN_MIN_AMOUNT,
                  to: COIN_MAX_AMOUNT,
                }),
                initial: coins.join(", "),
              },
              {
                label: t("techniques.coins.amount"),
                hint: t("techniques.coins.amountHint", {
                  min: COIN_MIN_AMOUNT,
                  max: COIN_MAX_AMOUNT,
                }),
                initial: String(amount),
              },
            ]}
            onClose={close}
            onSubmit={applyTexts}
          />
        )}
      >
        <NumberField
          label={t("techniques.coins.amount")}
          value={amount}
          min={COIN_MIN_AMOUNT}
          max={COIN_MAX_AMOUNT}
          onChange={onAmountChange}
        />
      </DatasetControls>
    </div>
  );
}
