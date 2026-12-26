import type { PieceState } from "../constants/visualizerTokens";
import { getAlgorithmT } from "../i18n/index";
import type {
  SetFrame,
  SetInput,
  SetMember,
  SetOperationId,
  SetSceneSize,
  SetStep,
} from "../types/hashing";
import { describeStep, type StepText } from "./stepText";

type Group = "first" | "second" | "result";

/** How each operation goes: whose values it walks, which set it asks, and what it keeps. */
interface Recipe {
  walks: "first" | "second";
  asks: "second" | "result";
  /** A value goes into the result when the answer is this. */
  keeps: boolean;
}

const RECIPES: Record<SetOperationId, Recipe> = {
  unique: { walks: "first", asks: "result", keeps: false },
  union: { walks: "second", asks: "result", keeps: false },
  intersection: { walks: "first", asks: "second", keeps: true },
  difference: { walks: "first", asks: "second", keeps: false },
};

const memberId = (group: Group, position: number) => `${group}-${position}`;

const asMembers = (group: Group, values: readonly number[]): SetMember[] =>
  values.map((value, position) => ({
    id: memberId(group, position),
    value,
    tone: "idle",
    isFaded: false,
    sourceId: null,
  }));

/** The groups at rest, before an operation. */
export function idleSets({ first, second }: SetInput): SetFrame {
  return {
    first: asMembers("first", first),
    second: second && asMembers("second", second),
    result: [],
  };
}

/** Records what the stage draws at each step: the groups, and what has been asked so far. */
class SetRecorder {
  readonly steps: SetStep[] = [];
  readonly result: number[] = [];
  private readonly input: SetInput;
  private readonly sources = new Map<number, string>();
  private readonly skipped = new Set<string>();
  private lookups = 0;
  private comparisons = 0;

  constructor(input: SetInput) {
    this.input = input;
  }

  valuesOf(group: Group): readonly number[] {
    return group === "result" ? this.result : (this.input[group] ?? []);
  }

  /** Asks a set for a value, and works out what the same question costs in a list. */
  ask(group: Group, value: number): boolean {
    const values = this.valuesOf(group);
    const position = values.indexOf(value);
    this.lookups += 1;
    this.comparisons += position === -1 ? values.length : position + 1;
    return position !== -1;
  }

  add(value: number, sourceId: string): void {
    this.result.push(value);
    this.sources.set(value, sourceId);
  }

  skip(id: string): void {
    this.skipped.add(id);
  }

  push(text: StepText, tones: Record<string, PieceState> = {}): void {
    const kept = new Set(this.sources.values());
    const draw = (group: Group): SetMember[] =>
      asMembers(group, this.valuesOf(group)).map((member) => ({
        ...member,
        tone: tones[member.id] ?? (kept.has(member.id) ? "done" : "idle"),
        isFaded: this.skipped.has(member.id),
        sourceId: group === "result" ? (this.sources.get(member.value) ?? null) : null,
      }));
    this.steps.push({
      ...describeStep(text),
      frame: {
        first: draw("first"),
        second: this.input.second && draw("second"),
        result: draw("result"),
      },
      lookups: this.lookups,
      comparisons: this.comparisons,
    });
  }
}

/** Steps of an operation, and the room its drawing needs. */
export function generateSetSteps(
  operation: SetOperationId,
  input: SetInput,
): { steps: SetStep[]; size: SetSceneSize } {
  const t = getAlgorithmT();
  const recorder = new SetRecorder(input);
  const { walks, asks, keeps } = RECIPES[operation];

  if (operation === "union") {
    input.first.forEach((value, position) => recorder.add(value, memberId("first", position)));
    recorder.push(
      {
        title: t("set.union.copy.title"),
        detail: t("set.union.copy.detail", { count: input.first.length }),
        explanation: t("set.union.copy.explanation"),
        codeKey: "copy",
      },
      allOf("result", recorder.result),
    );
  }

  recorder.valuesOf(walks).forEach((value, position) => {
    const id = memberId(walks, position);
    const isThere = recorder.ask(asks, value);
    const answer: Record<string, PieceState> = isThere
      ? { [memberId(asks, recorder.valuesOf(asks).indexOf(value))]: "compare" }
      : {};
    const goesIn = isThere === keeps;
    const outcome = goesIn ? "keep" : "skip";
    recorder.push(
      {
        title: t(`set.${operation}.${outcome}.title`, { value }),
        detail: t(`set.${operation}.${outcome}.detail`, { value }),
        explanation: t(`set.${operation}.${outcome}.explanation`, { value }),
        codeKey: "ask",
      },
      { [id]: "current", ...answer },
    );
    if (goesIn) {
      recorder.add(value, id);
      recorder.push(
        {
          title: t("set.add.title", { value }),
          detail: t("set.add.detail", { count: recorder.result.length }),
          explanation: t("set.add.explanation"),
          codeKey: "add",
        },
        { [memberId("result", recorder.result.length - 1)]: "done" },
      );
    } else {
      recorder.skip(id);
    }
  });

  const count = recorder.result.length;
  recorder.push(
    {
      title: t(`set.${operation}.done.title`, { count }),
      detail: count === 0 ? t("set.empty") : `{ ${recorder.result.join(", ")} }`,
      explanation: t(`set.${operation}.done.explanation`),
      codeKey: "done",
      isComplete: true,
    },
    allOf("result", recorder.result),
  );

  return {
    steps: recorder.steps,
    size: { first: input.first.length, second: input.second?.length ?? null, result: count },
  };
}

function allOf(group: Group, values: readonly number[]): Record<string, PieceState> {
  return Object.fromEntries(values.map((_, position) => [memberId(group, position), "done"]));
}
