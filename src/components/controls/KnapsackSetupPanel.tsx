import { useTranslation } from "react-i18next";
import {
  KNAPSACK_MAX_CAPACITY,
  KNAPSACK_MAX_ITEMS,
  KNAPSACK_MAX_VALUE,
  KNAPSACK_MIN_CAPACITY,
  KNAPSACK_MIN_ITEMS,
  type KnapsackInput,
  type KnapsackItem,
} from "../../types/techniques";
import { parseSingleNumber, parseKnapsackItems } from "../../utils/customInput";
import { NumberField } from "../ui/NumberField";
import { CustomInputDialog, type CustomInputError } from "./CustomInputDialog";
import { DatasetControls } from "./DatasetControls";

interface KnapsackSetupPanelProps extends KnapsackInput {
  onSizeChange: (count: number) => void;
  onCapacityChange: (capacity: number) => void;
  onRandomize: () => void;
  onApplyCustomInput: (items: Omit<KnapsackItem, "id">[], capacity: number) => void;
}

export function KnapsackSetupPanel({
  items,
  capacity,
  onSizeChange,
  onCapacityChange,
  onRandomize,
  onApplyCustomInput,
}: KnapsackSetupPanelProps) {
  const { t } = useTranslation("structures");

  const applyTexts = ([itemsText = "", capacityText = ""]: string[]): CustomInputError | null => {
    const parsed = parseKnapsackItems(itemsText);
    if ("error" in parsed) {
      return { field: 0, message: parsed.error };
    }
    const limit = parseSingleNumber(capacityText, KNAPSACK_MIN_CAPACITY, KNAPSACK_MAX_CAPACITY);
    if ("error" in limit) {
      return { field: 1, message: limit.error };
    }
    onApplyCustomInput(parsed.items, limit.value);
    return null;
  };

  return (
    <DatasetControls
      sizeLabel={t("techniques.knapsack.size")}
      size={items.length}
      sizeMin={KNAPSACK_MIN_ITEMS}
      sizeMax={KNAPSACK_MAX_ITEMS}
      onSizeChange={onSizeChange}
      onRandomize={onRandomize}
      renderDialog={(close) => (
        <CustomInputDialog
          description={t("techniques.knapsack.description")}
          fields={[
            {
              label: t("techniques.knapsack.list"),
              hint: t("techniques.knapsack.listHint", {
                min: KNAPSACK_MIN_ITEMS,
                max: KNAPSACK_MAX_ITEMS,
                weight: KNAPSACK_MAX_CAPACITY,
                value: KNAPSACK_MAX_VALUE,
              }),
              initial: items.map(({ weight, value }) => `${weight}: ${value}`).join(", "),
            },
            {
              label: t("techniques.knapsack.capacity"),
              hint: t("techniques.knapsack.capacityHint", {
                min: KNAPSACK_MIN_CAPACITY,
                max: KNAPSACK_MAX_CAPACITY,
              }),
              initial: String(capacity),
            },
          ]}
          onClose={close}
          onSubmit={applyTexts}
        />
      )}
    >
      <NumberField
        label={t("techniques.knapsack.capacity")}
        value={capacity}
        min={KNAPSACK_MIN_CAPACITY}
        max={KNAPSACK_MAX_CAPACITY}
        onChange={onCapacityChange}
      />
    </DatasetControls>
  );
}
