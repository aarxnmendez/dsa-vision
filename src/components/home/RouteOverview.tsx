import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { APP_ROUTES } from "../../constants/routes";
import { complexityTone } from "../../data/complexityTable";
import { COURSE_MODULES, formatModuleNumber } from "../../data/course";
import { useLessonTitle } from "../../hooks/useLessonTitle";
import { Badge } from "../ui/Badge";
import { Icon } from "../ui/Icon";

/** One example of each family of costs, from the cheapest. */
const COST_EXAMPLES = [
  { cost: "O(1)", example: "constant" },
  { cost: "O(log n)", example: "logarithmic" },
  { cost: "O(n)", example: "linear" },
  { cost: "O(n log n)", example: "linearithmic" },
  { cost: "O(n²)", example: "quadratic" },
  { cost: "O(2ⁿ)", example: "exponential" },
] as const;

/** The way to the table with the costs of everything in the route. */
function CheatSheetCard() {
  const { t } = useTranslation("catalog");

  return (
    <Link
      to={APP_ROUTES.cheatSheet}
      className="tactile-card flex h-full flex-col gap-3 rounded-2xl bg-primary-fixed p-4 text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border-2 border-edge bg-surface-container-lowest text-xl text-primary">
          <Icon name="table" filled={false} />
        </span>
        <span className="min-w-0">
          <span className="block text-lg font-black leading-tight">{t("home.cheatSheetLink")}</span>
          <span className="block text-xs font-semibold text-on-surface-variant">
            {t("home.cheatSheetText")}
          </span>
        </span>
        <Icon name="arrow_forward" filled={false} className="ml-auto shrink-0 text-primary" />
      </span>
      <span className="grid gap-x-6 gap-y-0.5 border-t-2 border-outline-variant pt-2 sm:grid-cols-2 lg:grid-cols-1">
        {COST_EXAMPLES.map(({ cost, example }) => (
          <span key={cost} className="flex items-center justify-between gap-2 px-2 py-1 text-sm font-bold">
            <span className="min-w-0 truncate">{t(`home.costs.${example}`)}</span>
            <Badge variant={complexityTone(cost)}>{cost}</Badge>
          </span>
        ))}
      </span>
    </Link>
  );
}

/** The learning route as module cards, each listing its lessons, and the table of costs. */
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
      <li className="sm:col-span-2 lg:col-span-1">
        <CheatSheetCard />
      </li>
    </ol>
  );
}
