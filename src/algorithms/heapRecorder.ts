import type { PieceState } from "../constants/visualizerTokens";
import type {
  HeapCell,
  HeapStep,
  TreeEdgeTone,
  TreeFrame,
  TreeSceneSize,
  TreeSlot,
} from "../types/tree";
import { heapSlots, parentIndex } from "../utils/heap";
import { minTreeHeight } from "../utils/randomTree";
import { describeStep, type TreeStepText } from "./treeRecorder";

/** What stands out in a step, by index of the array. */
interface HeapHighlight {
  tones?: Record<number, PieceState>;
  /** Tone of the edge that joins an index to its parent. */
  edges?: Record<number, TreeEdgeTone>;
  /** Index the algorithm is at. */
  focus?: number;
}

/**
 * Records what a lesson about heaps shows at each step: one array, drawn as a row of
 * cells and as a tree. Each value keeps its id wherever it goes, so it can be followed.
 */
export class HeapRecorder {
  readonly steps: HeapStep[] = [];
  readonly items: { id: string; value: number }[];
  /** How many elements belong to the heap. The ones after them are already sorted. */
  size: number;
  comparisons = 0;
  swaps = 0;
  /** While a heap is being built: from this index on, every node is the top of one. */
  settledFrom = Infinity;
  private readonly slots: TreeSlot[];

  /** `capacity` is the room to keep, when the array is going to grow. */
  constructor(values: readonly number[], capacity = values.length) {
    this.items = values.map((value, index) => ({ id: `item-${index}`, value }));
    this.size = values.length;
    this.slots = heapSlots(capacity);
  }

  get values(): number[] {
    return this.items.map((item) => item.value);
  }

  valueAt(index: number): number {
    return this.items[index]!.value;
  }

  append(value: number): number {
    const index = this.items.push({ id: `item-${this.items.length}`, value }) - 1;
    this.size = this.items.length;
    return index;
  }

  swap(index: number, other: number): void {
    const { items } = this;
    [items[index], items[other]] = [items[other]!, items[index]!];
    this.swaps += 1;
  }

  /** Takes the top out, and puts the last element in its place. */
  replaceTopWithLast(): void {
    const last = this.items.pop()!;
    if (this.items.length > 0) {
      this.items[0] = last;
    }
    this.size = this.items.length;
  }

  push(text: TreeStepText, highlight: HeapHighlight = {}): void {
    this.steps.push({
      frame: this.frame(highlight),
      cells: this.cells(highlight),
      nodeCount: this.size,
      height: minTreeHeight(this.size),
      comparisons: this.comparisons,
      swaps: this.swaps,
      rotations: 0,
      ...describeStep(text),
    });
  }

  sceneSize(): TreeSceneSize {
    return {
      columns: Math.max(this.slots.length, 1),
      levels: Math.max(minTreeHeight(this.slots.length), 1),
    };
  }

  cells({ tones = {} }: HeapHighlight = {}): HeapCell[] {
    return this.items.map((item, index) => ({ ...item, tone: this.toneOf(index, tones) }));
  }

  frame({ tones = {}, edges = {}, focus }: HeapHighlight = {}): TreeFrame {
    const nodes = this.items.map((item, index) => ({
      ...item,
      ...this.slots[index]!,
      tone: this.toneOf(index, tones),
      isFaded: false,
      isToken: false,
    }));

    return {
      // Always in the same order, so the page never moves the elements around.
      nodes: nodes.sort((a, b) => (a.id < b.id ? -1 : 1)),
      edges: this.items.slice(1, Math.max(this.size, 1)).map((_, offset) => {
        const index = offset + 1;
        const parent = parentIndex(index);
        return {
          id: `place-${index}`,
          parentId: `place-${parent}`,
          from: this.slots[parent]!,
          to: this.slots[index]!,
          tone: edges[index] ?? (parent >= this.settledFrom ? "done" : "idle"),
          isFaded: false,
        };
      }),
      places: this.items.map((_, index) => ({ label: String(index), ...this.slots[index]! })),
      focusId: focus === undefined ? null : this.items[focus]!.id,
    };
  }

  private toneOf(index: number, tones: Record<number, PieceState>): PieceState {
    return tones[index] ?? (index >= this.size ? "done" : "idle");
  }
}
