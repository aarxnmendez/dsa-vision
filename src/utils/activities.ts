import type { Activity, ActivityRuleId, HourRange } from "../types/techniques";

const ATTEMPTS = 400;
/** Hours of the activities that are made up: a day of meetings. */
const DAY: HourRange = { start: 8, end: 20 };
const LENGTH = { min: 1, max: 6 };

export const activityId = (position: number) => String.fromCharCode(65 + position);

export const overlap = (a: HourRange, b: HourRange) => a.start < b.end && b.start < a.end;

/** What each rule looks at first. Two activities that tie keep the order they came in. */
const RANK: Record<ActivityRuleId, (activity: Activity) => number> = {
  end: ({ end }) => end,
  start: ({ start }) => start,
  shortest: ({ start, end }) => end - start,
};

export function sortByRule(activities: readonly Activity[], rule: ActivityRuleId): Activity[] {
  const rank = RANK[rule];
  return [...activities].sort((a, b) => rank(a) - rank(b));
}

/** The activities a rule ends up with: each one that does not overlap the ones before it. */
export function chooseActivities(
  activities: readonly Activity[],
  rule: ActivityRuleId,
): Activity[] {
  const chosen: Activity[] = [];
  for (const activity of sortByRule(activities, rule)) {
    if (!chosen.some((other) => overlap(activity, other))) {
      chosen.push(activity);
    }
  }
  return chosen;
}

const between = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

function randomRanges(count: number): HourRange[] {
  const ranges = new Map<string, HourRange>();
  while (ranges.size < count) {
    const length = between(LENGTH.min, LENGTH.max);
    const start = between(DAY.start, DAY.end - length);
    ranges.set(`${start}-${start + length}`, { start, end: start + length });
  }
  return [...ranges.values()];
}

/** How much a day of activities teaches: the rules that fail in it, and then how many fit. */
function interest(activities: readonly Activity[]): number {
  const best = chooseActivities(activities, "end").length;
  const failures = (["start", "shortest"] as const).filter(
    (rule) => chooseActivities(activities, rule).length < best,
  ).length;
  return failures * 10 + Math.min(best, 4);
}

/** Activities in which, if there are enough of them, only the right rule gives the best answer. */
export function createActivities(count: number): Activity[] {
  let best: Activity[] = [];
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    const candidate = toActivities(randomRanges(count));
    if (best.length === 0 || interest(candidate) > interest(best)) {
      best = candidate;
    }
  }
  return best;
}

export const toActivities = (ranges: readonly HourRange[]): Activity[] =>
  ranges.map(({ start, end }, position) => ({ id: activityId(position), start, end }));
