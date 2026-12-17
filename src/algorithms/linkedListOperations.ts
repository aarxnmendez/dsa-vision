import { getAlgorithmT } from "../i18n/index";
import type {
  LinkedListConnection,
  LinkedListConnectionLabel,
  LinkedListConnectionState,
  LinkedListNodeHighlight,
  LinkedListNodeState,
  LinkedListFloatingPlacement,
  LinkedListOperationId,
  LinkedListOperationParams,
  LinkedListOperationStep,
  LinkedListPhase,
  LinkedListPointer,
  LinkedListType,
} from "../types/linkedListStructure";

interface InternalNode {
  id: string;
  value: number;
  next: string | null;
  prev: string | null;
}

interface InternalList {
  type: LinkedListType;
  headId: string | null;
  nodes: Map<string, InternalNode>;
}

interface AdditionalConnection {
  sourceId: string;
  targetId: string;
  label: LinkedListConnectionLabel;
  state?: LinkedListConnectionState;
}

interface NodePortOverride {
  nextIsNull?: boolean;
  prevIsNull?: boolean;
}

interface BuildNodesOptions {
  inlinePending?: Array<{ id: string; placement: LinkedListFloatingPlacement }>;
  headLabelNodeId?: string | null;
  tailLabelNodeId?: string | null;
  displayOrder?: string[];
  nodePortOverrides?: Record<string, NodePortOverride>;
}

interface StepBuildOptions {
  phase: LinkedListPhase;
  operation: LinkedListOperationId;
  statusTitle: string;
  stepMessage: string;
  stepExplanation: string;
  codeKey: string;
  pointers?: LinkedListPointer[];
  found?: boolean;
  nodeHighlights?: Record<string, LinkedListNodeHighlight>;
  connectionStates?: Record<string, LinkedListConnectionState>;
  inlinePending?: Array<{ id: string; placement: LinkedListFloatingPlacement }>;
  headLabelNodeId?: string | null;
  tailLabelNodeId?: string | null;
  additionalConnections?: AdditionalConnection[];
  displayOrder?: string[];
  nodePortOverrides?: Record<string, NodePortOverride>;
}

let nodeCounter = 0;

function resetNodeCounter(): void {
  nodeCounter = 0;
}

function createNodeId(): string {
  const id = `n${nodeCounter}`;
  nodeCounter += 1;
  return id;
}

function cloneList(list: InternalList): InternalList {
  const nodes = new Map<string, InternalNode>();
  for (const [id, node] of list.nodes) {
    nodes.set(id, { ...node });
  }
  return { type: list.type, headId: list.headId, nodes };
}

function buildListFromValues(
  values: number[],
  type: LinkedListType,
): InternalList {
  resetNodeCounter();
  const nodes = new Map<string, InternalNode>();
  let headId: string | null = null;
  let previousId: string | null = null;

  for (const value of values) {
    const id = createNodeId();
    nodes.set(id, { id, value, next: null, prev: null });
    if (previousId) {
      const prevNode = nodes.get(previousId)!;
      prevNode.next = id;
      if (type !== "singly") {
        nodes.get(id)!.prev = previousId;
      }
    } else {
      headId = id;
    }
    previousId = id;
  }

  if (type === "circular" && headId && previousId) {
    nodes.get(previousId)!.next = headId;
  }

  return { type, headId, nodes };
}

function getOrderedNodeIds(list: InternalList): string[] {
  if (!list.headId || !list.nodes.has(list.headId)) {
    return [];
  }

  const ordered: string[] = [];
  const visited = new Set<string>();
  let currentId: string | null = list.headId;
  const maxSteps = list.nodes.size + 1;
  let step = 0;

  while (currentId && step < maxSteps) {
    step += 1;

    if (visited.has(currentId) || !list.nodes.has(currentId)) {
      break;
    }

    ordered.push(currentId);
    visited.add(currentId);
    const node: InternalNode = list.nodes.get(currentId)!;
    currentId = node.next;

    if (list.type === "circular" && currentId === list.headId && ordered.length > 0) {
      break;
    }
  }

  return ordered;
}

function getTailId(list: InternalList): string | null {
  const ordered = getOrderedNodeIds(list);
  return ordered.length > 0 ? ordered[ordered.length - 1]! : null;
}

function isCircularSingleNode(list: InternalList): boolean {
  if (list.type !== "circular" || !list.headId || !list.nodes.has(list.headId)) {
    return false;
  }

  return list.nodes.size === 1 && list.nodes.get(list.headId)!.next === list.headId;
}

function relinkCircularTailToHead(list: InternalList): void {
  if (list.type !== "circular" || !list.headId) {
    return;
  }

  const tailId = getTailId(list);
  if (!tailId || !list.nodes.has(tailId)) {
    return;
  }

  list.nodes.get(tailId)!.next = list.headId;
}

function getTraversalLimit(list: InternalList): number {
  return Math.max(list.nodes.size, 1) + 1;
}

function getNodeAtIndex(list: InternalList, index: number): string | null {
  const ordered = getOrderedNodeIds(list);
  return ordered[index] ?? null;
}

function connectionKey(
  sourceId: string,
  targetId: string,
  label: LinkedListConnectionLabel,
): string {
  return `${sourceId}:${label}:${targetId}`;
}

