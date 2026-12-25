import {
  OPEN_CAPACITY,
  type OpenAddressingOperationId,
  type ProbingKind,
  type SlotContent,
} from "../types/hashing";
import { shuffled } from "./randomTree";

/** Slots between one probe and the next: always one, or a jump that depends on the key. */
export function strideOf(key: number, kind: ProbingKind): number {
  return kind === "linear" ? 1 : 1 + (key % (OPEN_CAPACITY - 1));
}

/** Slot of a probe, counting them from zero. */
export function probeIndex(key: number, probe: number, kind: ProbingKind): number {
  return (key + probe * strideOf(key, kind)) % OPEN_CAPACITY;
}

/** Slots a search for a key goes through, up to the one that settles it. */
export function probePath(
  slots: readonly SlotContent[],
  key: number,
  kind: ProbingKind,
): number[] {
  const path: number[] = [];
  for (let probe = 0; probe < slots.length; probe += 1) {
    const index = probeIndex(key, probe, kind);
    path.push(index);
    if (slots[index] === null || slots[index] === key) {
      break;
    }
  }
  return path;
}

export function emptySlots(): SlotContent[] {
  return Array.from({ length: OPEN_CAPACITY }, () => null);
}

/** Puts a key in the first slot of its path that holds none, unless it is there already. */
export function insertKey(slots: SlotContent[], key: number, kind: ProbingKind): void {
  const path = probePath(slots, key, kind);
  if (slots[path.at(-1)!] !== key) {
    const free = path.find((index) => typeof slots[index] !== "number");
    if (free !== undefined) {
      slots[free] = key;
    }
  }
}

export function buildSlots(keys: readonly number[], kind: ProbingKind): SlotContent[] {
  const slots = emptySlots();
  keys.forEach((key) => insertKey(slots, key, kind));
  return slots;
}

/** The keys of a table, in the order of its slots. */
export function keysOf(slots: readonly SlotContent[]): number[] {
  return slots.filter((slot) => typeof slot === "number");
}

/** Keys that are only found by going past a slot, which is why it cannot just be emptied. */
export function keysThrough(
  slots: readonly SlotContent[],
  index: number,
  kind: ProbingKind,
): number[] {
  return keysOf(slots).filter(
    (key) => key !== slots[index] && probePath(slots, key, kind).includes(index),
  );
}

const KEY_POOL = Array.from({ length: 90 }, (_, index) => index + 10);
const ATTEMPTS = 200;

/** Keys that crowd a little, so probing has something to do. */
export function createOpenKeys(size: number, kind: ProbingKind): number[] {
  let keys: number[] = [];
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    keys = shuffled(KEY_POOL).slice(0, size);
    const slots = buildSlots(keys, kind);
    const longest = Math.max(...keys.map((key) => probePath(slots, key, kind).length));
    if (size < 3 || (longest >= 2 && longest <= 3)) {
      break;
    }
  }
  return keys;
}

/**
 * A key that makes the operation worth watching: one that takes three probes or, to be
 * deleted, one that others have to go past.
 */
export function suggestOpenKey(
  operation: OpenAddressingOperationId,
  slots: readonly SlotContent[],
  kind: ProbingKind,
): number {
  const probes = (key: number) => probePath(slots, key, kind).length;
  const keys = shuffled(keysOf(slots));
  const passesMark = (key: number) =>
    probePath(slots, key, kind).some((index) => slots[index] === "deleted");
  if (operation === "insert") {
    const free = shuffled(KEY_POOL).filter((key) => !slots.includes(key));
    return (
      free.find((key) => passesMark(key) && probes(key) <= 4) ??
      free.find((key) => probes(key) === 3) ??
      free.find((key) => probes(key) === 2) ??
      free[0]!
    );
  }
  if (operation === "delete") {
    const blocking = keys.find((key) => keysThrough(slots, slots.indexOf(key), kind).length > 0);
    return blocking ?? keys[0]!;
  }
  return keys.find(passesMark) ?? keys.sort((a, b) => probes(b) - probes(a))[0]!;
}
