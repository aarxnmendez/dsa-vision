import type { LcsInput } from "../types/techniques";

const ATTEMPTS = 60;
/** The four letters DNA is written with: few enough for the texts to have a lot in common. */
const ALPHABET = "ACGT";

/** Longest common subsequence of every pair of starts of two texts. */
export function lcsTable({ first, second }: LcsInput): number[][] {
  const table = [new Array<number>(second.length + 1).fill(0)];
  for (const letter of first) {
    const above = table.at(-1)!;
    const line = [0];
    for (let column = 1; column <= second.length; column += 1) {
      line.push(
        letter === second[column - 1]
          ? above[column - 1]! + 1
          : Math.max(above[column]!, line[column - 1]!),
      );
    }
    table.push(line);
  }
  return table;
}

const randomText = (length: number) =>
  Array.from({ length }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join("");

/** Two texts with a good part in common, but not all of it. */
export function createLcsInput(length: number): LcsInput {
  const wanted = Math.max(Math.round(length * 0.6), 1);
  let input: LcsInput = { first: "", second: "" };
  for (let attempt = 0; attempt < ATTEMPTS; attempt += 1) {
    input = { first: randomText(length), second: randomText(length) };
    if (lcsTable(input).at(-1)!.at(-1) === wanted) {
      break;
    }
  }
  return input;
}
