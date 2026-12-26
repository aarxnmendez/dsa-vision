import { useTranslation } from "react-i18next";
import { SetSetupPanel } from "../components/controls/SetSetupPanel";
import { LessonView } from "../components/layout/LessonView";
import { SetStage } from "../components/structures/SetStage";
import { SetWorkPanel } from "../components/structures/SetWorkPanel";
import { Legend } from "../components/ui/Legend";
import { getStepTransitionMs } from "../constants/player";
import { setCode } from "../data/setCode";
import { useLegend } from "../hooks/useLegend";
import { useSetVisualizer } from "../hooks/useSetVisualizer";

export function SetPage() {
  const { t } = useTranslation("common");
  const visualizer = useSetVisualizer();
  const legend = <Legend items={useLegend("set")} />;
  const { player, operation } = visualizer;

  return (
    <LessonView
      lessonKey="set"
      player={player}
      code={setCode[operation]}
      timeComplexity={operation === "union" ? "O(n + m)" : "O(n)"}
      spaceComplexity="O(n)"
      legend={legend}
      idleMessage={t("idle.tree")}
      stage={
        <SetStage
          operation={operation}
          frame={visualizer.frame}
          size={visualizer.size}
          sceneKey={player.sceneKey}
          stepTransitionMs={getStepTransitionMs(player.speed)}
        />
      }
      panels={<SetWorkPanel step={player.currentStep} max={visualizer.maxWork} />}
      setupPanel={
        <SetSetupPanel
          operation={operation}
          list={visualizer.list}
          first={visualizer.first}
          second={visualizer.second}
          onOperationChange={visualizer.setOperation}
          onSizeChange={visualizer.setSize}
          onRandomize={visualizer.randomize}
          onApplyCustomList={visualizer.applyCustomList}
          onApplyCustomPair={visualizer.applyCustomPair}
        />
      }
    />
  );
}
