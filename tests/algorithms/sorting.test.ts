import { describe, expect, test } from "vitest";
import { generateHeapSortSteps } from "../../src/algorithms/heapSort";
import { generateInsertionSortSteps } from "../../src/algorithms/insertionSort";
import { generateMergeSortSteps } from "../../src/algorithms/mergeSort";
import { generateQuickSortSteps, type PivotStrategy } from "../../src/algorithms/quickSort";
import { generateSelectionSortSteps } from "../../src/algorithms/selectionSort";
import { randomInt, randomValues, repeat } from "../support/random";

const PIVOTS: PivotStrategy[] = ["first", "middle", "last", "random"];

const sorted = (values: readonly number[]) => [...values].sort((a, b) => a - b);

/** What each algorithm has in the array when it ends. */
const SORTS: Record<string, (values: number[]) => (number | null)[]> = {
  "selection sort": (values) => generateSelectionSortSteps(values).at(-1)!.array,
  "insertion sort": (values) => generateInsertionSortSteps(values).at(-1)!.array,
  "merge sort": (values) =>
    generateMergeSortSteps(values)
      .at(-1)!
      .nodes.find((node) => node.low === 0 && node.high === values.length - 1)!.values,
  "heap sort": (values) => generateHeapSortSteps(values).result,
  ...Object.fromEntries(
    PIVOTS.map((pivot) => [
      `quick sort, ${pivot} pivot`,
      (values: number[]) => generateQuickSortSteps(values, pivot).at(-1)!.array,
    ]),
  ),
};

describe.each(Object.entries(SORTS))("%s", (_name, sort) => {
  test("leaves the values in order and the data of the reader as it was", () => {
    repeat(100, () => {
      const values = randomValues(randomInt(1, 20));
      const before = [...values];

      expect(sort(values), `sorting [${before}]`).toEqual(sorted(before));
      expect(values).toEqual(before);
    });
  });

  test("copes with values that are sorted, reversed or all the same", () => {
    const ascending = Array.from({ length: 12 }, (_, index) => index);
    expect(sort(ascending)).toEqual(ascending);
    expect(sort([...ascending].reverse())).toEqual(ascending);
    expect(sort(ascending.map(() => 7))).toEqual(ascending.map(() => 7));
  });
});

test("the counters tell the work each algorithm really does", () => {
  repeat(100, () => {
    const values = randomValues(randomInt(2, 20));
    const count = values.length;
    const inversions = values.flatMap((value, index) =>
      values.slice(index + 1).filter((later) => later < value),
    ).length;

    expect(generateSelectionSortSteps(values).at(-1)!.comparisons).toBe((count * (count - 1)) / 2);
    expect(generateInsertionSortSteps(values).at(-1)!.shifts, `[${values}]`).toBe(inversions);
    expect(generateMergeSortSteps(values).at(-1)!.merges).toBe(count - 1);
  });
});
