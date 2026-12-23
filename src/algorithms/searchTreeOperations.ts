import { getAlgorithmT } from "../i18n/index";
import type { SearchTreeOperationId, TreeLessonSteps } from "../types/tree";
import {
  buildSearchTree,
  type BinaryTree,
  type TreeLink,
  type TreeSide,
} from "../utils/binaryTree";
import { TreeRecorder } from "./treeRecorder";

type AlgorithmT = ReturnType<typeof getAlgorithmT>;

export const SEARCH_TREE_MUTATIONS: readonly SearchTreeOperationId[] = ["insert", "delete"];

/**
 * Goes down from the root to a value, or to the gap where it would be. Each step compares
 * one node and sets aside the side that cannot hold the value.
 */
function walkDown(
  recorder: TreeRecorder,
  value: number,
  t: AlgorithmT,
  tokenId?: string,
): { link: TreeLink; id: string | null } {
  const { tree } = recorder;
  let link: TreeLink = null;
  let id = tree.rootId;

  while (id !== null) {
    const node = tree.node(id);
    recorder.focusId = id;
    recorder.comparisons += 1;
    if (node.value === value) {
      recorder.compareToken(value, id, null, tokenId);
      break;
    }

    const side: TreeSide = value < node.value ? "left" : "right";
    const discarded = side === "left" ? node.right : node.left;
    recorder.compareToken(value, id, side, tokenId);
    recorder.tones.set(id, "current");
    recorder.fadeSubtree(discarded);
    recorder.push({
      title: t(`searchTree.compare.${side}.title`, { value, node: node.value }),
      detail: t(`searchTree.compare.${side}.${discarded === null ? "detail" : "detailDiscards"}`, {
        node: node.value,
      }),
      explanation: t(`searchTree.compare.${side}.explanation`, { value, node: node.value }),
      codeKey: side === "left" ? "goLeft" : "goRight",
    });
    recorder.tones.delete(id);

    link = { parentId: id, side };
    id = node[side];
    if (id !== null) {
      recorder.edgeTones.set(id, "current");
    }
  }

  return { link, id };
}

/** The value is not in the tree: shows the gap where it should be. */
function pushNotFound(
  recorder: TreeRecorder,
  value: number,
  link: TreeLink,
  t: AlgorithmT,
  detailKey: "search" | "delete",
): void {
  recorder.dropTokenInGap(value, link);
  recorder.focusId = link?.parentId ?? null;
  recorder.push({
    title: t("searchTree.notFound.title", { value }),
    detail: t(`searchTree.notFound.detail.${detailKey}`, { value }),
    explanation: t("searchTree.notFound.explanation", { value }),
    codeKey: "notFound",
    isError: true,
  });
}

export function recordSearch(recorder: TreeRecorder, target: number, t: AlgorithmT): void {
  const { tree } = recorder;
  recorder.push({
    title: t("searchTree.search.intro.title", { value: target }),
    detail: t("searchTree.search.intro.detail", { root: tree.node(tree.rootId!).value }),
    explanation: t("searchTree.search.intro.explanation"),
    codeKey: "start",
  });

  const { link, id } = walkDown(recorder, target, t);
  if (id === null) {
    pushNotFound(recorder, target, link, t, "search");
    return;
  }
  recorder.tones.set(id, "done");
  recorder.push({
    title: t("searchTree.search.found.title", { value: target }),
    detail: t("searchTree.search.found.detail", {
      count: recorder.comparisons,
      total: tree.size,
    }),
    explanation: t("searchTree.search.found.explanation"),
    codeKey: "found",
    isComplete: true,
  });
}

/** The new node shows up in the gap where the search ended, still loose. */
function pushNewLeaf(
  recorder: TreeRecorder,
  value: number,
  link: TreeLink,
  newId: string,
  t: AlgorithmT,
): void {
  const { tree } = recorder;
  recorder.dropTokenInGap(value, link, newId);
  recorder.focusId = link?.parentId ?? null;
  recorder.push({
    title: t("searchTree.insert.create.title"),
    detail: link
      ? t(`searchTree.insert.create.detail.${link.side}`, {
          value,
          parent: tree.node(link.parentId).value,
        })
      : t("searchTree.insert.create.detail.root", { value }),
    explanation: t("searchTree.insert.create.explanation"),
    codeKey: "create",
  });
  recorder.clearEmpty();
  recorder.token = null;
  recorder.placeNew(newId);
  tree.attach(link, newId);
}

/**
 * Inserts a value and returns its node, or null if it was already there. `isLast` closes
 * the lesson with it; a tree that balances itself still has to go back up.
 */
