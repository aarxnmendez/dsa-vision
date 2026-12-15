import { useTranslation } from "react-i18next";
import { APP_ROUTES } from "../../constants/routes";
import { Icon } from "../ui/Icon";
import { MESSAGE_ACTION_CLASS, PageMessage } from "./PageMessage";

/** Both ways out load the app again: after a failed download its modules cannot recover. */
export function PageError() {
  const { t } = useTranslation("common");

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
        href={APP_ROUTES.catalog}
        className={`${MESSAGE_ACTION_CLASS} bg-surface-container-lowest text-on-surface hover:bg-surface-container-low`}
      >
        {t("pageError.home")}
      </a>
    </PageMessage>
  );
}
