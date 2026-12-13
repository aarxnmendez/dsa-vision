export function SegmentedChoice<T extends string>({
  label,
  value,
  options,
  getLabel,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  getLabel: (option: T) => string;
  onChange: (option: T) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2" role="group" aria-label={label}>
      {options.map((option) => {
        const isActive = option === value;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={isActive}
            className={[
              "cursor-pointer rounded-xl border-2 px-3 py-2 text-left text-sm font-semibold transition-colors",
              isActive
                ? "border-primary bg-primary-fixed text-primary"
                : "border-surface-variant bg-surface text-on-surface-variant hover:border-primary/40",
            ].join(" ")}
          >
            {getLabel(option)}
          </button>
        );
      })}
    </div>
  );
}
