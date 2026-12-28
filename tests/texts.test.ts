import { expect, test } from "vitest";
import { en } from "../src/i18n/locales/en";
import { es } from "../src/i18n/locales/es";

/** Every text by its full name, such as "common.nav.home". */
function flatten(value: unknown, name = ""): [name: string, text: string][] {
  return typeof value === "object" && value !== null
    ? Object.entries(value).flatMap(([key, child]) => flatten(child, name ? `${name}.${key}` : key))
    : [[name, String(value)]];
}

const english = new Map(flatten(en));
const spanish = new Map(flatten(es));

const gapsOf = (text: string) => [...new Set(text.match(/\{\{.*?\}\}/g))].sort().join(" ");

test("each text is in both languages", () => {
  // A missing one would be shown in English, in the middle of a page in Spanish.
  expect([...english.keys()].filter((name) => !spanish.has(name))).toEqual([]);
  expect([...spanish.keys()].filter((name) => !english.has(name))).toEqual([]);
});

test("no text is empty", () => {
  const empty = [...english, ...spanish].filter(([, text]) => text.trim() === "");
  expect(empty.map(([name]) => name)).toEqual([]);
});

test("both languages have the same gaps to fill in", () => {
  const different = [...english]
    .map(([name, text]) => ({ name, en: gapsOf(text), es: gapsOf(spanish.get(name) ?? "") }))
    .filter((it) => it.en !== it.es);
  expect(different).toEqual([]);
});
