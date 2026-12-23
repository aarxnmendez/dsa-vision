import { getAlgorithmT } from "../i18n/index";
import type { SearchTreeOperationId, TreeFrame, TreeLessonSteps } from "../types/tree";
import {
  balanceOf,
  buildAvlTree,
  heightsOf,
  insertBalanced,
  rebalanceFrom,
  type AvlHeights,
} from "../utils/avlTree";
import type { BinaryTree, TreeLink } from "../utils/binaryTree";
import { shuffled } from "../utils/randomTree";
import {
  recordDelete,
  recordInsert,
  recordSearch,
  suggestDeletion,
  suggestInsertion,
  suggestSearch,
} from "./searchTreeOperations";
import { TreeRecorder } from "./treeRecorder";

type AlgorithmT = ReturnType<typeof getAlgorithmT>;

/** Balance factor with its sign: "+2", "0", "−1". */
function signed(balance: number): string {
  return balance > 0 ? `+${balance}` : balance < 0 ? `−${-balance}` : "0";
}

/** Shows the balance factor of a node beside it, in red when it is out of range. */
function showBalance(recorder: TreeRecorder, id: string): void {
  const balance = balanceOf(heightsOf(recorder.tree, id));
  recorder.badges.set(id, { text: signed(balance), isAlert: Math.abs(balance) > 1 });
}

/** Lights the way from a node up to the root, which is what is left to check. */
function lightWayUp(recorder: TreeRecorder, id: string): void {
  for (let current: string | null = id; current !== null; ) {
    recorder.edgeTones.set(current, "current");
    current = recorder.tree.linkOf(current)?.parentId ?? null;
  }
}

/** Narrates the way back up from the place where the tree changed. */
function recordRebalance(recorder: TreeRecorder, link: TreeLink, t: AlgorithmT): void {
  const { tree } = recorder;
  const valueOf = (id: string) => tree.node(id).value;
  const figures = (id: string, heights: AvlHeights) => ({
    node: valueOf(id),
    balance: signed(balanceOf(heights)),
    left: heights.left,
    right: heights.right,
  });
  const arriveAt = (id: string) => {
    recorder.clearTones();
    lightWayUp(recorder, id);
    recorder.focusId = id;
    showBalance(recorder, id);
  };

  rebalanceFrom(tree, link, {
    onBalanced: (id, heights) => {
      arriveAt(id);
      recorder.tones.set(id, "current");
      recorder.push({
        title: t("avl.balanced.title", figures(id, heights)),
        detail: t("avl.balanced.detail", figures(id, heights)),
        explanation: t("avl.balanced.explanation"),
        codeKey: "balanced",
      });
    },
    onImbalance: ({ id, heavySide, childId, isDouble }, heights) => {
      arriveAt(id);
      recorder.tones.set(id, "pivot");
      recorder.tones.set(childId, "compare");
      recorder.edgeTones.set(childId, "pivot");
      const child = valueOf(childId);
      const kind = isDouble ? "inner" : "outer";
      recorder.push({
        title: t("avl.unbalanced.title", figures(id, heights)),
        detail: t("avl.unbalanced.detail", figures(id, heights)),
        explanation: t(`avl.unbalanced.${heavySide}.${kind}`, { node: valueOf(id), child }),
        codeKey: heavySide === "left" ? "leftHeavy" : "rightHeavy",
      });
    },
    onRotation: ({ id, side, risingId, middleId, isFirstOfTwo }) => {
      recorder.rotations += 1;
      recorder.clearTones();
      lightWayUp(recorder, risingId);
      showBalance(recorder, id);
      showBalance(recorder, risingId);
      const parentId = tree.linkOf(risingId)?.parentId;
      if (isFirstOfTwo && parentId) {
        // The node above is still out of balance: the second rotation is for it.
        showBalance(recorder, parentId);
        recorder.tones.set(parentId, "pivot");
        recorder.edgeTones.set(risingId, "pivot");
      }
      recorder.tones.set(risingId, isFirstOfTwo ? "compare" : "done");
      recorder.tones.set(id, isFirstOfTwo ? "queued" : "done");
      recorder.edgeTones.set(id, "done");
      if (middleId !== null) {
        recorder.edgeTones.set(middleId, "done");
      }
      recorder.focusId = risingId;
      const names = {
        node: valueOf(id),
        child: valueOf(risingId),
        middle: middleId === null ? "" : valueOf(middleId),
      };
      recorder.push({
        title: t(`avl.rotate.${side}.title`, names),
        detail: t(`avl.rotate.${side}.detail`, names),
        explanation: isFirstOfTwo
          ? t("avl.rotate.first", names)
          : middleId === null
            ? t("avl.rotate.explanation")
            : t("avl.rotate.middle", names),
        codeKey: `${isFirstOfTwo ? "first" : "rotate"}${side === "left" ? "Left" : "Right"}`,
      });
    },
  });
}

function createAvlRecorder(tree: BinaryTree, value?: number): TreeRecorder {
  const recorder = new TreeRecorder(tree, value);
  tree.levelOrder().forEach((id) => showBalance(recorder, id));
  return recorder;
}

/** The tree at rest, with its balance factors. */
export function idleAvlFrame(tree: BinaryTree, value?: number): TreeFrame {
  return createAvlRecorder(tree, value).frame();
}

/** Steps of an operation on the AVL tree made by inserting `values` in order. */
export function generateAvlTreeSteps(
  operation: SearchTreeOperationId,
  values: readonly number[],
  value: number,
): TreeLessonSteps {
  const t = getAlgorithmT();
  const tree = buildAvlTree(values);
  const recorder = createAvlRecorder(tree, value);

  const close = (operationKey: "insert" | "delete") => {
    recorder.clearTones();
    recorder.push({
      title: t("avl.done.title"),
      detail: t("avl.done.detail", { count: recorder.rotations }),
      explanation: t(`avl.done.${operationKey}`),
      codeKey: operationKey === "insert" ? "rebalance" : "done",
      isComplete: true,
    });
  };

  if (operation === "insert") {
    const newId = recordInsert(recorder, value, t, false);
    if (newId !== null) {
      recordRebalance(recorder, tree.linkOf(newId), t);
      close("insert");
    }
  } else if (operation === "delete") {
    const link = recordDelete(recorder, value, t, false);
    if (link !== undefined) {
      recordRebalance(recorder, link, t);
      close("delete");
    }
  } else {
    recordSearch(recorder, value, t);
  }

  return { steps: recorder.steps, size: recorder.sceneSize(), result: tree.toValues() };
}

/** A value that makes the tree rotate, if there is one. */
export function suggestAvlValue(operation: SearchTreeOperationId, tree: BinaryTree): number {
  const values = tree.toValues();
  if (operation === "insert") {
    const candidates = shuffled(Array.from({ length: 99 }, (_, index) => index + 1));
    return (
      candidates.find((value) => insertBalanced(buildAvlTree(values), value)) ??
      suggestInsertion(tree)
    );
  }
  if (operation === "delete") {
    return (
      shuffled(values).find(
        (value) => generateAvlTreeSteps("delete", values, value).steps.at(-1)!.rotations > 0,
      ) ?? suggestDeletion(tree)
    );
  }
  return suggestSearch(tree);
}
