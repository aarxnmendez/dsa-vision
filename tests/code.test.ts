import { expect, test } from "vitest";
import type { CodeBundle, CompiledCode } from "../src/data/codeBundle";

const modules = import.meta.glob<Record<string, unknown>>("../src/data/*Code.ts", { eager: true });

const isBundle = (value: object): value is CodeBundle => "python" in value && "pseudocode" in value;

/** The programs of a file, which can be grouped by operation, kind or both. */
function bundlesIn(value: unknown, name: string): [name: string, bundle: CodeBundle][] {
  if (typeof value !== "object" || value === null) {
    return [];
  }
  return isBundle(value)
    ? [[name, value]]
    : Object.entries(value).flatMap(([key, child]) => bundlesIn(child, `${name} ${key}`));
}

const bundles = Object.values(modules)
  .flatMap((module) => Object.entries(module).flatMap(([name, value]) => bundlesIn(value, name)))
  .filter(([, bundle]) => bundle.python.lines.length > 0 && "lineByKey" in bundle.python);

const keysOf = (code: CompiledCode) => Object.keys(code.lineByKey).sort();

test.each(bundles)("%s marks the same instructions in every language", (_name, bundle) => {
  const { pseudocode, ...programs } = bundle;
  const expected = keysOf(bundle.python);
  for (const [language, code] of Object.entries({ ...programs, ...pseudocode })) {
    expect(keysOf(code), language).toEqual(expected);
  }
});
