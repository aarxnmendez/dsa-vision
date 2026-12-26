import type { SetOperationId } from "../types/hashing";
import {
  buildBundle,
  joinSources,
  type CodeBundle,
  type CodeHeader,
  type CodeSource,
} from "./codeBundle";

/** C has no sets, so it needs one: a table with open addressing, larger than its values. */
const HEADER: CodeHeader = {
  c: [
    "#define CAPACITY 64",
    "typedef struct { int slots[CAPACITY]; bool used[CAPACITY]; } Set;",
    "",
    "int slotOf(const Set *set, int value) {",
    "    int index = abs(value) % CAPACITY;",
    "    while (set->used[index] && set->slots[index] != value) {",
    "        index = (index + 1) % CAPACITY;",
    "    }",
    "    return index;",
    "}",
    "bool contains(const Set *set, int value) { return set->used[slotOf(set, value)]; }",
    "void add(Set *set, int value) {",
    "    int index = slotOf(set, value);",
    "    set->slots[index] = value;",
    "    set->used[index] = true;",
    "}",
    "",
  ],
};

const UNIQUE: CodeSource = {
  python: [
    "def unique(values):  # O(n)",
    "    result = set()",
    "    for value in values:",
    ["        if value not in result:", "ask"],
    ["            result.add(value)", "add"],
    ["    return result", "done"],
  ],
  javascript: [
    "function unique(values) { // O(n)",
    "  const result = new Set();",
    "  for (const value of values) {",
    ["    if (!result.has(value)) {", "ask"],
    ["      result.add(value);", "add"],
    "    }",
    "  }",
    ["  return result;", "done"],
    "}",
  ],
  java: [
    "static Set<Integer> unique(List<Integer> values) { // O(n)",
    "    Set<Integer> result = new HashSet<>();",
    "    for (int value : values) {",
    ["        if (!result.contains(value)) {", "ask"],
    ["            result.add(value);", "add"],
    "        }",
    "    }",
    ["    return result;", "done"],
    "}",
  ],
  c: [
    "Set unique(const int values[], int n) { // O(n)",
    "    Set result = {0};",
    "    for (int i = 0; i < n; i++) {",
    ["        if (!contains(&result, values[i])) {", "ask"],
    ["            add(&result, values[i]);", "add"],
    "        }",
    "    }",
    ["    return result;", "done"],
    "}",
  ],
  pseudocode: {
    es: [
      "SIN-REPETIDOS(lista)  // O(n)",
      "    resultado = conjunto vacío",
      "    PARA CADA valor de lista",
      ["        SI valor no está en resultado", "ask"],
      ["            añadir valor a resultado", "add"],
      ["    DEVOLVER resultado", "done"],
    ],
    en: [
      "UNIQUE(list)  // O(n)",
      "    result = empty set",
      "    FOR EACH value of list",
      ["        IF value is not in result", "ask"],
      ["            add value to result", "add"],
      ["    RETURN result", "done"],
    ],
  },
};

const UNION: CodeSource = {
  python: [
    "def union(a, b):  # O(n + m)",
    ["    result = set(a)", "copy"],
    "    for value in b:",
    ["        if value not in result:", "ask"],
    ["            result.add(value)", "add"],
    ["    return result", "done"],
  ],
  javascript: [
    "function union(a, b) { // O(n + m)",
    ["  const result = new Set(a);", "copy"],
    "  for (const value of b) {",
    ["    if (!result.has(value)) {", "ask"],
    ["      result.add(value);", "add"],
    "    }",
    "  }",
    ["  return result;", "done"],
    "}",
  ],
  java: [
    "static Set<Integer> union(Set<Integer> a, Set<Integer> b) { // O(n + m)",
    ["    Set<Integer> result = new HashSet<>(a);", "copy"],
    "    for (int value : b) {",
    ["        if (!result.contains(value)) {", "ask"],
    ["            result.add(value);", "add"],
    "        }",
    "    }",
    ["    return result;", "done"],
    "}",
  ],
  c: [
    "Set unite(const Set *a, const Set *b) { // O(n + m)",
    ["    Set result = *a;", "copy"],
    "    for (int i = 0; i < CAPACITY; i++) {",
    "        if (!b->used[i]) continue;",
    ["        if (!contains(&result, b->slots[i])) {", "ask"],
    ["            add(&result, b->slots[i]);", "add"],
    "        }",
    "    }",
    ["    return result;", "done"],
    "}",
  ],
  pseudocode: {
    es: [
      "UNIÓN(A, B)  // O(n + m)",
      ["    resultado = copia de A", "copy"],
      "    PARA CADA valor de B",
      ["        SI valor no está en resultado", "ask"],
      ["            añadir valor a resultado", "add"],
      ["    DEVOLVER resultado", "done"],
    ],
    en: [
      "UNION(A, B)  // O(n + m)",
      ["    result = copy of A", "copy"],
      "    FOR EACH value of B",
      ["        IF value is not in result", "ask"],
      ["            add value to result", "add"],
      ["    RETURN result", "done"],
    ],
  },
};

