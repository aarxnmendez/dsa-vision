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
              "btn-3d btn-3d-sm cursor-pointer rounded-xl border-2 border-edge px-3 py-2 text-left text-sm font-bold",
              isActive
                ? "bg-primary-fixed text-on-primary-fixed"
                : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
            ].join(" ")}
          >
            {getLabel(option)}
          </button>
        );
      })}
    </div>
  );
}
