import { useTranslation } from "react-i18next";
import { FibonacciSetupPanel } from "../components/controls/FibonacciSetupPanel";
import { lessonPlayerControls } from "../components/controls/lessonPlayerControls";
import { LessonView } from "../components/layout/LessonView";
import { CallTreeStage } from "../components/structures/CallTreeStage";
import { FibonacciPanel } from "../components/structures/FibonacciPanel";
import { FibonacciTableStage } from "../components/structures/FibonacciTableStage";
import { Legend } from "../components/ui/Legend";
import { CanvasFocusView } from "../components/visualizers/CanvasFocusView";
import { getStepTransitionMs } from "../constants/player";
import { fibonacciCode } from "../data/fibonacciCode";
import { useCanvasFocus } from "../hooks/useCanvasFocus";
import { useFibonacciVisualizer } from "../hooks/useFibonacciVisualizer";
import { useLegend, type LegendId } from "../hooks/useLegend";
import type { FibonacciMode } from "../types/techniques";

const LEGENDS: Record<FibonacciMode, LegendId> = {
  naive: "fibonacciNaive",
  memo: "fibonacciMemo",
  table: "table",
};

export function FibonacciPage() {
  const { t } = useTranslation("common");
  const visualizer = useFibonacciVisualizer();
  const canvas = useCanvasFocus();
  const { player, mode, calls, cells } = visualizer;
  const { currentStep } = player;
  const legend = <Legend items={useLegend(LEGENDS[mode])} />;
  const stepTransitionMs = getStepTransitionMs(player.speed);

  const stage =
    mode === "table" ? (
      <FibonacciTableStage
        cells={cells}
        links={currentStep?.links ?? []}
        sceneKey={player.sceneKey}
        stepTransitionMs={stepTransitionMs}
      />
    ) : (
      <CallTreeStage
        calls={calls}
        allCalls={visualizer.allCalls}
        activeId={currentStep?.activeCallId ?? null}
        sceneKey={player.sceneKey}
        stepIndex={player.currentIndex}
        stepTransitionMs={stepTransitionMs}
        isFocused={canvas.isFocused}
        onFocusChange={canvas.onFocusChange}
      />
    );
  const panels =
    mode === "table" ? null : (
      <FibonacciPanel mode={mode} cells={cells} callCount={currentStep ? calls.length : 0} />
    );

  if (canvas.isFocused) {
    return (
      <CanvasFocusView
        canvas={stage}
        legend={legend}
        panels={panels}
        title={currentStep?.statusTitle}
        detail={currentStep?.statusDetail}
        playerControls={lessonPlayerControls(player)}
      />
    );
  }

  return (
    <LessonView
      lessonKey="fibonacci"
      player={player}
      code={fibonacciCode[mode]}
      timeComplexity={mode === "naive" ? "O(2ⁿ)" : "O(n)"}
      spaceComplexity="O(n)"
      legend={legend}
      idleMessage={t("idle.techniques")}
      stage={stage}
      panels={panels}
      setupPanel={
        <FibonacciSetupPanel
          mode={mode}
          n={visualizer.n}
          onModeChange={visualizer.setMode}
          onNumberChange={visualizer.setN}
        />
      }
    />
  );
}