export function recordInsert(
  recorder: TreeRecorder,
  value: number,
  t: AlgorithmT,
  isLast = true,
): string | null {
  const { tree } = recorder;
  recorder.push({
    title: t("searchTree.insert.intro.title", { value }),
    detail: t("searchTree.insert.intro.detail", { value }),
    explanation: t("searchTree.insert.intro.explanation"),
    codeKey: "start",
  });

  const newId = tree.create(value);
  if (recorder.badges.size > 0) {
    // In a tree that shows balance factors, a leaf has a 0.
    recorder.badges.set(newId, { text: "0", isAlert: false });
  }
  const { link, id } = walkDown(recorder, value, t, newId);
  if (id !== null) {
    pushDuplicate(recorder, value, id, t);
    return null;
  }

  pushNewLeaf(recorder, value, link, newId, t);
  recorder.clearTones();
  recorder.tones.set(newId, "done");
  recorder.edgeTones.set(newId, "done");
  recorder.focusId = newId;
  recorder.push({
    title: t("searchTree.insert.done.title", { value }),
    detail: link
      ? t(`searchTree.insert.done.detail.${link.side}`, {
          value,
          parent: tree.node(link.parentId).value,
        })
      : t("searchTree.insert.done.detail.root", { value }),
    explanation: t("searchTree.insert.done.explanation"),
    codeKey: link ? (link.side === "left" ? "goLeft" : "goRight") : "create",
    isComplete: isLast,
  });
  return newId;
}

function pushDuplicate(
  recorder: TreeRecorder,
  value: number,
  id: string,
  t: AlgorithmT,
): void {
  recorder.token = null;
  recorder.tones.set(id, "done");
  recorder.push({
    title: t("searchTree.insert.duplicate.title", { value }),
    detail: t("searchTree.insert.duplicate.detail"),
    explanation: t("searchTree.insert.duplicate.explanation"),
    codeKey: "done",
    isComplete: true,
  });
}

/** Takes a node that was found out of the tree. Returns the link where it changed. */
function removeNode(
  recorder: TreeRecorder,
  id: string,
  t: AlgorithmT,
  isLast: boolean,
): TreeLink {
  const { tree } = recorder;
  const { value, left, right } = tree.node(id);
  recorder.token = null;
  recorder.focusId = id;
  recorder.tones.set(id, "pivot");

  if (left === null || right === null) {
    const childId = left ?? right;
    const kind = childId === null ? "leaf" : "oneChild";
    const child = childId === null ? "" : tree.node(childId).value;
    if (childId === null) {
      recorder.edgeTones.set(id, "pivot");
    } else {
      recorder.tones.set(childId, "queued");
    }
    recorder.push({
      title: t("searchTree.delete.found.title", { value }),
      detail: t(`searchTree.delete.found.${kind}.detail`, { child }),
      explanation: t(`searchTree.delete.found.${kind}.explanation`),
      codeKey: left === null ? "noLeftCheck" : "noRightCheck",
    });

    const link = tree.linkOf(id);
    tree.attach(link, childId);
    recorder.clearTones();
    if (childId !== null) {
      recorder.tones.set(childId, "done");
      recorder.edgeTones.set(childId, "done");
    }
    recorder.focusId = childId ?? link?.parentId ?? null;
    recorder.push({
      title: t("searchTree.delete.done.title", { value }),
      detail: t(`searchTree.delete.done.${tree.rootId === null ? "lastNode" : kind}`, {
        child,
        value,
      }),
      explanation: t("searchTree.delete.done.explanation"),
      codeKey: left === null ? "noLeft" : "noRight",
      isComplete: isLast,
    });
    return link;
  }

  recorder.push({
    title: t("searchTree.delete.found.title", { value }),
    detail: t("searchTree.delete.found.twoChildren.detail"),
    explanation: t("searchTree.delete.found.twoChildren.explanation"),
    codeKey: "twoChildren",
  });

  // The successor: once to the right, and then to the left while possible.
  recorder.fadeSubtree(left);
  let successorId = right;
  for (let isFirst = true; ; isFirst = false) {
    const node = tree.node(successorId);
    recorder.focusId = successorId;
    recorder.edgeTones.set(successorId, "current");
    if (node.left === null) {
      break;
    }
    recorder.tones.set(successorId, "current");
    recorder.push({
      title: t("searchTree.delete.successor.walk.title", { node: node.value }),
      detail: t("searchTree.delete.successor.walk.detail", { node: node.value }),
      explanation: t("searchTree.delete.successor.walk.explanation", { value }),
      codeKey: isFirst ? "successor" : "successorLeft",
    });
    recorder.tones.delete(successorId);
    recorder.fadeSubtree(node.right);
    successorId = node.left;
  }
  const successor = tree.node(successorId);
  recorder.tones.set(successorId, "queued");
  recorder.push({
    title: t("searchTree.delete.successor.found.title", { successor: successor.value }),
    detail: t("searchTree.delete.successor.found.detail", { successor: successor.value }),
    explanation: t("searchTree.delete.successor.found.explanation", {
      successor: successor.value,
      value,
    }),
    codeKey: successorId === right ? "successor" : "successorLeft",
  });

  tree.node(id).value = successor.value;
  recorder.tones.set(id, "done");
  recorder.focusId = id;
  recorder.push({
    title: t("searchTree.delete.copy.title", { successor: successor.value, value }),
    detail: t("searchTree.delete.copy.detail", { successor: successor.value }),
    explanation: t("searchTree.delete.copy.explanation", {
      successor: successor.value,
      value,
    }),
    codeKey: "copy",
  });

  const childId = successor.right;
  const child = childId === null ? "" : tree.node(childId).value;
  recorder.tones.set(successorId, "pivot");
  recorder.focusId = successorId;
  if (childId === null) {
    recorder.edgeTones.set(successorId, "pivot");
  } else {
    recorder.tones.set(childId, "queued");
  }
  recorder.push({
    title: t("searchTree.delete.removeSuccessor.title", { successor: successor.value }),
    detail: t(`searchTree.delete.removeSuccessor.${childId === null ? "leaf" : "oneChild"}`, {
      child,
    }),
    explanation: t("searchTree.delete.removeSuccessor.explanation"),
    codeKey: "removeSuccessor",
  });

  const link = tree.linkOf(successorId);
  tree.attach(link, childId);
  recorder.clearTones();
  recorder.tones.set(id, "done");
  recorder.focusId = id;
  recorder.push({
    title: t("searchTree.delete.done.title", { value }),
    detail: t("searchTree.delete.done.twoChildren", { successor: successor.value, value }),
    explanation: t("searchTree.delete.done.explanation"),
    codeKey: "done",
    isComplete: isLast,
  });
  return link;
}

