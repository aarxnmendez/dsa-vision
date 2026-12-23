import type { HeapKind, HeapOperationId } from "../types/tree";
import { buildBundle, type CodeBundle, type CodeSource } from "./codeBundle";

/** What changes in the code from a max-heap to a min-heap: names and comparisons. */
interface HeapWords {
  /** "a goes above b" and its opposite. */
  above: string;
  notAbove: string;
  snake: string;
  camel: string;
  es: string;
  en: string;
  /** Note beside the line that picks a child. */
  child: { code: string; es: string; en: string };
}

const WORDS: Record<HeapKind, HeapWords> = {
  max: {
    above: ">",
    notAbove: "<=",
    snake: "extract_max",
    camel: "extractMax",
    es: "EXTRAER_MÁX",
    en: "EXTRACT_MAX",
    child: { code: "the larger child", es: "el hijo mayor", en: "the larger child" },
  },
  min: {
    above: "<",
    notAbove: ">=",
    snake: "extract_min",
    camel: "extractMin",
    es: "EXTRAER_MÍN",
    en: "EXTRACT_MIN",
    child: { code: "the smaller child", es: "el hijo menor", en: "the smaller child" },
  },
};

/** The array and its size, which in C have to be kept together. */
const C_TYPE = ["typedef struct { int items[CAPACITY]; int size; } Heap;", ""];

const C_SWAP = [
  "void swap(int *a, int *b) {",
  "    int kept = *a;",
  "    *a = *b;",
  "    *b = kept;",
  "}",
  "",
];

function insertSource({ notAbove }: HeapWords): CodeSource {
  return {
    python: [
      "def insert(heap, value):  # O(log n)",
      ["    heap.append(value)", "append"],
      "    i = len(heap) - 1",
      ["    while i > 0:", "loop"],
      "        parent = (i - 1) // 2",
      [`        if heap[i] ${notAbove} heap[parent]:`, "compare"],
      ["            break", "stop"],
      ["        heap[i], heap[parent] = heap[parent], heap[i]", "swap"],
      "        i = parent",
    ],
    javascript: [
      "function insert(heap, value) { // O(log n)",
      ["  heap.push(value);", "append"],
      "  let i = heap.length - 1;",
      ["  while (i > 0) {", "loop"],
      "    const parent = Math.floor((i - 1) / 2);",
      [`    if (heap[i] ${notAbove} heap[parent]) {`, "compare"],
      ["      break;", "stop"],
      "    }",
      ["    [heap[i], heap[parent]] = [heap[parent], heap[i]];", "swap"],
      "    i = parent;",
      "  }",
      "}",
    ],
    java: [
      "static void insert(List<Integer> heap, int value) { // O(log n)",
      ["    heap.add(value);", "append"],
      "    int i = heap.size() - 1;",
      ["    while (i > 0) {", "loop"],
      "        int parent = (i - 1) / 2;",
      [`        if (heap.get(i) ${notAbove} heap.get(parent)) {`, "compare"],
      ["            break;", "stop"],
      "        }",
      ["        Collections.swap(heap, i, parent);", "swap"],
      "        i = parent;",
      "    }",
      "}",
    ],
    c: [
      ...C_TYPE,
      ...C_SWAP,
      "void insert(Heap *heap, int value) { // O(log n)",
      "    int *items = heap->items;",
      "    int i = heap->size++;",
      ["    items[i] = value;", "append"],
      ["    while (i > 0) {", "loop"],
      "        int parent = (i - 1) / 2;",
      [`        if (items[i] ${notAbove} items[parent]) {`, "compare"],
      ["            break;", "stop"],
      "        }",
      ["        swap(&items[i], &items[parent]);", "swap"],
      "        i = parent;",
      "    }",
      "}",
    ],
    pseudocode: {
      es: [
        "INSERTAR(heap, valor)  // O(log n)",
        ["    añadir valor al final de heap", "append"],
        "    i = último índice de heap",
        ["    MIENTRAS i > 0", "loop"],
        "        parent = parte entera de (i - 1) / 2",
        [`        SI heap[i] ${notAbove === "<=" ? "≤" : "≥"} heap[parent]`, "compare"],
        ["            DEVOLVER", "stop"],
        ["        intercambiar heap[i] y heap[parent]", "swap"],
        "        i = parent",
      ],
      en: [
        "INSERT(heap, value)  // O(log n)",
        ["    add value at the end of heap", "append"],
        "    i = last index of heap",
        ["    WHILE i > 0", "loop"],
        "        parent = (i - 1) / 2, rounded down",
        [`        IF heap[i] ${notAbove === "<=" ? "≤" : "≥"} heap[parent]`, "compare"],
        ["            RETURN", "stop"],
        ["        swap heap[i] and heap[parent]", "swap"],
        "        i = parent",
      ],
    },
  };
}

