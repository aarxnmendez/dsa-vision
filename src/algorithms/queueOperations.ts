import { getAlgorithmT } from "../i18n/index";
import type {
  QueueItemHighlight,
  QueueItemState,
  QueueOperationId,
  QueueOperationParams,
  QueueOperationStep,
  QueuePhase,
} from "../types/queueStructure";
import { QUEUE_MAX_CAPACITY } from "../types/queueStructure";

interface InternalItem {
  id: string;
  value: number;
}

interface InternalQueue {
  items: InternalItem[];
  maxCapacity: number;
}

interface StepBuildOptions {
  phase: QueuePhase;
  operation: QueueOperationId;
  statusTitle: string;
  stepMessage: string;
  stepExplanation: string;
  codeKey: string;
  found?: boolean;
  isError?: boolean;
  returnedValue?: number | null;
  itemHighlights?: Record<string, QueueItemHighlight>;
  pointerOverrides?: {
    frontIndex?: number | null;
    rearIndex?: number | null;
  };
  statusFrontValue?: number | null;
}

let itemCounter = 0;

function resetItemCounter(): void {
  itemCounter = 0;
}

function createItemId(): string {
  const id = `q${itemCounter}`;
  itemCounter += 1;
  return id;
}

function buildQueueFromValues(
  values: number[],
  maxCapacity: number = QUEUE_MAX_CAPACITY,
): InternalQueue {
  resetItemCounter();
  const items = values.slice(0, maxCapacity).map((value) => ({
    id: createItemId(),
    value,
  }));
  return { items, maxCapacity };
}

function cloneQueue(queue: InternalQueue): InternalQueue {
  return {
    maxCapacity: queue.maxCapacity,
    items: queue.items.map((item) => ({ ...item })),
  };
}

function resolvePointerIndices(
  queue: InternalQueue,
  overrides?: StepBuildOptions["pointerOverrides"],
): { frontIndex: number | null; rearIndex: number | null } {
  const defaults = frontRearIndices(queue);
  return {
    frontIndex:
      overrides?.frontIndex !== undefined
        ? overrides.frontIndex
        : defaults.frontIndex,
    rearIndex:
      overrides?.rearIndex !== undefined
        ? overrides.rearIndex
        : defaults.rearIndex,
  };
}

function buildItems(
  queue: InternalQueue,
  highlights: Record<string, QueueItemHighlight> = {},
  frontIndex: number | null,
  rearIndex: number | null,
): Array<QueueItemState | undefined> {
  return queue.items.map((item, index) => ({
    id: item.id,
    value: item.value,
    highlightState: highlights[item.id] ?? "default",
    isFront: frontIndex !== null && index === frontIndex,
    isRear: rearIndex !== null && index === rearIndex,
  }));
}

function frontRearIndices(queue: InternalQueue): {
  frontIndex: number | null;
  rearIndex: number | null;
} {
  if (queue.items.length === 0) {
    return { frontIndex: null, rearIndex: null };
  }
  const last = queue.items.length - 1;
  return { frontIndex: 0, rearIndex: last };
}

function createStep(
  queue: InternalQueue,
  options: StepBuildOptions,
): QueueOperationStep {
  const { frontIndex, rearIndex } = resolvePointerIndices(
    queue,
    options.pointerOverrides,
  );

  return {
    phase: options.phase,
    operation: options.operation,
    items: buildItems(
      queue,
      options.itemHighlights ?? {},
      frontIndex,
      rearIndex,
    ),
    maxCapacity: queue.maxCapacity,
    size: queue.items.length,
    frontIndex,
    rearIndex,
    returnedValue: options.returnedValue ?? null,
    statusTitle: options.statusTitle,
    stepMessage: options.stepMessage,
    stepExplanation: options.stepExplanation,
    codeKey: options.codeKey,
    found: options.found ?? false,
    isError: options.isError ?? false,
    statusFrontValue: options.statusFrontValue ?? null,
  };
}

function introStep(
  queue: InternalQueue,
  operation: QueueOperationId,
  title: string,
  detail: string,
  codeKey: string,
  stepExplanation: string,
): QueueOperationStep {
  return createStep(queue, {
    phase: "intro",
    operation,
    statusTitle: title,
    stepMessage: detail,
    stepExplanation,
    codeKey,
  });
}

