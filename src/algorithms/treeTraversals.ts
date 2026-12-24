import { getAlgorithmT } from "../i18n/index";
import type { GraphStructureItem } from "../types/graph";
import type { TraversalOrder, TreeLessonSteps, TraversalStep } from "../types/tree";
import { buildSearchTree, type BinaryTree } from "../utils/binaryTree";
import type { StepText } from "./stepText";
import { TreeRecorder } from "./treeRecorder";

type AlgorithmT = ReturnType<typeof getAlgorithmT>;
type DepthFirstOrder = Exclude<TraversalOrder, "level">;

/** Records a traversal: its call stack or queue, and the values visited so far. */
class TraversalRecorder extends TreeRecorder<Pick<TraversalStep, "structure" | "output">> {
  readonly output: string[] = [];
  /** Nodes with an open call, or waiting in the queue. */
  readonly waiting: string[] = [];
  private readonly visited = new Set<string>();
  private readonly isStack: boolean;

  constructor(tree: BinaryTree, isStack: boolean) {
    super(tree);
    this.isStack = isStack;
  }

  /** The node is visited: it gets its number in the order. */
  visit(id: string): void {
    this.visited.add(id);
    this.output.push(String(this.tree.node(id).value));
    this.badges.set(id, { text: String(this.output.length), isAlert: false });
  }

  /** `activeId` is the node in play; `activeItem`, the one that stands out in the list. */
  pushStep(text: StepText, activeId: string | null, activeItem = activeId): void {
    this.tones.clear();
    this.waiting.forEach((id) => this.tones.set(id, "queued"));
    this.visited.forEach((id) => this.tones.set(id, "done"));
    if (activeId !== null) {
      this.tones.set(activeId, "current");
    }
    this.focusId = activeId;
    const items = this.waiting.map(
      (id): GraphStructureItem => ({
        label: String(this.tree.node(id).value),
        tone: id === activeItem ? "active" : "default",
      }),
    );
    this.push(text, {
      output: [...this.output],
      // A queue reads from the front; a stack, from the top, which is the last one in.
      structure: this.isStack ? items.reverse() : items,
    });
  }
}

function recordDepthFirst(
  recorder: TraversalRecorder,
  order: DepthFirstOrder,
  t: AlgorithmT,
): void {
  const { tree } = recorder;
  recorder.pushStep(
    {
      title: t(`traversals.${order}.name`),
      detail: t(`traversals.${order}.rule`),
      explanation: t(`traversals.${order}.intro`),
      codeKey: "start",
    },
    null,
  );

  const visit = (id: string) => {
    const node = tree.node(id).value;
    recorder.visit(id);
    recorder.pushStep(
      {
        title: t("traversals.visit.title", { node }),
        detail: t("traversals.visit.detail", { position: recorder.output.length }),
        explanation: t(`traversals.${order}.visit`, { node }),
        codeKey: "visit",
      },
      id,
    );
  };

  const walk = (id: string) => {
    const { value: node, left, right } = tree.node(id);
    const link = tree.linkOf(id);
    const callKey = link?.side ?? "start";
    const parent = link ? tree.node(link.parentId).value : "";
    // What has to end before the node is visited, which is why its call waits.
    const goesFirst =
      order === "preorder" ? null : order === "inorder" ? left : (left ?? right);

    recorder.waiting.push(id);
    recorder.edgeTones.set(id, "current");
    recorder.pushStep(
      {
        title: t("traversals.call.title", { node }),
        detail: t(`traversals.call.detail.${link?.side ?? "root"}`, { parent }),
        explanation:
          order === "preorder"
            ? t("traversals.preorder.call", { node })
            : t(`traversals.${order}.${goesFirst === null ? "callReady" : "call"}`, { node }),
        codeKey: callKey,
      },
      id,
    );

    if (order === "preorder") {
      visit(id);
    }
    if (left !== null) {
      walk(left);
    }
    if (order === "inorder") {
      visit(id);
    }
    if (right !== null) {
      walk(right);
    }
    if (order === "postorder") {
      visit(id);
    }

    recorder.waiting.pop();
    recorder.edgeTones.set(id, "done");
    recorder.pushStep(
      {
        title: t("traversals.return.title", { node }),
        detail: link
          ? t("traversals.return.detail.parent", { parent })
          : t("traversals.return.detail.root"),
        explanation: t("traversals.return.explanation", { node }),
        codeKey: callKey,
      },
      link?.parentId ?? null,
    );
  };
  walk(tree.rootId!);
}

function recordLevelOrder(recorder: TraversalRecorder, t: AlgorithmT): void {
  const { tree } = recorder;
  const queue = recorder.waiting;
  queue.push(tree.rootId!);
  recorder.pushStep(
    {
      title: t("traversals.level.name"),
      detail: t("traversals.level.enqueueRoot", { root: tree.node(tree.rootId!).value }),
      explanation: t("traversals.level.intro"),
      codeKey: "start",
    },
    null,
    tree.rootId,
  );

  while (queue.length > 0) {
    const id = queue.shift()!;
    const { value: node, left, right } = tree.node(id);
    recorder.visit(id);
    recorder.pushStep(
      {
        title: t("traversals.visit.title", { node }),
        detail: t("traversals.level.dequeue", { node, level: recorder.levelOf(id) + 1 }),
        explanation: t("traversals.level.visit", { node }),
        codeKey: "visit",
      },
      id,
    );
    for (const [side, childId] of [
      ["left", left],
      ["right", right],
    ] as const) {
      if (childId === null) {
        continue;
      }
      queue.push(childId);
      recorder.edgeTones.set(childId, "current");
      const child = tree.node(childId).value;
      recorder.pushStep(
        {
          title: t("traversals.level.enqueue.title", { child }),
          detail: t(`traversals.level.enqueue.${side}`, { node }),
          explanation: t("traversals.level.enqueue.explanation", { child }),
          codeKey: side,
        },
        id,
        childId,
      );
      recorder.edgeTones.set(childId, "done");
    }
  }
}

/** Steps of a traversal of the search tree made by inserting `values` in order. */
export function generateTraversalSteps(
  order: TraversalOrder,
  values: readonly number[],
): TreeLessonSteps<TraversalStep> {
  const t = getAlgorithmT();
  const tree = buildSearchTree(values);
  const recorder = new TraversalRecorder(tree, order !== "level");

  if (order === "level") {
    recordLevelOrder(recorder, t);
  } else {
    recordDepthFirst(recorder, order, t);
  }
  recorder.pushStep(
    {
      title: t("traversals.done.title"),
      detail: recorder.output.join(", "),
      explanation: t(`traversals.${order}.done`),
      codeKey: "start",
      isComplete: true,
    },
    null,
  );

  return { steps: recorder.steps, size: recorder.sceneSize(), result: tree.toValues() };
}