function buildConnections(
  list: InternalList,
  connectionStates: Record<string, LinkedListConnectionState> = {},
  additionalConnections: AdditionalConnection[] = [],
  displayOrder?: string[],
): LinkedListConnection[] {
  const connections: LinkedListConnection[] = [];
  const order = displayOrder ?? getOrderedNodeIds(list);
  const tailId = order.length > 0 ? order[order.length - 1]! : null;
  const connectionIds = new Set<string>();

  for (const node of list.nodes.values()) {
    if (node.next && list.nodes.has(node.next)) {
      const isBackEdge =
        list.type === "circular" &&
        node.id === tailId &&
        node.next === list.headId;

      const label: LinkedListConnectionLabel = "next";
      const key = connectionKey(node.id, node.next, label);
      connectionIds.add(key);
      connections.push({
        id: key,
        sourceId: node.id,
        targetId: node.next,
        label,
        state: connectionStates[key] ?? (isBackEdge ? "active" : "idle"),
      });
    }
  }

  if (list.type === "doubly") {
    for (const node of list.nodes.values()) {
      if (!node.prev || !list.nodes.has(node.prev)) continue;
      const key = connectionKey(node.id, node.prev, "prev");
      connectionIds.add(key);
      connections.push({
        id: key,
        sourceId: node.id,
        targetId: node.prev,
        label: "prev",
        state: connectionStates[key] ?? "idle",
      });
    }
  }

  for (const link of additionalConnections) {
    if (!list.nodes.has(link.sourceId) || !list.nodes.has(link.targetId)) {
      continue;
    }

    const key = connectionKey(link.sourceId, link.targetId, link.label);
    if (connectionIds.has(key)) {
      continue;
    }
    connectionIds.add(key);
    connections.push({
      id: key,
      sourceId: link.sourceId,
      targetId: link.targetId,
      label: link.label,
      state: connectionStates[key] ?? link.state ?? "idle",
    });
  }

  return connections;
}

function resolvePortNullState(
  list: InternalList,
  nodeId: string,
  override?: NodePortOverride,
): Pick<LinkedListNodeState, "nextIsNull" | "prevIsNull"> {
  const node = list.nodes.get(nodeId);
  if (!node) {
    return { nextIsNull: true, prevIsNull: list.type === "doubly" ? true : undefined };
  }

  return {
    nextIsNull:
      override?.nextIsNull ??
      (list.type === "circular"
        ? node.next === null || !list.nodes.has(node.next)
        : node.next === null),
    prevIsNull:
      list.type === "doubly"
        ? (override?.prevIsNull ?? node.prev === null)
        : undefined,
  };
}

function buildNodes(
  list: InternalList,
  nodeHighlights: Record<string, LinkedListNodeHighlight> = {},
  options: BuildNodesOptions = {},
): LinkedListNodeState[] {
  const ordered = (options.displayOrder ?? getOrderedNodeIds(list)).filter((id) =>
    list.nodes.has(id),
  );
  const orderedSet = new Set(ordered);
  const defaultTailId = ordered.length > 0 ? ordered[ordered.length - 1]! : null;
  const headLabelId =
    options.headLabelNodeId === undefined ? list.headId : options.headLabelNodeId;
  const tailLabelId =
    options.tailLabelNodeId === undefined ? defaultTailId : options.tailLabelNodeId;

  const toNodeState = (
    id: string,
    extras: Partial<LinkedListNodeState> = {},
  ): LinkedListNodeState => ({
    id,
    value: list.nodes.get(id)!.value,
    highlightState: nodeHighlights[id] ?? "default",
    isHead: headLabelId !== null && id === headLabelId,
    isTail: tailLabelId !== null && id === tailLabelId && id !== headLabelId,
    ...extras,
  });

  const flowNodes = ordered.map((id) =>
    toNodeState(id, resolvePortNullState(list, id, options.nodePortOverrides?.[id])),
  );

  const beforeHead: LinkedListNodeState[] = [];
  const afterTail: LinkedListNodeState[] = [];

  for (const pending of options.inlinePending ?? []) {
    if (orderedSet.has(pending.id) || !list.nodes.has(pending.id)) {
      continue;
    }

    const highlight = nodeHighlights[pending.id] ?? "creating";
    const isCreating = highlight === "creating";
    const pendingNode = toNodeState(pending.id, {
      highlightState: highlight,
      isHead: false,
      isTail: false,
      showNewLabel: isCreating,
      inlinePlacement: pending.placement,
      ...resolvePortNullState(list, pending.id, options.nodePortOverrides?.[pending.id]),
    });

    if (pending.placement === "before-head") {
      beforeHead.push(pendingNode);
    } else {
      afterTail.push(pendingNode);
    }
  }

  return [...beforeHead, ...flowNodes, ...afterTail];
}

function createStep(
  list: InternalList,
  options: StepBuildOptions,
): LinkedListOperationStep {
  return {
    phase: options.phase,
    listType: list.type,
    nodes: buildNodes(list, options.nodeHighlights, {
      inlinePending: options.inlinePending,
      headLabelNodeId: options.headLabelNodeId,
      tailLabelNodeId: options.tailLabelNodeId,
      displayOrder: options.displayOrder,
      nodePortOverrides: options.nodePortOverrides,
    }),
    connections: buildConnections(
      list,
      options.connectionStates,
      options.additionalConnections,
      options.displayOrder,
    ),
    operation: options.operation,
    statusTitle: options.statusTitle,
    stepMessage: options.stepMessage,
    stepExplanation: options.stepExplanation,
    codeKey: options.codeKey,
    pointers: options.pointers ?? [],
    found: options.found ?? false,
  };
}

function pointerAt(
  id: LinkedListPointer["id"],
  nodeId: string,
): LinkedListPointer {
  return { id, nodeId };
}

function operationLabel(operation: LinkedListOperationId): string {
  const t = getAlgorithmT();
  return t(`linkedListOperations.operations.${operation}`);
}

function introStep(
  list: InternalList,
  operation: LinkedListOperationId,
  detail: string,
  message: string,
  codeKey: string,
): LinkedListOperationStep {
  return createStep(list, {
    phase: "intro",
    operation,
    statusTitle: operationLabel(operation),
    stepMessage: detail,
    stepExplanation: message,
    codeKey,
    pointers: list.headId ? [pointerAt("head", list.headId)] : [],
  });
}

