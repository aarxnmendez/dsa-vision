import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { formatModuleNumber, type LessonPosition } from "../../data/course";
import { useLessonTitle } from "../../hooks/useLessonTitle";
import { Icon } from "../ui/Icon";

interface LessonBreadcrumbProps {
  position: LessonPosition;
}

const ARROW_CLASS =
  "flex size-8 shrink-0 items-center justify-center rounded-lg text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface";

/** "02 Linear structures · Lesson 3 of 4" with arrows to the neighbouring lessons. */
export function LessonBreadcrumb({ position }: LessonBreadcrumbProps) {
  const { t } = useTranslation("common");
  const lessonTitle = useLessonTitle();
  const { previous, next } = position;

  return (
    <div className="hidden min-w-0 items-center gap-1 pl-2 md:flex">
      {previous ? (
        <Link
          to={previous.route}
          className={ARROW_CLASS}
          aria-label={`${t("course.previousLesson")}: ${lessonTitle(previous)}`}
          title={lessonTitle(previous)}
        >
          <Icon name="chevron_left" filled={false} />
        </Link>
      ) : (
        <span className={`${ARROW_CLASS} pointer-events-none opacity-30`} aria-hidden="true">
          <Icon name="chevron_left" filled={false} />
        </span>
      )}

      <p className="flex min-w-0 items-center gap-2 truncate text-sm">
        <span className="font-black tabular-nums text-primary">
          {formatModuleNumber(position.moduleNumber)}
        </span>
        <span className="truncate font-bold text-on-surface">
          {t(`course.modules.${position.module.id}`)}
        </span>
        <span className="hidden shrink-0 text-on-surface-variant lg:inline">
          · {t("course.lessonOf", {
            current: position.lessonNumber,
            total: position.module.lessons.length,
          })}
        </span>
      </p>

      {next ? (
        <Link
          to={next.route}
          className={ARROW_CLASS}
          aria-label={`${t("course.nextLesson")}: ${lessonTitle(next)}`}
          title={lessonTitle(next)}
        >
          <Icon name="chevron_right" filled={false} />
        </Link>
      ) : (
        <span className={`${ARROW_CLASS} pointer-events-none opacity-30`} aria-hidden="true">
          <Icon name="chevron_right" filled={false} />
        </span>
      )}
    </div>
  );
}
