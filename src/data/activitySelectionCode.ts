import type { ActivityRuleId } from "../types/techniques";
import {
  buildBundle,
  joinSources,
  type CodeBundle,
  type CodeHeader,
  type CodeSource,
} from "./codeBundle";

/** What each rule sorts by, written in each language. */
interface RuleCode {
  python: string;
  javascript: string;
  java: string;
  c: string;
  es: string;
  en: string;
}

const RULES: Record<ActivityRuleId, RuleCode> = {
  end: {
    python: "a[1]",
    javascript: "a.end - b.end",
    java: "a.end()",
    c: "a->end - b->end",
    es: "hora de fin",
    en: "end time",
  },
  start: {
    python: "a[0]",
    javascript: "a.start - b.start",
    java: "a.start()",
    c: "a->start - b->start",
    es: "hora de inicio",
    en: "start time",
  },
  shortest: {
    python: "a[1] - a[0]",
    javascript: "(a.end - a.start) - (b.end - b.start)",
    java: "a.end() - a.start()",
    c: "(a->end - a->start) - (b->end - b->start)",
    es: "duración",
    en: "length",
  },
};

const headerFor = (rule: RuleCode): CodeHeader => ({
  java: ["record Activity(int start, int end) {}", ""],
  c: [
    "typedef struct { int start, end; } Activity;",
    "",
    "int compare(const void *x, const void *y) {",
    "    const Activity *a = x, *b = y;",
    `    return ${rule.c};`,
    "}",
    "",
  ],
});

/** In order of start or end, the last one chosen says from when the room is free. */
function byTheClock(rule: RuleCode): CodeSource {
  return {
    python: [
      "def choose(activities):  # O(n log n)",
      [`    ordered = sorted(activities, key=lambda a: ${rule.python})`, "sort"],
      "    chosen = []",
      "    free_from = 0",
      "    for start, end in ordered:",
      ["        if start >= free_from:", "check"],
      ["            chosen.append((start, end))", "take"],
      "            free_from = end",
      ["    return chosen", "done"],
    ],
    javascript: [
      "function choose(activities) { // O(n log n)",
      [`  const ordered = activities.toSorted((a, b) => ${rule.javascript});`, "sort"],
      "  const chosen = [];",
      "  let freeFrom = 0;",
      "  for (const activity of ordered) {",
      ["    if (activity.start >= freeFrom) {", "check"],
      ["      chosen.push(activity);", "take"],
      "      freeFrom = activity.end;",
      "    }",
      "  }",
      ["  return chosen;", "done"],
      "}",
    ],
    java: [
      "static List<Activity> choose(List<Activity> activities) { // O(n log n)",
      "    List<Activity> ordered = new ArrayList<>(activities);",
      [`    ordered.sort(Comparator.comparingInt(a -> ${rule.java}));`, "sort"],
      "    List<Activity> chosen = new ArrayList<>();",
      "    int freeFrom = 0;",
      "    for (Activity activity : ordered) {",
      ["        if (activity.start() >= freeFrom) {", "check"],
      ["            chosen.add(activity);", "take"],
      "            freeFrom = activity.end();",
      "        }",
      "    }",
      ["    return chosen;", "done"],
      "}",
    ],
    c: [
      "int choose(Activity activities[], int n, Activity chosen[]) { // O(n log n)",
      ["    qsort(activities, n, sizeof(Activity), compare);", "sort"],
      "    int count = 0;",
      "    int freeFrom = 0;",
      "    for (int i = 0; i < n; i++) {",
      ["        if (activities[i].start >= freeFrom) {", "check"],
      ["            chosen[count++] = activities[i];", "take"],
      "            freeFrom = activities[i].end;",
      "        }",
      "    }",
      ["    return count;", "done"],
      "}",
    ],
    pseudocode: {
      es: [
        "ELEGIR(actividades)  // O(n log n)",
        [`    ordenar actividades por ${rule.es}`, "sort"],
        "    elegidas = lista vacía",
        "    libre_desde = 0",
        "    PARA CADA actividad",
        ["        SI actividad.inicio ≥ libre_desde", "check"],
        ["            añadir actividad a elegidas", "take"],
        "            libre_desde = actividad.fin",
        ["    DEVOLVER elegidas", "done"],
      ],
      en: [
        "CHOOSE(activities)  // O(n log n)",
        [`    sort activities by ${rule.en}`, "sort"],
        "    chosen = empty list",
        "    free_from = 0",
        "    FOR EACH activity",
        ["        IF activity.start ≥ free_from", "check"],
        ["            add activity to chosen", "take"],
        "            free_from = activity.end",
        ["    RETURN chosen", "done"],
      ],
    },
  };
}

