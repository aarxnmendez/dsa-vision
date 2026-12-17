import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { HeroDemo } from "../components/home/HeroDemo";
import { RouteOverview } from "../components/home/RouteOverview";
import { CatalogLayout } from "../components/layout/CatalogLayout";
import { Footer } from "../components/layout/Footer";
import { Icon } from "../components/ui/Icon";
import { APP_ROUTES, HOME_ROUTE_SECTION_ID } from "../constants/routes";
import { algorithms } from "../data/algorithms";
import { FIRST_LESSON } from "../data/course";
import { isAlgorithmAvailable } from "../types/algorithm";
import { findLastVisitedId, readVisitHistory } from "../utils/visitHistory";
import { hasSnapshot, RESUME_NAVIGATION_STATE } from "../utils/visualizerSnapshot";

const PRIMARY_CTA_CLASS =
  "btn-3d inline-flex items-center gap-2 rounded-2xl border-2 border-edge bg-primary px-5 py-3 text-base font-extrabold text-on-primary hover:bg-primary-container hover:text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const SECONDARY_CTA_CLASS =
  "btn-3d inline-flex max-w-full items-center gap-2 rounded-2xl border-2 border-edge bg-surface-container-lowest px-5 py-3 text-base font-extrabold text-on-surface hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const SMALL_LINK_CLASS =
  "btn-3d btn-3d-sm inline-flex items-center gap-2 rounded-xl border-2 border-edge bg-surface-container-lowest px-3.5 py-1.5 text-sm font-bold text-on-surface hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function HomePage() {
  const { t } = useTranslation("catalog");
  const availableAlgorithms = useMemo(
    () => algorithms.filter((algorithm) => isAlgorithmAvailable(algorithm)),
    [],
  );

  const lastVisited = useMemo(() => {
    const resumableIds = availableAlgorithms
      .map((algorithm) => algorithm.id)
      .filter((id) => hasSnapshot(id));
    const lastId = findLastVisitedId(readVisitHistory(), resumableIds);
    return availableAlgorithms.find((algorithm) => algorithm.id === lastId) ?? null;
  }, [availableAlgorithms]);

  return (
    <CatalogLayout footer={<Footer />}>
      <section className="grid items-center gap-10 py-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:py-12">
        <div className="flex flex-col items-start gap-5">
          <span className="rounded-full border-2 border-edge bg-state-compare px-3 py-1 text-xs font-black uppercase tracking-wider text-state-ink shadow-[0_2px_0_var(--color-edge-shadow)]">
            {t("home.eyebrow")}
          </span>
          <h1 className="font-display text-4xl font-black leading-[1.05] tracking-tight text-on-surface sm:text-5xl xl:text-6xl">
            {t("home.titleStart")}{" "}
            <span className="text-primary">{t("home.titleHighlight")}</span>
          </h1>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-on-surface-variant sm:text-lg">
            {t("home.subtitle")}
          </p>
          <div className="flex w-full flex-wrap gap-3">
            <Link to={FIRST_LESSON.route} className={PRIMARY_CTA_CLASS}>
              {t("home.start")}
              <Icon name="arrow_forward" filled={false} />
            </Link>
            {lastVisited && isAlgorithmAvailable(lastVisited) && (
              <Link
                to={lastVisited.route}
                state={RESUME_NAVIGATION_STATE}
                className={SECONDARY_CTA_CLASS}
              >
                <Icon name="play_arrow" className="shrink-0" />
                <span className="truncate">
                  {t("home.continue", {
                    title: t(`algorithms.${lastVisited.id}.title`, {
                      defaultValue: lastVisited.title,
                    }),
                  })}
                </span>
              </Link>
            )}
          </div>
        </div>
        <HeroDemo />
      </section>

      <section id={HOME_ROUTE_SECTION_ID} aria-labelledby="home-route" className="mb-14 scroll-mt-20 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="home-route"
              className="text-2xl font-black tracking-tight text-on-surface sm:text-3xl"
            >
              {t("home.routeTitle")}
            </h2>
            <p className="max-w-2xl text-pretty text-sm text-on-surface-variant sm:text-base">
              {t("home.routeSubtitle")}
            </p>
          </div>
          <Link to={APP_ROUTES.cheatSheet} className={SMALL_LINK_CLASS}>
            <Icon name="table" className="shrink-0 text-base" filled={false} />
            {t("home.cheatSheetLink")}
          </Link>
        </div>
        <RouteOverview />
      </section>
    </CatalogLayout>
  );
}