/**
 * Deletes a value and returns the link where the tree changed, or undefined if the value was
 * not there. `isLast` closes the lesson with it, as when inserting.
 */
export function recordDelete(
  recorder: TreeRecorder,
  target: number,
  t: AlgorithmT,
  isLast = true,
): TreeLink | undefined {
  recorder.push({
    title: t("searchTree.delete.intro.title", { value: target }),
    detail: t("searchTree.delete.intro.detail", { value: target }),
    explanation: t("searchTree.delete.intro.explanation"),
    codeKey: "start",
  });

  const { link, id } = walkDown(recorder, target, t);
  if (id === null) {
    pushNotFound(recorder, target, link, t, "delete");
    return undefined;
  }
  return removeNode(recorder, id, t, isLast);
}

function recordEnd(recorder: TreeRecorder, end: "min" | "max", t: AlgorithmT): void {
  const { tree } = recorder;
  const side: TreeSide = end === "min" ? "left" : "right";
  recorder.push({
    title: t(`searchTree.${end}.intro.title`),
    detail: t(`searchTree.${end}.intro.detail`),
    explanation: t(`searchTree.${end}.intro.explanation`),
    codeKey: "start",
  });

  let id = tree.rootId!;
  for (let next = tree.node(id)[side]; next !== null; next = tree.node(id)[side]) {
    const node = tree.node(id);
    recorder.focusId = id;
    recorder.tones.set(id, "current");
    recorder.fadeSubtree(side === "left" ? node.right : node.left);
    recorder.push({
      title: t(`searchTree.${end}.walk.title`, { node: node.value }),
      detail: t(`searchTree.${end}.walk.detail`, { node: node.value }),
      explanation: t(`searchTree.${end}.walk.explanation`),
      codeKey: "walk",
    });
    recorder.tones.delete(id);
    recorder.edgeTones.set(next, "current");
    id = next;
  }

  recorder.focusId = id;
  recorder.tones.set(id, "done");
  recorder.push({
    title: t(`searchTree.${end}.found.title`, { node: tree.node(id).value }),
    detail: t(`searchTree.${end}.found.detail`, { node: tree.node(id).value }),
    explanation: t(`searchTree.${end}.found.explanation`),
    codeKey: "found",
    isComplete: true,
  });
}

/** Steps of an operation on the search tree made by inserting `values` in order. */
export function generateSearchTreeSteps(
  operation: SearchTreeOperationId,
  values: readonly number[],
  value: number,
): TreeLessonSteps {
  const t = getAlgorithmT();
  const tree = buildSearchTree(values);
  const hasValue = operation !== "min" && operation !== "max";
  const recorder = new TreeRecorder(tree, hasValue ? value : undefined);

  if (operation === "search") {
    recordSearch(recorder, value, t);
  } else if (operation === "insert") {
    recordInsert(recorder, value, t);
  } else if (operation === "delete") {
    recordDelete(recorder, value, t);
  } else {
    recordEnd(recorder, operation, t);
  }

  return { steps: recorder.steps, size: recorder.sceneSize(), result: tree.toValues() };
}

/** The deepest value: its search walks a whole path. */
export function suggestSearch(tree: BinaryTree): number {
  const ids = tree.levelOrder();
  return tree.node(ids[ids.length - 1]!).value;
}

/** A value that is not in the tree yet. */
export function suggestInsertion(tree: BinaryTree): number {
  const values = new Set(tree.toValues());
  const isFree = (value: number) => !values.has(value);
  const free = Array.from({ length: 99 }, (_, index) => index + 1).filter(isFree);
  return free[Math.floor(Math.random() * free.length)]!;
}

/** Value to delete that shows the case with two children, away from the root if possible. */
export function suggestDeletion(tree: BinaryTree): number {
  const ids = tree.levelOrder();
  const withTwoChildren = ids.filter((id) => {
    const { left, right } = tree.node(id);
    return left !== null && right !== null;
  });
  return tree.node(withTwoChildren[1] ?? withTwoChildren[0] ?? ids[0]!).value;
}
