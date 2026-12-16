import type { StackOperationId } from "../types/stackStructure";
import { buildBundle, type CodeBundle } from "./codeBundle";

export const stackCode: Record<StackOperationId, CodeBundle> = {
  push: buildBundle({
    python: [
      ["def push(stack, value):  # O(1)", "start"],
      "    if len(stack) == CAPACITY:",
      ['        raise OverflowError("stack is full")', "overflow"],
      ["    stack.append(value)  # new top", "write"],
    ],
    javascript: [
      ["function push(stack, value) { // O(1)", "start"],
      "  if (stack.length === CAPACITY) {",
      ['    throw new Error("stack overflow");', "overflow"],
      "  }",
      ["  stack.push(value); // new top", "write"],
      "}",
    ],
    java: [
      ["static void push(List<Integer> stack, int value) { // O(1)", "start"],
      "    if (stack.size() == CAPACITY) {",
      ['        throw new IllegalStateException("stack overflow");', "overflow"],
      "    }",
      ["    stack.add(value); // new top", "write"],
      "}",
    ],
    c: [
      "typedef struct { int items[CAPACITY]; int size; } Stack;",
      "",
      ["bool push(Stack *stack, int value) {  // O(1)", "start"],
      "    if (stack->size == CAPACITY) {",
      ["        return false;  // stack overflow", "overflow"],
      "    }",
      ["    stack->items[stack->size++] = value;  // new top", "write"],
      "    return true;",
      "}",
    ],
    pseudocode: {
      es: [
        ["APILAR(P, valor)  // O(1)", "start"],
        "    SI P está llena",
        ['        ERROR "la pila está llena"', "overflow"],
        ["    poner valor en la cima de P", "write"],
      ],
      en: [
        ["PUSH(S, value)  // O(1)", "start"],
        "    IF S is full",
        ['        ERROR "the stack is full"', "overflow"],
        ["    put value on the top of S", "write"],
      ],
    },
  }),
  pop: buildBundle({
    python: [
      ["def pop(stack):  # O(1)", "start"],
      "    if not stack:",
      ['        raise IndexError("stack is empty")', "underflow"],
      ["    return stack.pop()  # remove the top", "remove"],
    ],
    javascript: [
      ["function pop(stack) { // O(1)", "start"],
      "  if (stack.length === 0) {",
      ['    throw new Error("stack underflow");', "underflow"],
      "  }",
      ["  return stack.pop(); // remove the top", "remove"],
      "}",
    ],
    java: [
      ["static int pop(List<Integer> stack) { // O(1)", "start"],
      "    if (stack.isEmpty()) {",
      ['        throw new IllegalStateException("stack underflow");', "underflow"],
      "    }",
      ["    return stack.remove(stack.size() - 1); // remove the top", "remove"],
      "}",
    ],
    c: [
      "typedef struct { int items[CAPACITY]; int size; } Stack;",
      "",
      ["bool pop(Stack *stack, int *value) {  // O(1)", "start"],
      "    if (stack->size == 0) {",
      ["        return false;  // stack underflow", "underflow"],
      "    }",
      ["    *value = stack->items[--stack->size];  // remove the top", "remove"],
      "    return true;",
      "}",
    ],
    pseudocode: {
      es: [
        ["DESAPILAR(P)  // O(1)", "start"],
        "    SI P está vacía",
        ['        ERROR "la pila está vacía"', "underflow"],
        ["    valor ← quitar la cima de P", "remove"],
        "    DEVOLVER valor",
      ],
      en: [
        ["POP(S)  // O(1)", "start"],
        "    IF S is empty",
        ['        ERROR "the stack is empty"', "underflow"],
        ["    value ← remove the top of S", "remove"],
        "    RETURN value",
      ],
    },
  }),
  peek: buildBundle({
    python: [
      ["def peek(stack):  # O(1)", "start"],
      "    if not stack:",
      ['        raise IndexError("stack is empty")', "underflow"],
      ["    return stack[-1]  # the top stays", "read"],
    ],
    javascript: [
      ["function peek(stack) { // O(1)", "start"],
      "  if (stack.length === 0) {",
      ['    throw new Error("stack underflow");', "underflow"],
      "  }",
      ["  return stack[stack.length - 1]; // the top stays", "read"],
      "}",
    ],
    java: [
      ["static int peek(List<Integer> stack) { // O(1)", "start"],
      "    if (stack.isEmpty()) {",
      ['        throw new IllegalStateException("stack underflow");', "underflow"],
      "    }",
      ["    return stack.get(stack.size() - 1); // the top stays", "read"],
      "}",
    ],
    c: [
      "typedef struct { int items[CAPACITY]; int size; } Stack;",
      "",
      ["bool peek(const Stack *stack, int *value) {  // O(1)", "start"],
      "    if (stack->size == 0) {",
      ["        return false;  // stack underflow", "underflow"],
      "    }",
      ["    *value = stack->items[stack->size - 1];  // the top stays", "read"],
      "    return true;",
      "}",
    ],
    pseudocode: {
      es: [
        ["CONSULTAR_CIMA(P)  // O(1)", "start"],
        "    SI P está vacía",
        ['        ERROR "la pila está vacía"', "underflow"],
        ["    DEVOLVER la cima de P  // no se quita", "read"],
      ],
      en: [
        ["PEEK(S)  // O(1)", "start"],
        "    IF S is empty",
        ['        ERROR "the stack is empty"', "underflow"],
        ["    RETURN the top of S  // it stays", "read"],
      ],
    },
  }),
  clear: buildBundle({
    python: [
      ["def clear(stack):", "start"],
      ["    stack.clear()  # O(n): drops every reference", "clear"],
    ],
    javascript: [
      ["function clear(stack) {", "start"],
      ["  stack.length = 0; // O(n): drops every reference", "clear"],
      "}",
    ],
    java: [
      ["static void clear(List<Integer> stack) {", "start"],
      ["    stack.clear(); // O(n): drops every reference", "clear"],
      "}",
    ],
    c: [
      "typedef struct { int items[CAPACITY]; int size; } Stack;",
      "",
      ["void clear(Stack *stack) {", "start"],
      ["    stack->size = 0;  // O(1): plain ints need no cleanup", "clear"],
      "}",
    ],
    pseudocode: {
      es: [
        ["VACIAR(P)  // O(n)", "start"],
        ["    quitar todos los elementos de P", "clear"],
      ],
      en: [
        ["CLEAR(S)  // O(n)", "start"],
        ["    remove every element from S", "clear"],
      ],
    },
  }),
};
