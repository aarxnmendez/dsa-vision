import type { ElementSize } from "../hooks/useElementSize";
import type { HourRange } from "../types/techniques";

interface Spacing {
  /** Shortest and tallest that a bar can be. */
  bar: { min: number; max: number };
  rowGap: number;
  /** Over the title of the room, the title itself and the air around its bars. */
  roomGap: number;
  roomTitle: number;
  roomPadding: number;
}

const ROOMY: Spacing = {
  bar: { min: 20, max: 46 },
  rowGap: 4,
  roomGap: 8,
  roomTitle: 18,
  roomPadding: 6,
};
/** For low screens, so all the activities are in sight without scrolling. */
const COMPACT: Spacing = {
  bar: { min: 12, max: 20 },
  rowGap: 2,
  roomGap: 3,
  roomTitle: 13,
  roomPadding: 2,
};
/** Room of the hours, on top. */
const AXIS_HEIGHT = 22;
const SIDE = 10;
/** Hours are written this far apart at least. */
const LABEL_WIDTH = 24;
/** Bars at least this wide have their hours inside. */
const WIDE_BAR = 78;
/** Room of the hours beside a bar that is too narrow for them. */
const NOTE_WIDTH = 40;

export interface TimelineLayout {
  height: number;
  /** Hours with a line, and whether they are written. */
  hours: { hour: number; x: number; isLabelled: boolean }[];
  barHeight: number;
  rowTop: (position: number) => number;
  /** Where the hours of the day start and end, from top to bottom. */
  track: { top: number; bottom: number };
  room: { titleTop: number; top: number; height: number; barTop: number };
  spanOf: (range: HourRange) => { left: number; width: number };
  /** Where the hours of an activity are written. */
  notePlace: (range: HourRange) => "inside" | "right" | "left";
}

/** Where everything goes in the lesson of the activities: a row for each one, and the room. */
export function timelineLayout(view: ElementSize, ranges: readonly HourRange[]): TimelineLayout {
  const from = Math.min(...ranges.map(({ start }) => start));
  const to = Math.max(...ranges.map(({ end }) => end));
  const count = ranges.length;
  const hourWidth = (view.width - 2 * SIDE) / (to - from);
  const every = [1, 2, 3, 4, 6].find((step) => step * hourWidth >= LABEL_WIDTH) ?? 6;

  const measure = (spacing: Spacing) => {
    const { bar, rowGap, roomGap, roomTitle, roomPadding } = spacing;
    const fixed = AXIS_HEIGHT + roomGap + roomTitle + 2 * roomPadding + count * rowGap;
    const barHeight = Math.max(
      bar.min,
      Math.min(bar.max, Math.floor((view.height - fixed) / (count + 1))),
    );
    return { spacing, barHeight, height: fixed + (count + 1) * barHeight };
  };
  const roomy = measure(ROOMY);
  const { spacing, barHeight, height } = roomy.height <= view.height ? roomy : measure(COMPACT);
  const top = Math.max((view.height - height) / 2, 0);

  const rowTop = (position: number) => top + AXIS_HEIGHT + position * (barHeight + spacing.rowGap);
  const titleTop = rowTop(count) + spacing.roomGap;
  const roomTop = titleTop + spacing.roomTitle;
  const x = (hour: number) => SIDE + (hour - from) * hourWidth;
  const spanOf = ({ start, end }: HourRange) => ({
    // A thin line of air, so two activities in a row can be told apart.
    left: x(start) + 1,
    width: (end - start) * hourWidth - 2,
  });

  return {
    height: Math.max(height, view.height),
    hours: Array.from({ length: to - from + 1 }, (_, index) => ({
      hour: from + index,
      x: x(from + index),
      isLabelled: index % every === 0,
    })),
    barHeight,
    rowTop,
    track: { top: top + AXIS_HEIGHT - 4, bottom: rowTop(count) },
    room: {
      titleTop,
      top: roomTop,
      height: barHeight + 2 * spacing.roomPadding,
      barTop: roomTop + spacing.roomPadding,
    },
    spanOf,
    notePlace: (range) => {
      const { left, width } = spanOf(range);
      if (width >= WIDE_BAR) {
        return "inside";
      }
      return left + width + NOTE_WIDTH <= view.width ? "right" : "left";
    },
  };
}
