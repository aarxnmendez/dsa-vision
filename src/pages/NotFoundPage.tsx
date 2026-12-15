import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CatalogLayout } from "../components/layout/CatalogLayout";
import { Footer } from "../components/layout/Footer";
import { MESSAGE_ACTION_CLASS, PageMessage } from "../components/layout/PageMessage";
import { Icon } from "../components/ui/Icon";
import { APP_ROUTES, HOME_ROUTE_SECTION_ID } from "../constants/routes";
import { useCommandPalette } from "../hooks/useCommandPalette";

export function NotFoundPage() {
  const { t } = useTranslation("common");
  const { open } = useCommandPalette();

  return (
    <CatalogLayout footer={<Footer />}>
      <PageMessage
        eyebrow={t("notFound.eyebrow")}
        title={t("notFound.title")}
        detail={t("notFound.detail")}
      >
        <Link
          to={`${APP_ROUTES.catalog}#${HOME_ROUTE_SECTION_ID}`}
          className={`${MESSAGE_ACTION_CLASS} bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container`}
        >
          <Icon name="route" className="text-lg" filled={false} />
          {t("notFound.route")}
        </Link>
        <button
          type="button"
          onClick={open}
          className={`${MESSAGE_ACTION_CLASS} bg-surface-container-lowest text-on-surface hover:bg-surface-container-low`}
        >
          <Icon name="search" className="text-lg" filled={false} />
          {t("notFound.search")}
        </button>
      </PageMessage>
    </CatalogLayout>
  );
}
