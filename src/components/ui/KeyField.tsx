import { useId, useState } from "react";
import { sectionLabelClass } from "./sectionLabel";

interface KeyFieldProps {
  label: string;
  hint: string;
  value: string;
  /** Turns what is typed into a key that is allowed. */
  clean: (text: string) => string;
  onChange: (value: string) => void;
}

/** A short word used as a key. It can be cleared while typing; only full keys are reported. */
export function KeyField({ label, hint, value, clean, onChange }: KeyFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState(value);
  const [trackedValue, setTrackedValue] = useState(value);

  if (trackedValue !== value) {
    setTrackedValue(value);
    setDraft(value);
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={sectionLabelClass}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        value={draft}
        onChange={(event) => {
          const next = clean(event.target.value);
          setDraft(next);
          if (next !== "") {
            onChange(next);
          }
        }}
        onBlur={() => setDraft(value)}
        aria-describedby={`${id}-hint`}
        className="w-full rounded-xl border-2 border-outline-variant bg-surface px-3 py-2 text-base font-bold text-on-surface transition-colors focus:border-primary focus:outline-none sm:text-sm"
      />
      <p id={`${id}-hint`} className="text-xs text-on-surface-variant">
        {hint}
      </p>
    </div>
  );
}