export function generateInsertAtHeadSteps(
  listType: LinkedListType,
  values: number[],
  value: number,
): LinkedListOperationStep[] {
  const t = getAlgorithmT();
  const list = buildListFromValues(values, listType);
  const steps: LinkedListOperationStep[] = [
    introStep(
      list,
      "insert-at-head",
      t("linkedListOperations.insertAtHead.intro.statusDetail", { value }),
      t("linkedListOperations.insertAtHead.intro.stepExplanation"),
      "start",
    ),
  ];

  const working = cloneList(list);
  const newId = createNodeId();
  const formerHeadId = working.headId;
  working.nodes.set(newId, {
    id: newId,
    value,
    next: null,
    prev: null,
  });

  steps.push(
    createStep(working, {
      phase: "insert",
      operation: "insert-at-head",
      statusTitle: t("linkedListOperations.insertAtHead.allocate.statusTitle"),
      stepMessage: t("linkedListOperations.insertAtHead.allocate.stepMessage", {
        value,
      }),
      stepExplanation: t(
        "linkedListOperations.insertAtHead.allocate.stepExplanation",
      ),
      codeKey: "allocate",
      pointers: formerHeadId ? [pointerAt("head", formerHeadId)] : [],
      nodeHighlights: { [newId]: "creating" },
      inlinePending: [{ id: newId, placement: "before-head" }],
      headLabelNodeId: formerHeadId,
    }),
  );

  if (formerHeadId) {
    working.nodes.get(newId)!.next = formerHeadId;

    if (working.type === "doubly") {
      working.nodes.get(formerHeadId)!.prev = newId;
    }

    steps.push(
      createStep(working, {
        phase: "relink",
        operation: "insert-at-head",
        statusTitle: t("linkedListOperations.insertAtHead.link.statusTitle"),
        stepMessage: t("linkedListOperations.insertAtHead.link.stepMessage", {
          value,
          formerHeadValue: working.nodes.get(formerHeadId)!.value,
        }),
        stepExplanation: t(
          "linkedListOperations.insertAtHead.link.stepExplanation",
        ),
        codeKey: "link",
        pointers: formerHeadId ? [pointerAt("head", formerHeadId)] : [],
        nodeHighlights: { [newId]: "inserted" },
        inlinePending: [{ id: newId, placement: "before-head" }],
        headLabelNodeId: formerHeadId,
        additionalConnections: [
          {
            sourceId: newId,
            targetId: formerHeadId,
            label: "next",
            state: "relinking",
          },
        ],
      }),
    );
  }

  working.headId = newId;

  if (working.type === "circular" && working.headId) {
    const tailId = getTailId(working);
    if (tailId) {
      working.nodes.get(tailId)!.next = working.headId;
    }
  }

  steps.push(
    createStep(working, {
      phase: "complete",
      operation: "insert-at-head",
      statusTitle: t("linkedListOperations.insertAtHead.complete.statusTitle"),
      stepMessage: t("linkedListOperations.insertAtHead.complete.stepMessage", {
        value,
      }),
      stepExplanation: t(
        "linkedListOperations.insertAtHead.complete.stepExplanation",
      ),
      codeKey: "update",
      pointers: [pointerAt("head", newId)],
      nodeHighlights: { [newId]: "found" },
      found: true,
    }),
  );

  return steps;
}

export function generateInsertAtTailSteps(
  listType: LinkedListType,
  values: number[],
  value: number,
): LinkedListOperationStep[] {
  const t = getAlgorithmT();
  const list = buildListFromValues(values, listType);
  const steps: LinkedListOperationStep[] = [
    introStep(
      list,
      "insert-at-tail",
      t("linkedListOperations.insertAtTail.intro.statusDetail", { value }),
      listType === "circular"
        ? t("linkedListOperations.insertAtTail.intro.stepExplanation.circular")
        : t("linkedListOperations.insertAtTail.intro.stepExplanation.default"),
      "start",
    ),
  ];

  if (!list.headId) {
    return generateInsertAtHeadSteps(listType, [], value);
  }

  const working = cloneList(list);
  const tailId = getTailId(working)!;
  const newId = createNodeId();
  working.nodes.set(newId, { id: newId, value, next: null, prev: null });

  steps.push(
    createStep(working, {
      phase: "insert",
      operation: "insert-at-tail",
      statusTitle: t("linkedListOperations.insertAtTail.allocate.statusTitle"),
      stepMessage: t("linkedListOperations.insertAtTail.allocate.stepMessage", {
        value,
      }),
      stepExplanation: t(
        "linkedListOperations.insertAtTail.allocate.stepExplanation",
      ),
      codeKey: "allocate",
      pointers: [pointerAt("tail", tailId)],
      nodeHighlights: { [newId]: "creating", [tailId]: "accessed" },
      inlinePending: [{ id: newId, placement: "after-tail" }],
      tailLabelNodeId: tailId,
    }),
  );

  working.nodes.get(tailId)!.next = newId;

  if (working.type === "doubly") {
    working.nodes.get(newId)!.prev = tailId;
  }

  const tailNextKey = connectionKey(tailId, newId, "next");
  steps.push(
    createStep(working, {
      phase: "relink",
      operation: "insert-at-tail",
      statusTitle: t("linkedListOperations.insertAtTail.link.statusTitle"),
      stepMessage: t("linkedListOperations.insertAtTail.link.stepMessage", {
        tailValue: working.nodes.get(tailId)!.value,
        value,
      }),
      stepExplanation: t("linkedListOperations.insertAtTail.link.stepExplanation"),
      codeKey: "link",
      pointers: [pointerAt("tail", tailId)],
      nodeHighlights: { [newId]: "inserted", [tailId]: "accessed" },
      tailLabelNodeId: tailId,
      connectionStates: { [tailNextKey]: "relinking" },
    }),
  );

  if (working.type === "circular") {
    working.nodes.get(newId)!.next = working.headId;
  }

  steps.push(
    createStep(working, {
      phase: "complete",
      operation: "insert-at-tail",
      statusTitle: t("linkedListOperations.insertAtTail.complete.statusTitle"),
      stepMessage:
        listType === "circular"
          ? t("linkedListOperations.insertAtTail.complete.stepMessage.circular", {
              value,
            })
          : t("linkedListOperations.insertAtTail.complete.stepMessage.default", {
              value,
            }),
      stepExplanation:
        listType === "circular"
          ? t("linkedListOperations.insertAtTail.complete.stepExplanation.circular")
          : t("linkedListOperations.insertAtTail.complete.stepExplanation.default"),
      codeKey: "update",
      pointers: [pointerAt("tail", newId)],
      nodeHighlights: { [newId]: "found" },
      found: true,
    }),
  );

  return steps;
}

