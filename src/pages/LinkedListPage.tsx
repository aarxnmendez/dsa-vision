import { useTranslation } from "react-i18next";
import { getStepTransitionMs } from "../constants/player";
import { linkedListCode } from "../data/linkedListCode";
import { buildLinkedListDisplayState } from "../algorithms/linkedListOperations";
import { LinkedListSetupPanel } from "../components/controls/LinkedListSetupPanel";
import { PlayerControls } from "../components/controls/PlayerControls";
import { AlgorithmPageShell } from "../components/layout/AlgorithmPageShell";
import { VisualizerLayout } from "../components/layout/VisualizerLayout";
import { AlgorithmExplanationContent } from "../components/panels/AlgorithmExplanationContent";
import { CodePanel } from "../components/panels/CodePanel";
import { ExplanationPanelShell } from "../components/panels/ExplanationPanelShell";
import { StatusCard } from "../components/panels/StatusCard";
import { LinkedListStructureVisualizer } from "../components/visualizers/LinkedListStructureVisualizer";
import { Legend } from "../components/ui/Legend";
import { VisualizerIdleStatus } from "../components/visualizers/VisualizerIdleStatus";
import { useLinkedListStructureVisualizer } from "../hooks/useLinkedListStructureVisualizer";
import { useLegend } from "../hooks/useLegend";
import {
  useAlgorithmExplanation,
  usePageMeta,
} from "../hooks/useAlgorithmExplanation";
import { DATA_SETUP_ICON } from "../constants/copy";

export function LinkedListPage() {
  const { t } = useTranslation("common");
  const pageMeta = usePageMeta("linkedList");
  const explanation = useAlgorithmExplanation("linkedList");
  const visualizer = useLinkedListStructureVisualizer();
  const legend = <Legend items={useLegend("linkedList")} />;
  const transitionMs = getStepTransitionMs(visualizer.speed);

  const idleDisplay = buildLinkedListDisplayState(
    visualizer.listType,
    visualizer.values,
  );

  const displayNodes = visualizer.currentStep?.nodes ?? idleDisplay.nodes;
  const displayConnections =
    visualizer.currentStep?.connections ?? idleDisplay.connections;
  const displayListType =
    visualizer.currentStep?.listType ?? visualizer.listType;

  // Inserting or deleting at an end runs the head or tail version of the operation.
  const codeBundle =
    linkedListCode[visualizer.currentStep?.operation ?? visualizer.operation][
      visualizer.listType
    ];

  const statusContent = visualizer.currentStep ? (
    <StatusCard
      title={visualizer.currentStep.statusTitle}
      detail={visualizer.currentStep.stepMessage}
      isSuccess={visualizer.currentStep.phase === "complete"}
      isError={visualizer.currentStep.phase === "not-found"}
    />
  ) : (
    <VisualizerIdleStatus message={t("idle.visualizer")} />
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
        <LinkedListSetupPanel
          values={visualizer.values}
          listSize={visualizer.listSize}
          listType={visualizer.listType}
          operation={visualizer.operation}
          operationIndex={visualizer.operationIndex}
          operationValue={visualizer.operationValue}
          searchTarget={visualizer.searchTarget}
          needsIndexInput={visualizer.needsIndexInput}
          needsValueInput={visualizer.needsValueInput}
          needsSearchTarget={visualizer.needsSearchTarget}
          onListSizeChange={visualizer.setListSize}
          onRandomize={visualizer.randomizeData}
          onApplyCustomDataset={visualizer.applyCustomDataset}
          onListTypeChange={visualizer.setListType}
          onOperationChange={visualizer.setOperation}
          onOperationIndexChange={visualizer.setOperationIndex}
          onOperationValueChange={visualizer.setOperationValue}
          onSearchTargetChange={visualizer.setSearchTarget}
        />
      }
    >
      <AlgorithmPageShell
        heroLegend={legend}
        hero={
          <LinkedListStructureVisualizer
            listType={displayListType}
            nodes={displayNodes}
            connections={displayConnections}
            pointers={visualizer.currentStep?.pointers ?? []}
            stepTransitionMs={transitionMs}
          />
        }
        statusSection={statusContent}
        codeColumn={
          <CodePanel
            code={codeBundle}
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
