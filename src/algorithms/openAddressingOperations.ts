import type { PieceState } from "../constants/visualizerTokens";
import { getAlgorithmT } from "../i18n/index";
import {
  OPEN_CAPACITY,
  type OpenAddressingOperationId,
  type OpenAddressingStep,
  type ProbingKind,
  type SlotCell,
  type SlotContent,
} from "../types/hashing";
import { keysThrough, probeIndex, strideOf } from "../utils/openAddressing";
import { describeStep, type StepText } from "./stepText";

type AlgorithmT = ReturnType<typeof getAlgorithmT>;

export const OPEN_ADDRESSING_MUTATIONS: readonly OpenAddressingOperationId[] = [
  "insert",
  "delete",
];

/** Records what the stage draws at each step: the slots, and the way through them. */
class SlotRecorder {
  readonly steps: OpenAddressingStep[] = [];
  readonly slots: SlotContent[];
  readonly key: number;
  /** Slots the algorithm has been at, in order. */
  readonly path: number[] = [];
  private readonly kind: ProbingKind;
  private isStrideKnown: boolean;

  constructor(slots: readonly SlotContent[], key: number, kind: ProbingKind) {
    this.slots = [...slots];
    this.key = key;
    this.kind = kind;
    this.isStrideKnown = kind === "linear";
  }

  /** Slot the algorithm is at. */
  get current(): number {
    return this.path.at(-1)!;
  }

  /** A step with the key over the slot it is at, while it has no place of its own. */
  look(text: StepText): void {
    const visited = this.path.map((index) => [index, "compare"] as const);
    this.push(text, { ...Object.fromEntries(visited), [this.current]: "current" }, { isLooking: true });
  }

  push(
    text: StepText,
    tones: Record<number, PieceState> = {},
    { isLooking = false, hasJumped = true } = {},
  ): void {
    this.steps.push({
      ...describeStep(text),
      cells: this.slots.map((content, index) => ({
        content,
        tone: tones[index] ?? "idle",
        probe: this.path.includes(index) ? this.path.indexOf(index) + 1 : null,
      })),
      token: isLooking ? { value: this.key, index: this.current } : null,
      formula: {
        key: this.key,
        from: hasJumped ? (this.path.at(-2) ?? null) : null,
        stride: this.isStrideKnown ? strideOf(this.key, this.kind) : null,
        index: this.current,
      },
    });
  }

  learnStride(): void {
    this.isStrideKnown = true;
  }
}

/** Where the path of a key ends. */
interface Outcome {
  isFound: boolean;
  /** First slot on the way that a new key can take. */
  free: number | null;
}

/** Follows the path of the key until it turns up, an empty slot ends it or there is no more. */
function recordPath(
  recorder: SlotRecorder,
  operation: OpenAddressingOperationId,
  kind: ProbingKind,
  t: AlgorithmT,
): Outcome {
  const { key, slots, path } = recorder;
  const stride = strideOf(key, kind);
  const home = probeIndex(key, 0, kind);
  path.push(home);
  recorder.look({
    title: `${key} % ${OPEN_CAPACITY} = ${home}`,
    detail: t("openAddressing.home.detail", { key, index: home }),
    explanation: t("openAddressing.home.explanation"),
    codeKey: "home",
  });
  if (kind === "double") {
    recorder.learnStride();
    recorder.look({
      title: t("openAddressing.stride.title", { key, rest: OPEN_CAPACITY - 1, stride }),
      detail: t("openAddressing.stride.detail", { stride }),
      explanation: t("openAddressing.stride.explanation", { capacity: OPEN_CAPACITY }),
      codeKey: "stride",
    });
  }

  let free: number | null = null;
  for (let probe = 0; probe < OPEN_CAPACITY; probe += 1) {
    const index = probeIndex(key, probe, kind);
    if (probe > 0) {
      path.push(index);
    }
    const content = slots[index]!;
    const detail =
      probe === 0
        ? t("openAddressing.look.first", { key })
        : t("openAddressing.look.next", {
            from: path.at(-2)!,
            stride,
            capacity: OPEN_CAPACITY,
            index,
          });

    if (content === key) {
      return { isFound: true, free };
    }
    if (content === null) {
      recorder.look({
        title: t("openAddressing.empty.title", { index }),
        detail,
        explanation: t("openAddressing.empty.explanation", { key }),
        codeKey: "empty",
      });
      return { isFound: false, free: free ?? index };
    }
    if (content === "deleted") {
      const meaning = operation !== "insert" ? "pass" : free === null ? "free" : "again";
      recorder.look({
        title: t("openAddressing.mark.title", { index }),
        detail,
        explanation: t(`openAddressing.mark.${meaning}`, { key }),
        codeKey: meaning === "free" ? "free" : "compare",
      });
      free ??= index;
    } else {
      recorder.look({
        title: t("openAddressing.taken.title", { index, other: content }),
        detail,
        explanation: t(`openAddressing.taken.${kind}`, { stride }),
        codeKey: "compare",
      });
    }
  }
  return { isFound: false, free };
}

