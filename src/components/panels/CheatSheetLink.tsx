import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { APP_ROUTES } from "../../constants/routes";
import type { LessonOriginState } from "../../utils/lessonOrigin";
import { Icon } from "../ui/Icon";

/** Link from a lesson's theory to the complexity table, which knows the way back. */
export function CheatSheetLink() {
  const { t } = useTranslation("common");
  const { pathname, search } = useLocation();
  const origin: LessonOriginState = { from: pathname + search };

  return (
    <Link
      to={APP_ROUTES.cheatSheet}
      state={origin}
      className="inline-flex items-center gap-1.5 self-start rounded-md text-sm font-extrabold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <Icon name="table" filled={false} className="shrink-0" />
      {t("explanation.cheatSheet")}
    </Link>
  );
}
