import { useTranslation } from "react-i18next";
import type { CoinMode, CoinStep } from "../../types/techniques";
import { ChoicePanel } from "./ChoicePanel";
import { PanelChips } from "./PanelChips";
import { StagePanel, StagePanels } from "./StagePanels";

interface CoinPanelsProps {
  mode: CoinMode;
  amount: number;
  step?: CoinStep;
}

/** What is left to pay or, with dynamic programming, the options of each amount. */
export function CoinPanels({ mode, amount, step }: CoinPanelsProps) {
  const { t } = useTranslation("structures");
  const paid = step?.paid ?? [];
  const left = amount - paid.reduce((total, coin) => total + coin, 0);

  if (mode === "dynamic") {
    return (
      <div className="@container w-full shrink-0 short:w-[38%]">
        <ChoicePanel
          isWide
          title={t("techniques.options")}
          options={step?.options ?? []}
          hint={t("techniques.coins.optionsHint")}
          impossible={t("techniques.impossible")}
        />
      </div>
    );
  }

  return (
    <StagePanels>
      <StagePanel
        title={t("techniques.coins.paidCoins")}
        aside={<span className="text-sm font-black @lg:text-base">{paid.length}</span>}
      >
        <PanelChips
          chips={paid.map((coin, position) => ({ id: String(position), label: String(coin) }))}
          empty={t("techniques.activities.none")}
        />
      </StagePanel>
      <StagePanel title={t("techniques.coins.left")}>
        <p className="flex min-h-9 items-center text-2xl font-black leading-none tabular-nums text-on-surface @lg:min-h-10">
          {left}
        </p>
      </StagePanel>
    </StagePanels>
  );
}
