import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { KnapsackSetupPanel } from "../components/controls/KnapsackSetupPanel";
import { LessonView } from "../components/layout/LessonView";
import { ChoicePanel } from "../components/structures/ChoicePanel";
import { GridStage } from "../components/structures/GridStage";
import { PanelChips } from "../components/structures/PanelChips";
import { StagePanel, StagePanels } from "../components/structures/StagePanels";
import { Legend } from "../components/ui/Legend";
import { getStepTransitionMs } from "../constants/player";
import { knapsackCode } from "../data/knapsackCode";
import { useKnapsackVisualizer } from "../hooks/useKnapsackVisualizer";
import { useLegend } from "../hooks/useLegend";

const ROW_HEADER_WIDTH = [70, 104] as const;

export function KnapsackPage() {
  const { t } = useTranslation(["structures", "common"]);
  const visualizer = useKnapsackVisualizer();
  const { player, items, capacity } = visualizer;
  const { currentStep } = player;
  const legend = <Legend items={useLegend("table")} />;

  const rowHeaders = useMemo(
    () => [
      { title: t("techniques.knapsack.noItems") },
      ...items.map(({ id, weight, value }) => ({
        title: id,
        note: t("techniques.knapsack.item", { weight, value }),
      })),
    ],
    [items, t],
  );
  const columnHeaders = useMemo(
    () => Array.from({ length: capacity + 1 }, (_, room) => ({ title: String(room) })),
    [capacity],
  );

  return (
    <LessonView
      lessonKey="knapsack"
      player={player}
      code={knapsackCode}
      timeComplexity="O(n · W)"
      spaceComplexity="O(n · W)"
      legend={legend}
      idleMessage={t("common:idle.visualizer")}
      stage={
        <GridStage
          frame={visualizer.frame}
          active={currentStep?.active ?? null}
          rowHeaders={rowHeaders}
          columnHeaders={columnHeaders}
          rowHeaderWidth={ROW_HEADER_WIDTH}
          corner={t("techniques.knapsack.columns")}
          sceneKey={player.sceneKey}
          stepTransitionMs={getStepTransitionMs(player.speed)}
        />
      }
      panels={
        <StagePanels>
          <ChoicePanel
            title={t("techniques.options")}
            options={currentStep?.options ?? []}
            hint={t("techniques.optionsHint")}
            impossible={t("techniques.impossible")}
          />
          <StagePanel title={t("techniques.knapsack.packed")}>
            <PanelChips
              chips={(currentStep?.taken ?? []).map((id) => ({ id, label: id }))}
              empty={t("techniques.knapsack.packedHint")}
            />
          </StagePanel>
        </StagePanels>
      }
      setupPanel={
        <KnapsackSetupPanel
          items={items}
          capacity={capacity}
          onSizeChange={visualizer.setSize}
          onCapacityChange={visualizer.setCapacity}
          onRandomize={visualizer.randomize}
          onApplyCustomInput={visualizer.applyCustomInput}
        />
      }
    />
  );
}
