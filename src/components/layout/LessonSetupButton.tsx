import { useTranslation } from "react-i18next";
import { guideTarget } from "../guide/guideSteps";
import { Icon } from "../ui/Icon";
import { useLessonSetup } from "./lessonSetup";

interface LessonSetupButtonProps {
  /** Runs before the panel opens, such as pausing the playback. */
  onOpen?: () => void;
}

/** "Data" toggle: in the player on desktop, beside the lesson's title on small screens. */
export function LessonSetupButton({ onOpen }: LessonSetupButtonProps) {
  const { t } = useTranslation("common");
  const setup = useLessonSetup();

  if (!setup) {
    return null;
  }

  const handleClick = () => {
    if (setup.isOpen) {
      setup.close();
      return;
    }
    onOpen?.();
    setup.open();
  };

  return (
    <button
      id={setup.toggleId}
      {...guideTarget("data")}
      type="button"
      onClick={handleClick}
      aria-expanded={setup.isOpen}
      aria-controls={setup.panelId}
      aria-label={t("lesson.setupAria")}
      title={t("lesson.setupAria")}
      className={[
        "btn-3d btn-3d-sm flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-edge px-3.5 text-sm font-extrabold max-sm:h-9 max-sm:px-2.5 short:h-10 short:px-3.5",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        setup.isOpen
          ? "bg-primary-fixed text-on-primary-fixed"
          : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
      ].join(" ")}
    >
      <Icon name="sliders" className="text-lg max-[379px]:hidden" filled={false} />
      {t("lesson.setup")}
    </button>
  );
}
