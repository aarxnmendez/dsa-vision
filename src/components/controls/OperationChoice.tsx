import { sectionLabelClass } from "../ui/sectionLabel";

interface OperationChoiceProps<T extends string> {
  label: string;
  value: T;
  options: readonly { id: T; label: string; note: string }[];
  onChange: (option: T) => void;
}

/** The operations of a structure, each one with what it costs or does. */
export function OperationChoice<T extends string>({
  label,
  value,
  options,
  onChange,
}: OperationChoiceProps<T>) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className={sectionLabelClass}>{label}</span>
      <div className="grid grid-cols-2 gap-2.5" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={value === option.id}
            className={[
              "btn-3d btn-3d-sm flex min-h-[4.25rem] cursor-pointer flex-col justify-center rounded-xl border-2 border-edge px-3.5 py-3 text-left",
              value === option.id
                ? "bg-primary-fixed text-on-primary-fixed"
                : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
            ].join(" ")}
          >
            <span className="block text-sm font-bold leading-snug">{option.label}</span>
            <span className="mt-1 block text-[11px] leading-relaxed opacity-80">
              {option.note}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
