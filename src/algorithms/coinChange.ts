import { getAlgorithmT } from "../i18n/index";
import type {
  ChoiceOption,
  CoinInput,
  CoinMode,
  CoinStep,
  CoinToken,
  StripCell,
  StripLink,
} from "../types/techniques";
import { fewestCoins, payGreedily, payWithFewest } from "../utils/coins";
import { describeStep, type StepText } from "./stepText";

/** The coins at rest, before the lesson starts. */
export function idleCoins({ coins }: CoinInput): CoinToken[] {
  return coins.map((value) => ({ value, tone: "idle", isFaded: false }));
}

export function idleCoinCells(mode: CoinMode, { amount }: CoinInput): StripCell[] {
  return mode === "greedy"
    ? []
    : Array.from({ length: amount + 1 }, () => ({ value: null, tone: "idle" }));
}

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

export function generateCoinSteps(mode: CoinMode, input: CoinInput): CoinStep[] {
  return mode === "greedy" ? greedySteps(input) : dynamicSteps(input);
}

/** Always the largest coin that fits, without ever going back on it. */
function greedySteps(input: CoinInput): CoinStep[] {
  const t = getAlgorithmT();
  const { coins, amount } = input;
  const steps: CoinStep[] = [];
  const paid: number[] = [];
  let left = amount;

  const push = (text: StepText, activeCoin: number | null, better: number[] | null = null) => {
    steps.push({
      ...describeStep(text),
      coins: coins.map((value) => ({
        value,
        tone: value === activeCoin ? "current" : "idle",
        isFaded: left > 0 && value > left && value !== activeCoin,
      })),
      cells: [],
      links: [],
      paid: [...paid],
      better,
      options: [],
    });
  };

  push(
    {
      title: t("coinChange.greedy.start.title", { amount }),
      detail: t("coinChange.greedy.start.detail", { coins: coins.join(", ") }),
      explanation: t("coinChange.greedy.start.explanation"),
      codeKey: "start",
    },
    null,
  );
  for (const coin of coins) {
    if (left === 0) {
      break;
    }
    while (coin <= left) {
      const before = left;
      left -= coin;
      paid.push(coin);
      push(
        {
          title: t("coinChange.greedy.take.title", { coin }),
          detail: t("coinChange.greedy.take.detail", { before, coin, left }),
          explanation: t(`coinChange.greedy.take.${paid.length === 1 ? "first" : "explanation"}`),
          codeKey: "take",
        },
        coin,
      );
    }
    if (left > 0) {
      push(
        {
          title: t("coinChange.greedy.skip.title", { coin }),
          detail: t("coinChange.greedy.skip.detail", { coin, left }),
          explanation: t("coinChange.greedy.skip.explanation"),
          codeKey: "fits",
        },
        coin,
      );
    }
  }

  const best = payWithFewest(input);
  const isBetter = best !== null && (left > 0 || best.length < paid.length);
  const outcome = left > 0 ? (best ? "stuck" : "impossible") : isBetter ? "worse" : "best";
  push(
    {
      title: t(`coinChange.greedy.${outcome}.title`, { count: paid.length, left, amount }),
      detail: t(`coinChange.greedy.${outcome}.detail`, {
        amount,
        left,
        paid: paid.join(" + "),
        best: best?.join(" + ") ?? "",
        count: best?.length ?? 0,
      }),
      explanation: t(`coinChange.greedy.${outcome}.explanation`),
      codeKey: left > 0 ? "stuck" : "done",
      isComplete: left === 0,
      isError: left > 0,
    },
    null,
    isBetter ? best : null,
  );
  return steps;
}