export function generateInsertAtIndexSteps(
  listType: LinkedListType,
  values: number[],
  index: number,
  value: number,
): LinkedListOperationStep[] {
  if (index <= 0) {
    return generateInsertAtHeadSteps(listType, values, value);
  }

  const list = buildListFromValues(values, listType);
  const ordered = getOrderedNodeIds(list);
  if (index >= ordered.length) {
    return generateInsertAtTailSteps(listType, values, value);
  }

  const t = getAlgorithmT();
  const steps: LinkedListOperationStep[] = [
    introStep(
      list,
      "insert-at-index",
      t("linkedListOperations.insertAtIndex.intro.statusDetail", {
        value,
        index,
      }),
      t("linkedListOperations.insertAtIndex.intro.stepExplanation"),
      "start",
    ),
  ];

  const working = cloneList(list);
  let prevId = working.headId!;

  for (let i = 0; i < index; i += 1) {
    const nodeId = getNodeAtIndex(working, i)!;
    prevId = nodeId;
    const nextId = working.nodes.get(nodeId)!.next;
    const isPredecessor = i === index - 1;
    const nodeValue = working.nodes.get(nodeId)!.value;
    steps.push(
      createStep(working, {
        phase: "traverse",
        operation: "insert-at-index",
        statusTitle: isPredecessor
          ? t("linkedListOperations.insertAtIndex.reachPredecessor.statusTitle", {
              index: i,
            })
          : t("linkedListOperations.insertAtIndex.traverse.statusTitle", {
              index: i,
            }),
        stepMessage: t(
          isPredecessor
            ? "linkedListOperations.insertAtIndex.reachPredecessor.stepMessage"
            : "linkedListOperations.insertAtIndex.traverse.stepMessage",
          { value: nodeValue },
        ),
        stepExplanation: t("linkedListOperations.insertAtIndex.traverse.stepExplanation"),
        codeKey: i === 0 ? "first" : "traverse",
        pointers: [pointerAt("prev", nodeId)],
        nodeHighlights: { [nodeId]: isPredecessor ? "active" : "accessed" },
        connectionStates:
          nextId && i < index - 1
            ? { [connectionKey(nodeId, nextId, "next")]: "traversing" }
            : {},
      }),
    );
  }

  const newId = createNodeId();
  const afterId = working.nodes.get(prevId)!.next;
  working.nodes.set(newId, {
    id: newId,
    value,
    next: afterId,
    prev: prevId,
  });
  working.nodes.get(prevId)!.next = newId;
  if (afterId && working.type === "doubly") {
    working.nodes.get(afterId)!.prev = newId;
    working.nodes.get(newId)!.prev = prevId;
  }

  steps.push(
    createStep(working, {
      phase: "relink",
      operation: "insert-at-index",
      statusTitle: t("linkedListOperations.insertAtIndex.splice.statusTitle"),
      stepMessage: t("linkedListOperations.insertAtIndex.splice.stepMessage", {
        value,
        prevValue: working.nodes.get(prevId)!.value,
      }),
      stepExplanation: t("linkedListOperations.insertAtIndex.splice.stepExplanation"),
      codeKey: "splice",
      pointers: [pointerAt("prev", prevId), pointerAt("node", newId)],
      nodeHighlights: { [newId]: "inserted", [prevId]: "active" },
      connectionStates: {
        [connectionKey(prevId, newId, "next")]: "relinking",
        ...(afterId
          ? { [connectionKey(newId, afterId, "next")]: "relinking" }
          : {}),
      },
    }),
    createStep(working, {
      phase: "complete",
      operation: "insert-at-index",
      statusTitle: t("linkedListOperations.insertAtIndex.complete.statusTitle"),
      stepMessage: t("linkedListOperations.insertAtIndex.complete.stepMessage"),
      stepExplanation: t("linkedListOperations.insertAtIndex.complete.stepExplanation"),
      codeKey: "done",
      pointers: [pointerAt("node", newId)],
      nodeHighlights: { [newId]: "found" },
      found: true,
    }),
  );

  return steps;
}

