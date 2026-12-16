import { useTranslation } from "react-i18next";
import { getStepTransitionMs } from "../constants/player";
import { stackCode } from "../data/stackCode";
import { buildStackDisplayState } from "../algorithms/stackOperations";
import { StackSetupPanel } from "../components/controls/StackSetupPanel";
import { PlayerControls } from "../components/controls/PlayerControls";
import { AlgorithmPageShell } from "../components/layout/AlgorithmPageShell";
import { VisualizerLayout } from "../components/layout/VisualizerLayout";
import { AlgorithmExplanationContent } from "../components/panels/AlgorithmExplanationContent";
import { CodePanel } from "../components/panels/CodePanel";
import { ExplanationPanelShell } from "../components/panels/ExplanationPanelShell";
import { StatusCard } from "../components/panels/StatusCard";
import {
  StackVisualizer,
} from "../components/visualizers/StackVisualizer";
import { Legend } from "../components/ui/Legend";
import { VisualizerIdleStatus } from "../components/visualizers/VisualizerIdleStatus";
import { useStackStructureVisualizer } from "../hooks/useStackStructureVisualizer";
import { useLegend } from "../hooks/useLegend";
import {
  useAlgorithmExplanation,
  usePageMeta,
} from "../hooks/useAlgorithmExplanation";
import { DATA_SETUP_ICON } from "../constants/copy";

export function StackPage() {
  const { t } = useTranslation("common");
  const { t: tStructures } = useTranslation("structures");
  const pageMeta = usePageMeta("stack");
  const explanation = useAlgorithmExplanation("stack");
  const visualizer = useStackStructureVisualizer();
  const legend = <Legend items={useLegend("stack")} />;
  const transitionMs = getStepTransitionMs(visualizer.speed);

  const idleDisplay = buildStackDisplayState(visualizer.values);

  const displayItems = visualizer.currentStep?.items ?? idleDisplay.items;
  const displaySize = visualizer.currentStep?.size ?? idleDisplay.size;
  const displayMaxCapacity =
    visualizer.currentStep?.maxCapacity ?? visualizer.maxCapacity;

  const statusContent = visualizer.currentStep ? (
    <StatusCard
      title={visualizer.currentStep.statusTitle}
      detail={visualizer.currentStep.stepMessage}
      pointerMovement={
        visualizer.currentStep.returnedValue !== null
          ? tStructures("stack.statusReturnedValue", {
              value: visualizer.currentStep.returnedValue,
            })
          : visualizer.currentStep.topIndex !== null
            ? tStructures("stack.statusTopIndex", {
                index: visualizer.currentStep.topIndex,
              })
            : undefined
      }
      isSuccess={visualizer.currentStep.phase === "complete"}
      isError={visualizer.currentStep.isError}
    />
  ) : (
    <VisualizerIdleStatus message={t("idle.stack")} />
  );

  return (
    <VisualizerLayout
      title={pageMeta.title}
      description={pageMeta.description}
      timeComplexity="O(1)–O(n)"
      spaceComplexity="O(n)"
      timeComplexityInfo={pageMeta.timeComplexityInfo}
      spaceComplexityInfo={pageMeta.spaceComplexityInfo}
      leftPanelSectionLabel={t("dataSetup.label")}
      leftPanelSectionIcon={DATA_SETUP_ICON}
      leftPanel={
        <StackSetupPanel
          values={visualizer.values}
          stackSize={visualizer.stackSize}
          operation={visualizer.operation}
          pushValue={visualizer.pushValue}
          onStackSizeChange={visualizer.setStackSize}
          onRandomize={visualizer.randomizeData}
          onApplyCustomDataset={visualizer.applyCustomDataset}
          onOperationChange={visualizer.setOperation}
          onPushValueChange={visualizer.setPushValue}
        />
      }
    >
      <AlgorithmPageShell
        heroLegend={legend}
        hero={
          <StackVisualizer
            items={displayItems}
            maxCapacity={displayMaxCapacity}
            size={displaySize}
            isError={visualizer.currentStep?.isError}
            stepTransitionMs={transitionMs}
          />
        }
        statusSection={statusContent}
        codeColumn={
          <CodePanel
            code={stackCode[visualizer.operation]}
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
        playerControls={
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
        }
      />
    </VisualizerLayout>
  );
}
