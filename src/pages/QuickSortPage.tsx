import { useTranslation } from "react-i18next";
import { quickSortCode } from "../data/quickSortCode";
import { QuickSortSetupPanel } from "../components/controls/QuickSortSetupPanel";
import { PlayerControls } from "../components/controls/PlayerControls";
import { AlgorithmPageShell } from "../components/layout/AlgorithmPageShell";
import { VisualizerLayout } from "../components/layout/VisualizerLayout";
import { AlgorithmExplanationContent } from "../components/panels/AlgorithmExplanationContent";
import { CodePanel } from "../components/panels/CodePanel";
import { ExplanationPanelShell } from "../components/panels/ExplanationPanelShell";
import { StatusCard } from "../components/panels/StatusCard";
import { CanvasFocusView } from "../components/visualizers/CanvasFocusView";
import { RecursionTreeStage } from "../components/visualizers/RecursionTreeStage";
import { getStepTransitionMs } from "../constants/player";
import { Legend } from "../components/ui/Legend";
import { VisualizerIdleStatus } from "../components/visualizers/VisualizerIdleStatus";
import { useCanvasFocus } from "../hooks/useCanvasFocus";
import { useQuickSortVisualizer } from "../hooks/useQuickSortVisualizer";
import { useLegend } from "../hooks/useLegend";
import {
  useAlgorithmExplanation,
  usePageMeta,
} from "../hooks/useAlgorithmExplanation";
import { DATA_SETUP_ICON } from "../constants/copy";

export function QuickSortPage() {
  const { t } = useTranslation("common");
  const pageMeta = usePageMeta("quickSort");
  const explanation = useAlgorithmExplanation("quickSort");
  const visualizer = useQuickSortVisualizer();
  const legend = <Legend items={useLegend("quickSort")} />;
  const { isFocused, onFocusChange } = useCanvasFocus();

  const playerControls = (
    <PlayerControls
      currentIndex={visualizer.currentIndex}
      totalSteps={visualizer.steps.length}
      isPlaying={visualizer.isPlaying}
      speed={visualizer.speed}
      canGoBack={visualizer.canGoBack}
      canGoForward={visualizer.canGoForward}
      onNext={visualizer.onNext}
      onPrev={visualizer.onPrev}
      onPlay={visualizer.onPlay}
      onPause={visualizer.onPause}
      onReset={visualizer.onReset}
      onSpeedChange={visualizer.setSpeed}
      onSeek={visualizer.onSeek}
    />
  );

  const statusContent = visualizer.currentStep ? (
    <StatusCard
      title={visualizer.currentStep.statusTitle}
      detail={visualizer.currentStep.statusDetail}
      pointerMovement={
        visualizer.currentStep.subArrayRange
          ? t("player.activeRange", {
              low: visualizer.currentStep.subArrayRange[0],
              high: visualizer.currentStep.subArrayRange[1],
            })
          : undefined
      }
      isSuccess={visualizer.currentStep.isComplete}
    />
  ) : (
    <VisualizerIdleStatus message={t("idle.visualizer")} />
  );

  const canvas = (
    <RecursionTreeStage
      nodes={visualizer.stageStep?.nodes ?? []}
      links={visualizer.stageStep?.links ?? []}
      activeNodeId={visualizer.currentStep?.activeNodeId ?? null}
      sceneKey={visualizer.array.join()}
      isFocused={isFocused}
      onFocusChange={onFocusChange}
      stepTransitionMs={getStepTransitionMs(visualizer.speed)}
    />
  );

  if (isFocused) {
    return (
      <CanvasFocusView
        canvas={canvas}
        legend={legend}
        title={visualizer.currentStep?.statusTitle}
        detail={visualizer.currentStep?.statusDetail}
        playerControls={playerControls}
      />
    );
  }

  return (
    <VisualizerLayout
      title={pageMeta.title}
      description={pageMeta.description}
      timeComplexity={pageMeta.headerTimeComplexity}
      spaceComplexity={pageMeta.headerSpaceComplexity}
      timeComplexityInfo={pageMeta.timeComplexityInfo}
      spaceComplexityInfo={pageMeta.spaceComplexityInfo}
      leftPanelSectionLabel={t("dataSetup.label")}
      leftPanelSectionIcon={DATA_SETUP_ICON}
      leftPanel={
        <QuickSortSetupPanel
          arraySize={visualizer.arraySize}
          pivotStrategy={visualizer.pivotStrategy}
          customInputDescription={pageMeta.customInputHint}
          onArraySizeChange={visualizer.setArraySize}
          onRandomize={visualizer.randomizeData}
          onApplyCustomDataset={visualizer.applyCustomDataset}
          onPivotStrategyChange={visualizer.setPivotStrategy}
        />
      }
    >
      <AlgorithmPageShell
        heroLegend={legend}
        hero={canvas}
        statusSection={statusContent}
        codeColumn={
          <CodePanel
            code={quickSortCode[visualizer.pivotStrategy]}
            activeKey={visualizer.currentStep?.codeKey}
            stepExplanation={visualizer.currentStep?.stepExplanation}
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
