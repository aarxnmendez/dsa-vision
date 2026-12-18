import { buildBundle, type CodeBundle } from "./codeBundle";

export const sequentialSearchCode: CodeBundle = buildBundle({
  python: [
    "def linear_search(arr, target):",
    ["    for i in range(len(arr)):", "init"],
    ["        if arr[i] == target:", "compare"],
    ["            return i", "found"],
    ["    return -1", "notFound"],
  ],
  javascript: [
    "function linearSearch(arr, target) {",
    ["  for (let i = 0; i < arr.length; i++) {", "init"],
    ["    if (arr[i] === target) {", "compare"],
    ["      return i;", "found"],
    "    }",
    "  }",
    ["  return -1;", "notFound"],
    "}",
  ],
  java: [
    "static int linearSearch(int[] arr, int target) {",
    ["    for (int i = 0; i < arr.length; i++) {", "init"],
    ["        if (arr[i] == target) {", "compare"],
    ["            return i;", "found"],
    "        }",
    "    }",
    ["    return -1;", "notFound"],
    "}",
  ],
  c: [
    "int linearSearch(const int arr[], int n, int target) {",
    ["    for (int i = 0; i < n; i++) {", "init"],
    ["        if (arr[i] == target) {", "compare"],
    ["            return i;", "found"],
    "        }",
    "    }",
    ["    return -1;", "notFound"],
    "}",
  ],
  pseudocode: {
    es: [
      "BÚSQUEDA_LINEAL(A, objetivo)",
      ["    PARA i DESDE 0 HASTA longitud(A) - 1", "init"],
      ["        SI A[i] == objetivo", "compare"],
      ["            DEVOLVER i", "found"],
      ["    DEVOLVER -1  // no encontrado", "notFound"],
    ],
    en: [
      "LINEAR_SEARCH(A, target)",
      ["    FOR i FROM 0 TO length(A) - 1", "init"],
      ["        IF A[i] == target", "compare"],
      ["            RETURN i", "found"],
      ["    RETURN -1  // not found", "notFound"],
    ],
  },
});