/** Takes a value down to its place. Used to extract the top and to build a heap. */
function siftDownSource({ above, child }: HeapWords): CodeSource {
  const notBelow = above === ">" ? ">=" : "<=";
  const sign = above === ">" ? "≥" : "≤";
  return {
    python: [
      "def sift_down(heap, i):  # O(log n)",
      "    while 2 * i + 1 < len(heap):",
      `        child = 2 * i + 1  # ${child.code}`,
      [`        if child + 1 < len(heap) and heap[child + 1] ${above} heap[child]:`, "child"],
      "            child += 1",
      `        if heap[i] ${notBelow} heap[child]:`,
      ["            break", "stop"],
      ["        heap[i], heap[child] = heap[child], heap[i]", "swap"],
      "        i = child",
    ],
    javascript: [
      "function siftDown(heap, i) { // O(log n)",
      "  while (2 * i + 1 < heap.length) {",
      `    let child = 2 * i + 1; // ${child.code}`,
      [`    if (child + 1 < heap.length && heap[child + 1] ${above} heap[child]) {`, "child"],
      "      child++;",
      "    }",
      `    if (heap[i] ${notBelow} heap[child]) {`,
      ["      break;", "stop"],
      "    }",
      ["    [heap[i], heap[child]] = [heap[child], heap[i]];", "swap"],
      "    i = child;",
      "  }",
      "}",
    ],
    java: [
      "static void siftDown(List<Integer> heap, int i) { // O(log n)",
      "    while (2 * i + 1 < heap.size()) {",
      `        int child = 2 * i + 1; // ${child.code}`,
      [
        `        if (child + 1 < heap.size() && heap.get(child + 1) ${above} heap.get(child)) {`,
        "child",
      ],
      "            child++;",
      "        }",
      `        if (heap.get(i) ${notBelow} heap.get(child)) {`,
      ["            break;", "stop"],
      "        }",
      ["        Collections.swap(heap, i, child);", "swap"],
      "        i = child;",
      "    }",
      "}",
    ],
    c: [
      ...C_SWAP,
      "void siftDown(Heap *heap, int i) { // O(log n)",
      "    int *items = heap->items;",
      "    while (2 * i + 1 < heap->size) {",
      `        int child = 2 * i + 1; // ${child.code}`,
      [
        `        if (child + 1 < heap->size && items[child + 1] ${above} items[child]) {`,
        "child",
      ],
      "            child++;",
      "        }",
      `        if (items[i] ${notBelow} items[child]) {`,
      ["            break;", "stop"],
      "        }",
      ["        swap(&items[i], &items[child]);", "swap"],
      "        i = child;",
      "    }",
      "}",
    ],
    pseudocode: {
      es: [
        "HUNDIR(heap, i)  // O(log n)",
        "    MIENTRAS i tenga algún hijo",
        [`        child = ${child.es} de i`, "child"],
        `        SI heap[i] ${sign} heap[child]`,
        ["            DEVOLVER", "stop"],
        ["        intercambiar heap[i] y heap[child]", "swap"],
        "        i = child",
      ],
      en: [
        "SIFT_DOWN(heap, i)  // O(log n)",
        "    WHILE i has a child",
        [`        child = ${child.en} of i`, "child"],
        `        IF heap[i] ${sign} heap[child]`,
        ["            RETURN", "stop"],
        ["        swap heap[i] and heap[child]", "swap"],
        "        i = child",
      ],
    },
  };
}

/** A function, followed by the one it calls; in C, that one has to go first. */
function withSiftDown(source: CodeSource, words: HeapWords): CodeSource {
  const siftDown = siftDownSource(words);
  return {
    python: [...source.python, "", ...siftDown.python],
    javascript: [...source.javascript, "", ...siftDown.javascript],
    java: [...source.java, "", ...siftDown.java],
    c: [...C_TYPE, ...siftDown.c, "", ...source.c],
    pseudocode: {
      es: [...source.pseudocode.es, "", ...siftDown.pseudocode.es],
      en: [...source.pseudocode.en, "", ...siftDown.pseudocode.en],
    },
  };
}

