import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CODE_LANGUAGES,
  selectCode,
  type CodeBundle,
  type CodeLanguage,
} from "../../data/codeBundle";
import { CODE_ACTIVE_LINE_CLASS } from "../../constants/visualizerTokens";
import { resolveAppLocale } from "../../i18n/localePreference";
import { readCodeLanguage, storeCodeLanguage } from "../../utils/codeLanguagePreference";
import { tokenizeLine, type CodeTokenKind } from "../../utils/highlightCode";
import { CopyCodeButton } from "./CopyCodeButton";
import { LanguageSelector } from "./LanguageSelector";
import { CodePanelStepFooter } from "./CodePanelStepFooter";

type PlainLanguage = Exclude<CodeLanguage, "c">;

const PLAIN_LANGUAGES = CODE_LANGUAGES.filter((language) => language !== "c");
const NO_LINES: string[] = [];

interface CodePanelProps {
  code?: CodeBundle;
  /** Key of the instruction the current step runs; each language maps it to its line. */
  activeKey?: string;
  /** Lessons that still point at line numbers instead of keys. */
  codeByLanguage?: Record<PlainLanguage, string[]>;
  activeLine?: number;
  activeLineByLanguage?: Partial<Record<PlainLanguage, number>>;
  stepExplanation?: string;
  stepFormula?: string;
  showStepFooter?: boolean;
}

const TOKEN_CLASS: Record<CodeTokenKind, string> = {
  plain: "",
  comment: "text-code-muted",
  keyword: "text-code-keyword",
  string: "text-code-string",
  number: "text-code-number",
};

/** Lines kept visible around the active one when the panel scrolls to it. */
const SCROLL_CONTEXT_LINES = 2;

export function CodePanel({
  code,
  activeKey,
  codeByLanguage,
  activeLine: plainActiveLine,
  activeLineByLanguage,
  stepExplanation,
  stepFormula,
  showStepFooter = true,
}: CodePanelProps) {
  const { i18n } = useTranslation();
  const [preferredLanguage, setLanguage] = useState<CodeLanguage>(readCodeLanguage);
  const plainLanguage = preferredLanguage === "c" ? "python" : preferredLanguage;
  const language = code ? preferredLanguage : plainLanguage;
  const scrollRef = useRef<HTMLDivElement>(null);
  const compiled = code
    ? selectCode(code, language, resolveAppLocale(i18n.language))
    : undefined;
  const lines = compiled?.lines ?? codeByLanguage?.[plainLanguage] ?? NO_LINES;
  const activeLine = compiled
    ? compiled.lineByKey[activeKey ?? ""]
    : (activeLineByLanguage?.[plainLanguage] ?? plainActiveLine);
  const tokenizedLines = useMemo(
    () => lines.map((line) => tokenizeLine(line, language)),
    [language, lines],
  );

  const handleLanguageChange = (nextLanguage: CodeLanguage) => {
    setLanguage(nextLanguage);
    storeCodeLanguage(nextLanguage);
  };

  // Follow the running instruction when the snippet is taller than the panel. The panel
  // also changes size on its own: its tab opens, or a longer explanation takes room.
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) {
      return;
    }
    const revealActiveLine = () => {
      const line = container.querySelector<HTMLElement>("[data-active-line]");
      if (!line) {
        container.scrollTo({ top: 0 });
        return;
      }
      // A panel with room for a few lines keeps the running one in the middle.
      const margin = Math.max(
        0,
        Math.min(
          line.offsetHeight * SCROLL_CONTEXT_LINES,
          (container.clientHeight - line.offsetHeight) / 2,
        ),
      );
      const top = line.offsetTop - margin;
      const bottom = line.offsetTop + line.offsetHeight + margin;
      if (top < container.scrollTop) {
        container.scrollTo({ top });
      } else if (bottom > container.scrollTop + container.clientHeight) {
        container.scrollTo({ top: Math.min(top, bottom - container.clientHeight) });
      }
    };
    revealActiveLine();
    const observer = new ResizeObserver(revealActiveLine);
    observer.observe(container);
    return () => observer.disconnect();
  }, [activeLine, lines]);

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b-2 border-surface-variant bg-surface-container-lowest p-1.5">
        <LanguageSelector
          value={language}
          onChange={handleLanguageChange}
          languages={code ? CODE_LANGUAGES : PLAIN_LANGUAGES}
        />
        <CopyCodeButton code={lines.join("\n")} />
      </div>
      <div
        ref={scrollRef}
        className="relative min-h-0 min-w-0 flex-1 overflow-auto bg-code-bg motion-safe:scroll-smooth"
      >
        <div className="min-w-max py-3 font-mono text-[13px] leading-relaxed">
          {tokenizedLines.map((tokens, index) => {
            const lineNumber = index + 1;
            const isActive = lineNumber === activeLine;

            return (
              <div
                key={lineNumber}
                data-active-line={isActive || undefined}
                className={[
                  "flex whitespace-pre border-l-4 py-0.5 pl-2 pr-4",
                  isActive
                    ? CODE_ACTIVE_LINE_CLASS
                    : "border-transparent text-code-text/85",
                ].join(" ")}
              >
                <span className="w-7 shrink-0 select-none pr-3 text-right tabular-nums text-code-muted">
                  {lineNumber}
                </span>
                <span className="whitespace-pre">
                  {tokens.length === 0
                    ? " "
                    : tokens.map((token, tokenIndex) => (
                        <span key={tokenIndex} className={TOKEN_CLASS[token.kind]}>
                          {token.text}
                        </span>
                      ))}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {showStepFooter && (
        <CodePanelStepFooter
          stepExplanation={stepExplanation}
          stepFormula={stepFormula}
        />
      )}
    </div>
  );
}
