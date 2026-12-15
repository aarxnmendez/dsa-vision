import { useEffect, useId, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { APP_ROUTES } from "../../constants/routes";
import { Icon } from "../ui/Icon";

interface ComplexityInfoPopoverProps {
  label: string;
  /** Compact text shown on the chip; the full label stays available to screen readers. */
  value: string;
  variant: "time" | "space";
  popoverTitle: string;
  popoverText: string;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const variantClasses = {
  time: "bg-secondary-fixed text-on-secondary-fixed hover:brightness-105",
  space:
    "bg-tertiary-fixed text-on-tertiary-fixed hover:brightness-105",
};

const iconNames = {
  time: "timer",
  space: "memory",
} as const;

export function ComplexityInfoPopover({
  label,
  value,
  variant,
  popoverTitle,
  popoverText,
  isOpen,
  onToggle,
  onClose,
}: ComplexityInfoPopoverProps) {
  const { t } = useTranslation("common");
  const location = useLocation();
  const popoverId = useId();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={popoverId}
        aria-label={label}
        title={label}
        className={[
          "btn-3d btn-3d-sm inline-flex h-9 items-center gap-1.5 rounded-xl border-2 border-edge px-2.5 text-sm max-sm:gap-1 max-sm:px-2 font-extrabold tabular-nums cursor-pointer",
          variantClasses[variant],
          isOpen ? "ring-2 ring-primary ring-offset-2 ring-offset-surface" : "",
        ].join(" ")}
      >
        <Icon name={iconNames[variant]} className="text-[16px] max-[339px]:hidden" />
        {value}
        <span
          className={[
            "inline-flex size-4 items-center justify-center rounded-full border max-sm:hidden short:inline-flex text-[10px] font-black",
            variant === "time"
              ? "bg-on-secondary-fixed/10 border-on-secondary-fixed/30 text-on-secondary-fixed"
              : "bg-on-tertiary-fixed/10 border-on-tertiary-fixed/30 text-on-tertiary-fixed",
          ].join(" ")}
          aria-hidden="true"
        >
          ?
        </span>
      </button>

      {isOpen && (
        <div
          id={popoverId}
          role="dialog"
          aria-label={popoverTitle}
          className="fixed inset-x-4 z-50 mt-3 rounded-2xl border-2 border-edge bg-surface-container-lowest p-5 text-left shadow-[4px_4px_0_var(--color-edge-shadow)] sm:absolute sm:inset-x-auto sm:left-0 sm:top-full sm:w-80"
        >
          <div
            className="absolute -top-2 left-6 hidden h-4 w-4 rotate-45 border-l-2 border-t-2 border-edge bg-surface-container-lowest sm:block"
            aria-hidden="true"
          />
          <h4 className="font-headline-md text-headline-md font-black text-on-surface mb-2 relative">
            {popoverTitle}
          </h4>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed relative">
            {popoverText}
          </p>
          <Link
            to={APP_ROUTES.bigONotation}
            state={{ from: location.pathname }}
            onClick={onClose}
            className="mt-4 inline-flex items-center gap-1 font-body-md text-body-md text-primary hover:underline cursor-pointer transition-colors whitespace-nowrap relative"
          >
            {t("complexity.learnMore")}
          </Link>
        </div>
      )}
    </div>
  );
}
