import { describe, expect, test } from "vitest";
import { generateArrayOperationSteps } from "../../src/algorithms/arrayOperations";
import { generateLinkedListOperationSteps } from "../../src/algorithms/linkedListOperations";
import { generateQueueOperationSteps } from "../../src/algorithms/queueOperations";
import { generateStackOperationSteps } from "../../src/algorithms/stackOperations";
import type { ArrayOperationId } from "../../src/types/arrayStructure";
import type { LinkedListOperationId, LinkedListType } from "../../src/types/linkedListStructure";
import { QUEUE_MAX_CAPACITY, type QueueOperationId } from "../../src/types/queueStructure";
import { STACK_MAX_CAPACITY, type StackOperationId } from "../../src/types/stackStructure";
import { distinctValues, maybeOneOf, randomInt, randomValues, repeat } from "../support/random";

/** The data of an operation, with the names the lessons give them. */
interface Params {
  index: number;
  value: number;
  searchTarget: number;
}

/** What an operation has to leave, worked out with a plain array of JavaScript. */
type Expected = (values: number[], params: Params) => number[];

const without = (values: number[], index: number) => values.filter((_, at) => at !== index);

describe("array", () => {
  const EXPECTED: Record<Exclude<ArrayOperationId, "access" | "linear-search">, Expected> = {
    "insert-start": (values, { value }) => [value, ...values],
    "insert-middle": (values, { index, value }) => values.toSpliced(index, 0, value),
    "insert-end": (values, { value }) => [...values, value],
    "delete-start": (values) => values.slice(1),
    "delete-middle": (values, { index }) => without(values, index),
    "delete-end": (values) => values.slice(0, -1),
  };

  test.each(Object.entries(EXPECTED))("%s", (operation, expected) => {
    repeat(100, () => {
      const values = randomValues(randomInt(1, 20));
      const params = { index: randomInt(0, values.length - 1), value: 5, searchTarget: 0 };
      const steps = generateArrayOperationSteps(operation as ArrayOperationId, values, params);
      const context = `${operation} ${params.index} in [${values}]`;

      expect(steps.at(-1)!.cells.map((cell) => cell.value), context).toEqual(
        expected(values, params),
      );
    });
  });

  test("access and search end at the right cell", () => {
    repeat(100, () => {
      const values = randomValues(randomInt(1, 20));
      const index = randomInt(0, values.length - 1);
      const searchTarget = maybeOneOf(values, -999, 999);
      const params = { index, value: 0, searchTarget };
      const access = generateArrayOperationSteps("access", values, params).at(-1)!;
      const search = generateArrayOperationSteps("linear-search", values, params).at(-1)!;

      expect(access.activeIndex).toBe(index);
      expect(search.found).toBe(values.includes(searchTarget));
      if (search.found) {
        expect(search.activeIndex).toBe(values.indexOf(searchTarget));
      }
    });
  });
});

describe.each<LinkedListType>(["singly", "doubly", "circular"])("%s linked list", (type) => {
  const EXPECTED: Record<LinkedListOperationId, Expected> = {
    "insert-at-head": (values, { value }) => [value, ...values],
    "insert-at-tail": (values, { value }) => [...values, value],
    "insert-at-index": (values, { index, value }) => values.toSpliced(index, 0, value),
    "delete-head": (values) => values.slice(1),
    "delete-tail": (values) => values.slice(0, -1),
    "delete-value": (values, { searchTarget }) => without(values, values.indexOf(searchTarget)),
    search: (values) => values,
    reverse: (values) => values.toReversed(),
  };

  test.each(Object.entries(EXPECTED))("%s", (operation, expected) => {
    repeat(100, () => {
      const values = distinctValues(randomInt(0, 12));
      const params = {
        index: randomInt(0, values.length),
        value: 100,
        searchTarget: maybeOneOf(values),
      };
      const { nodes, connections, found } = generateLinkedListOperationSteps(
        type,
        operation as LinkedListOperationId,
        values,
        params,
      ).at(-1)!;
      const context = `${operation} ${JSON.stringify(params)} in [${values}]`;

      expect(nodes.map((node) => node.value), context).toEqual(expected(values, params));
      if (operation === "search") {
        expect(found, context).toBe(values.includes(params.searchTarget));
      }

      // Each node points to the one after it, and to the one before it if the list is double.
      const ids = nodes.map((node) => node.id);
      const pairs = ids.slice(1).map((id, index) => [ids[index]!, id] as const);
      const next = pairs.map(([before, after]) => `${before} next ${after}`);
      const previous = pairs.map(([before, after]) => `${after} prev ${before}`);
      const closing = ids.length > 0 ? [`${ids.at(-1)} next ${ids[0]}`] : [];
      const drawn = connections.map((it) => `${it.sourceId} ${it.label} ${it.targetId}`);
      expect(drawn.sort(), context).toEqual(
        [
          ...next,
          ...(type === "doubly" ? previous : []),
          ...(type === "circular" ? closing : []),
        ].sort(),
      );
    });
  });
});

test("the stack takes out the last value that went in", () => {
  let expected: number[] = [];
  repeat(300, () => {
    const operation: StackOperationId = Math.random() < 0.6 ? "push" : "pop";
    const value = randomInt(1, 99);
    const isImpossible =
      operation === "push" ? expected.length === STACK_MAX_CAPACITY : expected.length === 0;
    const last = generateStackOperationSteps(operation, expected, { value }).at(-1)!;

    if (operation === "pop") {
      expect(last.returnedValue).toBe(expected.at(-1) ?? null);
    }
    if (!isImpossible) {
      expected = operation === "push" ? [...expected, value] : expected.slice(0, -1);
    }
    expect(last.isError).toBe(isImpossible);
    expect(last.items.map((item) => item.value)).toEqual(expected);
  });
});

test("the queue takes out the first value that went in", () => {
  let expected: number[] = [];
  repeat(300, () => {
    const operation: QueueOperationId = Math.random() < 0.6 ? "enqueue" : "dequeue";
    const value = randomInt(1, 99);
    const isImpossible =
      operation === "enqueue" ? expected.length === QUEUE_MAX_CAPACITY : expected.length === 0;
    const last = generateQueueOperationSteps(operation, expected, { value }).at(-1)!;

    if (operation === "dequeue") {
      expect(last.returnedValue).toBe(expected[0] ?? null);
    }
    if (!isImpossible) {
      expected = operation === "enqueue" ? [...expected, value] : expected.slice(1);
    }
    expect(last.isError).toBe(isImpossible);
    expect(last.items.flatMap((item) => (item ? [item.value] : []))).toEqual(expected);
  });
});

test("peek reads the end of the stack and the front of the queue, and clear empties both", () => {
  repeat(50, () => {
    const values = randomValues(randomInt(1, STACK_MAX_CAPACITY));
    const params = { value: 0 };

    expect(generateStackOperationSteps("peek", values, params).at(-1)!.returnedValue).toBe(
      values.at(-1),
    );
    expect(generateQueueOperationSteps("peek", values, params).at(-1)!.statusFrontValue).toBe(
      values[0],
    );
    expect(generateStackOperationSteps("clear", values, params).at(-1)!.size).toBe(0);
    expect(generateQueueOperationSteps("clear", values, params).at(-1)!.size).toBe(0);
  });
});
