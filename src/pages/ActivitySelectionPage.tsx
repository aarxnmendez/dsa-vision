import { useTranslation } from "react-i18next";
import { ActivitySetupPanel } from "../components/controls/ActivitySetupPanel";
import { LessonView } from "../components/layout/LessonView";
import { ActivityPanels } from "../components/structures/ActivityPanels";
import { TimelineStage } from "../components/structures/TimelineStage";
import { Legend } from "../components/ui/Legend";
import { getStepTransitionMs } from "../constants/player";
import { activitySelectionCode } from "../data/activitySelectionCode";
import { useActivitySelectionVisualizer } from "../hooks/useActivitySelectionVisualizer";
import { useLegend } from "../hooks/useLegend";

export function ActivitySelectionPage() {
  const { t } = useTranslation("common");
  const visualizer = useActivitySelectionVisualizer();
  const legend = <Legend items={useLegend("activitySelection")} />;
  const { player, rule } = visualizer;
  const { currentStep } = player;

  return (
    <LessonView
      lessonKey="activitySelection"
      player={player}
      code={activitySelectionCode[rule]}
      timeComplexity={rule === "shortest" ? "O(n²)" : "O(n log n)"}
      spaceComplexity="O(n)"
      legend={legend}
      idleMessage={t("idle.techniques")}
      stage={
        <TimelineStage
          bars={currentStep?.bars ?? visualizer.idleBars}
          chosen={currentStep?.chosen ?? []}
          busy={currentStep?.busy ?? []}
          sceneKey={player.sceneKey}
          stepTransitionMs={getStepTransitionMs(player.speed)}
        />
      }
      panels={<ActivityPanels step={currentStep} />}
      setupPanel={
        <ActivitySetupPanel
          rule={rule}
          activities={visualizer.activities}
          onRuleChange={visualizer.setRule}
          onSizeChange={visualizer.setSize}
          onRandomize={visualizer.randomize}
          onApplyCustomRanges={visualizer.applyCustomRanges}
        />
      }
    />
  );
}
