import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { APP_ROUTES } from "../../constants/routes";
import { findLessonPosition } from "../../data/course";
import { useLessonTitle } from "../../hooks/useLessonTitle";
import { Icon } from "../ui/Icon";

const END_LINK_CLASS =
  "rounded text-sm font-extrabold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

interface NextLessonLinkProps {
  className?: string;
}

/** Call to action towards the next lesson of the route, or the end-of-route note. */
export function NextLessonLink({ className = "" }: NextLessonLinkProps) {
  const { t } = useTranslation("common");
  const { pathname } = useLocation();
  const lessonTitle = useLessonTitle();
  const position = findLessonPosition(pathname);

  if (!position) {
    return null;
  }

  if (!position.next) {
    return (
      <div
        className={`flex flex-col gap-2 rounded-xl border-2 border-dashed border-outline p-3 ${className}`}
      >
        <p className="text-sm font-semibold text-on-surface">{t("course.routeComplete")}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <Link to={APP_ROUTES.cheatSheet} className={END_LINK_CLASS}>
            {t("course.reviewComplexities")}
          </Link>
          <Link to={APP_ROUTES.catalog} className={END_LINK_CLASS}>
            {t("course.backToRoute")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <Link
      to={position.next.route}
      className={[
        "btn-3d btn-3d-sm flex items-center justify-between gap-3 rounded-xl border-2 border-edge bg-state-done px-3 py-2.5 text-sm font-extrabold text-state-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        className,
      ].join(" ")}
    >
      <span className="min-w-0">
        {t("course.nextLessonCta", { title: lessonTitle(position.next) })}
      </span>
      <Icon name="arrow_forward" filled={false} />
    </Link>
  );
}