export function generateDeleteHeadSteps(
  listType: LinkedListType,
  values: number[],
): LinkedListOperationStep[] {
  const t = getAlgorithmT();
  const list = buildListFromValues(values, listType);
  if (!list.headId) {
    return [
      createStep(list, {
        phase: "not-found",
        operation: "delete-head",
        statusTitle: t("linkedListOperations.deleteHead.empty.statusTitle"),
        stepMessage: t("linkedListOperations.deleteHead.empty.stepMessage"),
        stepExplanation: t("linkedListOperations.deleteHead.empty.stepExplanation"),
        codeKey: "empty",
      }),
    ];
  }

  const headId = list.headId;
  const headValue = list.nodes.get(headId)!.value;
  const steps: LinkedListOperationStep[] = [
    introStep(
      list,
      "delete-head",
      t("linkedListOperations.deleteHead.intro.statusDetail", { value: headValue }),
      t("linkedListOperations.deleteHead.intro.stepExplanation"),
      "start",
    ),
  ];

  const working = cloneList(list);
  const nextId = working.nodes.get(headId)!.next;
  const isCircularSingle = isCircularSingleNode(working);
  const tailId =
    working.type === "circular" && !isCircularSingle ? getTailId(working) : null;
  const breakTargetId = isCircularSingle ? headId : nextId;
  const breakKey = breakTargetId
    ? connectionKey(headId, breakTargetId, "next")
    : "";

  steps.push(
    createStep(working, {
      phase: "delete",
      operation: "delete-head",
      statusTitle: t("linkedListOperations.deleteHead.unlink.statusTitle"),
      stepMessage: isCircularSingle
        ? t("linkedListOperations.deleteHead.unlink.stepMessage.circularSingle", {
            value: headValue,
          })
        : t("linkedListOperations.deleteHead.unlink.stepMessage.default", {
            value: headValue,
          }),
      stepExplanation:
        working.type === "circular"
          ? isCircularSingle
            ? t(
                "linkedListOperations.deleteHead.unlink.stepExplanation.circularSingle",
              )
            : t("linkedListOperations.deleteHead.unlink.stepExplanation.circular")
          : t("linkedListOperations.deleteHead.unlink.stepExplanation.default"),
      codeKey: isCircularSingle ? "single" : "unlink",
      pointers:
        isCircularSingle || !nextId
          ? [pointerAt("head", headId)]
          : [pointerAt("head", nextId!)],
      nodeHighlights: { [headId]: "deleted" },
      connectionStates: breakKey ? { [breakKey]: "breaking" } : {},
    }),
  );

  if (working.type === "circular") {
    if (isCircularSingle) {
      working.headId = null;
      working.nodes.delete(headId);
    } else {
      working.headId = nextId;
      working.nodes.delete(headId);

      if (tailId && working.headId) {
        working.nodes.get(tailId)!.next = working.headId;

        steps.push(
          createStep(working, {
            phase: "relink",
            operation: "delete-head",
            statusTitle: t("linkedListOperations.deleteHead.relinkTail.statusTitle"),
            stepMessage: t("linkedListOperations.deleteHead.relinkTail.stepMessage", {
              tailValue: working.nodes.get(tailId)!.value,
              headValue: working.nodes.get(working.headId)!.value,
            }),
            stepExplanation: t(
              "linkedListOperations.deleteHead.relinkTail.stepExplanation",
            ),
            codeKey: "relinkTail",
            pointers: [
              pointerAt("tail", tailId),
              pointerAt("head", working.headId),
            ],
            nodeHighlights: {
              [tailId]: "active",
              [working.headId]: "accessed",
            },
            connectionStates: {
              [connectionKey(tailId, working.headId, "next")]: "relinking",
            },
          }),
        );
      }
    }
  } else {
    working.headId = nextId;
    working.nodes.delete(headId);
    if (working.type === "doubly" && nextId) {
      working.nodes.get(nextId)!.prev = null;
    }
  }

  steps.push(
    createStep(working, {
      phase: "complete",
      operation: "delete-head",
      statusTitle: t("linkedListOperations.deleteHead.complete.statusTitle"),
      stepMessage: isCircularSingle
        ? t("linkedListOperations.deleteHead.complete.stepMessage.circularSingle")
        : working.type === "circular"
          ? t("linkedListOperations.deleteHead.complete.stepMessage.circular")
          : working.type === "doubly" && working.headId
            ? t("linkedListOperations.deleteHead.complete.stepMessage.doubly")
            : t("linkedListOperations.deleteHead.complete.stepMessage.default"),
      stepExplanation: isCircularSingle
        ? t("linkedListOperations.deleteHead.complete.stepExplanation.circularSingle")
        : working.type === "circular"
          ? t("linkedListOperations.deleteHead.complete.stepExplanation.circular")
          : working.type === "doubly"
            ? t("linkedListOperations.deleteHead.complete.stepExplanation.doubly")
            : t("linkedListOperations.deleteHead.complete.stepExplanation.default"),
      codeKey: isCircularSingle ? "single" : "done",
      pointers: working.headId ? [pointerAt("head", working.headId)] : [],
      nodeHighlights: working.headId ? { [working.headId]: "found" } : {},
      nodePortOverrides:
        working.type === "doubly" && working.headId
          ? { [working.headId]: { prevIsNull: true } }
          : undefined,
      found: true,
    }),
  );

  return steps;
}

export function generateDeleteTailSteps(
  listType: LinkedListType,
  values: number[],
): LinkedListOperationStep[] {
  const list = buildListFromValues(values, listType);
  if (!list.headId) {
    return generateDeleteHeadSteps(listType, values);
  }

  const ordered = getOrderedNodeIds(list);
  if (ordered.length === 1) {
    return generateDeleteHeadSteps(listType, values);
  }

  if (list.type === "doubly") {
    return generateDeleteTailDoublySteps(list);
  }

  return generateDeleteTailSinglySteps(list);
}

function generateDeleteTailDoublySteps(list: InternalList): LinkedListOperationStep[] {
  const t = getAlgorithmT();
  const ordered = getOrderedNodeIds(list);
  const tailId = ordered[ordered.length - 1]!;
  const prevId = list.nodes.get(tailId)!.prev;

  const steps: LinkedListOperationStep[] = [
    introStep(
      list,
      "delete-tail",
      t("linkedListOperations.deleteTail.doublyIntro.statusDetail"),
      t("linkedListOperations.deleteTail.doublyIntro.stepExplanation"),
      "start",
    ),
  ];

  if (!prevId) {
    return generateDeleteHeadSteps(list.type, ordered.map((id) => list.nodes.get(id)!.value));
  }

  const working = cloneList(list);

  steps.push(
    createStep(working, {
      phase: "delete",
      operation: "delete-tail",
      statusTitle: t("linkedListOperations.deleteTail.accessTail.statusTitle"),
      stepMessage: t("linkedListOperations.deleteTail.accessTail.stepMessage"),
      stepExplanation: t("linkedListOperations.deleteTail.accessTail.stepExplanation"),
      codeKey: "access",
      pointers: [pointerAt("tail", tailId), pointerAt("prev", prevId)],
      nodeHighlights: { [tailId]: "active", [prevId]: "accessed" },
    }),
  );

  const penultimateNextKey = connectionKey(prevId, tailId, "next");
  const tailPrevKey = connectionKey(tailId, prevId, "prev");

  steps.push(
    createStep(working, {
      phase: "delete",
      operation: "delete-tail",
      statusTitle: t("linkedListOperations.deleteTail.breakLink.statusTitle"),
      stepMessage: t("linkedListOperations.deleteTail.breakLink.stepMessage.doubly", {
        tailValue: working.nodes.get(tailId)!.value,
      }),
      stepExplanation: t("linkedListOperations.deleteTail.breakLink.stepExplanation.default"),
      codeKey: "break",
      pointers: [pointerAt("tail", tailId), pointerAt("prev", prevId)],
      nodeHighlights: { [tailId]: "deleted", [prevId]: "active" },
      connectionStates: {
        [penultimateNextKey]: "breaking",
        [tailPrevKey]: "breaking",
      },
      nodePortOverrides: {
        [prevId]: { nextIsNull: true },
      },
    }),
  );

  working.nodes.get(prevId)!.next = null;
  working.nodes.delete(tailId);

  steps.push(
    createStep(working, {
      phase: "complete",
      operation: "delete-tail",
      statusTitle: t("linkedListOperations.deleteTail.complete.statusTitle"),
      stepMessage: t("linkedListOperations.deleteTail.complete.stepMessage.doubly"),
      stepExplanation: t("linkedListOperations.deleteTail.complete.stepExplanation.doubly"),
      codeKey: "done",
      pointers: [pointerAt("tail", prevId)],
      nodeHighlights: { [prevId]: "found" },
      found: true,
    }),
  );

  return steps;
}

