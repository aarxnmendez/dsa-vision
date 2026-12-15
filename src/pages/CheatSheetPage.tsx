import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CatalogTable } from "../components/catalog/CatalogTable";
import { CatalogLayout } from "../components/layout/CatalogLayout";
import { Footer } from "../components/layout/Footer";
import { Icon } from "../components/ui/Icon";
import { APP_ROUTES, HOME_ROUTE_SECTION_ID } from "../constants/routes";
import { algorithms } from "../data/algorithms";
import { useLessonTitle } from "../hooks/useLessonTitle";
import { isAlgorithmAvailable } from "../types/algorithm";
import { readLessonOrigin, RETURN_TO_THEORY_STATE } from "../utils/lessonOrigin";

/** Every complexity of the route in one reference page. */
export function CheatSheetPage() {
  const { t } = useTranslation("catalog");
  const { state } = useLocation();
  const lessonTitle = useLessonTitle();
  const origin = readLessonOrigin(state);
  const availableAlgorithms = useMemo(
    () => algorithms.filter((algorithm) => isAlgorithmAvailable(algorithm)),
    [],
  );

  return (
    <CatalogLayout footer={<Footer />}>
      <header className="flex flex-col items-start gap-3 lg:pt-2">
        <Link
          to={origin?.path ?? `${APP_ROUTES.catalog}#${HOME_ROUTE_SECTION_ID}`}
          state={origin ? RETURN_TO_THEORY_STATE : undefined}
          className="btn-3d btn-3d-sm mb-2 inline-flex items-center gap-2 rounded-xl border-2 border-edge bg-surface-container-lowest px-3.5 py-1.5 text-sm font-extrabold text-on-surface hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Icon name="chevron_left" filled={false} className="shrink-0 text-base" />
          {origin
            ? t("cheatSheet.backToLesson", { lesson: lessonTitle(origin.lesson) })
            : t("cheatSheet.backToHome")}
        </Link>
        <span className="rounded-full border-2 border-edge bg-state-compare px-3 py-1 text-xs font-black uppercase tracking-wider text-state-ink shadow-[0_2px_0_var(--color-edge-shadow)]">
          {t("cheatSheet.eyebrow")}
        </span>
        <h1 className="font-display text-3xl font-black leading-tight tracking-tight text-on-surface sm:text-4xl">
          {t("cheatSheet.title")}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-on-surface-variant">
          {t("cheatSheet.subtitle")}
        </p>
        <Link
          to={APP_ROUTES.bigONotation}
          className="inline-flex items-center gap-1.5 rounded-md text-sm font-extrabold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {t("cheatSheet.bigOLink")}
          <Icon name="arrow_forward" filled={false} className="shrink-0" />
        </Link>
      </header>
      <div className="mb-14">
        <CatalogTable algorithms={availableAlgorithms} />
      </div>
    </CatalogLayout>
  );
}
