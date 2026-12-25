import type { PieceState } from "../constants/visualizerTokens";
import { getAlgorithmT } from "../i18n/index";
import {
  HASH_MAX_LOAD,
  type ChainFrame,
  type ChainSceneSize,
  type HashPair,
  type HashSum,
  type HashTableOperationId,
  type HashTableStep,
} from "../types/hashing";
import { formatDecimal } from "../utils/format";
import {
  GROWTH,
  bucketOf,
  chainsOf,
  isOverloaded,
  sumOfKey,
  type HashTableData,
} from "../utils/hashTable";
import { describeStep, type StepText } from "./stepText";

type AlgorithmT = ReturnType<typeof getAlgorithmT>;

export const HASH_TABLE_MUTATIONS: readonly HashTableOperationId[] = ["put", "remove"];

/** What stands out in a step. */
interface Highlight {
  tones?: Record<string, PieceState>;
  bucket?: number;
  sum?: HashSum;
  isLoadChecked?: boolean;
}

/** Records what the stage draws at each step: every pair, in the bucket it is in now. */
class HashTableRecorder {
  readonly steps: HashTableStep[] = [];
  readonly pairs: HashPair[];
  capacity: number;
  private readonly buckets = new Map<string, number>();

  constructor({ pairs, capacity }: HashTableData) {
    this.pairs = [...pairs];
    this.capacity = capacity;
    pairs.forEach(({ key }) => this.buckets.set(key, bucketOf(key, capacity)));
  }

  /** Keys of a bucket, in the order they went in. */
  chain(bucket: number): HashPair[] {
    return this.pairs.filter(({ key }) => this.buckets.get(key) === bucket);
  }

  /** Puts a pair in a bucket: a new one, or one that was in another. */
  place(key: string, bucket: number): void {
    this.buckets.set(key, bucket);
  }

  frame({ tones = {}, bucket }: Highlight = {}): ChainFrame {
    const lengths = new Map<number, number>();
    const entries = this.pairs.map((pair) => {
      const own = this.buckets.get(pair.key)!;
      const position = lengths.get(own) ?? 0;
      lengths.set(own, position + 1);
      return {
        ...pair,
        id: pair.key,
        bucket: own,
        position,
        tone: tones[pair.key] ?? ("idle" as const),
      };
    });
    return {
      capacity: this.capacity,
      // Always in the same order, so the page never moves the elements around.
      entries: entries.sort((a, b) => (a.id < b.id ? -1 : 1)),
      activeBucket: bucket ?? null,
    };
  }

  push(text: StepText, highlight: Highlight = {}): void {
    this.steps.push({
      ...describeStep(text),
      frame: this.frame(highlight),
      sum: highlight.sum ?? null,
      isLoadChecked: highlight.isLoadChecked ?? false,
    });
  }
}

/** Finds the bucket of the key and compares it with each one there; null if it is not. */
function recordLookup(
  recorder: HashTableRecorder,
  key: string,
  t: AlgorithmT,
): { sum: HashSum; bucket: number; comparisons: number; found: HashPair | null } {
  const sum = sumOfKey(key, recorder.capacity);
  const bucket = sum.index!;
  recorder.push(
    {
      title: t("hashTable.sum.title", { key, total: sum.total }),
      detail: t("hashTable.sum.detail", { codes: sum.codes.join(" + ") }),
      explanation: t("hashTable.sum.explanation"),
      codeKey: "sum",
    },
    { sum: { ...sum, index: null } },
  );
  recorder.push(
    {
      title: t("hashTable.index.title", { total: sum.total, capacity: sum.capacity, index: bucket }),
      detail: t("hashTable.index.detail", { key, index: bucket }),
      explanation: t("hashTable.index.explanation", {
        capacity: sum.capacity,
        last: sum.capacity - 1,
      }),
      codeKey: "index",
    },
    { sum, bucket },
  );

  const chain = recorder.chain(bucket);
  const position = chain.findIndex((pair) => pair.key === key);
  const others = position === -1 ? chain : chain.slice(0, position);
  others.forEach((other, index) => {
    recorder.push(
      {
        title: t("hashTable.compare.title", { key, other: other.key }),
        detail: t(index === 0 ? "hashTable.compare.first" : "hashTable.compare.next", {
          other: other.key,
          index: bucket,
        }),
        explanation: t("hashTable.compare.explanation"),
        codeKey: "compare",
      },
      { sum, bucket, tones: { [other.key]: "compare" } },
    );
  });
  return {
    sum,
    bucket,
    comparisons: position === -1 ? chain.length : position + 1,
    found: chain[position] ?? null,
  };
}

