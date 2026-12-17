import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { APP_ROUTES } from "../../constants/routes";
import { REPOSITORY_URL } from "../../constants/social";
import { useCommandPalette } from "../../hooks/useCommandPalette";
import { getPaletteShortcutLabel } from "../../utils/platform";
import { GitHubIcon } from "../ui/BrandIcons";
import { Icon } from "../ui/Icon";
import { IconLinkButton } from "../ui/IconLinkButton";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export const COURSE_ROUTE_PANEL_ID = "course-route";

interface NavbarProps {
  /** Lesson pages: a button that shows or hides the learning route. */
  routeToggle?: { isOpen: boolean; onToggle: () => void };
  /** Content between the logo and the actions, such as the lesson breadcrumb. */
  children?: ReactNode;
}

export function Navbar({ routeToggle, children }: NavbarProps) {
  const { t } = useTranslation("common");
  const { open } = useCommandPalette();

  return (
    <header className="sticky top-0 z-30 flex h-14 w-full shrink-0 items-center gap-1.5 border-b-2 border-edge bg-surface px-3 max-[379px]:gap-1 max-[379px]:px-2 sm:gap-3 short:h-12 sm:px-4">
      {routeToggle && (
        <button
          type="button"
          onClick={routeToggle.onToggle}
          aria-expanded={routeToggle.isOpen}
          aria-controls={COURSE_ROUTE_PANEL_ID}
          aria-label={
            routeToggle.isOpen ? t("course.closeRoute") : t("course.openRoute")
          }
          className="btn-3d btn-3d-sm inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl border-2 border-edge bg-surface-container-lowest px-2.5 text-sm font-extrabold text-on-surface hover:bg-surface-container-low"
        >
          <Icon name={routeToggle.isOpen ? "close" : "menu"} filled={false} />
          <span className="hidden md:inline">{t("course.route")}</span>
        </button>
      )}

      <Link
        to={APP_ROUTES.catalog}
        className="inline-flex shrink-0 items-center gap-1.5 font-display text-xl font-black tracking-tight text-primary transition-colors hover:text-primary-container max-[379px]:gap-1 max-[379px]:text-lg sm:gap-2 sm:text-2xl"
      >
        <img
          src="/favicon.svg"
          alt=""
          width={32}
          height={32}
          className="size-7 max-[379px]:size-6 sm:size-8"
        />
        {t("brand")}
      </Link>

      <div className="flex min-w-0 flex-1 items-center">{children}</div>

      <button
        type="button"
        onClick={open}
        aria-label={t("palette.open")}
        aria-keyshortcuts="Control+K Meta+K"
        className="btn-3d btn-3d-sm inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-xl border-2 border-edge bg-surface-container-lowest px-2.5 text-sm font-bold text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface sm:px-3"
      >
        <Icon name="search" filled={false} />
        <span className="hidden lg:inline">{t("palette.trigger")}</span>
        <kbd className="hidden rounded-md border border-surface-variant bg-surface-container px-1.5 py-0.5 text-xs font-semibold lg:inline">
          {getPaletteShortcutLabel()}
        </kbd>
      </button>
      {/* The lesson bar has no room for it on a phone. */}
      <div className={routeToggle ? "hidden md:block" : "max-[379px]:hidden"}>
        <IconLinkButton href={REPOSITORY_URL} label={t("footer.sourceAria")}>
          <GitHubIcon className="size-4" />
        </IconLinkButton>
      </div>
      <LanguageSwitcher />
      <ThemeToggle />
    </header>
  );
}
