import { getAlgorithmT } from "../i18n/index";
import type { PieceState } from "../constants/visualizerTokens";
import type {
  ChoiceOption,
  GridLink,
  GridSlot,
  KnapsackInput,
  KnapsackStep,
} from "../types/techniques";
import { gridFrame, tonesOf } from "../utils/grid";
import { greedyValue, knapsackTable } from "../utils/knapsack";
import { describeStep, type StepText } from "./stepText";

/** Fills the table item by item, and then goes back up to see which ones were taken. */
export function generateKnapsackSteps(input: KnapsackInput): KnapsackStep[] {
  const t = getAlgorithmT();
  const { items, capacity } = input;
  const best = knapsackTable(input);
  const steps: KnapsackStep[] = [];
  const taken: string[] = [];
  const known: (number | null)[][] = best.map((line, row) =>
    line.map((value, column) => (row === 0 || column === 0 ? value : null)),
  );

  const push = (
    text: StepText,
    scene: {
      active?: GridSlot;
      tones?: (readonly [GridSlot, PieceState])[];
      links?: GridLink[];
      rowTones?: Record<number, PieceState>;
      columnTones?: Record<number, PieceState>;
      options?: ChoiceOption[];
    } = {},
  ) => {
    steps.push({
      ...describeStep(text),
      frame: gridFrame(
        known.map((line) => [...line]),
        { ...scene, tones: tonesOf(scene.tones ?? []) },
      ),
      active: scene.active ?? null,
      options: scene.options ?? [],
      taken: [...taken].reverse(),
    });
  };

  push(
    {
      title: t("knapsack.base.title"),
      detail: t("knapsack.base.detail"),
      explanation: t("knapsack.base.explanation"),
      codeKey: "base",
    },
    {
      tones: known.flatMap((line, row) =>
        line.flatMap((value, column) => (value === null ? [] : [[{ row, column }, "done"] as const])),
      ),
    },
  );

  items.forEach(({ id, weight, value }, position) => {
    const row = position + 1;
    for (let room = 1; room <= capacity; room += 1) {
      const active = { row, column: room };
      const above = { row: row - 1, column: room };
      const without = best[row - 1]![room]!;
      const result = best[row]![room]!;
      known[row]![room] = result;
      const headers = { rowTones: { [row]: "current" }, columnTones: { [room]: "current" } } as const;

      if (weight > room) {
        push(
          {
            title: t("knapsack.tooHeavy.title", { id, room }),
            detail: t("knapsack.tooHeavy.detail", { weight, result }),
            explanation: t("knapsack.tooHeavy.explanation"),
            codeKey: "skip",
          },
          {
            active,
            ...headers,
            tones: [
              [above, "compare"],
              [active, "current"],
            ],
            links: [{ from: above, to: active, isChosen: true }],
            options: [
              { label: t("knapsack.without", { id }), result: String(without), isChosen: true },
              { label: t("knapsack.with", { id }), result: null, isChosen: false },
            ],
          },
        );
        continue;
      }

      const rest = { row: row - 1, column: room - weight };
      const withIt = best[rest.row]![rest.column]! + value;
      const isTaken = withIt > without;
      push(
        {
          title: t(`knapsack.${isTaken ? "take" : "leave"}.title`, { id, room, result }),
          detail: t(`knapsack.${isTaken ? "take" : "leave"}.detail`, { id, without, with: withIt }),
          explanation: t(`knapsack.${isTaken ? "take" : "leave"}.explanation`, {
            id,
            weight,
            value,
            rest: rest.column,
            before: best[rest.row]![rest.column],
          }),
          codeKey: "choose",
        },
        {
          active,
          ...headers,
          tones: [
            [above, "compare"],
            [rest, "compare"],
            [active, "current"],
          ],
          links: [
            { from: above, to: active, isChosen: !isTaken },
            { from: rest, to: active, isChosen: isTaken },
          ],
          options: [
            { label: t("knapsack.without", { id }), result: String(without), isChosen: !isTaken },
            {
              label: t("knapsack.with", { id }),
              sum: `${value} + ${withIt - value}`,
              result: String(withIt),
              isChosen: isTaken,
            },
          ],
        },
      );
    }
  });

  const path: (readonly [GridSlot, PieceState])[] = [];
  const rowTones: Record<number, PieceState> = {};
  const links: GridLink[] = [];
  let room = capacity;
  for (let row = items.length; row > 0; row -= 1) {
    const { id, weight } = items[row - 1]!;
    const here = { row, column: room };
    const above = { row: row - 1, column: room };
    const isTaken = best[row]![room] !== best[row - 1]![room];
    const next = isTaken ? { row: row - 1, column: room - weight } : above;
    if (isTaken) {
      taken.push(id);
      rowTones[row] = "done";
    }
    links.push({ from: here, to: next, isChosen: isTaken });
    push(
      {
        title: t(`knapsack.back.${isTaken ? "taken" : "left"}.title`, { id }),
        detail: t(`knapsack.back.${isTaken ? "taken" : "left"}.detail`, {
          value: best[row]![room],
          above: best[row - 1]![room],
          weight,
          room,
          rest: next.column,
        }),
        explanation: t(
          `knapsack.back.${row === items.length ? "first" : isTaken ? "taken.explanation" : "left.explanation"}`,
        ),
        codeKey: isTaken ? "take" : "check",
      },
      {
        active: here,
        tones: [...path, [above, "compare"], [next, "compare"], [here, isTaken ? "done" : "current"]],
        links: [...links],
        rowTones: { ...rowTones, [row]: isTaken ? "done" : "current" },
      },
    );
    if (isTaken) {
      path.push([here, "done"]);
    }
    room = next.column;
  }

  const total = best[items.length]![capacity]!;
  const greedy = greedyValue(input);
  push(
    {
      title: t("knapsack.done.title", { total }),
      detail: taken.length === 0
        ? t("knapsack.done.empty")
        : t("knapsack.done.detail", {
            items: [...taken].reverse().join(", "),
            weight: items
              .filter(({ id }) => taken.includes(id))
              .reduce((sum, item) => sum + item.weight, 0),
            capacity,
          }),
      explanation: t(`knapsack.done.${greedy < total ? "greedyWorse" : "explanation"}`, { greedy }),
      codeKey: "done",
      isComplete: true,
    },
    { tones: path, links: [...links], rowTones },
  );
  return steps;
}