/** Doubles the buckets and works out again where each pair goes. */
function recordGrowth(recorder: HashTableRecorder, key: string, t: AlgorithmT): void {
  const before = recorder.capacity;
  const pending = chainsOf(recorder.pairs, before).flat();
  recorder.capacity = before * GROWTH;
  recorder.push(
    {
      title: t("hashTable.grow.title", { from: before, to: recorder.capacity }),
      detail: t("hashTable.grow.detail"),
      explanation: t("hashTable.grow.explanation"),
      codeKey: "double",
    },
    { isLoadChecked: true },
  );

  const tones: Record<string, PieceState> = {};
  for (const pair of pending) {
    const from = bucketOf(pair.key, before);
    const sum = sumOfKey(pair.key, recorder.capacity);
    const bucket = sum.index!;
    recorder.place(pair.key, bucket);
    recorder.push(
      {
        title: t("hashTable.move.title", {
          key: pair.key,
          total: sum.total,
          capacity: sum.capacity,
          index: bucket,
        }),
        detail: t(bucket === from ? "hashTable.move.stays" : "hashTable.move.moves", {
          from,
          to: bucket,
        }),
        explanation: t("hashTable.move.explanation", { before }),
        codeKey: "move",
      },
      { sum, bucket, tones: { ...tones, [pair.key]: "current" } },
    );
    tones[pair.key] = "done";
  }

  const { capacity, pairs } = recorder;
  recorder.push(
    {
      title: t("hashTable.grown.title", { key, capacity }),
      detail: t("hashTable.grown.detail", loadNames(pairs.length, capacity)),
      explanation: t("hashTable.grown.explanation"),
      codeKey: "resized",
      isComplete: true,
    },
    { sum: sumOfKey(key, capacity), tones, isLoadChecked: true },
  );
}

function loadNames(size: number, capacity: number) {
  return {
    size,
    capacity,
    load: formatDecimal(size / capacity),
    limit: formatDecimal(HASH_MAX_LOAD),
  };
}

function recordPut(recorder: HashTableRecorder, { key, value }: HashPair, t: AlgorithmT): void {
  const { sum, bucket, found } = recordLookup(recorder, key, t);
  if (found) {
    recorder.pairs[recorder.pairs.indexOf(found)] = { key, value };
    recorder.push(
      {
        title: t("hashTable.update.title", { key }),
        detail: t("hashTable.update.detail", { from: found.value, to: value }),
        explanation: t("hashTable.update.explanation"),
        codeKey: "update",
        isComplete: true,
      },
      { sum, bucket, tones: { [key]: "done" } },
    );
    return;
  }

  const neighbors = recorder.chain(bucket).map((pair) => t("hashTable.quoted", { key: pair.key }));
  recorder.pairs.push({ key, value });
  recorder.place(key, bucket);
  recorder.push(
    {
      title: t("hashTable.append.title", { key, index: bucket }),
      detail:
        neighbors.length === 0
          ? t("hashTable.append.empty")
          : t("hashTable.append.collision", { others: neighbors.join(", ") }),
      explanation: t("hashTable.append.explanation"),
      codeKey: "append",
    },
    { sum, bucket, tones: { [key]: "done" } },
  );

  const names = loadNames(recorder.pairs.length, recorder.capacity);
  const grows = isOverloaded(names.size, names.capacity);
  const outcome = grows ? "over" : "fits";
  recorder.push(
    {
      title: t(`hashTable.load.${outcome}.title`, { ...names, key }),
      detail: t(`hashTable.load.${outcome}.detail`, names),
      explanation: t(`hashTable.load.${outcome}.explanation`, names),
      codeKey: "load",
      isComplete: !grows,
    },
    { sum, tones: { [key]: "done" }, isLoadChecked: true },
  );
  if (grows) {
    recordGrowth(recorder, key, t);
  }
}

