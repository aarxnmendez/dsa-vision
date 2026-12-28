import { beforeEach, vi } from "vitest";
import { createSeededRandom } from "../src/utils/seededRandom";

const seed = Number(import.meta.env.VITE_TEST_SEED ?? 1);

/**
 * The data of the tests is random, but always the same for a seed: a failure can be
 * repeated, and `VITE_TEST_SEED=2 pnpm test` tries other data.
 */
beforeEach(() => {
  vi.spyOn(Math, "random").mockImplementation(createSeededRandom(seed));
});
