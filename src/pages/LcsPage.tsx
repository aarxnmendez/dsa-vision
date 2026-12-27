import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { LcsSetupPanel } from "../components/controls/LcsSetupPanel";
import { LessonView } from "../components/layout/LessonView";
import { ChoicePanel } from "../components/structures/ChoicePanel";
import { GridStage } from "../components/structures/GridStage";
import { PanelChips } from "../components/structures/PanelChips";
import { StagePanel, StagePanels } from "../components/structures/StagePanels";
import { Legend } from "../components/ui/Legend";
import { getStepTransitionMs } from "../constants/player";
import type { PieceState } from "../constants/visualizerTokens";
import { lcsCode } from "../data/lcsCode";
import { useLcsVisualizer } from "../hooks/useLcsVisualizer";
import { useLegend } from "../hooks/useLegend";
import type { DiffKind } from "../types/techniques";

const ROW_HEADER_WIDTH = [26, 40] as const;
/** The first row and the first column stand for a text with no letters yet. */
const NO_LETTERS = { title: "" };

/** Marked as `git diff` does: what goes away and what comes in. */
const DIFF_STYLE: Record<DiffKind, { mark: string; tone: PieceState }> = {
  same: { mark: "", tone: "idle" },
  removed: { mark: "−", tone: "pivot" },
  added: { mark: "+", tone: "done" },
};

const headersOf = (text: string) => [NO_LETTERS, ...[...text].map((title) => ({ title }))];

export function LcsPage() {
  const { t } = useTranslation(["structures", "common"]);
  const visualizer = useLcsVisualizer();
  const { player, first, second } = visualizer;
  const { currentStep } = player;
  const legend = <Legend items={useLegend("table")} />;
  const rowHeaders = useMemo(() => headersOf(first), [first]);
  const columnHeaders = useMemo(() => headersOf(second), [second]);
  const diff = currentStep?.diff ?? [];

  return (
    <LessonView
      lessonKey="lcs"
      player={player}
      code={lcsCode}
      timeComplexity="O(n · m)"
      spaceComplexity="O(n · m)"
      legend={legend}
      idleMessage={t("common:idle.visualizer")}
      stage={
        <GridStage
          frame={visualizer.frame}
          active={currentStep?.active ?? null}
          rowHeaders={rowHeaders}
          columnHeaders={columnHeaders}
          rowHeaderWidth={ROW_HEADER_WIDTH}
          sceneKey={player.sceneKey}
          stepTransitionMs={getStepTransitionMs(player.speed)}
        />
      }
      panels={
        <StagePanels areEven>
          <ChoicePanel
            title={t("techniques.options")}
            options={currentStep?.options ?? []}
            hint={t("techniques.optionsHint")}
            impossible={t("techniques.impossible")}
          />
          <StagePanel title={t("techniques.lcs.diff")}>
            <PanelChips
              chips={diff.map(({ letter, kind }, position) => ({
                // Counted from the end, which is where the pieces come in from.
                id: String(diff.length - position),
                label: DIFF_STYLE[kind].mark + letter,
                tone: DIFF_STYLE[kind].tone,
              }))}
              empty={t("techniques.lcs.diffHint")}
            />
          </StagePanel>
        </StagePanels>
      }
      setupPanel={
        <LcsSetupPanel
          first={first}
          second={second}
          onSizeChange={visualizer.setSize}
          onRandomize={visualizer.randomize}
          onApplyCustomInput={visualizer.applyCustomInput}
        />
      }
    />
  );
}
