import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  COURSE_MODULES,
  UPCOMING_MODULES,
  formatModuleNumber,
} from "../../data/course";
import { useLessonTitle } from "../../hooks/useLessonTitle";
import { Icon } from "../ui/Icon";

/** The learning route as module cards, each listing its lessons. */
export function RouteOverview() {
  const { t } = useTranslation("catalog");
  const { t: tCommon } = useTranslation("common");
  const lessonTitle = useLessonTitle();

  return (
    <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {COURSE_MODULES.map((module, moduleIndex) => (
        <li
          key={module.id}
          className="tactile-card flex flex-col gap-3 rounded-2xl bg-surface-container-lowest p-4"
        >
          <div className="flex items-center gap-3">
            <span className="depth flex size-11 shrink-0 items-center justify-center rounded-xl border-2 border-edge bg-primary text-base font-black tabular-nums text-on-primary">
              {formatModuleNumber(moduleIndex + 1)}
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-black leading-tight text-on-surface">
                {tCommon(`course.modules.${module.id}`)}
              </h3>
              <p className="text-xs font-semibold text-on-surface-variant">
                {t("home.lessons", { count: module.lessons.length })}
              </p>
            </div>
          </div>
          <ul className="flex flex-col gap-0.5 border-t-2 border-surface-variant pt-2">
            {module.lessons.map((lesson) => (
              <li key={lesson.id}>
                <Link
                  to={lesson.route}
                  className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm font-bold text-on-surface transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <span className="min-w-0 truncate">{lessonTitle(lesson)}</span>
                  <Icon
                    name="arrow_forward"
                    filled={false}
                    className="shrink-0 text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}

      <li className="flex flex-col gap-3 rounded-2xl border-2 border-dashed border-outline-variant p-4">
        <p className="text-xs font-black uppercase tracking-wider text-on-surface-variant">
          {t("home.soon")}
        </p>
        <ul className="flex flex-col gap-2.5">
          {UPCOMING_MODULES.map((moduleId, index) => (
            <li key={moduleId} className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-outline text-sm font-black tabular-nums text-on-surface-variant">
                {formatModuleNumber(COURSE_MODULES.length + index + 1)}
              </span>
              <span className="text-sm font-bold text-on-surface-variant">
                {tCommon(`course.upcoming.${moduleId}`)}
              </span>
            </li>
          ))}
        </ul>
      </li>
    </ol>
  );
}
