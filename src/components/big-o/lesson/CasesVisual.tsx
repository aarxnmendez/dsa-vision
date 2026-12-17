import { useTranslation } from "react-i18next";
import {
  PIECE_BASE_CLASS,
  PIECE_LIFT_CLASS,
  PIECE_STATE_CLASS,
} from "../../../constants/visualizerTokens";
import {
  SEARCH_TARGETS,
  SEARCH_VALUES,
  searchComparisons,
  type SearchCase,
} from "../../../data/bigOLesson";
import { VisualLabel } from "./visualParts";

interface CasesVisualProps {
  searchCase: SearchCase;
  /** Comparisons made so far. */
  progress: number;
}

/** Linear search over a fixed list, stopped after `progress` comparisons. */
export function CasesVisual({ searchCase, progress }: CasesVisualProps) {
  const { t } = useTranslation("bigO");
  const target = SEARCH_TARGETS[searchCase];
  const total = searchComparisons(searchCase);
  const foundIndex = SEARCH_VALUES.indexOf(target as never);
  const isDone = progress >= total;
  const currentIndex = progress - 1;

  const result = !isDone
    ? progress > 0
      ? t("visuals.cases.searching")
      : null
    : foundIndex === -1
      ? t("visuals.cases.notFound")
      : t("visuals.cases.found", { index: foundIndex });

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 py-2">
      <p className="flex items-center gap-2.5 text-sm font-bold text-on-surface-variant">
        {t("visuals.cases.target")}
        <span
          className={[
            PIECE_BASE_CLASS,
            PIECE_STATE_CLASS.queued,
            "flex size-11 items-center justify-center rounded-xl text-lg font-black tabular-nums",
          ].join(" ")}
        >
          {target}
        </span>
      </p>

      <ol className="grid w-full grid-cols-10 gap-1 sm:gap-2" aria-live="polite">
        {SEARCH_VALUES.map((value, index) => {
          const isCompared = index < progress;
          const isFound = isCompared && index === foundIndex;
          const isCurrent = index === currentIndex && !isFound;
          const stateClass = isFound
            ? [PIECE_STATE_CLASS.done, PIECE_LIFT_CLASS].join(" ")
            : isCurrent
              ? [PIECE_STATE_CLASS.compare, PIECE_LIFT_CLASS].join(" ")
              : isCompared
                ? [PIECE_STATE_CLASS.idle, "opacity-40"].join(" ")
                : PIECE_STATE_CLASS.idle;

          return (
            <li key={index} className="flex flex-col items-center gap-1.5">
              <span
                aria-hidden="true"
                className={[
                  "text-sm font-black text-primary transition-opacity",
                  index === currentIndex ? "opacity-100" : "opacity-0",
                ].join(" ")}
              >
                ▼
              </span>
              <span
                className={[
                  PIECE_BASE_CLASS,
                  stateClass,
                  "flex aspect-square w-full max-w-12 items-center justify-center rounded-lg text-sm font-black tabular-nums transition-all duration-300 sm:rounded-xl sm:text-base",
                ].join(" ")}
              >
                {value}
              </span>
              <span className="text-[10px] font-semibold tabular-nums text-on-surface-variant">
                [{index}]
              </span>
            </li>
          );
        })}
      </ol>

      <section className="flex w-full flex-col items-center gap-2">
        <VisualLabel>
          {t("visuals.cases.comparisons")} ·{" "}
          <span className="tabular-nums text-on-surface">
            {Math.min(progress, total)} / {SEARCH_VALUES.length}
          </span>
        </VisualLabel>
        <div className="grid w-full max-w-md grid-cols-10 gap-1" aria-hidden="true">
          {SEARCH_VALUES.map((_, index) => (
            <span
              key={index}
              className={[
                "h-3 rounded-full border-2",
                index < progress
                  ? "pop-in border-edge bg-state-compare"
                  : "border-dashed border-outline/60",
              ].join(" ")}
            />
          ))}
        </div>
        <p
          className={[
            "min-h-6 text-sm font-extrabold",
            isDone && foundIndex === -1 ? "text-error" : "text-on-surface",
          ].join(" ")}
        >
          {result}
        </p>
      </section>
    </div>
  );
}
