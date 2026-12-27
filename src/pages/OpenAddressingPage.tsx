import { useTranslation } from "react-i18next";
import { OpenAddressingSetupPanel } from "../components/controls/OpenAddressingSetupPanel";
import { LessonView } from "../components/layout/LessonView";
import { LoadPanel, ProbePanel } from "../components/structures/HashPanels";
import { OpenAddressingStage } from "../components/structures/OpenAddressingStage";
import { StagePanels } from "../components/structures/StagePanels";
import { Legend } from "../components/ui/Legend";
import { getStepTransitionMs } from "../constants/player";
import { openAddressingCode } from "../data/openAddressingCode";
import { useLegend } from "../hooks/useLegend";
import { useOpenAddressingVisualizer } from "../hooks/useOpenAddressingVisualizer";

export function OpenAddressingPage() {
  const { t } = useTranslation("common");
  const visualizer = useOpenAddressingVisualizer();
  const legend = <Legend items={useLegend("openAddressing")} />;
  const { player, operation, kind, cells } = visualizer;
  const step = player.currentStep;

  return (
    <LessonView
      lessonKey="openAddressing"
      player={player}
      code={openAddressingCode[kind][operation]}
      timeComplexity="O(1)–O(n)"
      spaceComplexity="O(n)"
      legend={legend}
      idleMessage={t("idle.tree")}
      stage={
        <OpenAddressingStage
          cells={cells}
          token={step?.token ?? null}
          stride={step?.formula.stride ?? null}
          sceneKey={player.sceneKey}
          stepTransitionMs={getStepTransitionMs(player.speed)}
        />
      }
      panels={
        <StagePanels>
          <ProbePanel formula={step?.formula ?? null} kind={kind} />
          <LoadPanel
            size={cells.filter(({ content }) => typeof content === "number").length}
            marks={cells.filter(({ content }) => content === "deleted").length}
            capacity={cells.length}
          />
        </StagePanels>
      }
      setupPanel={
        <OpenAddressingSetupPanel
          operation={operation}
          kind={kind}
          keys={visualizer.keys}
          entryKey={visualizer.key}
          canApply={visualizer.canApply}
          onOperationChange={visualizer.setOperation}
          onKindChange={visualizer.setKind}
          onKeyChange={visualizer.setKey}
          onApply={visualizer.applyResult}
          onSizeChange={visualizer.setSize}
          onRandomize={visualizer.randomize}
          onApplyCustomKeys={visualizer.applyCustomKeys}
        />
      }
    />
  );
}
