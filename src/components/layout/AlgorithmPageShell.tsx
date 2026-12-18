import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { DESKTOP_QUERY, SHORT_QUERY } from "../../constants/layout";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import type { PlayerControlsPart } from "../controls/PlayerControls";
import { guideTarget, useIsGuideOpen } from "../guide/guideSteps";
import { returnsToTheory } from "../../utils/lessonOrigin";
import { useLessonSetup } from "./lessonSetup";
import { LessonSetupPanel } from "./LessonSetupPanel";
import { ViewTabs, type LessonView } from "./ViewTabs";

interface PlayerPartProps {
  part?: PlayerControlsPart;
  currentIndex?: number;
  isPlaying?: boolean;
  onOpenTheory?: () => void;
}

interface AlgorithmPageShellProps {
  heroLegend?: ReactNode;
  hero: ReactNode;
  statusSection: ReactNode;
  /**
   * Names a narration of several paragraphs. On a phone it scrolls after the stage, and
   * another key starts again from the top.
   */
  longNarrationKey?: string;
  codeColumn: ReactNode;
  explanationColumn: ReactNode;
  /**
   * A controls element that accepts a `part` prop, such as `<PlayerControls />`;
   * the shell draws each of its parts where it belongs.
   */
  playerControls: ReactElement<PlayerPartProps>;
}

type StageView = "visual" | "theory";

/**
 * Lesson body for a visualizer. Desktop: the stage (or the theory, which needs room to
 * read) and the player on the left, the narrated step and the code on the right, all
 * inside one screen. Smaller screens switch between the stage, the code and the theory;
 * the narration stays over the player, out of the part that scrolls.
 */