/** The end of a search for a key that is not in the table. */
function recordMissing(
  recorder: HashTableRecorder,
  { sum, bucket, key }: { sum: HashSum; bucket: number; key: string },
  t: AlgorithmT,
): void {
  const isEmpty = recorder.chain(bucket).length === 0;
  recorder.push(
    {
      title: t("hashTable.missing.title", { key }),
      detail: t(isEmpty ? "hashTable.missing.empty" : "hashTable.missing.compared", {
        key,
        index: bucket,
      }),
      explanation: t("hashTable.missing.explanation"),
      codeKey: "missing",
      isError: true,
    },
    { sum, bucket },
  );
}

function recordGet(recorder: HashTableRecorder, key: string, t: AlgorithmT): void {
  const { sum, bucket, comparisons, found } = recordLookup(recorder, key, t);
  if (!found) {
    recordMissing(recorder, { sum, bucket, key }, t);
    return;
  }
  recorder.push(
    {
      title: t("hashTable.found.title", { key, value: found.value }),
      detail: t("hashTable.found.detail", { count: comparisons, total: recorder.pairs.length }),
      explanation: t("hashTable.found.explanation"),
      codeKey: "found",
      isComplete: true,
    },
    { sum, bucket, tones: { [key]: "done" } },
  );
}

function recordRemove(recorder: HashTableRecorder, key: string, t: AlgorithmT): void {
  const { sum, bucket, found } = recordLookup(recorder, key, t);
  if (!found) {
    recordMissing(recorder, { sum, bucket, key }, t);
    return;
  }
  recorder.push(
    {
      title: t("hashTable.leaving.title", { key, index: bucket }),
      detail: t("hashTable.leaving.detail"),
      explanation: t("hashTable.leaving.explanation"),
      codeKey: "compare",
    },
    { sum, bucket, tones: { [key]: "pivot" } },
  );
  recorder.pairs.splice(recorder.pairs.indexOf(found), 1);
  const left = recorder.chain(bucket).length;
  recorder.push(
    {
      title: t("hashTable.removed.title", { key }),
      detail:
        left === 0
          ? t("hashTable.removed.empty", { index: bucket })
          : t("hashTable.removed.left", { count: left, index: bucket }),
      explanation: t("hashTable.removed.explanation"),
      codeKey: "unlink",
      isComplete: true,
    },
    { sum, bucket, isLoadChecked: true },
  );
}

/** The table at rest, before an operation. */
export function idleHashTable(data: HashTableData): ChainFrame {
  return new HashTableRecorder(data).frame();
}

/** Steps of an operation on a table; `value` only matters when a pair is stored. */
export function generateHashTableSteps(
  operation: HashTableOperationId,
  data: HashTableData,
  key: string,
  value: number,
): { steps: HashTableStep[]; size: ChainSceneSize; result: HashTableData } {
  const t = getAlgorithmT();
  const recorder = new HashTableRecorder(data);
  const longest = (frame: ChainFrame) =>
    Math.max(0, ...frame.entries.map((entry) => entry.position + 1));

  if (operation === "put") {
    recordPut(recorder, { key, value }, t);
  } else if (operation === "get") {
    recordGet(recorder, key, t);
  } else {
    recordRemove(recorder, key, t);
  }

  const { steps, pairs, capacity } = recorder;
  return {
    steps,
    size: {
      minCapacity: data.capacity,
      maxCapacity: capacity,
      longestChain: Math.max(
        1,
        longest(idleHashTable(data)),
        ...steps.map((step) => longest(step.frame)),
      ),
    },
    result: { pairs, capacity },
  };
}
