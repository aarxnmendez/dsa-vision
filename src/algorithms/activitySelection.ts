import { getAlgorithmT } from "../i18n/index";
import type { PieceState } from "../constants/visualizerTokens";
import type {
  Activity,
  ActivityBar,
  ActivityCheck,
  ActivityRuleId,
  ActivityStep,
  HourRange,
} from "../types/techniques";
import { chooseActivities, overlap, sortByRule } from "../utils/activities";
import { describeStep, type StepText } from "./stepText";

/** The activities at rest, before the lesson starts. */
export function idleActivities(activities: readonly Activity[]): ActivityBar[] {
  return activities.map((activity) => ({ ...activity, tone: "idle", isFaded: false }));
}

const hour = (value: number) => `${value}:00`;
const hoursOf = ({ start, end }: HourRange) => ({ start: hour(start), end: hour(end) });

/** Goes through the activities in the order of a rule, and takes each one that fits. */
export function generateActivitySteps(
  rule: ActivityRuleId,
  activities: readonly Activity[],
): ActivityStep[] {
  const t = getAlgorithmT();
  const sorted = sortByRule(activities, rule);
  const steps: ActivityStep[] = [];
  const chosen: Activity[] = [];
  const skipped = new Set<string>();

  /**
   * With the activities in order of start or end, the last one chosen says from when the room
   * is free. In order of length they are chosen all over the day, so each one counts.
   */
  const busy = (): HourRange[] => {
    const last = chosen.at(-1);
    if (rule === "shortest" || !last) {
      return chosen.map(({ start, end }) => ({ start, end }));
    }
    return [{ start: Math.min(...activities.map(({ start }) => start)), end: last.end }];
  };

  const push = (
    text: StepText,
    check: ActivityCheck | null = null,
    tones: Record<string, PieceState> = {},
  ) => {
    const ids = chosen.map(({ id }) => id);
    steps.push({
      ...describeStep(text),
      bars: sorted.map((activity) => ({
        ...activity,
        tone: tones[activity.id] ?? (ids.includes(activity.id) ? "done" : "idle"),
        isFaded: skipped.has(activity.id),
      })),
      chosen: ids,
      busy: busy(),
      check,
    });
  };

  push({
    title: t(`activitySelection.sort.${rule}.title`),
    detail: t("activitySelection.sort.detail", { order: sorted.map(({ id }) => id).join(", ") }),
    explanation: t(`activitySelection.sort.${rule}.explanation`),
    codeKey: "sort",
  });

  for (const activity of sorted) {
    const { id } = activity;
    const last = chosen.at(-1) ?? null;
    const inTheWay = chosen.find((other) => overlap(activity, other)) ?? null;
    const compared = rule === "shortest" ? inTheWay : last;
    const check: ActivityCheck = {
      id,
      otherId: compared?.id ?? null,
      hours: rule !== "shortest" && last ? { start: activity.start, freeFrom: last.end } : null,
      fits: inTheWay === null,
    };
    const own = { id, ...hoursOf(activity) };

    if (inTheWay && compared) {
      push(
        {
          title: t("activitySelection.clash.title", { id, other: compared.id }),
          detail: t("activitySelection.clash.detail", {
            ...own,
            other: compared.id,
            otherStart: hour(compared.start),
            otherEnd: hour(compared.end),
          }),
          explanation: t(`activitySelection.clash.${rule}`),
          codeKey: "check",
        },
        check,
        { [id]: "current", [compared.id]: "compare" },
      );
      skipped.add(id);
      continue;
    }

    push(
      {
        title: t("activitySelection.fits.title", { id }),
        detail: last
          ? t(`activitySelection.fits.detail.${rule === "shortest" ? "shortest" : "last"}`, {
              ...own,
              other: last.id,
              otherEnd: hour(last.end),
            })
          : t("activitySelection.fits.detail.first", own),
        explanation: t(
          `activitySelection.fits.explanation.${last ? (rule === "shortest" ? "shortest" : "last") : "first"}`,
        ),
        codeKey: "check",
      },
      check,
      { [id]: "current" },
    );
    chosen.push(activity);
    push(
      {
        title: t("activitySelection.take.title", { id }),
        detail: t("activitySelection.take.detail", { count: chosen.length }),
        explanation: t(`activitySelection.take.${rule}`, { end: hour(activity.end) }),
        codeKey: "take",
      },
      check,
    );
  }

  const best = chooseActivities(activities, "end");
  const outcome = rule === "end" ? "best" : chosen.length < best.length ? "worse" : "lucky";
  push({
    title: t(`activitySelection.done.${outcome}.title`, {
      count: chosen.length,
      best: best.length,
    }),
    detail:
      outcome === "worse"
        ? t("activitySelection.done.worse.detail", {
            chosen: chosen.map(({ id }) => id).join(", "),
            best: best.map(({ id }) => id).join(", "),
          })
        : t("activitySelection.done.detail", { chosen: chosen.map(({ id }) => id).join(", ") }),
    explanation: t(
      outcome === "best"
        ? "activitySelection.done.best.explanation"
        : `activitySelection.done.${outcome}.${rule === "start" ? "start" : "shortest"}`,
    ),
    codeKey: "done",
    isComplete: true,
  });

  return steps;
}
