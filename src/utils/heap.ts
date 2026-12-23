import type { HeapKind, TreeSlot } from "../types/tree";
import { shuffled } from "./randomTree";

export const parentIndex = (index: number) => Math.floor((index - 1) / 2);
export const leftIndex = (index: number) => 2 * index + 1;
export const rightIndex = (index: number) => 2 * index + 2;

/** Whether a value has to be above another one. Equal values can stay as they are. */
export function goesAbove(kind: HeapKind, value: number, other: number): boolean {
  return kind === "max" ? value > other : value < other;
}

/** The child that has to go up if one does, or null if the index has none. */
export function topChild(
  kind: HeapKind,
  values: readonly number[],
  index: number,
  size = values.length,
): number | null {
  const [left, right] = [leftIndex(index), rightIndex(index)];
  if (left >= size) {
    return null;
  }
  return right < size && goesAbove(kind, values[right]!, values[left]!) ? right : left;
}

/** The array rearranged into a heap, from the last node with children up to the root. */
export function buildHeap(values: readonly number[], kind: HeapKind): number[] {
  const heap = [...values];
  for (let start = parentIndex(heap.length - 1); start >= 0; start -= 1) {
    let index = start;
    let child = topChild(kind, heap, index);
    while (child !== null && goesAbove(kind, heap[child]!, heap[index]!)) {
      [heap[index], heap[child]] = [heap[child]!, heap[index]!];
      index = child;
      child = topChild(kind, heap, index);
    }
  }
  return heap;
}

/** How many levels a value goes up when it is inserted in a heap. */
function countClimb(heap: readonly number[], kind: HeapKind, value: number): number {
  let climbed = 0;
  let index = heap.length;
  while (index > 0 && goesAbove(kind, value, heap[parentIndex(index)]!)) {
    index = parentIndex(index);
    climbed += 1;
  }
  return climbed;
}

/** A new value that goes up a couple of levels, if the heap has room for that. */
export function suggestHeapValue(heap: readonly number[], kind: HeapKind): number {
  const candidates = shuffled(
    Array.from({ length: 99 }, (_, index) => index + 1).filter(
      (value) => !heap.includes(value),
    ),
  );
  return (
    candidates.find((value) => countClimb(heap, kind, value) === 2) ??
    candidates.find((value) => countClimb(heap, kind, value) > 0) ??
    candidates[0]!
  );
}

/** Where each index of a heap goes in the drawing: a tree with no gaps. */
export function heapSlots(count: number): TreeSlot[] {
  const slots: TreeSlot[] = [];
  let column = 0;
  const place = (index: number, level: number) => {
    if (index < count) {
      place(leftIndex(index), level + 1);
      slots[index] = { column, level };
      column += 1;
      place(rightIndex(index), level + 1);
    }
  };
  place(0, 0);
  return slots;
}
