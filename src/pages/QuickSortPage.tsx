import { useMemo } from "react";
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
import { InfiniteCanvas } from "../components/visualizers/InfiniteCanvas";
import { QuickSortLegendBar } from "../components/visualizers/QuickSortLegendBar";
import { QuickSortTreeVisualizer } from "../components/visualizers/QuickSortTreeVisualizer";
import { VisualizerIdleStatus } from "../components/visualizers/VisualizerIdleStatus";
import { useCanvasFocus } from "../hooks/useCanvasFocus";
import { useQuickSortVisualizer } from "../hooks/useQuickSortVisualizer";
import {
  useAlgorithmExplanation,
  usePageMeta,
} from "../hooks/useAlgorithmExplanation";
import { DATA_SETUP_ICON } from "../constants/copy";
import { layoutMergeSortTree } from "../utils/mergeSortTreeLayout";

export function QuickSortPage() {
  const { t } = useTranslation("common");
  const pageMeta = usePageMeta("quickSort");
  const explanation = useAlgorithmExplanation("quickSort");
  const visualizer = useQuickSortVisualizer();
  const { isFocused, setIsFocused } = useCanvasFocus();

  const treeNodes = useMemo(
    () => visualizer.currentStep?.nodes ?? [],
    [visualizer.currentStep?.nodes],
  );
  const treeLinks = useMemo(
    () => visualizer.currentStep?.links ?? [],
    [visualizer.currentStep?.links],
  );
  const layout = useMemo(
    () => layoutMergeSortTree(treeNodes, treeLinks),
    [treeLinks, treeNodes],
  );

  const treeView = useMemo(
    () => (
      <QuickSortTreeVisualizer nodes={treeNodes} links={treeLinks} />
    ),
    [treeLinks, treeNodes],
  );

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
    <InfiniteCanvas
      worldWidth={layout.width}
      worldHeight={layout.height}
      isFocused={isFocused}
      onFocusChange={setIsFocused}
    >
      {treeView}
    </InfiniteCanvas>
  );

  if (isFocused) {
    return (
      <CanvasFocusView
        canvas={canvas}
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
        bottomColumnsOrder="explanation-first"
        heroLegend={<QuickSortLegendBar />}
        hero={canvas}
        statusSection={statusContent}
        codeColumn={
          <CodePanel
            codeByLanguage={quickSortCode}
            activeLine={visualizer.currentStep?.activeLine ?? 1}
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
