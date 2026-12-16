import { useTranslation } from "react-i18next";
import { Icon } from "../ui/Icon";

interface StatusCardProps {
  title: string;
  detail: string;
  pointerMovement?: string | string[];
  isSuccess?: boolean;
  isError?: boolean;
}

/** Narration of the current step: what happens and why. */
export function StatusCard({
  title,
  detail,
  pointerMovement,
  isSuccess = false,
  isError = false,
}: StatusCardProps) {
  const { t } = useTranslation("common");
  const pointerLines = pointerMovement
    ? Array.isArray(pointerMovement)
      ? pointerMovement
      : [pointerMovement]
    : [];

  return (
    <div className="flex flex-col gap-0.5 group-data-title-only/narration:mt-0 sm:mt-1 sm:gap-1 lg:mt-2.5 low:mt-2 short:mt-0">
      {isSuccess && !isError && (
        <span className="mb-0.5 inline-flex w-fit items-center gap-1 rounded-full border-2 border-edge bg-state-done px-2 py-0.5 text-[11px] font-extrabold text-state-ink max-lg:absolute max-lg:right-3 max-lg:top-2.5 low:hidden short:hidden">
          <Icon name="check" className="text-xs" />
          {t("lesson.done")}
        </span>
      )}
      <p
        className={[
          "text-base font-black leading-snug sm:text-lg lg:text-xl low:text-lg",
          isError ? "text-error" : "text-on-surface",
          isSuccess ? "max-sm:pr-28 short:pr-0" : "",
        ].join(" ")}
      >
        {title}
      </p>
      <p className="text-sm leading-relaxed text-on-surface-variant group-data-title-only/narration:hidden max-lg:leading-snug">
        {detail}
      </p>
      {pointerLines.map((line, lineIndex) => (
        <p
          key={`${lineIndex}-${line}`}
          className="text-sm font-bold leading-snug text-primary group-data-title-only/narration:hidden"
        >
          {line}
        </p>
      ))}
    </div>
  );
}
