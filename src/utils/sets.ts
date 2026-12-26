import { generateRandomArray } from "./randomArray";
import { shuffled } from "./randomTree";

const pick = (values: readonly number[]) => values[Math.floor(Math.random() * values.length)]!;

/** A list where about a third of the values are repeated. */
export function createListWithRepeats(size: number): number[] {
  const distinct = generateRandomArray(Math.max(Math.ceil((size * 2) / 3), 1));
  const repeats = Array.from({ length: size - distinct.length }, () => pick(distinct));
  return shuffled([...distinct, ...repeats]);
}

/** Two sets with some values in common, and some that only one of them has. */
export function createSetPair(size: number): { first: number[]; second: number[] } {
  const inCommon = Math.floor(size / 2);
  const values = generateRandomArray(2 * size - inCommon);
  const shared = values.slice(0, inCommon);
  return {
    first: shuffled([...shared, ...values.slice(inCommon, size)]),
    second: shuffled([...shared, ...values.slice(size)]),
  };
}

export function withoutRepeats(values: readonly number[]): number[] {
  return [...new Set(values)];
}