function generateDeleteTailSinglySteps(list: InternalList): LinkedListOperationStep[] {
  const t = getAlgorithmT();
  const ordered = getOrderedNodeIds(list);
  const tailId = ordered[ordered.length - 1]!;
  const prevId = ordered[ordered.length - 2]!;

  const steps: LinkedListOperationStep[] = [
    introStep(
      list,
      "delete-tail",
      list.type === "circular"
        ? t("linkedListOperations.deleteTail.singlyIntro.statusDetail.circular")
        : t("linkedListOperations.deleteTail.singlyIntro.statusDetail.default"),
      t("linkedListOperations.deleteTail.singlyIntro.stepExplanation"),
      "start",
    ),
  ];

  const working = cloneList(list);

  for (let index = 0; index < ordered.length - 1; index += 1) {
    const nodeId = ordered[index]!;
    const nextId = working.nodes.get(nodeId)!.next!;
    const isPenultimate = index === ordered.length - 2;

    const nodeValue = working.nodes.get(nodeId)!.value;
    steps.push(
      createStep(working, {
        phase: isPenultimate ? "compare" : "traverse",
        operation: "delete-tail",
        statusTitle: isPenultimate
          ? t("linkedListOperations.deleteTail.penultimate.statusTitle")
          : t("linkedListOperations.deleteTail.walk.statusTitle"),
        stepMessage: isPenultimate
          ? t("linkedListOperations.deleteTail.penultimate.stepMessage")
          : t("linkedListOperations.deleteTail.walk.stepMessage", { value: nodeValue }),
        stepExplanation: isPenultimate
          ? t("linkedListOperations.deleteTail.penultimate.stepExplanation")
          : t("linkedListOperations.deleteTail.walk.stepExplanation"),
        codeKey: isPenultimate ? "penultimate" : index === 0 ? "first" : "traverse",
        pointers: [pointerAt("prev", nodeId)],
        nodeHighlights: {
          [nodeId]: isPenultimate ? "active" : "accessed",
          ...(isPenultimate ? { [tailId]: "active" } : {}),
        },
        connectionStates: isPenultimate
          ? { [connectionKey(nodeId, tailId, "next")]: "traversing" }
          : { [connectionKey(nodeId, nextId, "next")]: "traversing" },
      }),
    );
  }

  const penultimateNextKey = connectionKey(prevId, tailId, "next");

  const tailValue = working.nodes.get(tailId)!.value;
  steps.push(
    createStep(working, {
      phase: "delete",
      operation: "delete-tail",
      statusTitle: t("linkedListOperations.deleteTail.breakLink.statusTitle"),
      stepMessage:
        working.type === "circular"
          ? t("linkedListOperations.deleteTail.breakLink.stepMessage.circular", {
              tailValue,
            })
          : t("linkedListOperations.deleteTail.breakLink.stepMessage.default", {
              tailValue,
            }),
      stepExplanation:
        working.type === "circular"
          ? t("linkedListOperations.deleteTail.breakLink.stepExplanation.circular")
          : t("linkedListOperations.deleteTail.breakLink.stepExplanation.default"),
      codeKey: "break",
      pointers: [pointerAt("prev", prevId), pointerAt("tail", tailId)],
      nodeHighlights: { [prevId]: "active", [tailId]: "deleted" },
      connectionStates: { [penultimateNextKey]: "breaking" },
      nodePortOverrides: {
        [prevId]: { nextIsNull: working.type !== "circular" },
      },
    }),
  );

  if (working.type === "circular") {
    working.nodes.get(prevId)!.next = working.headId;
  } else {
    working.nodes.get(prevId)!.next = null;
  }
  working.nodes.delete(tailId);

  steps.push(
    createStep(working, {
      phase: "complete",
      operation: "delete-tail",
      statusTitle: t("linkedListOperations.deleteTail.complete.statusTitle"),
      stepMessage:
        working.type === "circular"
          ? t("linkedListOperations.deleteTail.complete.stepMessage.circular")
          : t("linkedListOperations.deleteTail.complete.stepMessage.default"),
      stepExplanation:
        working.type === "circular"
          ? t("linkedListOperations.deleteTail.complete.stepExplanation.circular")
          : t("linkedListOperations.deleteTail.complete.stepExplanation.default"),
      codeKey: "done",
      pointers: [pointerAt("tail", prevId)],
      nodeHighlights: { [prevId]: "found" },
      found: true,
    }),
  );

  return steps;
}