/** The intersection and the difference only differ in the answer they are after. */
function filterByAnswer(
  name: "intersection" | "difference",
  titles: { es: string; en: string },
  keepsShared: boolean,
): CodeSource {
  const not = keepsShared ? "" : "!";
  return {
    python: [
      `def ${name}(a, b):  # O(n)`,
      "    result = set()",
      "    for value in a:",
      [`        if value ${keepsShared ? "in" : "not in"} b:`, "ask"],
      ["            result.add(value)", "add"],
      ["    return result", "done"],
    ],
    javascript: [
      `function ${name}(a, b) { // O(n)`,
      "  const result = new Set();",
      "  for (const value of a) {",
      [`    if (${not}b.has(value)) {`, "ask"],
      ["      result.add(value);", "add"],
      "    }",
      "  }",
      ["  return result;", "done"],
      "}",
    ],
    java: [
      `static Set<Integer> ${name}(Set<Integer> a, Set<Integer> b) { // O(n)`,
      "    Set<Integer> result = new HashSet<>();",
      "    for (int value : a) {",
      [`        if (${not}b.contains(value)) {`, "ask"],
      ["            result.add(value);", "add"],
      "        }",
      "    }",
      ["    return result;", "done"],
      "}",
    ],
    c: [
      `Set ${name}(const Set *a, const Set *b) { // O(n)`,
      "    Set result = {0};",
      "    for (int i = 0; i < CAPACITY; i++) {",
      "        if (!a->used[i]) continue;",
      [`        if (${not}contains(b, a->slots[i])) {`, "ask"],
      ["            add(&result, a->slots[i]);", "add"],
      "        }",
      "    }",
      ["    return result;", "done"],
      "}",
    ],
    pseudocode: {
      es: [
        `${titles.es}(A, B)  // O(n)`,
        "    resultado = conjunto vacío",
        "    PARA CADA valor de A",
        [`        SI valor ${keepsShared ? "está" : "no está"} en B`, "ask"],
        ["            añadir valor a resultado", "add"],
        ["    DEVOLVER resultado", "done"],
      ],
      en: [
        `${titles.en}(A, B)  // O(n)`,
        "    result = empty set",
        "    FOR EACH value of A",
        [`        IF value is ${keepsShared ? "in" : "not in"} B`, "ask"],
        ["            add value to result", "add"],
        ["    RETURN result", "done"],
      ],
    },
  };
}

export const setCode: Record<SetOperationId, CodeBundle> = {
  unique: buildBundle(joinSources([UNIQUE], HEADER)),
  union: buildBundle(joinSources([UNION], HEADER)),
  intersection: buildBundle(
    joinSources(
      [filterByAnswer("intersection", { es: "INTERSECCIÓN", en: "INTERSECTION" }, true)],
      HEADER,
    ),
  ),
  difference: buildBundle(
    joinSources([filterByAnswer("difference", { es: "DIFERENCIA", en: "DIFFERENCE" }, false)], HEADER),
  ),
};
