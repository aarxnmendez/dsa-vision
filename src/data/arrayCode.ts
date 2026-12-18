import type { ArrayOperationId } from "../types/arrayStructure";
import { buildBundle, type CodeBundle } from "./codeBundle";

const insertAt: CodeBundle = buildBundle({
  python: [
    ["def insert_at(arr, index, value):  # O(n)", "start"],
    "    arr.append(None)  # one free slot at the end",
    "    for j in range(len(arr) - 1, index, -1):",
    ["        arr[j] = arr[j - 1]  # shift right", "shift"],
    ["    arr[index] = value", "write", "done"],
  ],
  javascript: [
    ["function insertAt(arr, index, value) { // O(n)", "start"],
    "  arr.push(null); // one free slot at the end",
    "  for (let j = arr.length - 1; j > index; j--) {",
    ["    arr[j] = arr[j - 1]; // shift right", "shift"],
    "  }",
    ["  arr[index] = value;", "write", "done"],
    "}",
  ],
  java: [
    "// O(n). Needs size < arr.length; returns the new size",
    ["static int insertAt(int[] arr, int size, int index, int value) {", "start"],
    "    for (int j = size; j > index; j--) {",
    ["        arr[j] = arr[j - 1]; // shift right", "shift"],
    "    }",
    ["    arr[index] = value;", "write"],
    ["    return size + 1;", "done"],
    "}",
  ],
  c: [
    "// O(n). Needs a free slot at arr[size]; returns the new size",
    ["int insertAt(int arr[], int size, int index, int value) {", "start"],
    "    for (int j = size; j > index; j--) {",
    ["        arr[j] = arr[j - 1];  // shift right", "shift"],
    "    }",
    ["    arr[index] = value;", "write"],
    ["    return size + 1;", "done"],
    "}",
  ],
  pseudocode: {
    es: [
      ["INSERTAR_EN(A, índice, valor)  // O(n)", "start"],
      "    añadir un hueco al final de A",
      "    j = longitud(A) - 1",
      "    MIENTRAS j > índice",
      ["        A[j] = A[j - 1]  // a la derecha", "shift"],
      "        j = j - 1",
      ["    A[índice] = valor", "write", "done"],
    ],
    en: [
      ["INSERT_AT(A, index, value)  // O(n)", "start"],
      "    add one free slot at the end of A",
      "    j = length(A) - 1",
      "    WHILE j > index",
      ["        A[j] = A[j - 1]  // to the right", "shift"],
      "        j = j - 1",
      ["    A[index] = value", "write", "done"],
    ],
  },
});

const deleteAt: CodeBundle = buildBundle({
  python: [
    ["def delete_at(arr, index):  # O(n)", "start"],
    "    for j in range(index, len(arr) - 1):",
    ["        arr[j] = arr[j + 1]  # shift left", "shift"],
    ["    arr.pop()", "remove"],
  ],
  javascript: [
    ["function deleteAt(arr, index) { // O(n)", "start"],
    "  for (let j = index; j < arr.length - 1; j++) {",
    ["    arr[j] = arr[j + 1]; // shift left", "shift"],
    "  }",
    ["  arr.pop();", "remove"],
    "}",
  ],
  java: [
    "// O(n). Returns the new size",
    ["static int deleteAt(int[] arr, int size, int index) {", "start"],
    "    for (int j = index; j < size - 1; j++) {",
    ["        arr[j] = arr[j + 1]; // shift left", "shift"],
    "    }",
    ["    return size - 1;", "remove"],
    "}",
  ],
  c: [
    "// O(n). Returns the new size",
    ["int deleteAt(int arr[], int size, int index) {", "start"],
    "    for (int j = index; j < size - 1; j++) {",
    ["        arr[j] = arr[j + 1];  // shift left", "shift"],
    "    }",
    ["    return size - 1;", "remove"],
    "}",
  ],
  pseudocode: {
    es: [
      ["ELIMINAR_EN(A, índice)  // O(n)", "start"],
      "    n = longitud(A)",
      "    PARA j DESDE índice HASTA n - 2",
      ["        A[j] = A[j + 1]  // a la izquierda", "shift"],
      ["    quitar el último hueco de A", "remove"],
    ],
    en: [
      ["DELETE_AT(A, index)  // O(n)", "start"],
      "    n = length(A)",
      "    FOR j FROM index TO n - 2",
      ["        A[j] = A[j + 1]  // to the left", "shift"],
      ["    remove the last slot of A", "remove"],
    ],
  },
});