function recordInsert(recorder: SlotRecorder, kind: ProbingKind, t: AlgorithmT): void {
  const { key, slots, path } = recorder;
  const { isFound, free } = recordPath(recorder, "insert", kind, t);
  if (isFound) {
    recorder.push(
      {
        title: t("openAddressing.duplicate.title", { key }),
        detail: t("openAddressing.duplicate.detail", { index: recorder.current }),
        explanation: t("openAddressing.duplicate.explanation"),
        codeKey: "found",
        isComplete: true,
      },
      { [recorder.current]: "done" },
    );
    return;
  }
  if (free === null) {
    return; // Only in a full table, and this one always keeps slots to spare.
  }
  const isReused = slots[free] === "deleted";
  slots[free] = key;
  recorder.push(
    {
      title: t("openAddressing.placed.title", { key, index: free }),
      detail: isReused
        ? t("openAddressing.placed.reused")
        : t("openAddressing.placed.detail", { count: path.length }),
      explanation: t(`openAddressing.placed.${kind}`),
      codeKey: "place",
      isComplete: true,
    },
    { [free]: "done" },
    // The last jump led to an empty slot further along, and not to this one.
    { hasJumped: !isReused },
  );
}

/** Looks for the key, and tells it when it is not there. */
function recordSearch(
  recorder: SlotRecorder,
  operation: OpenAddressingOperationId,
  kind: ProbingKind,
  t: AlgorithmT,
): boolean {
  const { key, slots, path } = recorder;
  const { isFound } = recordPath(recorder, operation, kind, t);
  if (!isFound) {
    const isOver = slots[recorder.current] !== null;
    recorder.push({
      title: t("openAddressing.missing.title", { key }),
      detail: isOver
        ? t("openAddressing.missing.all")
        : t("openAddressing.missing.detail", { count: path.length }),
      explanation: t("openAddressing.missing.explanation"),
      codeKey: isOver ? "exhausted" : "missing",
      isError: true,
    });
  }
  return isFound;
}

function recordDelete(recorder: SlotRecorder, kind: ProbingKind, t: AlgorithmT): void {
  const { key, slots, current } = recorder;
  recorder.push(
    {
      title: t("openAddressing.leaving.title", { key, index: current }),
      detail: t("openAddressing.leaving.detail"),
      explanation: t("openAddressing.leaving.explanation"),
      codeKey: "found",
    },
    { [current]: "pivot" },
  );
  const cutOff = keysThrough(slots, current, kind)[0];
  slots[current] = "deleted";
  recorder.push({
    title: t("openAddressing.marked.title", { key }),
    detail: t("openAddressing.marked.detail", { index: current }),
    explanation:
      cutOff === undefined
        ? t("openAddressing.marked.explanation")
        : t("openAddressing.marked.example", { other: cutOff, index: current }),
    codeKey: "mark",
    isComplete: true,
  });
}

/** The slots at rest, before an operation. */
export function idleSlots(slots: readonly SlotContent[]): SlotCell[] {
  return slots.map((content) => ({ content, tone: "idle", probe: null }));
}

/** Steps of an operation on the table that holds `slots`. */
export function generateOpenAddressingSteps(
  operation: OpenAddressingOperationId,
  kind: ProbingKind,
  slots: readonly SlotContent[],
  key: number,
): { steps: OpenAddressingStep[]; result: SlotContent[] } {
  const t = getAlgorithmT();
  const recorder = new SlotRecorder(slots, key, kind);

  if (operation === "insert") {
    recordInsert(recorder, kind, t);
  } else if (recordSearch(recorder, operation, kind, t)) {
    if (operation === "delete") {
      recordDelete(recorder, kind, t);
    } else {
      const index = recorder.current;
      recorder.push(
        {
          title: t("openAddressing.found.title", { key, index }),
          detail: t("openAddressing.found.detail", { count: recorder.path.length }),
          explanation: t("openAddressing.found.explanation"),
          codeKey: "found",
          isComplete: true,
        },
        { [index]: "done" },
      );
    }
  }

  return { steps: recorder.steps, result: recorder.slots };
}