/** In order of length they are chosen all over the day, so each one has to be checked. */
function byLength(rule: RuleCode): CodeSource {
  return {
    python: [
      "def choose(activities):  # O(n²)",
      [`    ordered = sorted(activities, key=lambda a: ${rule.python})`, "sort"],
      "    chosen = []",
      "    for start, end in ordered:",
      ["        if all(end <= s or start >= e for s, e in chosen):", "check"],
      ["            chosen.append((start, end))", "take"],
      ["    return chosen", "done"],
    ],
    javascript: [
      "function choose(activities) { // O(n²)",
      "  const ordered = activities.toSorted(",
      [`    (a, b) => ${rule.javascript},`, "sort"],
      "  );",
      "  const chosen = [];",
      "  for (const { start, end } of ordered) {",
      ["    if (chosen.every((other) => end <= other.start || start >= other.end)) {", "check"],
      ["      chosen.push({ start, end });", "take"],
      "    }",
      "  }",
      ["  return chosen;", "done"],
      "}",
    ],
    java: [
      "static List<Activity> choose(List<Activity> activities) { // O(n²)",
      "    List<Activity> ordered = new ArrayList<>(activities);",
      [`    ordered.sort(Comparator.comparingInt(a -> ${rule.java}));`, "sort"],
      "    List<Activity> chosen = new ArrayList<>();",
      "    for (Activity a : ordered) {",
      [
        "        if (chosen.stream().allMatch(b -> a.end() <= b.start() || a.start() >= b.end())) {",
        "check",
      ],
      ["            chosen.add(a);", "take"],
      "        }",
      "    }",
      ["    return chosen;", "done"],
      "}",
    ],
    c: [
      "int choose(Activity activities[], int n, Activity chosen[]) { // O(n²)",
      ["    qsort(activities, n, sizeof(Activity), compare);", "sort"],
      "    int count = 0;",
      "    for (int i = 0; i < n; i++) {",
      "        Activity a = activities[i];",
      "        bool fits = true;",
      "        for (int j = 0; j < count; j++) {",
      ["            if (a.end > chosen[j].start && a.start < chosen[j].end) fits = false;", "check"],
      "        }",
      ["        if (fits) chosen[count++] = a;", "take"],
      "    }",
      ["    return count;", "done"],
      "}",
    ],
    pseudocode: {
      es: [
        "ELEGIR(actividades)  // O(n²)",
        [`    ordenar actividades por ${rule.es}`, "sort"],
        "    elegidas = lista vacía",
        "    PARA CADA actividad",
        ["        SI no coincide con ninguna de elegidas", "check"],
        ["            añadir actividad a elegidas", "take"],
        ["    DEVOLVER elegidas", "done"],
      ],
      en: [
        "CHOOSE(activities)  // O(n²)",
        [`    sort activities by ${rule.en}`, "sort"],
        "    chosen = empty list",
        "    FOR EACH activity",
        ["        IF it overlaps none of chosen", "check"],
        ["            add activity to chosen", "take"],
        ["    RETURN chosen", "done"],
      ],
    },
  };
}

const bundleFor = (rule: RuleCode, write: (rule: RuleCode) => CodeSource) =>
  buildBundle(joinSources([write(rule)], headerFor(rule)));

export const activitySelectionCode: Record<ActivityRuleId, CodeBundle> = {
  end: bundleFor(RULES.end, byTheClock),
  start: bundleFor(RULES.start, byTheClock),
  shortest: bundleFor(RULES.shortest, byLength),
};