export function generateDeleteValueSteps(
  listType: LinkedListType,
  values: number[],
  target: number,
): LinkedListOperationStep[] {
  const t = getAlgorithmT();
  const list = buildListFromValues(values, listType);
  const steps: LinkedListOperationStep[] = [
    introStep(
      list,
      "delete-value",
      t("linkedListOperations.deleteValue.intro.statusDetail", { target }),
      t("linkedListOperations.deleteValue.intro.stepExplanation"),
      "start",
    ),
  ];

  if (!list.headId) {
    steps.push(
      createStep(list, {
        phase: "not-found",
        operation: "delete-value",
        statusTitle: t("linkedListOperations.deleteValue.empty.statusTitle"),
        stepMessage: t("linkedListOperations.deleteValue.empty.stepMessage", {
          target,
        }),
        stepExplanation: t("linkedListOperations.deleteValue.empty.stepExplanation"),
        codeKey: "empty",
      }),
    );
    return steps;
  }

  const working = cloneList(list);
  let prevId: string | null = null;
  let currId: string | null = working.headId;
  const traversalLimit = getTraversalLimit(working);

  for (let hop = 0; hop < traversalLimit && currId; hop += 1) {
    if (!working.nodes.has(currId)) {
      break;
    }

    const node = working.nodes.get(currId)!;
    const isMatch = node.value === target;

    steps.push(
      createStep(working, {
        phase: isMatch ? "delete" : "traverse",
        operation: "delete-value",
        statusTitle: isMatch
          ? t("linkedListOperations.deleteValue.match.statusTitle")
          : t("linkedListOperations.deleteValue.scanning.statusTitle"),
        stepMessage: isMatch
          ? t("linkedListOperations.deleteValue.match.stepMessage", { target })
          : t("linkedListOperations.deleteValue.scanning.stepMessage", {
              value: node.value,
              target,
            }),
        stepExplanation: isMatch
          ? t("linkedListOperations.deleteValue.match.stepExplanation")
          : t("linkedListOperations.deleteValue.scanning.stepExplanation"),
        codeKey: isMatch ? "match" : "scan",
        pointers: [
          ...(prevId && listType !== "doubly" ? [pointerAt("prev", prevId)] : []),
          pointerAt("curr", currId),
        ],
        nodeHighlights: { [currId]: isMatch ? "deleted" : "active" },
        connectionStates:
          prevId && isMatch
            ? {
                [connectionKey(prevId, currId, "next")]: "breaking",
              }
            : node.next
              ? { [connectionKey(currId, node.next, "next")]: "traversing" }
              : {},
      }),
    );

    if (isMatch) {
      const nextId = node.next;
      const deletingCircularSingle =
        working.type === "circular" && isCircularSingleNode(working);

      if (prevId) {
        working.nodes.get(prevId)!.next = nextId;
        if (nextId && working.type === "doubly") {
          working.nodes.get(nextId)!.prev = prevId;
        }
      } else if (deletingCircularSingle) {
        working.headId = null;
      } else {
        working.headId = nextId;
        if (nextId && working.type === "doubly") {
          working.nodes.get(nextId)!.prev = null;
        }
      }

      working.nodes.delete(currId);

      if (working.type === "circular" && working.headId) {
        relinkCircularTailToHead(working);
      }

      steps.push(
        createStep(working, {
          phase: "complete",
          operation: "delete-value",
          statusTitle: t("linkedListOperations.deleteValue.complete.statusTitle"),
          stepMessage: t("linkedListOperations.deleteValue.complete.stepMessage"),
          stepExplanation: t("linkedListOperations.deleteValue.complete.stepExplanation"),
          codeKey: deletingCircularSingle
            ? "only"
            : prevId || working.type === "circular"
              ? "splice"
              : "spliceHead",
          pointers: working.headId ? [pointerAt("head", working.headId)] : [],
          found: true,
        }),
      );
      return steps;
    }

    prevId = currId;
    currId = node.next;
    if (list.type === "circular" && currId === working.headId) {
      break;
    }
  }

  steps.push(
    createStep(working, {
      phase: "not-found",
      operation: "delete-value",
      statusTitle: t("linkedListOperations.deleteValue.notFound.statusTitle"),
      stepMessage: t("linkedListOperations.deleteValue.notFound.stepMessage"),
      stepExplanation: t("linkedListOperations.deleteValue.notFound.stepExplanation"),
      codeKey: "notFound",
    }),
  );
  return steps;
}

export function generateSearchSteps(
  listType: LinkedListType,
  values: number[],
  target: number,
): LinkedListOperationStep[] {
  const t = getAlgorithmT();
  const list = buildListFromValues(values, listType);
  const steps: LinkedListOperationStep[] = [
    introStep(
      list,
      "search",
      t("linkedListOperations.search.intro.statusDetail", { target }),
      t("linkedListOperations.search.intro.stepExplanation"),
      "start",
    ),
  ];

  let currId = list.headId;
  let index = 0;
  const traversalLimit = getTraversalLimit(list);

  for (let hop = 0; hop < traversalLimit && currId; hop += 1) {
    if (!list.nodes.has(currId)) {
      break;
    }

    const node = list.nodes.get(currId)!;
    const isMatch = node.value === target;

    steps.push(
      createStep(list, {
        phase: isMatch ? "complete" : "compare",
        operation: "search",
        statusTitle: isMatch
          ? t("linkedListOperations.search.found.statusTitle")
          : t("linkedListOperations.search.compare.statusTitle", { index }),
        stepMessage: isMatch
          ? t("linkedListOperations.search.found.stepMessage", { index })
          : t("linkedListOperations.search.compare.stepMessage", {
              value: node.value,
              target,
            }),
        stepExplanation: isMatch
          ? t("linkedListOperations.search.found.stepExplanation")
          : t("linkedListOperations.search.compare.stepExplanation"),
        codeKey: isMatch ? "found" : "compare",
        pointers: [pointerAt("curr", currId)],
        nodeHighlights: { [currId]: isMatch ? "found" : "active" },
        connectionStates:
          node.next && !isMatch
            ? { [connectionKey(currId, node.next, "next")]: "traversing" }
            : {},
        found: isMatch,
      }),
    );

    if (isMatch) return steps;

    currId = node.next;
    index += 1;
    if (list.type === "circular" && currId === list.headId) break;
  }

  steps.push(
    createStep(list, {
      phase: "not-found",
      operation: "search",
      statusTitle: t("linkedListOperations.search.notFound.statusTitle"),
      stepMessage: t("linkedListOperations.search.notFound.stepMessage"),
      stepExplanation: t("linkedListOperations.search.notFound.stepExplanation"),
      codeKey: "notFound",
    }),
  );
  return steps;
}

