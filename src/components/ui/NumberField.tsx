import { useId, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { MAX_DATA_VALUE, MIN_DATA_VALUE } from "../../constants/dataLimits";
import { sectionLabelClass } from "./sectionLabel";

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

const INTEGER_PATTERN = /^-?\d+$/;
/** Number inputs accept these, but the data is made of whole numbers. */
const BLOCKED_KEYS = new Set(["e", "E", "+", ".", ","]);

/**
 * Whole number with limits. The text is free while typing, so it can be cleared; only
 * valid numbers are reported, and leaving the field settles anything else.
 */
export function NumberField({
  label,
  value,
  onChange,
  min = MIN_DATA_VALUE,
  max = MAX_DATA_VALUE,
}: NumberFieldProps) {
  const { t } = useTranslation("common");
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  const [trackedValue, setTrackedValue] = useState(value);

  if (trackedValue !== value) {
    setTrackedValue(value);
    if (Number(draft) !== value || draft.trim() === "") {
      setDraft(String(value));
    }
  }

  const parsed = INTEGER_PATTERN.test(draft) ? Number(draft) : null;
  const isOutOfRange = parsed !== null && (parsed < min || parsed > max);

  const handleChange = (text: string) => {
    setDraft(text);
    if (INTEGER_PATTERN.test(text) && Number(text) >= min && Number(text) <= max) {
      onChange(Number(text));
    }
  };

  const settle = () => {
    const settled = parsed === null ? value : Math.min(Math.max(parsed, min), max);
    setDraft(String(settled));
    if (settled !== value) {
      onChange(settled);
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (BLOCKED_KEYS.has(event.key) || (event.key === "-" && min >= 0)) {
      event.preventDefault();
    } else if (event.key === "Enter") {
      settle();
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={sectionLabelClass}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        step={1}
        min={min}
        max={max}
        value={draft}
        onChange={(event) => handleChange(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={settle}
        aria-invalid={isOutOfRange}
        aria-describedby={isOutOfRange ? `${id}-error` : undefined}
        className={[
          "no-spinner w-full rounded-xl border-2 bg-surface px-3 py-2 text-base font-bold tabular-nums text-on-surface transition-colors focus:outline-none sm:text-sm",
          isOutOfRange ? "border-error" : "border-outline-variant focus:border-primary",
        ].join(" ")}
      />
      {isOutOfRange && (
        <p id={`${id}-error`} role="alert" className="text-xs font-semibold text-error">
          {t("validation.valueRange", { min, max })}
        </p>
      )}
    </div>
  );
}