export function generateEnqueueSteps(
  values: number[],
  value: number,
  maxCapacity: number = QUEUE_MAX_CAPACITY,
): QueueOperationStep[] {
  const t = getAlgorithmT();
  const queue = buildQueueFromValues(values, maxCapacity);
  const steps: QueueOperationStep[] = [
    createStep(queue, {
      phase: "intro",
      operation: "enqueue",
      statusTitle: t("queueOperations.enqueue.intro.statusTitle", { value }),
      stepMessage: t("queueOperations.enqueue.intro.statusDetail"),
      stepExplanation: t("queueOperations.enqueue.intro.stepExplanation", {
        value,
      }),
      codeKey: "start",
    }),
  ];

  if (queue.items.length >= queue.maxCapacity) {
    const overflowDetail = t("queueOperations.enqueue.overflow.statusDetail", {
      maxCapacity: queue.maxCapacity,
    });
    steps.push(
      createStep(queue, {
        phase: "overflow",
        operation: "enqueue",
        statusTitle: t("queueOperations.enqueue.overflow.statusTitle"),
        stepMessage: overflowDetail,
        stepExplanation: t("queueOperations.enqueue.overflow.stepExplanation"),
        codeKey: "overflow",
        isError: true,
        itemHighlights: Object.fromEntries(
          queue.items.map((item, index) => [
            item.id,
            index === queue.items.length - 1 ? "peeking" : "default",
          ]),
        ),
      }),
    );
    return steps;
  }

  const working = cloneQueue(queue);
  const newId = createItemId();
  const previousRearIndex =
    queue.items.length > 0 ? queue.items.length - 1 : null;
  working.items.push({ id: newId, value });

  steps.push(
    createStep(working, {
      phase: "enqueue",
      operation: "enqueue",
      statusTitle: t("queueOperations.enqueue.incoming.statusTitle", { value }),
      stepMessage: t("queueOperations.enqueue.incoming.stepMessage", { value }),
      stepExplanation: t("queueOperations.enqueue.incoming.stepExplanation"),
      codeKey: "write",
      itemHighlights: { [newId]: "enqueueing" },
      pointerOverrides: { rearIndex: previousRearIndex },
    }),
  );

  const completeDetail = t("queueOperations.enqueue.complete.statusDetail", {
    value,
  });
  steps.push(
    createStep(working, {
      phase: "complete",
      operation: "enqueue",
      statusTitle: t("queueOperations.enqueue.complete.statusTitle"),
      stepMessage: completeDetail,
      stepExplanation: t("queueOperations.enqueue.complete.stepExplanation"),
      codeKey: "done",
      itemHighlights: { [newId]: "found" },
      found: true,
    }),
  );

  return steps;
}

export function generateDequeueSteps(
  values: number[],
  maxCapacity: number = QUEUE_MAX_CAPACITY,
): QueueOperationStep[] {
  const t = getAlgorithmT();
  const queue = buildQueueFromValues(values, maxCapacity);
  const frontItem =
    queue.items.length > 0 ? queue.items[0]! : null;
  const steps: QueueOperationStep[] = [
    createStep(queue, {
      phase: "intro",
      operation: "dequeue",
      statusTitle: t("queueOperations.dequeue.intro.statusTitle"),
      stepMessage: t("queueOperations.dequeue.intro.stepMessage"),
      stepExplanation: frontItem
        ? t("queueOperations.dequeue.intro.stepExplanation.withFront", {
            value: frontItem.value,
          })
        : t("queueOperations.dequeue.intro.stepExplanation.empty"),
      codeKey: "start",
      itemHighlights: frontItem
        ? { [frontItem.id]: "peeking" }
        : undefined,
    }),
  ];

  if (queue.items.length === 0) {
    const underflowDetail = t("queueOperations.dequeue.underflow.statusDetail");
    steps.push(
      createStep(queue, {
        phase: "underflow",
        operation: "dequeue",
        statusTitle: t("queueOperations.dequeue.underflow.statusTitle"),
        stepMessage: underflowDetail,
        stepExplanation: t("queueOperations.dequeue.underflow.stepExplanation"),
        codeKey: "underflow",
        isError: true,
      }),
    );
    return steps;
  }

  const working = cloneQueue(queue);
  const front = working.items[0]!;
  const willHaveFront = working.items.length > 1;

  steps.push(
    createStep(working, {
      phase: "advance_front",
      operation: "dequeue",
      statusTitle: t("queueOperations.dequeue.advanceFront.statusTitle", {
        value: front.value,
      }),
      stepMessage: t("queueOperations.dequeue.advanceFront.stepMessage", {
        value: front.value,
      }),
      stepExplanation: willHaveFront
        ? t("queueOperations.dequeue.advanceFront.stepExplanation.withNext", {
            nextValue: working.items[1]!.value,
          })
        : t("queueOperations.dequeue.advanceFront.stepExplanation.emptyAfter"),
      codeKey: "advance",
      itemHighlights: { [front.id]: "outgoing" },
      pointerOverrides: {
        frontIndex: willHaveFront ? 1 : null,
      },
    }),
  );

  working.items.shift();

  const completeDetail = t("queueOperations.dequeue.complete.statusDetail", {
    value: front.value,
  });
  steps.push(
    createStep(working, {
      phase: "complete",
      operation: "dequeue",
      statusTitle: t("queueOperations.dequeue.complete.statusTitle"),
      stepMessage: completeDetail,
      stepExplanation: willHaveFront
        ? t("queueOperations.dequeue.complete.stepExplanation.withNext")
        : t("queueOperations.dequeue.complete.stepExplanation.emptyAfter"),
      codeKey: "done",
      returnedValue: front.value,
      found: true,
    }),
  );

  return steps;
}

