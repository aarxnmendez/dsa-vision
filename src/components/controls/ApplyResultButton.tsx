import { buttonLabelClass } from "../ui/buttonLabel";
import { Icon } from "../ui/Icon";

interface ApplyResultButtonProps {
  label: string;
  hint: string;
  isEnabled: boolean;
  onApply: () => void;
}

/** Keeps what an operation leaves behind as the data of the next one. */
export function ApplyResultButton({ label, hint, isEnabled, onApply }: ApplyResultButtonProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <button
        type="button"
        onClick={onApply}
        disabled={!isEnabled}
        className={[
          "btn-3d flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-edge bg-primary px-4 py-3 text-on-primary hover:bg-primary-container hover:text-on-primary-container disabled:cursor-not-allowed disabled:opacity-50",
          buttonLabelClass,
        ].join(" ")}
      >
        <Icon name="check" className="text-[20px]" />
        {label}
      </button>
      <p className="text-xs text-on-surface-variant">{hint}</p>
    </div>
  );
}
