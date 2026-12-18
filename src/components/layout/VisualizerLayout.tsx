import {
  useCallback,
  useId,
  useMemo,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { useLocation } from "react-router-dom";
import { DESKTOP_QUERY } from "../../constants/layout";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { GuideButton } from "../guide/GuideButton";
import { LessonGuide } from "../guide/LessonGuide";
import { LessonGuideContext, guideSteps, type GuideVariant } from "../guide/guideSteps";
import { ComplexityBadges } from "../panels/ComplexityBadges";
import type { IconName } from "../ui/Icon";
import { LessonSetupButton } from "./LessonSetupButton";
import { LessonSetupContext, type LessonSetup } from "./lessonSetup";

type ComplexityBadgesProps = ComponentProps<typeof ComplexityBadges>;

interface VisualizerLayoutProps {
  title: string;
  description?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  timeComplexityInfo?: ComplexityBadgesProps["timeInfo"];
  spaceComplexityInfo?: ComplexityBadgesProps["spaceInfo"];
  leftPanelSectionLabel?: string;
  leftPanelSectionIcon?: IconName;
  /** Data setup controls, opened from the "Data" button. */
  leftPanel?: ReactNode;
  /** What the lesson moves through, for the wording of the guide. */
  guideVariant?: GuideVariant;
  children: ReactNode;
}

/** Lesson page for a visualizer: its header, and the data setup shared with the player. */
export function VisualizerLayout({
  title,
  description,
  timeComplexity,
  spaceComplexity,
  timeComplexityInfo,
  spaceComplexityInfo,
  leftPanelSectionLabel,
  leftPanelSectionIcon,
  leftPanel,
  guideVariant = "steps",
  children,
}: VisualizerLayoutProps) {
  const { pathname } = useLocation();
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const panelId = useId();
  const [isSetupOpen, setIsSetupOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [trackedPath, setTrackedPath] = useState(pathname);
  const hasDataSetup = Boolean(leftPanel);
  const steps = useMemo(() => guideSteps(hasDataSetup), [hasDataSetup]);
  const hasBadges = Boolean(timeComplexity || spaceComplexity);

  // A lesson that reuses this page (BFS → DFS) starts with its narration in sight.
  if (trackedPath !== pathname) {
    setTrackedPath(pathname);
    setIsSetupOpen(false);
  }

  const openSetup = useCallback(() => setIsSetupOpen(true), []);
  const closeSetup = useCallback(() => setIsSetupOpen(false), []);

  // The open data setup covers the narration that the guide points at.
  const openGuide = () => {
    setIsSetupOpen(false);
    setIsGuideOpen(true);
  };

  const closeGuide = useCallback(() => setIsGuideOpen(false), []);

  const guideButton = <GuideButton stepCount={steps.length} onStart={openGuide} />;

  const setup = useMemo<LessonSetup | null>(
    () =>
      leftPanel
        ? {
            title: leftPanelSectionLabel,
            icon: leftPanelSectionIcon,
            content: leftPanel,
            panelId,
            toggleId: `${panelId}-toggle`,
            isOpen: isSetupOpen,
            open: openSetup,
            close: closeSetup,
          }
        : null,
    [
      closeSetup,
      isSetupOpen,
      leftPanel,
      leftPanelSectionIcon,
      leftPanelSectionLabel,
      openSetup,
      panelId,
    ],
  );

  return (
    <LessonGuideContext value={isGuideOpen}>
      <LessonSetupContext value={setup}>
        <header className="relative flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2 px-3 pb-1 pt-3 max-sm:gap-y-1.5 max-sm:pt-2 sm:px-4 lg:px-5 lg:pt-4 short:pb-0 short:pt-2">
          <h1
            className={[
              "min-w-0 text-balance text-xl max-lg:flex-1 short:flex-none short:basis-auto font-black leading-tight tracking-tight text-on-surface sm:text-2xl",
              // Badges below the title on a phone; without them the guide button fits beside it.
              hasBadges ? "max-sm:basis-full" : "",
            ].join(" ")}
          >
            {title}
          </h1>
          {!isDesktop && (
            <div className="flex shrink-0 items-center gap-2 max-sm:order-last max-sm:ml-auto short:order-last short:ml-auto">
              <LessonSetupButton />
              {guideButton}
            </div>
          )}
          {hasBadges && (
            <div className="w-full max-sm:w-auto lg:w-auto short:w-auto">
              <ComplexityBadges
                timeComplexity={timeComplexity}
                spaceComplexity={spaceComplexity}
                timeInfo={timeComplexityInfo}
                spaceInfo={spaceComplexityInfo}
              />
            </div>
          )}
          {isDesktop && <div className="ml-auto">{guideButton}</div>}
          {description && (
            <div className="hidden basis-full sm:block low:hidden short:hidden">
              <p className="line-clamp-2 max-w-5xl text-pretty text-sm leading-snug text-on-surface-variant">
                {description}
              </p>
            </div>
          )}
        </header>

        {children}
        {isGuideOpen && (
          <LessonGuide
            steps={steps}
            variant={guideVariant}
            onClose={closeGuide}
          />
        )}
      </LessonSetupContext>
    </LessonGuideContext>
  );
}
