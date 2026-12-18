import type { KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { wasFocusedByPointer } from "../../utils/keyboard";
import { guideTarget, type GuideTarget } from "../guide/guideSteps";
import { Icon, type IconName } from "../ui/Icon";

export type LessonView = "visual" | "code" | "theory";

/** Tabs the lesson guide points at: the code on a phone, the theory everywhere. */
const GUIDE_TABS: Partial<Record<LessonView, GuideTarget>> = {
  code: "tab-code",
  theory: "tab-theory",
};

const VIEW_ICONS: Record<LessonView, IconName> = {
  visual: "eye",
  code: "code",
  theory: "theory",
};

interface ViewTabsProps<View extends LessonView> {
  views: readonly View[];
  value: View;
  onChange: (view: View) => void;
  idPrefix: string;
  /** Hug the labels instead of sharing the full width. */
  compact?: boolean;
}

/** Index the key moves to, or null when the key does nothing here. */
function targetIndex(key: string, index: number, count: number): number | null {
  switch (key) {
    case "ArrowRight":
      return (index + 1) % count;
    case "ArrowLeft":
      return (index - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

export function ViewTabs<View extends LessonView>({
  views,
  value,
  onChange,
  idPrefix,
  compact = false,
}: ViewTabsProps<View>) {
  const { t } = useTranslation("common");

  // After a mouse click the arrows keep moving the steps of the lesson.
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (wasFocusedByPointer(event.currentTarget)) {
      return;
    }
    const index = targetIndex(event.key, views.indexOf(value), views.length);
    if (index === null) {
      return;
    }
    event.preventDefault();
    onChange(views[index]);
    document.getElementById(`${idPrefix}-tab-${views[index]}`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={t("lesson.viewsAria")}
      className={[
        "shrink-0 gap-1 rounded-xl bg-surface-container",
        compact ? "inline-flex p-0.5" : "flex p-1",
      ].join(" ")}
    >
      {views.map((view) => {
        const isSelected = view === value;
        const guideTab = GUIDE_TABS[view];
        return (
          <button
            key={view}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${view}`}
            {...(guideTab ? guideTarget(guideTab) : {})}
            aria-selected={isSelected}
            aria-controls={`${idPrefix}-panel-${view}`}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(view)}
            onKeyDown={handleKeyDown}
            className={[
              "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border-2 font-extrabold transition-colors",
              compact ? "px-2.5 py-1 text-[13px]" : "flex-1 px-3 py-1.5 text-sm short:px-1 short:py-0.5",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary",
              isSelected
                ? "border-edge bg-surface-container-lowest text-on-surface shadow-[0_2px_0_var(--color-edge-shadow)]"
                : "border-transparent text-on-surface-variant hover:bg-surface-container-lowest hover:text-on-surface",
            ].join(" ")}
          >
            <Icon name={VIEW_ICONS[view]} className="text-base" filled={false} />
            {t(`lesson.views.${view}`)}
          </button>
        );
      })}
    </div>
  );
}
