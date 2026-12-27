import { useTranslation } from "react-i18next";
import { CoinSetupPanel } from "../components/controls/CoinSetupPanel";
import { LessonView } from "../components/layout/LessonView";
import { CoinPanels } from "../components/structures/CoinPanels";
import { CoinStage } from "../components/structures/CoinStage";
import { Legend } from "../components/ui/Legend";
import { getStepTransitionMs } from "../constants/player";
import { coinChangeCode } from "../data/coinChangeCode";
import { useCoinChangeVisualizer } from "../hooks/useCoinChangeVisualizer";
import { useLegend } from "../hooks/useLegend";

export function CoinChangePage() {
  const { t } = useTranslation("common");
  const visualizer = useCoinChangeVisualizer();
  const { player, mode, coins, amount } = visualizer;
  const { currentStep } = player;
  const isGreedy = mode === "greedy";
  const legend = <Legend items={useLegend(isGreedy ? "coinChange" : "table")} />;

  return (
    <LessonView
      lessonKey="coinChange"
      player={player}
      code={coinChangeCode[mode]}
      timeComplexity={isGreedy ? "O(n + C)" : "O(n · C)"}
      spaceComplexity="O(C)"
      legend={legend}
      idleMessage={t("idle.techniques")}
      stage={
        <CoinStage
          tokens={visualizer.tokens}
          amount={amount}
          cells={visualizer.cells}
          links={currentStep?.links ?? []}
          paid={currentStep?.paid ?? []}
          better={currentStep?.better ?? null}
          endsWithBetter={visualizer.endsWithBetter}
          sceneKey={player.sceneKey}
          stepTransitionMs={getStepTransitionMs(player.speed)}
        />
      }
      panels={<CoinPanels mode={mode} amount={amount} step={currentStep} />}
      setupPanel={
        <CoinSetupPanel
          mode={mode}
          coins={coins}
          amount={amount}
          onModeChange={visualizer.setMode}
          onKindsChange={visualizer.setKinds}
          onAmountChange={visualizer.setAmount}
          onRandomize={visualizer.randomize}
          onApplyCustomInput={visualizer.applyCustomInput}
        />
      }
    />
  );
}
