import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { getStepTransitionMs } from "../../constants/player";
import type { CodeBundle } from "../../data/codeBundle";
import type { ExplanationKey } from "../../hooks/useAlgorithmExplanation";
import { useCanvasFocus } from "../../hooks/useCanvasFocus";
import { useLegend, type LegendId } from "../../hooks/useLegend";
import type { TreePlayer } from "../../hooks/useTreePlayer";
import { lessonPlayerControls } from "../controls/lessonPlayerControls";
import { LessonView } from "../layout/LessonView";
import { Legend } from "../ui/Legend";
import { CanvasFocusView } from "../visualizers/CanvasFocusView";
import { TreeStage } from "./TreeStage";

interface TreeLessonViewProps {
  lessonKey: ExplanationKey & LegendId;
  player: TreePlayer;
  code: CodeBundle;
  timeComplexity: string;
  spaceComplexity: string;
  /** What the lesson keeps track of, under the tree. */
  panels: ReactNode;
  setupPanel: ReactNode;
}

/** The page of a lesson about trees: the tree on a canvas, its code and its theory. */
export function TreeLessonView({ lessonKey, player, panels, ...lesson }: TreeLessonViewProps) {
  const { t } = useTranslation("common");
  const canvas = useCanvasFocus();
  const legend = <Legend items={useLegend(lessonKey)} />;
  const { currentStep } = player;

  const stage = (
    <TreeStage
      frame={currentStep?.frame ?? player.idleFrame}
      size={player.size}
      levelEnds={player.levelEnds}
      sceneKey={player.sceneKey}
      stepIndex={player.currentIndex}
      stepTransitionMs={getStepTransitionMs(player.speed)}
      isFocused={canvas.isFocused}
      onFocusChange={canvas.onFocusChange}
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
        playerControls={lessonPlayerControls(player)}
      />
    );
  }

  return (
    <LessonView
      lessonKey={lessonKey}
      player={player}
      legend={legend}
      stage={stage}
      panels={panels}
      idleMessage={t("idle.tree")}
      {...lesson}
    />
  );
}
