import { useTranslation } from "react-i18next";
import { AUTHOR_NAME, AUTHOR_PORTFOLIO_URL } from "../../constants/social";
import { Icon } from "../ui/Icon";

/** "made by Aarón Méndez" line whose name links to the author's portfolio. */
export function AuthorCredit() {
  const { t } = useTranslation("common");

  return (
    <p className="flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-on-surface-variant">
      {t("footer.madeBy")}
      <a
        href={AUTHOR_PORTFOLIO_URL}
        target="_blank"
        rel="noopener"
        aria-label={t("footer.portfolioAria", { name: AUTHOR_NAME })}
        className="inline-flex items-center gap-1 rounded-md bg-primary px-1.5 py-1 text-sm font-extrabold leading-none text-on-primary transition-colors hover:bg-[color-mix(in_oklab,var(--color-primary)_78%,black)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {AUTHOR_NAME}
        <Icon name="arrow_outward" className="text-xs opacity-70" />
      </a>
    </p>
  );
}
