import { useTranslation } from "react-i18next";
import { PIECE_BASE_CLASS, PIECE_STATE_CLASS } from "../../../constants/visualizerTokens";
import { SAMPLE_VALUES } from "../../../data/bigOLesson";
import { Swatch, VisualLabel } from "./visualParts";

const FIXED_COLOR = "var(--color-state-idle)";
const LOOP_COLOR = "var(--color-state-current)";

/** A list of n items and the operation blocks that summing it costs. */
export function CountVisual({ n }: { n: number }) {
  const { t } = useTranslation("bigO");
  const items = SAMPLE_VALUES.slice(0, n);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-7 py-2 xl:gap-9">
      <section className="flex flex-col items-center gap-2.5">
        <VisualLabel>
          {t("visuals.count.list")} · n = {n}
        </VisualLabel>
        <ol className="flex flex-wrap justify-center gap-2">
          {items.map((value, index) => (
            <li
              key={index}
              className={[
                PIECE_BASE_CLASS,
                index === n - 1 ? PIECE_STATE_CLASS.current : PIECE_STATE_CLASS.idle,
                "pop-in flex size-10 items-center justify-center rounded-xl text-sm font-black tabular-nums transition-colors duration-300 sm:size-12 sm:text-base xl:size-14 xl:text-lg",
              ].join(" ")}
            >
              {value}
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col items-center gap-2.5">
        <VisualLabel>{t("visuals.count.operations")}</VisualLabel>
        <div className="flex max-w-2xl flex-wrap items-center justify-center gap-1.5">
          <span className="rounded-lg border-2 border-edge bg-state-idle px-2 py-1 font-mono text-xs font-bold text-on-surface xl:px-2.5 xl:py-1.5 xl:text-sm">
            total = 0
          </span>
          {items.map((_, index) => (
            <span
              key={index}
              title="total += x"
              className="pop-in flex size-7 items-center justify-center rounded-lg border-2 border-edge bg-state-current font-mono text-xs font-black text-state-ink depth sm:size-8 xl:size-9"
            >
              +
            </span>
          ))}
          <span className="rounded-lg border-2 border-edge bg-state-idle px-2 py-1 font-mono text-xs font-bold text-on-surface xl:px-2.5 xl:py-1.5 xl:text-sm">
            return
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-semibold text-on-surface-variant">
          <span className="inline-flex items-center gap-1.5">
            <Swatch color={FIXED_COLOR} /> 2 {t("visuals.count.fixed")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Swatch color={LOOP_COLOR} /> n {t("visuals.count.perElement")}
          </span>
        </div>
      </section>

      <p className="text-center font-mono text-2xl font-black text-on-surface sm:text-3xl xl:text-4xl">
        T(n) = <span className="text-primary">n</span> + 2 ={" "}
        <span className="tabular-nums">{n + 2}</span>
      </p>
    </div>
  );
}
