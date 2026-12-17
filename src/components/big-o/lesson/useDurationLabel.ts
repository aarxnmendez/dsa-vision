import { useTranslation } from "react-i18next";
import { splitDuration } from "../../../data/bigOLesson";
import { useNumberFormat } from "../../../hooks/useNumberFormat";

/** Turns seconds into a readable amount such as "11.6 days" in the active language. */
export function useDurationLabel() {
  const { t } = useTranslation("bigO");
  const amountFormat = useNumberFormat({ maximumSignificantDigits: 3 });

  return (seconds: number) => {
    const { unit, amount } = splitDuration(seconds);
    if (unit === "forever") {
      return t("units.forever");
    }
    const value = amountFormat.format(amount);
    if (unit === "days" || unit === "years") {
      // Plural rules need the amount as shown, so 1.004 days still reads "1 day".
      return t(`units.${unit}`, { count: Number(amount.toPrecision(3)), value });
    }
    return t(`units.${unit}`, { value });
  };
}
