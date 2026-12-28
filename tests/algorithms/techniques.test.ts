import { describe, expect, test } from "vitest";
import { generateActivitySteps } from "../../src/algorithms/activitySelection";
import { generateCoinSteps } from "../../src/algorithms/coinChange";
import { generateFibonacciSteps } from "../../src/algorithms/fibonacci";
import { generateKnapsackSteps } from "../../src/algorithms/knapsack";
import { generateLcsSteps } from "../../src/algorithms/longestCommonSubsequence";
import type { Activity, ActivityRuleId } from "../../src/types/techniques";
import { repeat } from "../support/random";
import {
  randomActivities,
  randomCoins,
  randomKnapsack,
  randomTexts,
} from "../support/techniqueData";

/*
 * The data of these lessons is small enough to try every possible answer, so what they find
 * is compared with the best one there is.
 */

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

/** Every way of taking some of the items and leaving the rest, in their order. */
const subsetsOf = <T>(items: readonly T[]): T[][] =>
  items.reduce<T[][]>((subsets, item) => [...subsets, ...subsets.map((it) => [...it, item])], [[]]);

describe("activity selection", () => {
  const canShareRoom = (activities: readonly Activity[]) =>
    [...activities]
      .sort((a, b) => a.start - b.start)
      .every(({ start }, index, inOrder) => index === 0 || inOrder[index - 1]!.end <= start);

  const choose = (rule: ActivityRuleId, activities: Activity[]) => {
    const { chosen } = generateActivitySteps(rule, activities).at(-1)!;
    return activities.filter((activity) => chosen.includes(activity.id));
  };

  test("the one that ends first gives as many activities as possible", () => {
    repeat(300, () => {
      const activities = randomActivities();
      const most = Math.max(...subsetsOf(activities).filter(canShareRoom).map((it) => it.length));

      expect(choose("end", activities).length, JSON.stringify(activities)).toBe(most);
    });
  });

  test("no rule chooses two activities that overlap", () => {
    repeat(300, () => {
      const activities = randomActivities();
      for (const rule of ["end", "start", "shortest"] as const) {
        const chosen = choose(rule, activities);
        expect(canShareRoom(chosen), `${rule} in ${JSON.stringify(activities)}`).toBe(true);
      }
    });
  });
});

test("the three ways to work out Fibonacci give the same, with less and less work", () => {
  const FIBONACCI = [0, 1, 1, 2, 3, 5, 8, 13];
  for (let n = 2; n < FIBONACCI.length; n += 1) {
    const naive = generateFibonacciSteps("naive", n).at(-1)!;
    const memo = generateFibonacciSteps("memo", n).at(-1)!;
    const table = generateFibonacciSteps("table", n).at(-1)!;

    expect([naive.calls[0]!.result, memo.calls[0]!.result]).toEqual([FIBONACCI[n], FIBONACCI[n]]);
    expect(table.cells.map((cell) => Number(cell.value))).toEqual(FIBONACCI.slice(0, n + 1));
    expect(naive.calls.length).toBe(2 * (FIBONACCI[n]! + FIBONACCI[n - 1]!) - 1);
    expect(memo.calls.length).toBe(2 * n - 1);
  }
});

describe("coin change", () => {
  const fewestCoins = (coins: readonly number[], amount: number): number =>
    amount === 0
      ? 0
      : Math.min(
          Infinity,
          ...coins
            .filter((coin) => coin <= amount)
            .map((coin) => 1 + fewestCoins(coins, amount - coin)),
        );

  test("dynamic programming pays with the fewest coins, or knows it cannot be done", () => {
    repeat(200, () => {
      const input = randomCoins();
      const fewest = fewestCoins(input.coins, input.amount);
      const last = generateCoinSteps("dynamic", input).at(-1)!;
      const context = JSON.stringify(input);

      expect(last.isError, context).toBe(fewest === Infinity);
      if (last.isComplete) {
        expect(last.paid.length, context).toBe(fewest);
        expect(sum(last.paid), context).toBe(input.amount);
      }
    });
  });

  test("the greedy payment is compared with a better one when there is one", () => {
    repeat(200, () => {
      const input = randomCoins();
      const fewest = fewestCoins(input.coins, input.amount);
      const last = generateCoinSteps("greedy", input).at(-1)!;
      const isBest = last.isComplete && last.paid.length === fewest;
      const context = JSON.stringify(input);

      expect(last.isComplete, context).toBe(sum(last.paid) === input.amount);
      expect(last.better?.length, context).toBe(isBest || fewest === Infinity ? undefined : fewest);
    });
  });
});

test("the knapsack holds the most value that fits", () => {
  repeat(300, () => {
    const input = randomKnapsack();
    const { taken, frame } = generateKnapsackSteps(input).at(-1)!;
    const weightOf = (items: typeof input.items) => sum(items.map((item) => item.weight));
    const valueOf = (items: typeof input.items) => sum(items.map((item) => item.value));
    const best = Math.max(
      ...subsetsOf(input.items).filter((items) => weightOf(items) <= input.capacity).map(valueOf),
    );
    const inside = input.items.filter((item) => taken.includes(item.id));
    const context = JSON.stringify(input);

    expect(weightOf(inside), context).toBeLessThanOrEqual(input.capacity);
    expect(valueOf(inside), context).toBe(best);
    expect(frame.cells.at(-1)!.at(-1)!.value, context).toBe(best);
  });
});

test("the longest common subsequence is as long as possible, and leads to the second text", () => {
  repeat(300, () => {
    const { first, second } = randomTexts();
    const { diff } = generateLcsSteps({ first, second }).at(-1)!;
    const lettersOf = (kinds: string[]) =>
      diff.filter((piece) => kinds.includes(piece.kind)).map((piece) => piece.letter).join("");
    const wordsOf = (text: string) => subsetsOf([...text]).map((letters) => letters.join(""));
    const wordsOfSecond = new Set(wordsOf(second));
    const inBoth = wordsOf(first).filter((word) => wordsOfSecond.has(word));
    const longest = Math.max(...inBoth.map((word) => word.length));
    const context = `${first} and ${second}`;

    expect(lettersOf(["same"]).length, context).toBe(longest);
    expect(lettersOf(["same", "removed"]), context).toBe(first);
    expect(lettersOf(["same", "added"]), context).toBe(second);
  });
});
