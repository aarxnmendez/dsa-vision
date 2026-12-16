import { useTranslation } from "react-i18next";

interface KeyboardHintProps {
  /** What the arrow keys move through. */
  arrows: "steps" | "chapters";
  /** What Space does. */
  space: "play" | "animate";
  className?: string;
}

const KEY_CLASS =
  "inline-flex h-[18px] min-w-[18px] items-center justify-center rounded border border-b-2 border-outline bg-surface-container-lowest px-1 font-sans text-[10px] font-bold leading-none text-on-surface";

/** Shortcut reminder for mouse and trackpad users; hidden on touch screens. */
export function KeyboardHint({ arrows, space, className = "" }: KeyboardHintProps) {
  const { t } = useTranslation("common");

  return (
    <p
      aria-label={t("lesson.keys.aria")}
      className={[
        "hidden items-center gap-1 whitespace-nowrap text-[11px] font-semibold text-on-surface-variant [@media(pointer:fine)]:flex",
        className,
      ].join(" ")}
    >
      <kbd className={KEY_CLASS}>←</kbd>
      <kbd className={KEY_CLASS}>→</kbd>
      <span>{t(`lesson.keys.${arrows}`)}</span>
      <span aria-hidden="true" className="px-0.5 text-outline">
        ·
      </span>
      <kbd className={KEY_CLASS}>{t("lesson.keys.space")}</kbd>
      <span>{t(`lesson.keys.${space}`)}</span>
    </p>
  );
}
