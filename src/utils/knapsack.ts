import {
  KNAPSACK_MAX_CAPACITY,
  type KnapsackInput,
  type KnapsackItem,
} from "../types/techniques";

const ATTEMPTS = 300;
const MAX_RANDOM_WEIGHT = 5;

export const itemId = (position: number) => String.fromCharCode(65 + position);

/** Most value that fits with the first items and each capacity: a row for each item. */
export function knapsackTable({ items, capacity }: KnapsackInput): number[][] {
  const table = [new Array<number>(capacity + 1).fill(0)];
  for (const { weight, value } of items) {
    const above = table.at(-1)!;
    table.push(
      above.map((without, room) =>
        weight <= room ? Math.max(without, above[room - weight]! + value) : without,
      ),
    );
  }
  return table;
}

/** What a greedy choice gets: first the items that are worth the most for each kilo. */
export function greedyValue({ items, capacity }: KnapsackInput): number {
  let [total, room] = [0, capacity];
  for (const { weight, value } of [...items].sort((a, b) => b.value / b.weight - a.value / a.weight)) {
    if (weight <= room) {
      total += value;
      room -= weight;
    }
  }
  return total;
}

export const bestValue = (input: KnapsackInput) => knapsackTable(input).at(-1)!.at(-1)!;

const between = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

function randomItems(count: number): KnapsackItem[] {
  const weights = new Set<string>();
  const items: KnapsackItem[] = [];
  while (items.length < count) {
    const weight = between(1, MAX_RANDOM_WEIGHT);
    const value = weight * between(2, 3) + between(-1, 3);
    if (!weights.has(`${weight}-${value}`)) {
      weights.add(`${weight}-${value}`);
      items.push({ id: itemId(items.length), weight, value });
    }
  }
  return items;
}

/** Items that do not all fit, and among which the greedy choice is not the best one. */
export function createKnapsackItems(count: number, capacity: number): KnapsackItem[] {
  let items = randomItems(count);
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    const input = { items, capacity: Math.min(capacity, KNAPSACK_MAX_CAPACITY) };
    if (greedyValue(input) < bestValue(input)) {
      break;
    }
    items = randomItems(count);
  }
  return items;
}
