import { COIN_MAX_AMOUNT, type CoinInput } from "../types/techniques";

const ATTEMPTS = 300;
const LARGEST_RANDOM_COIN = 9;
/** Smallest amount that is made up: with less there is nothing to choose. */
const SMALLEST_RANDOM_AMOUNT = 5;

/** The one everybody starts with: 4 + 1 + 1 is worse than 3 + 3. */
export const DEFAULT_COIN_INPUT: CoinInput = { coins: [4, 3, 1], amount: 6 };

/** Each kind of coin once, from the largest to the smallest. */
export function sortCoins(coins: readonly number[]): number[] {
  return [...new Set(coins)].sort((a, b) => b - a);
}

/** Always the largest coin that fits. What is left is not zero if it gets stuck. */
export function payGreedily({ coins, amount }: CoinInput): { paid: number[]; left: number } {
  const paid: number[] = [];
  let left = amount;
  for (const coin of coins) {
    while (coin <= left) {
      paid.push(coin);
      left -= coin;
    }
  }
  return { paid, left };
}

/**
 * Fewest coins for every amount up to the one to pay, and the coin each of them was paid
 * with last. Null marks the ones that cannot be paid.
 */
export function fewestCoins({ coins, amount }: CoinInput): {
  best: (number | null)[];
  last: (number | null)[];
} {
  const best: (number | null)[] = [0];
  const last: (number | null)[] = [null];
  for (let total = 1; total <= amount; total += 1) {
    best[total] = null;
    last[total] = null;
    for (const coin of coins) {
      const rest = best[total - coin];
      if (rest === undefined || rest === null) {
        continue;
      }
      const current = best[total];
      if (current === null || current === undefined || rest + 1 < current) {
        best[total] = rest + 1;
        last[total] = coin;
      }
    }
  }
  return { best, last };
}

/** The payment with the fewest coins, or null if there is none. */
export function payWithFewest(input: CoinInput): number[] | null {
  const { best, last } = fewestCoins(input);
  if (best[input.amount] === null) {
    return null;
  }
  const paid: number[] = [];
  for (let left = input.amount; left > 0; left -= last[left]!) {
    paid.push(last[left]!);
  }
  return paid;
}

const between = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

/** Coins and an amount for which, if there are enough kinds, the greedy payment is not the best. */
export function createCoinInput(kinds: number): CoinInput {
  let input = DEFAULT_COIN_INPUT;
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    const coins = new Set([1]);
    while (coins.size < kinds) {
      coins.add(between(2, LARGEST_RANDOM_COIN));
    }
    input = {
      coins: sortCoins([...coins]),
      amount: between(SMALLEST_RANDOM_AMOUNT, COIN_MAX_AMOUNT),
    };
    const isWorse = payGreedily(input).paid.length > (payWithFewest(input)?.length ?? Infinity);
    if (isWorse || (kinds < 3 && input.coins[0]! < input.amount)) {
      return input;
    }
  }
  return input;
}
