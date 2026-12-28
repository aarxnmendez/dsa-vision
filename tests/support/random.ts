export function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

export function oneOf<T>(items: readonly T[]): T {
  return items[randomInt(0, items.length - 1)]!;
}

export function repeat(times: number, run: () => void): void {
  for (let time = 0; time < times; time += 1) {
    run();
  }
}

export function listOf<T>(length: number, create: () => T): T[] {
  return Array.from({ length }, create);
}

/** Values that can be negative and, in half of the lists, are repeated a lot. */
export function randomValues(length: number): number[] {
  const limit = oneOf([3, 999]);
  return listOf(length, () => randomInt(-limit, limit));
}

export function distinctValues(length: number, min = 1, max = 99): number[] {
  const values = new Set<number>();
  while (values.size < length) {
    values.add(randomInt(min, max));
  }
  return [...values];
}

/** One of the values half of the time, and any other number the rest. */
export function maybeOneOf(values: readonly number[], min = 1, max = 99): number {
  return values.length > 0 && Math.random() < 0.5 ? oneOf(values) : randomInt(min, max);
}
