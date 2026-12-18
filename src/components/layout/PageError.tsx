import { useTranslation } from "react-i18next";
import { APP_ROUTES } from "../../constants/routes";
import { resolveAppLocale } from "../../i18n/localePreference";
import { localizePath } from "../../i18n/localeRoutes";
import { Icon } from "../ui/Icon";
import { MESSAGE_ACTION_CLASS, PageMessage } from "./PageMessage";

/** Both ways out load the app again: after a failed download its modules cannot recover. */
export function PageError() {
  const { t, i18n } = useTranslation("common");
  // This page can show outside the router, so the home address is built by hand.
  const homeHref = localizePath(APP_ROUTES.catalog, resolveAppLocale(i18n.language));

  return (
    <PageMessage title={t("pageError.title")} detail={t("pageError.detail")}>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className={`${MESSAGE_ACTION_CLASS} bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container`}
      >
        <Icon name="refresh" className="text-lg" filled={false} />
        {t("pageError.reload")}
      </button>
      <a
        href={homeHref}
        className={`${MESSAGE_ACTION_CLASS} bg-surface-container-lowest text-on-surface hover:bg-surface-container-low`}
      >
        {t("pageError.home")}
      </a>
    </PageMessage>
  );
}
