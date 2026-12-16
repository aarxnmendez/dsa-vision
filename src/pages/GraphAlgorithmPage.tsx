import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { getStepTransitionMs } from "../constants/player";
import { DATA_SETUP_ICON } from "../constants/copy";
import { graphCodeByAlgorithm } from "../data/graphCode";
import { GraphSetupPanel } from "../components/controls/GraphSetupPanel";
import { PlayerControls } from "../components/controls/PlayerControls";
import { AlgorithmPageShell } from "../components/layout/AlgorithmPageShell";
import { VisualizerLayout } from "../components/layout/VisualizerLayout";
import { AlgorithmExplanationContent } from "../components/panels/AlgorithmExplanationContent";
import { CodePanel } from "../components/panels/CodePanel";
import { ExplanationPanelShell } from "../components/panels/ExplanationPanelShell";
import { StatusCard } from "../components/panels/StatusCard";
import { GraphStage } from "../components/structures/GraphStage";
import { GraphStatePanels } from "../components/structures/GraphStatePanels";
import { Legend } from "../components/ui/Legend";
import { CanvasFocusView } from "../components/visualizers/CanvasFocusView";
import { VisualizerIdleStatus } from "../components/visualizers/VisualizerIdleStatus";
import { useCanvasFocus } from "../hooks/useCanvasFocus";
import { useGraphVisualizer } from "../hooks/useGraphVisualizer";
import { useLegend } from "../hooks/useLegend";
import {
  useAlgorithmExplanation,
  usePageMeta,
  type ExplanationKey,
} from "../hooks/useAlgorithmExplanation";
import type { GraphAlgorithmId } from "../types/graph";

const EXPLANATION_KEYS = {
  bfs: "bfs",
  dfs: "dfs",
  "topological-sort": "topologicalSort",
  kruskal: "kruskal",
  prim: "prim",
  dijkstra: "dijkstra",
} as const satisfies Record<GraphAlgorithmId, ExplanationKey>;

interface GraphAlgorithmPageProps {
  algorithmId: GraphAlgorithmId;
}

export function GraphAlgorithmPage({ algorithmId }: GraphAlgorithmPageProps) {
  const { t } = useTranslation("common");
  const pageMeta = usePageMeta(EXPLANATION_KEYS[algorithmId]);
  const explanation = useAlgorithmExplanation(EXPLANATION_KEYS[algorithmId]);
  const visualizer = useGraphVisualizer(algorithmId);
  const { config, currentStep } = visualizer;
  const canvas = useCanvasFocus();
  const legend = <Legend items={useLegend(algorithmId)} />;
  const transitionMs = getStepTransitionMs(visualizer.speed);
  const nodeIds = useMemo(
    () => visualizer.graph.nodes.map((node) => node.id),
    [visualizer.graph],
  );

  const statusContent = currentStep ? (
    <StatusCard
      title={currentStep.statusTitle}
      detail={currentStep.statusDetail}
      isSuccess={currentStep.isComplete}
      isError={currentStep.isError}
    />
  ) : (
    <VisualizerIdleStatus message={t("idle.graph")} />
  );

  const stage = (
    <GraphStage
      graph={visualizer.graph}
      visuals={currentStep}
      stepIndex={visualizer.currentIndex}
      stepTransitionMs={transitionMs}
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

  const panels = (
    <GraphStatePanels
      step={currentStep}
      structureKind={config.structureKind}
      outputKind={config.outputKind}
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
      timeComplexity={config.timeComplexity}
      spaceComplexity={config.spaceComplexity}
      timeComplexityInfo={pageMeta.timeComplexityInfo}
      spaceComplexityInfo={pageMeta.spaceComplexityInfo}
      leftPanelSectionLabel={t("dataSetup.label")}
      leftPanelSectionIcon={DATA_SETUP_ICON}
      leftPanel={
        <GraphSetupPanel
          config={config}
          direction={visualizer.direction}
          labelMode={visualizer.labelMode}
          order={visualizer.order}
          nodeCount={visualizer.nodeCount}
          nodeIds={nodeIds}
          startNode={visualizer.startNode}
          onNodeCountChange={visualizer.setNodeCount}
          onStartNodeChange={visualizer.setStartNode}
          onDirectionChange={visualizer.setDirection}
          onLabelModeChange={visualizer.setLabelMode}
          onOrderChange={visualizer.setOrder}
          onRandomize={visualizer.randomizeData}
        />
      }
    >
      <AlgorithmPageShell
        heroLegend={legend}
        hero={
          <div className="flex min-h-0 w-full flex-1 flex-col gap-3 short:flex-row">
            {stage}
            {panels}
          </div>
        }
        statusSection={statusContent}
        codeColumn={
          <CodePanel
            code={graphCodeByAlgorithm[algorithmId]}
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
