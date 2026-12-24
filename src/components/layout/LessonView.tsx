import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { DATA_SETUP_ICON } from "../../constants/copy";
import type { CodeBundle } from "../../data/codeBundle";
import {
  useAlgorithmExplanation,
  usePageMeta,
  type ExplanationKey,
} from "../../hooks/useAlgorithmExplanation";
import { lessonPlayerControls, type LessonPlayer } from "../controls/lessonPlayerControls";
import { AlgorithmExplanationContent } from "../panels/AlgorithmExplanationContent";
import { CodePanel } from "../panels/CodePanel";
import { ExplanationPanelShell } from "../panels/ExplanationPanelShell";
import { StatusCard } from "../panels/StatusCard";
import { VisualizerIdleStatus } from "../visualizers/VisualizerIdleStatus";
import { AlgorithmPageShell } from "./AlgorithmPageShell";
import { VisualizerLayout } from "./VisualizerLayout";

export interface LessonViewProps {
  lessonKey: ExplanationKey;
  player: LessonPlayer;
  code: CodeBundle;
  timeComplexity: string;
  spaceComplexity: string;
  legend: ReactNode;
  stage: ReactNode;
  /** What the lesson keeps track of, under the stage. */
  panels: ReactNode;
  /** How to start, while there is no step to tell. */
  idleMessage: string;
  setupPanel: ReactNode;
}

/** The page of a lesson with one stage: its narration, its code and its theory. */
export function LessonView({
  lessonKey,
  player,
  code,
  timeComplexity,
  spaceComplexity,
  legend,
  stage,
  panels,
  idleMessage,
  setupPanel,
}: LessonViewProps) {
  const { t } = useTranslation("common");
  const pageMeta = usePageMeta(lessonKey);
  const explanation = useAlgorithmExplanation(lessonKey);
  const { currentStep } = player;

  return (
    <VisualizerLayout
      title={pageMeta.title}
      description={pageMeta.description}
      timeComplexity={timeComplexity}
      spaceComplexity={spaceComplexity}
      timeComplexityInfo={pageMeta.timeComplexityInfo}
      spaceComplexityInfo={pageMeta.spaceComplexityInfo}
      leftPanelSectionLabel={t("dataSetup.label")}
      leftPanelSectionIcon={DATA_SETUP_ICON}
      leftPanel={setupPanel}
    >
      <AlgorithmPageShell
        heroLegend={legend}
        hero={
          <div className="flex min-h-0 w-full flex-1 flex-col gap-3 short:flex-row">
            {stage}
            {panels}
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
            <VisualizerIdleStatus message={idleMessage} />
          )
        }
        codeColumn={
          <CodePanel
            code={code}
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
        playerControls={lessonPlayerControls(player)}
      />
    </VisualizerLayout>
  );
}
