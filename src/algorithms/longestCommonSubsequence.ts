import { getAlgorithmT } from "../i18n/index";
import type { PieceState } from "../constants/visualizerTokens";
import type {
  ChoiceOption,
  DiffPiece,
  GridLink,
  GridSlot,
  LcsInput,
  LcsStep,
} from "../types/techniques";
import { gridFrame, tonesOf } from "../utils/grid";
import { lcsTable } from "../utils/lcs";
import { describeStep, type StepText } from "./stepText";

/** Fills the table letter by letter, and then goes back from its last cell to the first. */
export function generateLcsSteps(input: LcsInput): LcsStep[] {
  const t = getAlgorithmT();
  const { first, second } = input;
  const best = lcsTable(input);
  const steps: LcsStep[] = [];
  const diff: DiffPiece[] = [];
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
      diff: [...diff].reverse(),
    });
  };

  push(
    {
      title: t("lcs.base.title"),
      detail: t("lcs.base.detail"),
      explanation: t("lcs.base.explanation"),
      codeKey: "base",
    },
    {
      tones: known.flatMap((line, row) =>
        line.flatMap((value, column) => (value === null ? [] : [[{ row, column }, "done"] as const])),
      ),
    },
  );

  for (let row = 1; row <= first.length; row += 1) {
    for (let column = 1; column <= second.length; column += 1) {
      const [a, b] = [first[row - 1]!, second[column - 1]!];
      const active = { row, column };
      const result = best[row]![column]!;
      known[row]![column] = result;

      if (a === b) {
        const corner = { row: row - 1, column: column - 1 };
        push(
          {
            title: t("lcs.match.title", { letter: a }),
            detail: t("lcs.match.detail", { before: result - 1, result }),
            explanation: t("lcs.match.explanation"),
            codeKey: "match",
          },
          {
            active,
            tones: [
              [corner, "compare"],
              [active, "current"],
            ],
            links: [{ from: corner, to: active, isChosen: true }],
            rowTones: { [row]: "done" },
            columnTones: { [column]: "done" },
            options: [
              {
                label: t("lcs.option.both", { letter: a }),
                sum: `${result - 1} + 1`,
                result: String(result),
                isChosen: true,
              },
            ],
          },
        );
        continue;
      }

      const above = { row: row - 1, column };
      const left = { row, column: column - 1 };
      const [fromAbove, fromLeft] = [best[row - 1]![column]!, best[row]![column - 1]!];
      const isAbove = fromAbove >= fromLeft;
      push(
        {
          title: t("lcs.differ.title", { a, b }),
          detail:
            fromAbove === fromLeft
              ? t("lcs.differ.equal", { result })
              : t("lcs.differ.detail", { above: fromAbove, left: fromLeft, result }),
          explanation: t("lcs.differ.explanation", { a, b }),
          codeKey: "choose",
        },
        {
          active,
          tones: [
            [above, "compare"],
            [left, "compare"],
            [active, "current"],
          ],
          links: [
            { from: above, to: active, isChosen: isAbove },
            { from: left, to: active, isChosen: !isAbove },
          ],
          rowTones: { [row]: "current" },
          columnTones: { [column]: "current" },
          options: [
            { label: t("lcs.option.without", { letter: a }), result: String(fromAbove), isChosen: isAbove },
            { label: t("lcs.option.without", { letter: b }), result: String(fromLeft), isChosen: !isAbove },
          ],
        },
      );
    }
  }

  const path: (readonly [GridSlot, PieceState])[] = [];
  const links: GridLink[] = [];
  const rowTones: Record<number, PieceState> = {};
  const columnTones: Record<number, PieceState> = {};
  let common = "";
  let here: GridSlot = { row: first.length, column: second.length };
  while (here.row > 0 && here.column > 0) {
    const { row, column } = here;
    const [a, b] = [first[row - 1]!, second[column - 1]!];
    const isFirst = path.length === 0 && diff.length === 0;
    let next: GridSlot;
    let text: StepText;
    if (a === b) {
      next = { row: row - 1, column: column - 1 };
      common = a + common;
      diff.push({ letter: a, kind: "same" });
      rowTones[row] = "done";
      columnTones[column] = "done";
      path.push([here, "done"]);
      text = {
        title: t("lcs.back.take.title", { letter: a }),
        detail: t("lcs.back.take.detail", { common }),
        explanation: t(isFirst ? "lcs.back.first" : "lcs.back.take.explanation"),
        codeKey: "take",
      };
    } else {
      const goesUp = best[row - 1]![column]! >= best[row]![column - 1]!;
      next = goesUp ? { row: row - 1, column } : { row, column: column - 1 };
      diff.push(goesUp ? { letter: a, kind: "removed" } : { letter: b, kind: "added" });
      const way = goesUp ? "up" : "left";
      text = {
        title: t(`lcs.back.${way}.title`, { letter: goesUp ? a : b }),
        detail: t(`lcs.back.${way}.detail`),
        explanation: t(isFirst ? "lcs.back.first" : `lcs.back.${way}.explanation`),
        codeKey: way,
      };
    }
    links.push({ from: here, to: next, isChosen: a === b });
    push(text, {
      active: here,
      tones: [...path, [next, "compare"], [here, a === b ? "done" : "current"]],
      links: [...links],
      rowTones: a === b ? rowTones : { ...rowTones, [row]: "current" },
      columnTones: a === b ? columnTones : { ...columnTones, [column]: "current" },
    });
    here = next;
  }

  // What is left of either text has nothing to be compared with.
  for (let row = here.row; row > 0; row -= 1) {
    diff.push({ letter: first[row - 1]!, kind: "removed" });
  }
  for (let column = here.column; column > 0; column -= 1) {
    diff.push({ letter: second[column - 1]!, kind: "added" });
  }
  push(
    {
      title: t("lcs.done.title", { count: common.length }),
      detail: common === "" ? t("lcs.done.empty") : t("lcs.done.detail", { common }),
      explanation: t("lcs.done.explanation"),
      codeKey: "done",
      isComplete: true,
    },
    { tones: path, links: [...links], rowTones, columnTones },
  );
  return steps;
}