function extractSource({ snake, camel, es, en }: HeapWords): CodeSource {
  return {
    python: [
      `def ${snake}(heap):  # O(log n)`,
      ["    top = heap[0]", "read"],
      "    last = heap.pop()",
      "    if heap:",
      ["        heap[0] = last", "moveLast"],
      "        sift_down(heap, 0)",
      ["    return top", "done"],
    ],
    javascript: [
      `function ${camel}(heap) { // O(log n)`,
      ["  const top = heap[0];", "read"],
      "  const last = heap.pop();",
      "  if (heap.length > 0) {",
      ["    heap[0] = last;", "moveLast"],
      "    siftDown(heap, 0);",
      "  }",
      ["  return top;", "done"],
      "}",
    ],
    java: [
      `static int ${camel}(List<Integer> heap) { // O(log n)`,
      ["    int top = heap.get(0);", "read"],
      "    int last = heap.remove(heap.size() - 1);",
      "    if (!heap.isEmpty()) {",
      ["        heap.set(0, last);", "moveLast"],
      "        siftDown(heap, 0);",
      "    }",
      ["    return top;", "done"],
      "}",
    ],
    c: [
      `int ${camel}(Heap *heap) { // O(log n)`,
      ["    int top = heap->items[0];", "read"],
      ["    heap->items[0] = heap->items[--heap->size];", "moveLast"],
      "    siftDown(heap, 0);",
      ["    return top;", "done"],
      "}",
    ],
    pseudocode: {
      es: [
        `${es}(heap)  // O(log n)`,
        ["    top = heap[0]", "read"],
        ["    mover el último valor de heap al índice 0", "moveLast"],
        "    HUNDIR(heap, 0)",
        ["    DEVOLVER top", "done"],
      ],
      en: [
        `${en}(heap)  // O(log n)`,
        ["    top = heap[0]", "read"],
        ["    move the last value of heap to index 0", "moveLast"],
        "    SIFT_DOWN(heap, 0)",
        ["    RETURN top", "done"],
      ],
    },
  };
}

const buildSource: CodeSource = {
  python: [
    ["def build_heap(heap):  # O(n)", "start", "done"],
    ["    for i in reversed(range(len(heap) // 2)):", "loop"],
    "        sift_down(heap, i)",
  ],
  javascript: [
    ["function buildHeap(heap) { // O(n)", "start", "done"],
    ["  for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {", "loop"],
    "    siftDown(heap, i);",
    "  }",
    "}",
  ],
  java: [
    ["static void buildHeap(List<Integer> heap) { // O(n)", "start", "done"],
    ["    for (int i = heap.size() / 2 - 1; i >= 0; i--) {", "loop"],
    "        siftDown(heap, i);",
    "    }",
    "}",
  ],
  c: [
    ["void buildHeap(Heap *heap) { // O(n)", "start", "done"],
    ["    for (int i = heap->size / 2 - 1; i >= 0; i--) {", "loop"],
    "        siftDown(heap, i);",
    "    }",
    "}",
  ],
  pseudocode: {
    es: [
      ["CONSTRUIR(heap)  // O(n)", "start", "done"],
      ["    PARA i DESDE el último nodo con hijos HASTA 0", "loop"],
      "        HUNDIR(heap, i)",
    ],
    en: [
      ["BUILD(heap)  // O(n)", "start", "done"],
      ["    FOR i FROM the last node with children DOWN TO 0", "loop"],
      "        SIFT_DOWN(heap, i)",
    ],
  },
};

const peekSource: CodeSource = {
  python: ["def peek(heap):  # O(1)", ["    return heap[0]", "read"]],
  javascript: ["function peek(heap) { // O(1)", ["  return heap[0];", "read"], "}"],
  java: [
    "static int peek(List<Integer> heap) { // O(1)",
    ["    return heap.get(0);", "read"],
    "}",
  ],
  c: [
    ...C_TYPE,
    "int peek(const Heap *heap) { // O(1)",
    ["    return heap->items[0];", "read"],
    "}",
  ],
  pseudocode: {
    es: ["CONSULTAR_CIMA(heap)  // O(1)", ["    DEVOLVER heap[0]", "read"]],
    en: ["PEEK(heap)  // O(1)", ["    RETURN heap[0]", "read"]],
  },
};

function codeFor(words: HeapWords): Record<HeapOperationId, CodeBundle> {
  return {
    insert: buildBundle(insertSource(words)),
    extract: buildBundle(withSiftDown(extractSource(words), words)),
    peek: buildBundle(peekSource),
    build: buildBundle(withSiftDown(buildSource, words)),
  };
}

export const heapCode: Record<HeapKind, Record<HeapOperationId, CodeBundle>> = {
  max: codeFor(WORDS.max),
  min: codeFor(WORDS.min),
};
