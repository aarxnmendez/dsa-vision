import type { TraversalOrder } from "../types/tree";
import { buildBundle, type CodeBundle, type CodeLine, type CodeSource } from "./codeBundle";
import { NODE_TYPE } from "./searchTreeCode";

/** The three depth-first orders share every line; only the place of the visit changes. */
function depthFirst(
  name: string,
  spanishName: string,
  order: readonly ("left" | "visit" | "right")[],
): CodeSource {
  const body = (lines: Record<"left" | "visit" | "right", string>): CodeLine[] =>
    order.map((part) => [lines[part], part]);

  return {
    python: [
      ...NODE_TYPE.python,
      [`def ${name}(node, visit):  # O(n)`, "start"],
      "    if node is None:",
      "        return",
      ...body({
        left: `    ${name}(node.left, visit)`,
        visit: "    visit(node.value)",
        right: `    ${name}(node.right, visit)`,
      }),
    ],
    javascript: [
      [`function ${name}(node, visit) { // O(n)`, "start"],
      "  if (node === null) return;",
      ...body({
        left: `  ${name}(node.left, visit);`,
        visit: "  visit(node.value);",
        right: `  ${name}(node.right, visit);`,
      }),
      "}",
    ],
    java: [
      ...NODE_TYPE.java,
      [`static void ${name}(Node node) { // O(n)`, "start"],
      "    if (node == null) return;",
      ...body({
        left: `    ${name}(node.left);`,
        visit: "    System.out.println(node.value);",
        right: `    ${name}(node.right);`,
      }),
      "}",
    ],
    c: [
      ...NODE_TYPE.c,
      [`void ${name}(Node *node) { // O(n)`, "start"],
      "    if (node == NULL) return;",
      ...body({
        left: `    ${name}(node->left);`,
        visit: '    printf("%d\\n", node->value);',
        right: `    ${name}(node->right);`,
      }),
      "}",
    ],
    pseudocode: {
      es: [
        [`${spanishName}(node)  // O(n)`, "start"],
        "    SI node == null",
        "        DEVOLVER",
        ...body({
          left: `    ${spanishName}(node.left)`,
          visit: "    visitar node",
          right: `    ${spanishName}(node.right)`,
        }),
      ],
      en: [
        [`${name.toUpperCase()}(node)  // O(n)`, "start"],
        "    IF node == null",
        "        RETURN",
        ...body({
          left: `    ${name.toUpperCase()}(node.left)`,
          visit: "    visit node",
          right: `    ${name.toUpperCase()}(node.right)`,
        }),
      ],
    },
  };
}

const levelOrder: CodeSource = {
  python: [
    "from collections import deque",
    "",
    ...NODE_TYPE.python,
    "def level_order(root, visit):  # O(n)",
    ["    queue = deque([root])", "start"],
    "    while queue:",
    ["        node = queue.popleft()", "visit"],
    "        visit(node.value)",
    "        if node.left is not None:",
    ["            queue.append(node.left)", "left"],
    "        if node.right is not None:",
    ["            queue.append(node.right)", "right"],
  ],
  javascript: [
    "function levelOrder(root, visit) { // O(n)",
    ["  const queue = [root];", "start"],
    "  // Moving an index is O(1); queue.shift() would be O(n)",
    "  for (let front = 0; front < queue.length; front++) {",
    ["    const node = queue[front];", "visit"],
    "    visit(node.value);",
    ["    if (node.left !== null) queue.push(node.left);", "left"],
    ["    if (node.right !== null) queue.push(node.right);", "right"],
    "  }",
    "}",
  ],
  java: [
    ...NODE_TYPE.java,
    "static void levelOrder(Node root) { // O(n)",
    "    Queue<Node> queue = new ArrayDeque<>();",
    ["    queue.add(root);", "start"],
    "    while (!queue.isEmpty()) {",
    ["        Node node = queue.remove();", "visit"],
    "        System.out.println(node.value);",
    ["        if (node.left != null) queue.add(node.left);", "left"],
    ["        if (node.right != null) queue.add(node.right);", "right"],
    "    }",
    "}",
  ],
  c: [
    ...NODE_TYPE.c,
    "// n: number of nodes, so all of them fit in the queue. O(n)",
    "void levelOrder(Node *root, int n) {",
    "    Node **queue = malloc(n * sizeof *queue);",
    "    int front = 0, rear = 0;",
    ["    queue[rear++] = root;", "start"],
    "    while (front < rear) {",
    ["        Node *node = queue[front++];", "visit"],
    '        printf("%d\\n", node->value);',
    ["        if (node->left != NULL) queue[rear++] = node->left;", "left"],
    ["        if (node->right != NULL) queue[rear++] = node->right;", "right"],
    "    }",
    "    free(queue);",
    "}",
  ],
  pseudocode: {
    es: [
      "POR_NIVELES(root)  // O(n)",
      ["    cola = [root]", "start"],
      "    MIENTRAS la cola tenga nodos",
      ["        node = sacar el primero de la cola", "visit"],
      "        visitar node",
      "        SI node.left ≠ null",
      ["            añadir node.left a la cola", "left"],
      "        SI node.right ≠ null",
      ["            añadir node.right a la cola", "right"],
    ],
    en: [
      "LEVEL_ORDER(root)  // O(n)",
      ["    queue = [root]", "start"],
      "    WHILE the queue has nodes",
      ["        node = take the first of the queue", "visit"],
      "        visit node",
      "        IF node.left ≠ null",
      ["            add node.left to the queue", "left"],
      "        IF node.right ≠ null",
      ["            add node.right to the queue", "right"],
    ],
  },
};

export const treeTraversalCode: Record<TraversalOrder, CodeBundle> = {
  inorder: buildBundle(depthFirst("inorder", "INORDEN", ["left", "visit", "right"])),
  preorder: buildBundle(depthFirst("preorder", "PREORDEN", ["visit", "left", "right"])),
  postorder: buildBundle(depthFirst("postorder", "POSTORDEN", ["left", "right", "visit"])),
  level: buildBundle(levelOrder),
};
