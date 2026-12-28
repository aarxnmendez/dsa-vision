import { describe, expect, test } from "vitest";
import { generateHashTableSteps } from "../../src/algorithms/hashTableOperations";
import { generateOpenAddressingSteps } from "../../src/algorithms/openAddressingOperations";
import { generateSetSteps } from "../../src/algorithms/setOperations";
import {
  HASH_MAX_ENTRIES,
  HASH_MAX_LOAD,
  OPEN_CAPACITY,
  OPEN_MAX_KEYS,
  type ProbingKind,
  type SetOperationId,
  type SlotContent,
} from "../../src/types/hashing";
import { createHashTable } from "../../src/utils/hashTable";
import { probePath } from "../../src/utils/openAddressing";
import { distinctValues, listOf, maybeOneOf, oneOf, randomInt, repeat } from "../support/random";

test("the hash table keeps the same pairs as a Map after many changes", () => {
  const names = ["ana", "ann", "leo", "eva", "ave", "max", "sam", "mas", "tom", "zoe"];

  repeat(20, () => {
    let table = createHashTable(3);
    const expected = new Map(table.pairs.map(({ key, value }) => [key, value]));

    repeat(40, () => {
      const key = oneOf([...names, ...expected.keys()]);
      const value = randomInt(0, 99);
      const isFull = expected.size === HASH_MAX_ENTRIES;
      const operation = isFull ? "remove" : oneOf(["put", "put", "get", "remove"] as const);
      const isThere = expected.has(key);
      const { steps, result } = generateHashTableSteps(operation, table, key, value);
      const context = `${operation} ${key} in ${JSON.stringify(table)}`;

      if (operation === "put") {
        expected.set(key, value);
      } else if (operation === "remove") {
        expected.delete(key);
      }
      if (operation === "get") {
        expect(steps.at(-1)!.isError, context).toBe(!isThere);
      }
      const kept = new Map(result.pairs.map((pair) => [pair.key, pair.value]));
      expect(kept, context).toEqual(expected);
      expect(result.pairs.length, context).toBe(expected.size);
      expect(result.pairs.length / result.capacity, context).toBeLessThanOrEqual(HASH_MAX_LOAD);
      table = result;
    });
  });
});

test.each<ProbingKind>(["linear", "double"])(
  "with %s probing, every key can still be found after many changes",
  (kind) => {
    const search = (slots: readonly SlotContent[], key: number) =>
      generateOpenAddressingSteps("search", kind, slots, key).steps.at(-1)!.codeKey === "found";

    repeat(20, () => {
      const expected = new Set<number>();
      let slots: SlotContent[] = listOf(OPEN_CAPACITY, () => null);

      repeat(60, () => {
        const hasRoom = expected.size < OPEN_MAX_KEYS;
        const isInsertion = expected.size === 0 || (hasRoom && Math.random() < 0.5);
        const key = maybeOneOf([...expected], 0, 99);
        const operation = isInsertion ? "insert" : "delete";
        const context = `${operation} ${key} in [${slots.map((slot) => slot ?? "")}]`;
        if (isInsertion) {
          expected.add(key);
        } else {
          expected.delete(key);
        }
        slots = generateOpenAddressingSteps(operation, kind, slots, key).result;

        const kept = slots.filter((slot) => typeof slot === "number");
        expect(kept.sort((a, b) => a - b), context).toEqual([...expected].sort((a, b) => a - b));
        expect([...expected].filter((it) => !search(slots, it)), `${context}, lost`).toEqual([]);
        expect(search(slots, 100), context).toBe(false);

        // The helper that suggests keys and checks saved tables has to follow the same path.
        const ends = [...expected].map((it) => slots[probePath(slots, it, kind).at(-1)!]);
        expect(ends, context).toEqual([...expected]);
      });
    });
  },
);

describe("set", () => {
  const EXPECTED: Record<SetOperationId, (first: number[], second: number[]) => number[]> = {
    unique: (first) => [...new Set(first)],
    union: (first, second) => [...new Set([...first, ...second])],
    intersection: (first, second) => first.filter((value) => second.includes(value)),
    difference: (first, second) => first.filter((value) => !second.includes(value)),
  };

  test.each(Object.entries(EXPECTED))("%s", (operation, expected) => {
    repeat(100, () => {
      const isUnique = operation === "unique";
      const first = isUnique
        ? listOf(randomInt(2, 12), () => randomInt(1, 6))
        : distinctValues(randomInt(1, 8), 1, 15);
      const second = distinctValues(randomInt(1, 8), 1, 15);
      const { steps } = generateSetSteps(operation as SetOperationId, {
        first,
        second: isUnique ? null : second,
      });
      const result = steps.at(-1)!.frame.result.map((member) => member.value);

      expect(result.sort((a, b) => a - b), `[${first}] and [${second}]`).toEqual(
        expected(first, second).sort((a, b) => a - b),
      );
    });
  });
});