export function generateQueuePeekSteps(
  values: number[],
  maxCapacity: number = QUEUE_MAX_CAPACITY,
): QueueOperationStep[] {
  const t = getAlgorithmT();
  const queue = buildQueueFromValues(values, maxCapacity);
  const frontItem = queue.items[0];
  const steps: QueueOperationStep[] = [
    introStep(
      queue,
      "peek",
      t("queueOperations.peek.intro.statusTitle"),
      t("queueOperations.peek.intro.statusDetail"),
      "start",
      t("queueOperations.peek.intro.stepExplanation"),
    ),
  ];

  if (!frontItem) {
    steps.push(
      createStep(queue, {
        phase: "underflow",
        operation: "peek",
        statusTitle: t("queueOperations.peek.underflow.statusTitle"),
        stepMessage: t("queueOperations.peek.underflow.statusDetail"),
        stepExplanation: t("queueOperations.peek.underflow.stepExplanation"),
        codeKey: "underflow",
        isError: true,
      }),
    );
    return steps;
  }

  steps.push(
    createStep(queue, {
      phase: "peek",
      operation: "peek",
      statusTitle: t("queueOperations.peek.read.statusTitle"),
      stepMessage: t("queueOperations.peek.read.stepMessage", {
        value: frontItem.value,
      }),
      stepExplanation: t("queueOperations.peek.read.stepExplanation"),
      codeKey: "read",
      itemHighlights: { [frontItem.id]: "peeking" },
      statusFrontValue: frontItem.value,
      found: true,
    }),
  );

  return steps;
}

export function generateQueueClearSteps(
  values: number[],
  maxCapacity: number = QUEUE_MAX_CAPACITY,
): QueueOperationStep[] {
  const t = getAlgorithmT();
  const queue = buildQueueFromValues(values, maxCapacity);
  const elementCount = queue.items.length;
  const steps: QueueOperationStep[] = [
    introStep(
      queue,
      "clear",
      t("queueOperations.clear.intro.statusTitle"),
      t("queueOperations.clear.intro.statusDetail"),
      "start",
      elementCount > 0
        ? t("queueOperations.clear.intro.stepExplanation.withElements", {
            count: elementCount,
          })
        : t("queueOperations.clear.intro.stepExplanation.empty"),
    ),
  ];

  if (elementCount === 0) {
    steps.push(
      createStep(queue, {
        phase: "complete",
        operation: "clear",
        statusTitle: t("queueOperations.clear.alreadyEmpty.statusTitle"),
        stepMessage: t("queueOperations.clear.alreadyEmpty.stepMessage"),
        stepExplanation: t("queueOperations.clear.alreadyEmpty.stepExplanation"),
        codeKey: "clear",
        found: true,
      }),
    );
    return steps;
  }

  const working = cloneQueue(queue);
  steps.push(
    createStep(working, {
      phase: "clear",
      operation: "clear",
      statusTitle: t("queueOperations.clear.discard.statusTitle"),
      stepMessage: t("queueOperations.clear.discard.stepMessage"),
      stepExplanation: t("queueOperations.clear.discard.stepExplanation", {
        count: elementCount,
      }),
      codeKey: "clear",
      itemHighlights: Object.fromEntries(
        working.items.map((item) => [item.id, "outgoing" as QueueItemHighlight]),
      ),
    }),
  );

  working.items = [];

  steps.push(
    createStep(working, {
      phase: "complete",
      operation: "clear",
      statusTitle: t("queueOperations.clear.complete.statusTitle"),
      stepMessage: t("queueOperations.clear.complete.statusDetail"),
      stepExplanation: t("queueOperations.clear.complete.stepExplanation"),
      codeKey: "clear",
      found: true,
    }),
  );

  return steps;
}

export function buildQueueDisplayState(
  values: number[],
  maxCapacity: number = QUEUE_MAX_CAPACITY,
): Pick<
  QueueOperationStep,
  "items" | "maxCapacity" | "size" | "frontIndex" | "rearIndex" | "returnedValue"
> {
  const queue = buildQueueFromValues(values, maxCapacity);
  const { frontIndex, rearIndex } = frontRearIndices(queue);

  return {
    items: buildItems(queue, {}, frontIndex, rearIndex),
    maxCapacity: queue.maxCapacity,
    size: queue.items.length,
    frontIndex,
    rearIndex,
    returnedValue: null,
  };
}

export function generateQueueOperationSteps(
  operation: QueueOperationId,
  values: number[],
  params: QueueOperationParams,
  maxCapacity: number = QUEUE_MAX_CAPACITY,
): QueueOperationStep[] {
  switch (operation) {
    case "enqueue":
      return generateEnqueueSteps(values, params.value, maxCapacity);
    case "dequeue":
      return generateDequeueSteps(values, maxCapacity);
    case "peek":
      return generateQueuePeekSteps(values, maxCapacity);
    case "clear":
      return generateQueueClearSteps(values, maxCapacity);
    default: {
      const _exhaustive: never = operation;
      return _exhaustive;
    }
  }
}

export function queueOperationNeedsValueInput(
  operation: QueueOperationId,
): boolean {
  return operation === "enqueue";
}