export const arrayCode: Record<ArrayOperationId, CodeBundle> = {
  access: buildBundle({
    python: [
      ["def access(arr, index):  # O(1)", "start"],
      ["    return arr[index]", "read"],
    ],
    javascript: [
      ["function access(arr, index) { // O(1)", "start"],
      ["  return arr[index];", "read"],
      "}",
    ],
    java: [
      ["static int access(int[] arr, int index) { // O(1)", "start"],
      ["    return arr[index];", "read"],
      "}",
    ],
    c: [
      ["int access(const int arr[], int index) {  // O(1)", "start"],
      ["    return arr[index];  // same as *(arr + index)", "read"],
      "}",
    ],
    pseudocode: {
      es: [
        ["ACCEDER(A, índice)  // O(1)", "start"],
        ["    DEVOLVER A[índice]", "read"],
      ],
      en: [
        ["ACCESS(A, index)  // O(1)", "start"],
        ["    RETURN A[index]", "read"],
      ],
    },
  }),
  "linear-search": buildBundle({
    python: [
      ["def linear_search(arr, target):  # O(n)", "start"],
      "    for i in range(len(arr)):",
      ["        if arr[i] == target:", "compare"],
      ["            return i", "found"],
      ["    return -1", "notFound"],
    ],
    javascript: [
      ["function linearSearch(arr, target) { // O(n)", "start"],
      "  for (let i = 0; i < arr.length; i++) {",
      ["    if (arr[i] === target) {", "compare"],
      ["      return i;", "found"],
      "    }",
      "  }",
      ["  return -1;", "notFound"],
      "}",
    ],
    java: [
      ["static int linearSearch(int[] arr, int size, int target) { // O(n)", "start"],
      "    for (int i = 0; i < size; i++) {",
      ["        if (arr[i] == target) {", "compare"],
      ["            return i;", "found"],
      "        }",
      "    }",
      ["    return -1;", "notFound"],
      "}",
    ],
    c: [
      ["int linearSearch(const int arr[], int size, int target) {  // O(n)", "start"],
      "    for (int i = 0; i < size; i++) {",
      ["        if (arr[i] == target) {", "compare"],
      ["            return i;", "found"],
      "        }",
      "    }",
      ["    return -1;", "notFound"],
      "}",
    ],
    pseudocode: {
      es: [
        ["BÚSQUEDA_LINEAL(A, objetivo)  // O(n)", "start"],
        "    PARA i DESDE 0 HASTA longitud(A) - 1",
        ["        SI A[i] == objetivo", "compare"],
        ["            DEVOLVER i", "found"],
        ["    DEVOLVER -1  // no encontrado", "notFound"],
      ],
      en: [
        ["LINEAR_SEARCH(A, target)  // O(n)", "start"],
        "    FOR i FROM 0 TO length(A) - 1",
        ["        IF A[i] == target", "compare"],
        ["            RETURN i", "found"],
        ["    RETURN -1  // not found", "notFound"],
      ],
    },
  }),
  "insert-start": insertAt,
  "insert-middle": insertAt,
  "insert-end": buildBundle({
    python: [
      ["def insert_end(arr, value):  # O(1) amortized", "start"],
      ["    arr.append(value)", "write", "done"],
    ],
    javascript: [
      ["function insertEnd(arr, value) { // O(1) amortized", "start"],
      ["  arr.push(value);", "write", "done"],
      "}",
    ],
    java: [
      "// O(1). Needs size < arr.length; returns the new size",
      ["static int insertEnd(int[] arr, int size, int value) {", "start"],
      ["    arr[size] = value;", "write"],
      ["    return size + 1;", "done"],
      "}",
    ],
    c: [
      "// O(1). Needs a free slot at arr[size]; returns the new size",
      ["int insertEnd(int arr[], int size, int value) {", "start"],
      ["    arr[size] = value;", "write"],
      ["    return size + 1;", "done"],
      "}",
    ],
    pseudocode: {
      es: [
        ["INSERTAR_FINAL(A, valor)  // O(1) amortizado", "start"],
        ["    añadir valor al final de A", "write", "done"],
      ],
      en: [
        ["INSERT_END(A, value)  // O(1) amortized", "start"],
        ["    add value at the end of A", "write", "done"],
      ],
    },
  }),
  "delete-start": deleteAt,
  "delete-middle": deleteAt,
  "delete-end": buildBundle({
    python: [
      ["def delete_end(arr):  # O(1)", "start"],
      ["    arr.pop()", "remove"],
    ],
    javascript: [
      ["function deleteEnd(arr) { // O(1)", "start"],
      ["  arr.pop();", "remove"],
      "}",
    ],
    java: [
      ["static int deleteEnd(int[] arr, int size) { // O(1)", "start"],
      ["    return size - 1; // the slot is free to reuse", "remove"],
      "}",
    ],
    c: [
      ["int deleteEnd(int arr[], int size) {  // O(1)", "start"],
      "    (void)arr;",
      ["    return size - 1;  // the slot is free to reuse", "remove"],
      "}",
    ],
    pseudocode: {
      es: [
        ["ELIMINAR_FINAL(A)  // O(1)", "start"],
        ["    quitar el último elemento de A", "remove"],
      ],
      en: [
        ["DELETE_END(A)  // O(1)", "start"],
        ["    remove the last element of A", "remove"],
      ],
    },
  }),
};
