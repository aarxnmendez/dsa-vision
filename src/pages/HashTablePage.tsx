import { useTranslation } from "react-i18next";
import { HashTableSetupPanel } from "../components/controls/HashTableSetupPanel";
import { LessonView } from "../components/layout/LessonView";
import { HashSumPanel, LoadPanel } from "../components/structures/HashPanels";
import { HashTableStage } from "../components/structures/HashTableStage";
import { StagePanels } from "../components/structures/StagePanels";
import { Legend } from "../components/ui/Legend";
import { getStepTransitionMs } from "../constants/player";
import { hashTableCode } from "../data/hashTableCode";
import { useHashTableVisualizer } from "../hooks/useHashTableVisualizer";
import { useLegend } from "../hooks/useLegend";
import { HASH_MAX_LOAD } from "../types/hashing";

export function HashTablePage() {
  const { t } = useTranslation("common");
  const visualizer = useHashTableVisualizer();
  const legend = <Legend items={useLegend("hashTable")} />;
  const { player, operation, frame } = visualizer;

  return (
    <LessonView
      lessonKey="hashTable"
      player={player}
      code={hashTableCode[operation]}
      timeComplexity="O(1)–O(n)"
      spaceComplexity="O(n)"
      legend={legend}
      idleMessage={t("idle.tree")}
      stage={
        <HashTableStage
          frame={frame}
          size={visualizer.size}
          sceneKey={player.sceneKey}
          stepTransitionMs={getStepTransitionMs(player.speed)}
        />
      }
      panels={
        <StagePanels>
          <HashSumPanel sum={player.currentStep?.sum ?? null} />
          <LoadPanel
            size={frame.entries.length}
            capacity={frame.capacity}
            limit={HASH_MAX_LOAD}
            isChecked={player.currentStep?.isLoadChecked}
          />
        </StagePanels>
      }
      setupPanel={
        <HashTableSetupPanel
          operation={operation}
          pairs={visualizer.pairs}
          entryKey={visualizer.key}
          value={visualizer.value}
          canApply={visualizer.canApply}
          onOperationChange={visualizer.setOperation}
          onKeyChange={visualizer.setKey}
          onValueChange={visualizer.setValue}
          onApply={visualizer.applyResult}
          onSizeChange={visualizer.setSize}
          onRandomize={visualizer.randomize}
          onApplyCustomPairs={visualizer.applyCustomPairs}
        />
      }
    />
  );
}
