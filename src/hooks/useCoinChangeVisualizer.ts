import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { generateCoinSteps, idleCoinCells, idleCoins } from "../algorithms/coinChange";
import type { CoinInput, CoinMode } from "../types/techniques";
import { createCoinInput, DEFAULT_COIN_INPUT, sortCoins } from "../utils/coins";
import { parseCoinSnapshot, type CoinSnapshot } from "../utils/visualizerSnapshotParsers";
import { useStepPlayer } from "./useStepPlayer";
import { usePersistSnapshot, useRestoredSnapshot } from "./useVisualizerSnapshot";

const LESSON_ID = "coin-change";

export function useCoinChangeVisualizer() {
  const { i18n } = useTranslation();
  const restored = useRestoredSnapshot(LESSON_ID, parseCoinSnapshot);
  const [data, setData] = useState<CoinSnapshot>(
    () => restored ?? { mode: "greedy", ...DEFAULT_COIN_INPUT },
  );
  const { mode, coins, amount } = data;
  usePersistSnapshot(LESSON_ID, data);

  const input = useMemo<CoinInput>(() => ({ coins, amount }), [coins, amount]);
  const steps = useMemo(
    () => generateCoinSteps(mode, input),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives getAlgorithmT()
    [mode, input, i18n.language],
  );
  const idle = useMemo(
    () => ({ coins: idleCoins(input), cells: idleCoinCells(mode, input) }),
    [mode, input],
  );
  const player = useStepPlayer({ steps, sceneKey: JSON.stringify([mode, input]) });

  const setKinds = (kinds: number) => setData({ ...data, ...createCoinInput(kinds) });

  return {
    ...data,
    player,
    tokens: player.currentStep?.coins ?? idle.coins,
    cells: player.currentStep?.cells ?? idle.cells,
    endsWithBetter: steps.at(-1)?.better != null,
    setMode: (next: CoinMode) => setData({ ...data, mode: next }),
    setAmount: (next: number) => setData({ ...data, amount: next }),
    setKinds,
    randomize: () => setKinds(coins.length),
    applyCustomInput: (next: CoinInput) =>
      setData({ ...data, coins: sortCoins(next.coins), amount: next.amount }),
  };
}