/** The best payment for every amount, from 0 up, and then the way back to the coins. */
function dynamicSteps(input: CoinInput): CoinStep[] {
  const t = getAlgorithmT();
  const { coins, amount } = input;
  const { best, last } = fewestCoins(input);
  const steps: CoinStep[] = [];
  const paid: number[] = [];
  /** Jumps of the way back, which stay in sight. */
  const path: StripLink[] = [];

  const push = (
    text: StepText,
    /** Largest amount that has been worked out. */
    filled: number,
    {
      tones = {},
      links = path,
      options = [],
      coin = null,
    }: {
      tones?: Record<number, StripCell["tone"]>;
      links?: StripLink[];
      options?: ChoiceOption[];
      coin?: number | null;
    } = {},
  ) => {
    steps.push({
      ...describeStep(text),
      coins: coins.map((value) => ({
        value,
        tone: value === coin ? "current" : "idle",
        isFaded: filled > 0 && options.length > 0 && value > filled,
      })),
      cells: best.map((count, total) => ({
        value: total > filled ? null : count === null ? "∞" : String(count),
        tone: tones[total] ?? "idle",
      })),
      links: [...links],
      paid: [...paid],
      better: null,
      options,
    });
  };

  push(
    {
      title: t("coinChange.dynamic.base.title"),
      detail: t("coinChange.dynamic.base.detail", { amount }),
      explanation: t("coinChange.dynamic.base.explanation"),
      codeKey: "base",
    },
    0,
    { tones: { 0: "done" } },
  );

  for (let total = 1; total <= amount; total += 1) {
    const count = best[total] ?? null;
    const choice = last[total] ?? null;
    const usable = coins.filter((coin) => coin <= total);
    push(
      {
        title:
          count === null
            ? t("coinChange.dynamic.none.title", { total })
            : t("coinChange.dynamic.choose.title", { total, count }),
        detail:
          choice === null
            ? t("coinChange.dynamic.none.detail")
            : t("coinChange.dynamic.choose.detail", {
                coin: choice,
                rest: total - choice,
                before: best[total - choice] ?? 0,
              }),
        explanation: t(
          `coinChange.dynamic.${choice === null ? "none.explanation" : usable.length > 1 ? "choose.explanation" : "choose.single"}`,
          { total },
        ),
        codeKey: "choose",
      },
      total,
      {
        tones: {
          ...Object.fromEntries(usable.map((coin) => [total - coin, "compare"])),
          [total]: "current",
        },
        links: usable.map((coin) => ({
          from: total - coin,
          to: total,
          label: String(coin),
          tone: coin === choice ? "current" : "idle",
        })),
        options: usable.map((coin) => {
          const rest = best[total - coin] ?? null;
          return {
            label: t("coinChange.dynamic.option", { coin }),
            sum: `1 + ${rest ?? "∞"}`,
            result: rest === null ? null : String(rest + 1),
            isChosen: coin === choice,
          };
        }),
        coin: choice,
      },
    );
  }

  if (best[amount] === null) {
    push(
      {
        title: t("coinChange.dynamic.impossible.title", { amount }),
        detail: t("coinChange.dynamic.impossible.detail"),
        explanation: t("coinChange.dynamic.impossible.explanation"),
        codeKey: "impossible",
        isError: true,
      },
      amount,
      { tones: { [amount]: "pivot" } },
    );
    return steps;
  }

  const visited: Record<number, StripCell["tone"]> = {};
  for (let left = amount; left > 0; ) {
    const coin = last[left]!;
    paid.push(coin);
    path.push({ from: left - coin, to: left, label: String(coin), tone: "done" });
    visited[left] = "done";
    push(
      {
        title: t("coinChange.dynamic.take.title", { left, coin }),
        detail: t("coinChange.dynamic.take.detail", { left, coin, rest: left - coin }),
        explanation: t(`coinChange.dynamic.take.${paid.length === 1 ? "first" : "explanation"}`),
        codeKey: "take",
      },
      amount,
      { tones: { ...visited, [left - coin]: "current" }, coin },
    );
    left -= coin;
  }

  const greedy = payGreedily(input);
  const outcome =
    greedy.left > 0 ? "greedyStuck" : greedy.paid.length > paid.length ? "greedyWorse" : "same";
  push(
    {
      title: t("coinChange.dynamic.done.title", { amount: sum(paid), count: paid.length }),
      detail: `${paid.join(" + ")} = ${amount}`,
      explanation: t(`coinChange.dynamic.done.${outcome}`, { count: greedy.paid.length }),
      codeKey: "done",
      isComplete: true,
    },
    amount,
    { tones: { ...visited, 0: "done" } },
  );
  return steps;
}
