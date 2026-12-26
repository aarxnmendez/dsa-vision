import type { ElementSize } from "../hooks/useElementSize";
import type { SetSceneSize } from "../types/hashing";

const MEMBER = { min: 24, max: 56, step: 2 };
const PADDING = 10;

interface Spacing {
  title: number;
  /** Between two members, and between two boxes. */
  gap: number;
  boxGap: number;
}

const COMPACT: Spacing = { title: 26, gap: 6, boxGap: 8 };
/** With room to spare, titles grow, and so does the drawing of the operation beside them. */
const ROOMY: Spacing = { title: 56, gap: 8, boxGap: 12 };

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

type GroupId = keyof SetSceneSize;

export interface SetLayout {
  /** Side of a member. */
  size: number;
  titleHeight: number;
  isRoomy: boolean;
  height: number;
  boxes: Record<"first" | "result", Box> & { second: Box | null };
  memberAt: (group: GroupId, position: number) => { x: number; y: number };
}

/**
 * Where the groups of the set lesson go: what goes in on top, the two sets side by side, and
 * the result under it. Members get as large as the stage allows with the result complete.
 */
export function setLayout(view: ElementSize, counts: SetSceneSize): SetLayout {
  const roomy = layoutWith(ROOMY, view, counts);
  return roomy.size === MEMBER.max && roomy.height <= view.height
    ? roomy
    : layoutWith(COMPACT, view, counts);
}

function layoutWith(
  { title, gap, boxGap }: Spacing,
  { width, height }: ElementSize,
  counts: SetSceneSize,
): SetLayout {
  const topWidth = counts.second === null ? width : (width - boxGap) / 2;
  const topCount = Math.max(counts.first, counts.second ?? 0);

  const columnsIn = (boxWidth: number, size: number) =>
    Math.max(Math.floor((boxWidth - 2 * PADDING + gap) / (size + gap)), 1);
  const heightOf = (boxWidth: number, count: number, size: number) => {
    const rows = Math.max(Math.ceil(count / columnsIn(boxWidth, size)), 1);
    return title + rows * (size + gap) - gap + PADDING;
  };
  const totalOf = (size: number) =>
    heightOf(topWidth, topCount, size) + boxGap + heightOf(width, counts.result, size);

  let size = MEMBER.max;
  while (size > MEMBER.min && totalOf(size) > height) {
    size -= MEMBER.step;
  }

  const total = totalOf(size);
  const top = Math.max((height - total) / 2, 0);
  const topHeight = heightOf(topWidth, topCount, size);
  const boxes = {
    first: { x: 0, y: top, width: topWidth, height: topHeight },
    second:
      counts.second === null
        ? null
        : { x: topWidth + boxGap, y: top, width: topWidth, height: topHeight },
    result: {
      x: 0,
      y: top + topHeight + boxGap,
      width,
      height: heightOf(width, counts.result, size),
    },
  };

  return {
    size,
    titleHeight: title,
    isRoomy: title === ROOMY.title,
    height: total,
    boxes,
    memberAt: (group, position) => {
      const box = boxes[group] ?? boxes.first;
      const columns = Math.min(columnsIn(box.width, size), Math.max(counts[group] ?? 0, 1));
      const left = (box.width - columns * (size + gap) + gap) / 2;
      return {
        x: box.x + left + (position % columns) * (size + gap),
        y: box.y + title + Math.floor(position / columns) * (size + gap),
      };
    },
  };
}
