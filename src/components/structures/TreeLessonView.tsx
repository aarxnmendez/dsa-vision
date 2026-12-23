import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { DATA_SETUP_ICON } from "../../constants/copy";
import { getStepTransitionMs } from "../../constants/player";
import type { CodeBundle } from "../../data/codeBundle";
import {
  useAlgorithmExplanation,
  usePageMeta,
  type ExplanationKey,
} from "../../hooks/useAlgorithmExplanation";
import { useCanvasFocus } from "../../hooks/useCanvasFocus";
import { useLegend, type LegendId } from "../../hooks/useLegend";
import type { TreePlayer } from "../../hooks/useTreePlayer";
import { PlayerControls } from "../controls/PlayerControls";
import { AlgorithmPageShell } from "../layout/AlgorithmPageShell";
import { VisualizerLayout } from "../layout/VisualizerLayout";
import { AlgorithmExplanationContent } from "../panels/AlgorithmExplanationContent";
import { CodePanel } from "../panels/CodePanel";
import { ExplanationPanelShell } from "../panels/ExplanationPanelShell";
import { StatusCard } from "../panels/StatusCard";
import { Legend } from "../ui/Legend";
import { CanvasFocusView } from "../visualizers/CanvasFocusView";
import { VisualizerIdleStatus } from "../visualizers/VisualizerIdleStatus";
import { TreeStage } from "./TreeStage";

interface TreeLessonViewProps {
  lessonKey: ExplanationKey & LegendId;
  player: TreePlayer;
  code: CodeBundle;
  timeComplexity: string;
  spaceComplexity: string;
  /** What the lesson keeps track of, under the tree. */
  panels: ReactNode;
  setupPanel: ReactNode;
}

/** The page of a lesson about trees: the tree on a canvas, its code and its theory. */
export function TreeLessonView({
  lessonKey,
  player,
  code,
  timeComplexity,
  spaceComplexity,
  panels,
  setupPanel,
}: TreeLessonViewProps) {
  const { t } = useTranslation("common");
  const pageMeta = usePageMeta(lessonKey);
  const explanation = useAlgorithmExplanation(lessonKey);
  const canvas = useCanvasFocus();
  const legend = <Legend items={useLegend(lessonKey)} />;
  const { currentStep } = player;

  const stage = (
    <TreeStage
      frame={currentStep?.frame ?? player.idleFrame}
      size={player.size}
      levelEnds={player.levelEnds}
      sceneKey={player.sceneKey}
      stepIndex={player.currentIndex}
      stepTransitionMs={getStepTransitionMs(player.speed)}
      isFocused={canvas.isFocused}
      onFocusChange={canvas.onFocusChange}
    />
  );

  const playerControls = (
    <PlayerControls
      currentIndex={player.currentIndex}
      totalSteps={player.totalSteps}
      isPlaying={player.isPlaying}
      speed={player.speed}
      canGoBack={player.canGoBack}
      canGoForward={player.canGoForward}
      onNext={player.onNext}
      onPrev={player.onPrev}
      onPlay={player.onPlay}
      onPause={player.onPause}
      onReset={player.onReset}
      onSpeedChange={player.setSpeed}
      onSeek={player.onSeek}
    />
  );

  if (canvas.isFocused) {
    return (
      <CanvasFocusView
        canvas={stage}
        legend={legend}
        panels={panels}
        title={currentStep?.statusTitle}
        detail={currentStep?.statusDetail}
        playerControls={playerControls}
      />
    );
  }

  return (
    <VisualizerLayout
      title={pageMeta.title}
      description={pageMeta.description}
      timeComplexity={timeComplexity}
      spaceComplexity={spaceComplexity}
      timeComplexityInfo={pageMeta.timeComplexityInfo}
      spaceComplexityInfo={pageMeta.spaceComplexityInfo}
      leftPanelSectionLabel={t("dataSetup.label")}
      leftPanelSectionIcon={DATA_SETUP_ICON}
      leftPanel={setupPanel}
    >
      <AlgorithmPageShell
        heroLegend={legend}
        hero={
          <div className="flex min-h-0 w-full flex-1 flex-col gap-3 short:flex-row">
            {stage}
            {panels}
          </div>
        }
        statusSection={
          currentStep ? (
            <StatusCard
              title={currentStep.statusTitle}
              detail={currentStep.statusDetail}
              isSuccess={currentStep.isComplete}
              isError={currentStep.isError}
            />
          ) : (
            <VisualizerIdleStatus message={t("idle.tree")} />
          )
        }
        codeColumn={
          <CodePanel
            code={code}
            activeKey={currentStep?.codeKey}
            stepExplanation={currentStep?.stepExplanation}
            showStepFooter
          />
        }
        explanationColumn={
          <ExplanationPanelShell>
            <AlgorithmExplanationContent {...explanation} />
          </ExplanationPanelShell>
        }
        playerControls={playerControls}
      />
    </VisualizerLayout>
  );
}
