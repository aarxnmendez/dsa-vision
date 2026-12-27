interface CallPlace {
  column: number;
  level: number;
}

interface Branch {
  id: string;
  children: Branch[];
}

/** The leftmost and rightmost columns a branch takes at each of its levels. */
interface Outline {
  left: number[];
  right: number[];
}

/**
 * Where each call of a recursion goes: every one over the middle of the ones it makes, and
 * its branches as close as they can be without touching. `calls` lists each call after the
 * one that makes it, and the ones a call makes from left to right.
 */
export function placeCalls(
  calls: readonly { id: string; parentId: string | null }[],
): Map<string, CallPlace> {
  const branches = new Map<string, Branch>();
  let root: Branch | null = null;
  for (const { id, parentId } of calls) {
    const branch: Branch = { id, children: [] };
    branches.set(id, branch);
    if (parentId === null) {
      root = branch;
    } else {
      branches.get(parentId)?.children.push(branch);
    }
  }
  if (!root) {
    return new Map();
  }

  /** How far each call is from the one that makes it. */
  const offsets = new Map<string, number>();
  const outlineOf = ({ children }: Branch): Outline => {
    const merged: Outline = { left: [], right: [] };
    const positions = children.map((child) => {
      const own = outlineOf(child);
      const shared = Math.min(own.left.length, merged.right.length);
      const shift = Array.from(
        { length: shared },
        (_, level) => merged.right[level]! - own.left[level]! + 1,
      ).reduce((most, needed) => Math.max(most, needed), shared === 0 ? 0 : -Infinity);
      own.left.forEach((column, level) => {
        merged.left[level] ??= column + shift;
        merged.right[level] = own.right[level]! + shift;
      });
      return shift;
    });
    const middle = ((positions[0] ?? 0) + (positions.at(-1) ?? 0)) / 2;
    children.forEach((child, index) => offsets.set(child.id, positions[index]! - middle));
    return {
      left: [0, ...merged.left.map((column) => column - middle)],
      right: [0, ...merged.right.map((column) => column - middle)],
    };
  };

  const outline = outlineOf(root);
  const places = new Map<string, CallPlace>();
  const place = (branch: Branch, column: number, level: number) => {
    places.set(branch.id, { column, level });
    for (const child of branch.children) {
      place(child, column + offsets.get(child.id)!, level + 1);
    }
  };
  place(root, -Math.min(...outline.left), 0);
  return places;
}