export function AlgorithmPageShell({
  heroLegend,
  hero,
  statusSection,
  longNarrationKey,
  codeColumn,
  explanationColumn,
  playerControls,
}: AlgorithmPageShellProps) {
  const { t } = useTranslation("common");
  const { pathname, state: navigationState } = useLocation();
  const setup = useLessonSetup();
  const idPrefix = useId();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const narrationRef = useRef<HTMLElement>(null);
  const narrationTextRef = useRef<HTMLDivElement>(null);
  const hasLongNarration = longNarrationKey !== undefined;
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const isShort = useMediaQuery(SHORT_QUERY);
  const initialView = returnsToTheory(navigationState) ? "theory" : "visual";
  const [stageView, setStageView] = useState<StageView>(initialView);
  const [mobileView, setMobileView] = useState<LessonView>(initialView);
  const [trackedPath, setTrackedPath] = useState(pathname);
  const needsStage = Boolean(playerControls.props.isPlaying || setup?.isOpen);
  const [neededStage, setNeededStage] = useState(needsStage);
  const isGuideOpen = useIsGuideOpen();
  const [wasGuideOpen, setWasGuideOpen] = useState(isGuideOpen);

  // A lesson that reuses this page (BFS → DFS) opens on its stage again.
  if (trackedPath !== pathname) {
    setTrackedPath(pathname);
    setStageView("visual");
    setMobileView("visual");
  }

  // Playing or editing the data while reading the theory brings the stage back.
  if (neededStage !== needsStage) {
    setNeededStage(needsStage);
    if (needsStage) {
      setStageView("visual");
      setMobileView((view) => (view === "theory" ? "visual" : view));
    }
  }

  // The guide starts on the stage, with the narration and the player in sight.
  if (wasGuideOpen !== isGuideOpen) {
    setWasGuideOpen(isGuideOpen);
    if (isGuideOpen) {
      setStageView("visual");
      setMobileView("visual");
    }
  }

  // Each layout scrolls the narration in a different element.
  useEffect(() => {
    for (const ref of [scrollerRef, narrationRef, narrationTextRef]) {
      ref.current?.scrollTo({ top: 0 });
    }
  }, [longNarrationKey]);

  const playerPart = (part: PlayerControlsPart) =>
    cloneElement(playerControls, { part });

  const isTheoryShown = (isDesktop ? stageView : mobileView) === "theory";
  const openTheory = () => {
    setStageView("theory");
    setMobileView("theory");
  };

  const isIdle = (playerControls.props.currentIndex ?? -1) < 0;
  // Next to the code a phone only has room for the name of the step; the code panel
  // already explains it.
  const isTitleOnly = !isDesktop && !isShort && !hasLongNarration && mobileView === "code";

  const heroBody = (
    <div className="flex min-h-0 flex-1 flex-col justify-center-safe overflow-auto p-2 sm:p-4 lg:p-3 short:p-2">
      {hero}
    </div>
  );

  const narration = (
    <section
      ref={narrationRef}
      {...guideTarget("narration")}
      aria-label={t("aria.stepStatus")}
      data-title-only={isTitleOnly || undefined}
      className={[
        "tactile-card group/narration relative shrink-0 rounded-2xl bg-surface-container-lowest px-3 py-2 sm:p-4 lg:min-h-[12.25rem] low:min-h-[10rem] low:p-3 short:px-3 short:py-2 short:col-start-2 short:row-start-2 short:min-h-0 short:overflow-y-auto",
        // Room for a title and two lines, so the stage keeps its height from step to step.
        isTitleOnly ? "" : "min-h-[5.75rem] sm:min-h-[7.5rem]",
      ].join(" ")}
    >
      {!isTitleOnly && playerPart("stepper")}
      <div
        ref={narrationTextRef}
        aria-live="polite"
        className="lg:max-h-[min(30rem,48dvh)] lg:overflow-y-auto"
      >
        {statusSection}
      </div>
      {!isTitleOnly &&
        cloneElement(playerControls, {
          part: "follow-up",
          onOpenTheory: isTheoryShown ? undefined : openTheory,
        })}
    </section>
  );

  if (isDesktop) {
    return (
      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_minmax(19rem,24rem)] gap-4 px-5 pb-5 pt-3 2xl:grid-cols-[minmax(0,1fr)_28rem]">
        <div className="flex min-h-0 min-w-0 flex-col gap-3">
          <section
            {...guideTarget("stage")}
            aria-label={t("aria.algorithmVisualization")}
            className="tactile-card flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-surface-container-lowest"
          >
            <div className="flex shrink-0 items-center gap-4 border-b-2 border-surface-variant py-1 pl-1 pr-3">
              <ViewTabs
                views={["visual", "theory"] as const}
                value={stageView}
                onChange={setStageView}
                idPrefix={idPrefix}
                compact
              />
              <div
                className={`min-w-0 flex-1 [&>*]:justify-end ${isTheoryShown ? "invisible" : ""}`}
              >
                {heroLegend}
              </div>
            </div>
            {/* The theory covers the stage instead of replacing it, so the
                visualizer keeps its size and state while the visitor reads. */}
            <div className="relative flex min-h-0 flex-1 flex-col">
              <div
                role="tabpanel"
                id={`${idPrefix}-panel-visual`}
                aria-labelledby={`${idPrefix}-tab-visual`}
                inert={isTheoryShown}
                className={[
                  "flex min-h-0 flex-1 flex-col",
                  isTheoryShown ? "invisible" : "",
                ].join(" ")}
              >
                {heroBody}
              </div>
              <div
                role="tabpanel"
                id={`${idPrefix}-panel-theory`}
                aria-labelledby={`${idPrefix}-tab-theory`}
                hidden={!isTheoryShown}
                className="absolute inset-0 z-10 bg-surface-container-lowest"
              >
                {explanationColumn}
              </div>
            </div>
          </section>
          {playerPart("bar")}
        </div>
        <div className="relative flex min-h-0 min-w-0 flex-col">
          <div
            inert={setup?.isOpen}
            className={[
              "flex min-h-0 flex-1 flex-col gap-3",
              setup?.isOpen ? "invisible" : "",
            ].join(" ")}
          >
            {narration}
            <section
              {...guideTarget("code")}
              aria-label={t("lesson.views.code")}
              className="tactile-card flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl bg-surface-container-lowest"
            >
              {codeColumn}
            </section>
          </div>
          <LessonSetupPanel docked />
        </div>
      </div>
    );
  }

  // On a phone in landscape the stage takes the left side, from top to bottom, and the
  // tabs and the narration share the right one.
  const panelClass =
    "min-w-0 overflow-hidden rounded-2xl bg-surface-container-lowest short:col-start-1 short:row-span-2 short:row-start-1 short:min-h-0";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1 flex-col short:grid short:grid-cols-[minmax(0,1fr)_18rem] short:grid-rows-[auto_minmax(0,1fr)] short:gap-x-3 short:px-4 short:pb-3 short:pt-1">
        <div className="shrink-0 px-3 pb-1.5 pt-1 sm:px-4 sm:pb-2 short:col-start-2 short:row-start-1 short:px-0 short:pt-0">
          <ViewTabs
            views={["visual", "code", "theory"] as const}
            value={mobileView}
            onChange={setMobileView}
            idPrefix={idPrefix}
          />
        </div>

        <div
          ref={scrollerRef}
          className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-3 pb-3 sm:px-4 short:contents"
        >
          <section
            {...guideTarget("stage")}
            role="tabpanel"
            id={`${idPrefix}-panel-visual`}
            aria-labelledby={`${idPrefix}-tab-visual`}
            hidden={mobileView !== "visual"}
            className={`tactile-card flex shrink-0 grow flex-col ${hasLongNarration ? "min-h-[19rem]" : "min-h-[14rem]"} ${panelClass}`}
          >
            {heroLegend && (
              <div className="shrink-0 border-b-2 border-surface-variant px-3 py-1.5 sm:py-2 short:hidden">
                {heroLegend}
              </div>
            )}
            {heroBody}
          </section>
          <section
            role="tabpanel"
            id={`${idPrefix}-panel-code`}
            aria-labelledby={`${idPrefix}-tab-code`}
            hidden={mobileView !== "code"}
            className={`tactile-card flex min-h-[15rem] flex-1 flex-col ${panelClass}`}
          >
            {codeColumn}
          </section>
          <section
            role="tabpanel"
            id={`${idPrefix}-panel-theory`}
            aria-labelledby={`${idPrefix}-tab-theory`}
            hidden={mobileView !== "theory"}
            className={`quiet-panel min-h-0 flex-1 ${panelClass}`}
          >
            {explanationColumn}
          </section>
          {!isTheoryShown && hasLongNarration && narration}
        </div>

        {/* Out of the scroller: the step can always be read while the stage moves. */}
        {!isTheoryShown && !hasLongNarration && !(isTitleOnly && isIdle) && (
          <div className="shrink-0 px-3 pb-2.5 sm:px-4 short:contents">{narration}</div>
        )}
      </div>

      {!isTheoryShown && (
        <div className="shrink-0 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:px-4">
          {playerPart("bar")}
        </div>
      )}
      <LessonSetupPanel />
    </div>
  );
}
