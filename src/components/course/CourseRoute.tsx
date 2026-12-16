import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  COURSE_MODULES,
  UPCOMING_MODULES,
  formatModuleNumber,
  type CourseModuleId,
} from "../../data/course";
import { useLessonTitle } from "../../hooks/useLessonTitle";
import { Icon } from "../ui/Icon";

interface CourseRouteProps {
  /** Called after a lesson link is followed, so a drawer can close. */
  onNavigate?: () => void;
}

const MODULE_NUMBER_CLASS =
  "flex h-6 min-w-7 shrink-0 items-center justify-center rounded-md border-2 border-edge px-1 text-[11px] font-black tabular-nums";

function findModuleOf(pathname: string): CourseModuleId | null {
  const module = COURSE_MODULES.find((candidate) =>
    candidate.lessons.some((lesson) => lesson.route === pathname),
  );
  return module?.id ?? null;
}

function openSetFor(moduleId: CourseModuleId | null): Set<CourseModuleId> {
  return new Set(moduleId ? [moduleId] : []);
}

/**
 * The learning route as folders: only the module of the open lesson starts
 * expanded, and the visitor can open or close any other one.
 */
export function CourseRoute({ onNavigate }: CourseRouteProps) {
  const { t } = useTranslation("common");
  const { pathname } = useLocation();
  const lessonTitle = useLessonTitle();
  const currentModule = findModuleOf(pathname);
  const [openModules, setOpenModules] = useState(() => openSetFor(currentModule));
  const [trackedModule, setTrackedModule] = useState(currentModule);

  // Moving to a lesson of another module folds the route around it again.
  if (trackedModule !== currentModule) {
    setTrackedModule(currentModule);
    setOpenModules(openSetFor(currentModule));
  }

  const toggleModule = (moduleId: CourseModuleId) => {
    setOpenModules((previous) => {
      const next = new Set(previous);
      if (next.has(moduleId)) {
        next.delete(moduleId);
      } else {
        next.add(moduleId);
      }
      return next;
    });
  };

  return (
    <nav aria-label={t("course.routeAria")} className="flex flex-col gap-1">
      {COURSE_MODULES.map((module, moduleIndex) => {
        const containsCurrent = module.id === currentModule;
        const isOpen = openModules.has(module.id);
        const listId = `route-module-${module.id}`;

        return (
          <section key={module.id}>
            <h2>
              <button
                type="button"
                onClick={() => toggleModule(module.id)}
                aria-expanded={isOpen}
                aria-controls={listId}
                className="group flex w-full items-center gap-2 rounded-lg px-1.5 py-2 text-left text-xs font-black uppercase tracking-wider text-on-surface transition-colors hover:bg-surface-container"
              >
                <span
                  className={[
                    MODULE_NUMBER_CLASS,
                    containsCurrent
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-lowest text-on-surface",
                  ].join(" ")}
                >
                  {formatModuleNumber(moduleIndex + 1)}
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  {t(`course.modules.${module.id}`)}
                </span>
                <span className="text-[11px] font-bold tabular-nums text-on-surface-variant">
                  {module.lessons.length}
                </span>
                <Icon
                  name="chevron_right"
                  className={[
                    "h-4 w-4 shrink-0 text-on-surface-variant transition-transform duration-200 motion-reduce:transition-none",
                    isOpen ? "rotate-90" : "",
                  ].join(" ")}
                />
              </button>
            </h2>

            <div
              id={listId}
              inert={!isOpen}
              className={[
                "grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              ].join(" ")}
            >
              <ul className="relative ml-[0.9375rem] flex min-h-0 flex-col gap-0.5 overflow-hidden pl-3.5 before:absolute before:inset-y-0 before:left-1 before:w-0.5 before:rounded-full before:bg-surface-variant">
                {module.lessons.map((lesson, lessonIndex) => {
                  const isCurrent = lesson.route === pathname;

                  return (
                    <li
                      key={lesson.id}
                      className={[
                        lessonIndex === 0 ? "pt-0.5" : "",
                        lessonIndex === module.lessons.length - 1 ? "pb-2" : "",
                      ].join(" ")}
                    >
                      <Link
                        to={lesson.route}
                        onClick={onNavigate}
                        aria-current={isCurrent ? "page" : undefined}
                        className={[
                          "relative flex items-center gap-2 rounded-lg border-2 px-2.5 py-1.5 text-sm transition-colors",
                          isCurrent
                            ? "border-edge bg-primary-fixed font-extrabold text-on-primary-fixed shadow-[0_2px_0_var(--color-edge-shadow)] before:absolute before:-left-[0.8125rem] before:inset-y-1 before:w-1 before:rounded-full before:bg-primary"
                            : "border-transparent font-semibold text-on-surface-variant hover:bg-surface-container hover:text-on-surface",
                        ].join(" ")}
                      >
                        {lessonTitle(lesson)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      })}

      <div className="mt-3 flex flex-col gap-1 border-t-2 border-dashed border-surface-variant pt-3">
        {UPCOMING_MODULES.map((moduleId, index) => (
          <p
            key={moduleId}
            className="flex items-center gap-2 px-1.5 py-1.5 text-xs font-black uppercase tracking-wider text-on-surface-variant"
          >
            <span
              className={[
                MODULE_NUMBER_CLASS,
                "border-dashed border-outline bg-transparent",
              ].join(" ")}
            >
              {formatModuleNumber(COURSE_MODULES.length + index + 1)}
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              {t(`course.upcoming.${moduleId}`)}
            </span>
            <span className="rounded-full border border-outline px-1.5 py-0.5 text-[10px] font-bold normal-case tracking-normal">
              {t("course.soon")}
            </span>
          </p>
        ))}
      </div>
    </nav>
  );
}
