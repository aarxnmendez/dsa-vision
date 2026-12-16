import { useTranslation } from "react-i18next";
import { buildAdjacencyRows } from "../algorithms/graphOperations";
import { getStepTransitionMs } from "../constants/player";
import { DATA_SETUP_ICON } from "../constants/copy";
import { resolveActiveLines } from "../data/graphCode";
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
import { GraphStructureLegendBar } from "../components/structures/GraphVisualizer";
import { CanvasFocusView } from "../components/visualizers/CanvasFocusView";
import { VisualizerIdleStatus } from "../components/visualizers/VisualizerIdleStatus";
import { useCanvasFocus } from "../hooks/useCanvasFocus";
import { useGraphStructureVisualizer } from "../hooks/useGraphStructureVisualizer";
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
  const { currentStep, representation } = visualizer;
  const graph = currentStep?.graph ?? visualizer.graph;
  const codeBundle = graphStructureCode[representation];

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

  if (canvas.isFocused) {
    return (
      <CanvasFocusView
        canvas={stage}
        legend={<GraphStructureLegendBar />}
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
        heroLegend={<GraphStructureLegendBar />}
        hero={
          <div className="flex w-full flex-col gap-4">
            {stage}
            <section className="rounded-xl border-2 border-surface-variant bg-surface-container-low p-3">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                  {representation === "list"
                    ? tStructures("graph.adjacency.list")
                    : tStructures("graph.adjacency.matrix")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {currentStep?.result && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-800">
                      {tStructures("graph.result", { value: currentStep.result })}
                    </span>
                  )}
                  <span className="rounded-full bg-primary-fixed px-2 py-0.5 text-xs font-bold tabular-nums text-primary">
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
            codeByLanguage={codeBundle.code}
            activeLine={1}
            activeLineByLanguage={resolveActiveLines(codeBundle, currentStep?.codeKey)}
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
