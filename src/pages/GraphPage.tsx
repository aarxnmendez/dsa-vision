import { useTranslation } from "react-i18next";
import { buildAdjacencyRows } from "../algorithms/graphOperations";
import { getStepTransitionMs } from "../constants/player";
import { DATA_SETUP_ICON } from "../constants/copy";
import { graphStructureCode } from "../data/graphStructureCode";
import { GraphStructureSetupPanel } from "../components/controls/GraphStructureSetupPanel";
import { PlayerControls } from "../components/controls/PlayerControls";
import { AlgorithmPageShell } from "../components/layout/AlgorithmPageShell";
import { VisualizerLayout } from "../components/layout/VisualizerLayout";
import { AlgorithmExplanationContent } from "../components/panels/AlgorithmExplanationContent";
import { CodePanel } from "../components/panels/CodePanel";
import { ExplanationPanelShell } from "../components/panels/ExplanationPanelShell";
import { StatusCard } from "../components/panels/StatusCard";
import { AdjacencyPanel } from "../components/structures/AdjacencyPanel";
import { GraphStage } from "../components/structures/GraphStage";
import { Legend } from "../components/ui/Legend";
import { CanvasFocusView } from "../components/visualizers/CanvasFocusView";
import { VisualizerIdleStatus } from "../components/visualizers/VisualizerIdleStatus";
import { useCanvasFocus } from "../hooks/useCanvasFocus";
import { useGraphStructureVisualizer } from "../hooks/useGraphStructureVisualizer";
import { useLegend } from "../hooks/useLegend";
import {
  useAlgorithmExplanation,
  usePageMeta,
} from "../hooks/useAlgorithmExplanation";

export function GraphPage() {
  const { t } = useTranslation("common");
  const { t: tStructures } = useTranslation("structures");
  const pageMeta = usePageMeta("graph");
  const explanation = useAlgorithmExplanation("graph");
  const visualizer = useGraphStructureVisualizer();
  const canvas = useCanvasFocus();
  const legend = <Legend items={useLegend("graph")} />;
  const { currentStep, representation } = visualizer;
  const graph = currentStep?.graph ?? visualizer.graph;

  const stage = (
    <GraphStage
      graph={graph}
      visuals={currentStep}
      stepIndex={visualizer.currentIndex}
      stepTransitionMs={getStepTransitionMs(visualizer.speed)}
      isFocused={canvas.isFocused}
      onFocusChange={canvas.onFocusChange}
    />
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
      onSeek={visualizer.onSeek}
    />
  );

  const adjacency = (
    <section
      className={`shrink-0 overflow-auto rounded-xl border-2 border-surface-variant bg-surface-container-low p-3 short:max-h-none short:w-1/2 ${
        canvas.isFocused ? "max-h-[min(16rem,40dvh)]" : "lg:max-h-[min(16rem,40dvh)]"
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
          {representation === "list"
            ? tStructures("graph.adjacency.list")
            : tStructures("graph.adjacency.matrix")}
        </h3>
        <div className="flex flex-wrap gap-2">
          {currentStep?.result && (
            <span className="rounded-full border-2 border-edge bg-state-done px-2 py-0.5 text-xs font-extrabold text-state-ink">
              {tStructures("graph.result", { value: currentStep.result })}
            </span>
          )}
          <span className="rounded-full bg-primary-fixed px-2 py-0.5 text-xs font-bold tabular-nums text-on-primary-fixed">
            {tStructures("graph.accesses", {
              total: currentStep?.accesses ?? 0,
            })}
          </span>
        </div>
      </div>
      <AdjacencyPanel
        representation={representation}
        rows={currentStep?.rows ?? buildAdjacencyRows(visualizer.graph)}
        rowTones={currentStep?.rowTones ?? {}}
        cellTones={currentStep?.cellTones ?? {}}
        weighted={graph.weighted}
        directed={graph.directed}
      />
    </section>
  );

  if (canvas.isFocused) {
    return (
      <CanvasFocusView
        canvas={stage}
        legend={legend}
        panels={adjacency}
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
      timeComplexity={representation === "list" ? "O(1) – O(V + E)" : "O(1) – O(V²)"}
      spaceComplexity={representation === "list" ? "O(V + E)" : "O(V²)"}
      timeComplexityInfo={pageMeta.timeComplexityInfo}
      spaceComplexityInfo={pageMeta.spaceComplexityInfo}
      leftPanelSectionLabel={t("dataSetup.label")}
      leftPanelSectionIcon={DATA_SETUP_ICON}
      leftPanel={
        <GraphStructureSetupPanel
          graph={visualizer.graph}
          operation={visualizer.operation}
          representation={representation}
          params={visualizer.params}
          labelMode={visualizer.labelMode}
          direction={visualizer.direction}
          canApply={visualizer.canApply}
          onApply={visualizer.applyResult}
          onRandomize={visualizer.randomizeData}
          onNodeCountChange={visualizer.setNodeCount}
          onOperationChange={visualizer.setOperation}
          onRepresentationChange={visualizer.setRepresentation}
          onDirectionChange={visualizer.setDirection}
          onWeightedChange={visualizer.setWeighted}
          onLabelModeChange={visualizer.setLabelMode}
          onFromChange={visualizer.setFrom}
          onToChange={visualizer.setTo}
          onWeightChange={visualizer.setWeight}
        />
      }
    >
      <AlgorithmPageShell
        heroLegend={legend}
        hero={
          <div className="flex min-h-0 w-full flex-1 flex-col gap-3 short:flex-row">
            {stage}
            {adjacency}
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
            <VisualizerIdleStatus message={t("idle.graphStructure")} />
          )
        }
        codeColumn={
          <CodePanel
            code={graphStructureCode[representation]}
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
