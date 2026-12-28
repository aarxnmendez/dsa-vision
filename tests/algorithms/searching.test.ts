import { expect, test } from "vitest";
import { binarySearch, generateSortedArray } from "../../src/algorithms/binarySearch";
import { sequentialSearch } from "../../src/algorithms/sequentialSearch";
import { maybeOneOf, randomInt, randomValues, repeat } from "../support/random";

test("binary search finds the target, or that it is not there", () => {
  repeat(300, () => {
    const values = generateSortedArray(randomInt(0, 20));
    const target = maybeOneOf(values);
    const last = binarySearch(values, target).at(-1)!;

    expect(last.found, `${target} in [${values}]`).toBe(values.includes(target));
    if (last.found) {
      expect(values[last.mid!]).toBe(target);
    }
  });
});

test("binary search halves the array in each comparison", () => {
  repeat(300, () => {
    const values = generateSortedArray(randomInt(1, 20));
    const target = maybeOneOf(values);
    const comparisons = binarySearch(values, target).filter((step) => step.phase === "compare");

    expect(comparisons.length).toBeLessThanOrEqual(Math.floor(Math.log2(values.length)) + 1);
  });
});

test("sequential search stops at the first place where the target is", () => {
  repeat(300, () => {
    const values = randomValues(randomInt(0, 20));
    const target = maybeOneOf(values, -999, 999);
    const last = sequentialSearch(values, target).at(-1)!;

    expect(last.found, `${target} in [${values}]`).toBe(values.includes(target));
    expect(last.index ?? -1).toBe(values.indexOf(target));
  });
});
