import { useId, type CSSProperties } from "react";
import { sectionLabelClass } from "./sectionLabel";

interface RangeFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

/** Labelled slider that shows its current value. */
export function RangeField({ label, value, min, max, onChange }: RangeFieldProps) {
  const id = useId();
  const progressPercent = max > min ? ((value - min) / (max - min)) * 100 : 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className={sectionLabelClass}>
          {label}
        </label>
        <output
          htmlFor={id}
          className="min-w-10 rounded-lg border-2 border-edge bg-primary-fixed px-2 py-0.5 text-center text-sm font-extrabold tabular-nums text-on-primary-fixed"
        >
          {value}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="tactile-range w-full"
        style={{ "--range-progress": `${progressPercent}%` } as CSSProperties}
      />
    </div>
  );
}
