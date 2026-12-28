import {
  ACTIVITY_MAX_COUNT,
  ACTIVITY_MAX_HOUR,
  ACTIVITY_MIN_COUNT,
  COIN_MAX_AMOUNT,
  COIN_MAX_KINDS,
  KNAPSACK_MAX_CAPACITY,
  KNAPSACK_MAX_ITEMS,
  KNAPSACK_MAX_VALUE,
  KNAPSACK_MIN_CAPACITY,
  KNAPSACK_MIN_ITEMS,
  LCS_MAX_LETTERS,
  LCS_MIN_LETTERS,
  type Activity,
  type CoinInput,
  type KnapsackInput,
  type LcsInput,
} from "../../src/types/techniques";
import { listOf, oneOf, randomInt } from "./random";

/*
 * The lessons make up data that teaches something. These are any data a reader could type,
 * within the limits of each lesson.
 */

const letter = (position: number) => String.fromCharCode(65 + position);

export function randomActivities(): Activity[] {
  return listOf(randomInt(ACTIVITY_MIN_COUNT, ACTIVITY_MAX_COUNT), () =>
    randomInt(0, ACTIVITY_MAX_HOUR - 1),
  ).map((start, position) => ({
    id: letter(position),
    start,
    end: randomInt(start + 1, ACTIVITY_MAX_HOUR),
  }));
}

export function randomCoins(): CoinInput {
  const kinds = new Set(listOf(randomInt(1, COIN_MAX_KINDS), () => randomInt(1, COIN_MAX_AMOUNT)));
  return {
    coins: [...kinds].sort((a, b) => b - a),
    amount: randomInt(1, COIN_MAX_AMOUNT),
  };
}

export function randomKnapsack(): KnapsackInput {
  return {
    capacity: randomInt(KNAPSACK_MIN_CAPACITY, KNAPSACK_MAX_CAPACITY),
    items: listOf(randomInt(KNAPSACK_MIN_ITEMS, KNAPSACK_MAX_ITEMS), () =>
      randomInt(1, KNAPSACK_MAX_CAPACITY),
    ).map((weight, position) => ({
      id: letter(position),
      weight,
      value: randomInt(1, KNAPSACK_MAX_VALUE),
    })),
  };
}

export function randomTexts(): LcsInput {
  const letters = oneOf(["AB", "ACGT"]);
  const text = () =>
    listOf(randomInt(LCS_MIN_LETTERS, LCS_MAX_LETTERS), () => oneOf([...letters])).join("");
  return { first: text(), second: text() };
}
