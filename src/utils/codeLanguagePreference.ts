import { CODE_LANGUAGES, type CodeLanguage } from "../data/codeBundle";
import { asOneOf } from "./visualizerSnapshot";

const CODE_LANGUAGE_KEY = "dsavision-code-language";

/** The language the visitor last picked, so every lesson opens in it. */
export function readCodeLanguage(): CodeLanguage {
  try {
    return asOneOf(window.localStorage.getItem(CODE_LANGUAGE_KEY), CODE_LANGUAGES) ?? "python";
  } catch {
    return "python";
  }
}

export function storeCodeLanguage(language: CodeLanguage): void {
  try {
    window.localStorage.setItem(CODE_LANGUAGE_KEY, language);
  } catch {
    // The preference is a convenience; ignore blocked storage.
  }
}