export function generateReverseSteps(
  listType: LinkedListType,
  values: number[],
): LinkedListOperationStep[] {
  const list = buildListFromValues(values, listType);
  const displayOrder = getOrderedNodeIds(list);

  const t = getAlgorithmT();

  if (!list.headId || displayOrder.length <= 1) {
    return [
      introStep(
        list,
        "reverse",
        t("linkedListOperations.reverse.intro.statusDetail.trivial"),
        t("linkedListOperations.reverse.intro.stepExplanation.trivial"),
        "start",
      ),
      createStep(list, {
        phase: "complete",
        operation: "reverse",
        statusTitle: t("linkedListOperations.reverse.trivialComplete.statusTitle"),
        stepMessage: t("linkedListOperations.reverse.trivialComplete.stepMessage"),
        stepExplanation: t("linkedListOperations.reverse.trivialComplete.stepExplanation"),
        codeKey: "done",
        found: true,
      }),
    ];
  }

  const steps: LinkedListOperationStep[] = [
    introStep(
      list,
      "reverse",
      t("linkedListOperations.reverse.intro.statusDetail.default"),
      t("linkedListOperations.reverse.intro.stepExplanation.default"),
      "start",
    ),
  ];

  const working = cloneList(list);
  // In a circular list, what comes before the head is the tail.
  let prevId = working.type === "circular" ? getTailId(working) : null;
  let currId = working.headId;
  const traversalLimit = getTraversalLimit(working);

  for (let hop = 0; hop < traversalLimit && currId; hop += 1) {
    if (!working.nodes.has(currId)) {
      break;
    }

    const node = working.nodes.get(currId)!;
    const nextId = node.next;
    const forwardKey = nextId ? connectionKey(currId, nextId, "next") : "";
    const reversedKey = prevId ? connectionKey(currId, prevId, "next") : "";

    steps.push(
      createStep(working, {
        phase: "relink",
        operation: "reverse",
        displayOrder,
        statusTitle: t("linkedListOperations.reverse.saveNext.statusTitle", {
          value: node.value,
        }),
        stepMessage: t("linkedListOperations.reverse.saveNext.stepMessage", {
          value: node.value,
        }),
        stepExplanation: t("linkedListOperations.reverse.saveNext.stepExplanation"),
        codeKey: "save",
        pointers: [
          ...(prevId ? [pointerAt("prev", prevId)] : []),
          pointerAt("curr", currId),
          ...(nextId ? [pointerAt("temp", nextId)] : []),
        ],
        nodeHighlights: {
          [currId]: "active",
          ...(prevId ? { [prevId]: "accessed" } : {}),
        },
        connectionStates: {
          ...(forwardKey ? { [forwardKey]: "traversing" } : {}),
        },
      }),
    );

    node.next = prevId;
    if (working.type === "doubly") {
      node.prev = nextId;
      if (nextId) {
        working.nodes.get(nextId)!.prev = currId;
      }
    }

    steps.push(
      createStep(working, {
        phase: "relink",
        operation: "reverse",
        displayOrder,
        statusTitle: t("linkedListOperations.reverse.relink.statusTitle", {
          value: node.value,
        }),
        stepMessage: t("linkedListOperations.reverse.relink.stepMessage", {
          value: node.value,
        }),
        stepExplanation: t("linkedListOperations.reverse.relink.stepExplanation"),
        codeKey: "flip",
        pointers: [
          ...(prevId ? [pointerAt("prev", prevId)] : []),
          pointerAt("curr", currId),
          ...(nextId ? [pointerAt("temp", nextId)] : []),
        ],
        nodeHighlights: {
          [currId]: "inserted",
          ...(prevId ? { [prevId]: "accessed" } : {}),
        },
        connectionStates: {
          ...(reversedKey ? { [reversedKey]: "relinking" } : {}),
        },
      }),
    );

    prevId = currId;
    currId = nextId;

    if (list.type === "circular" && currId === list.headId) {
      break;
    }
  }

  working.headId = prevId;

  steps.push(
    createStep(working, {
      phase: "complete",
      operation: "reverse",
      displayOrder: [...displayOrder].reverse(),
      statusTitle: t("linkedListOperations.reverse.complete.statusTitle"),
      stepMessage:
        working.type === "circular"
          ? t("linkedListOperations.reverse.complete.stepMessage.circular")
          : t("linkedListOperations.reverse.complete.stepMessage.default"),
      stepExplanation:
        working.type === "circular"
          ? t("linkedListOperations.reverse.complete.stepExplanation.circular")
          : t("linkedListOperations.reverse.complete.stepExplanation.default"),
      codeKey: "done",
      pointers: working.headId ? [pointerAt("head", working.headId)] : [],
      nodeHighlights: working.headId ? { [working.headId]: "found" } : {},
      found: true,
    }),
  );

  return steps;
}

export function buildLinkedListDisplayState(
  listType: LinkedListType,
  values: number[],
): Pick<
  LinkedListOperationStep,
  "listType" | "nodes" | "connections" | "pointers"
> {
  const list = buildListFromValues(values, listType);
  return {
    listType,
    nodes: buildNodes(list),
    connections: buildConnections(list),
    pointers: list.headId ? [{ id: "head", nodeId: list.headId }] : [],
  };
}

export function generateLinkedListOperationSteps(
  listType: LinkedListType,
  operation: LinkedListOperationId,
  values: number[],
  params: LinkedListOperationParams,
): LinkedListOperationStep[] {
  switch (operation) {
    case "insert-at-head":
      return generateInsertAtHeadSteps(listType, values, params.value);
    case "insert-at-tail":
      return generateInsertAtTailSteps(listType, values, params.value);
    case "insert-at-index":
      return generateInsertAtIndexSteps(
        listType,
        values,
        params.index,
        params.value,
      );
    case "delete-head":
      return generateDeleteHeadSteps(listType, values);
    case "delete-tail":
      return generateDeleteTailSteps(listType, values);
    case "delete-value":
      return generateDeleteValueSteps(listType, values, params.searchTarget);
    case "search":
      return generateSearchSteps(listType, values, params.searchTarget);
    case "reverse":
      return generateReverseSteps(listType, values);
    default:
      return [];
  }
}

export function operationNeedsIndexInput(operation: LinkedListOperationId): boolean {
  return operation === "insert-at-index";
}

export function operationNeedsValueInput(operation: LinkedListOperationId): boolean {
  return (
    operation === "insert-at-head" ||
    operation === "insert-at-tail" ||
    operation === "insert-at-index"
  );
}

export function operationNeedsSearchTarget(operation: LinkedListOperationId): boolean {
  return operation === "search" || operation === "delete-value";
}

export function getDefaultOperationIndex(valuesLength: number): number {
  return Math.floor(valuesLength / 2);
}
