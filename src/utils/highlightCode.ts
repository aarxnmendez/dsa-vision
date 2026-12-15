import type { CodeLanguage } from "../data/codeBundle";

export type CodeTokenKind = "plain" | "comment" | "keyword" | "string" | "number";

export interface CodeToken {
  kind: CodeTokenKind;
  text: string;
}

function words(list: string): ReadonlySet<string> {
  return new Set(list.split(" "));
}

const KEYWORDS: Record<CodeLanguage, ReadonlySet<string>> = {
  python: words(
    "and as break class continue def del elif else False for from if import in is lambda None not or pass raise return self True while",
  ),
  javascript: words(
    "break class const constructor continue do else false for function if let new null of return static this throw true while",
  ),
  java: words(
    "boolean break class continue do double else false final for if int new null record return static this throw true var void while",
  ),
  c: words(
    "bool break const continue do double else false for if int NULL return sizeof static struct true typedef void while",
  ),
  // Both interface languages: only the control words are written in capitals.
  pseudocode: words(
    "AND EACH ELSE ERROR FOR FROM IF IN REPEAT RETURN STOP TIMES TO UNTIL WHILE CADA DESDE DEVOLVER EN HASTA MIENTRAS NO PARA QUE REPETIR SI TERMINAR VECES Y false falso null true verdadero",
  ),
};

const TOKEN_PATTERN: Record<"hash" | "slashes" | "pseudocode", RegExp> = {
  hash: /(#.*$)|("[^"]*"|'[^']*')|(\b\d[\d_,.]*\b)|([A-Za-z_]\w*)/g,
  slashes: /(\/\/.*$)|("[^"]*"|'[^']*')|(\b\d[\d_,.]*\b)|([A-Za-z_]\w*)/g,
  // Words carry accents, and a compound name (AÑADIR_NODO) is a single word.
  pseudocode: /(\/\/.*$)|("[^"]*")|(\b\d[\d_,.]*\b)|([\p{L}_]+)/gu,
};

function patternFor(language: CodeLanguage): RegExp {
  if (language === "pseudocode") {
    return TOKEN_PATTERN.pseudocode;
  }
  return TOKEN_PATTERN[language === "python" ? "hash" : "slashes"];
}

/**
 * Splits one line into colored pieces. The snippets are short and written for this
 * app, so a line-by-line pass is enough and avoids shipping a highlighting library.
 */
export function tokenizeLine(line: string, language: CodeLanguage): CodeToken[] {
  const pattern = patternFor(language);
  const keywords = KEYWORDS[language];
  const tokens: CodeToken[] = [];
  let plain = "";
  let lastIndex = 0;

  const push = (kind: CodeTokenKind, text: string) => {
    if (plain) {
      tokens.push({ kind: "plain", text: plain });
      plain = "";
    }
    tokens.push({ kind, text });
  };

  for (const match of line.matchAll(pattern)) {
    const [text, comment, string, number] = match;
    plain += line.slice(lastIndex, match.index);
    lastIndex = match.index + text.length;

    if (comment) {
      push("comment", text);
    } else if (string) {
      push("string", text);
    } else if (number) {
      push("number", text);
    } else if (keywords.has(text)) {
      push("keyword", text);
    } else {
      plain += text;
    }
  }

  plain += line.slice(lastIndex);
  if (plain) {
    tokens.push({ kind: "plain", text: plain });
  }
  return tokens;
}
