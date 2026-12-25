import {
  HASH_MAX_LOAD,
  type HashPair,
  type HashSum,
  type HashTableOperationId,
} from "../types/hashing";
import { shuffled } from "./randomTree";

/** Buckets of a new table, and how many times more it has each time it grows. */
const FIRST_CAPACITY = 4;
export const GROWTH = 2;

/** Short names that read the same in every language of the app. */
const KEYS = [
  "alex", "alma", "anna", "bruno", "carla", "clara", "dani", "david", "diego", "elena",
  "elsa", "emma", "eva", "hugo", "iris", "ivan", "julia", "kai", "laura", "leo", "lucas",
  "luna", "marco", "max", "mia", "nico", "noah", "nora", "oscar", "pablo", "rita", "rosa",
  "ruben", "sara", "sofia", "tom", "vera", "zoe",
] as const;

const ATTEMPTS = 200;

/** The codes of the letters of a key and their sum: the first half of the hash function. */
export function sumOfKey(key: string, capacity: number): HashSum {
  const codes = [...key].map((letter) => letter.charCodeAt(0));
  const total = codes.reduce((sum, code) => sum + code, 0);
  return { key, codes, total, capacity, index: total % capacity };
}

export function bucketOf(key: string, capacity: number): number {
  return sumOfKey(key, capacity).index!;
}

export function isOverloaded(size: number, capacity: number): boolean {
  return size / capacity > HASH_MAX_LOAD;
}

/** Buckets of a table that has grown just enough for that many pairs. */
export function capacityFor(size: number): number {
  let capacity = FIRST_CAPACITY;
  while (isOverloaded(size, capacity)) {
    capacity *= GROWTH;
  }
  return capacity;
}

/** The pairs of each bucket, in the order they went in. */
export function chainsOf<Pair extends { key: string }>(
  pairs: readonly Pair[],
  capacity: number,
): Pair[][] {
  const chains: Pair[][] = Array.from({ length: capacity }, () => []);
  for (const pair of pairs) {
    chains[bucketOf(pair.key, capacity)]!.push(pair);
  }
  return chains;
}

export function longestChain(pairs: readonly HashPair[], capacity: number): number {
  return Math.max(0, ...chainsOf(pairs, capacity).map((chain) => chain.length));
}

const randomValue = () => 10 + Math.floor(Math.random() * 90);

/** The data of the lesson: the pairs of a table and its buckets. */
export interface HashTableData {
  pairs: HashPair[];
  capacity: number;
}

/** A table with something to see: a collision if it is not too small, and never a crowd. */
export function createHashTable(size: number): HashTableData {
  const capacity = capacityFor(size);
  let pairs: HashPair[] = [];
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    pairs = shuffled(KEYS)
      .slice(0, size)
      .map((key) => ({ key, value: randomValue() }));
    const longest = longestChain(pairs, capacity);
    if (longest === (size > 2 ? 2 : 1)) {
      break;
    }
  }
  return { pairs, capacity };
}

/**
 * A key that makes the operation worth watching: a new one that lands in a busy bucket, or
 * one that is not the first of its chain.
 */
export function suggestKey(
  operation: HashTableOperationId,
  { pairs, capacity }: HashTableData,
): string {
  const chains = chainsOf(pairs, capacity);
  if (operation === "put") {
    const free = shuffled(KEYS).filter((key) => pairs.every((pair) => pair.key !== key));
    const comparisons = (key: string) => chains[bucketOf(key, capacity)]!.length;
    return free.find((key) => comparisons(key) === 1) ?? free[0]!;
  }
  return shuffled(chains.filter((chain) => chain.length > 1))[0]?.[1]?.key ?? pairs[0]!.key;
}

export const suggestPairValue = randomValue;
