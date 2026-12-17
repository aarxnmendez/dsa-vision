import { useTranslation } from "react-i18next";
import { DOMINANT_TERMS } from "../../../data/bigOLesson";
import { useNumberFormat } from "../../../hooks/useNumberFormat";
import { Swatch, VisualLabel } from "./visualParts";

/** Share of each term of 2n² + 20n + 100 in the total work for the current n. */
export function DominantVisual({ n }: { n: number }) {
  const { t } = useTranslation("bigO");
  const numberFormat = useNumberFormat();
  const percentFormat = useNumberFormat({ style: "percent", maximumFractionDigits: 1 });

  const terms = DOMINANT_TERMS.map((term) => ({ ...term, amount: term.value(n) }));
  const total = terms.reduce((sum, term) => sum + term.amount, 0);
  const leader = terms.reduce((best, term) => (term.amount > best.amount ? term : best));

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 py-2">
      <p className="text-center font-mono text-xl font-black text-on-surface sm:text-2xl">
        T(n) ={" "}
        {terms.map((term, index) => (
          <span key={term.id}>
            {index > 0 && " + "}
            <span
              className="rounded-md border-2 border-edge px-1.5 text-state-ink"
              style={{ backgroundColor: term.color }}
            >
              {term.label}
            </span>
          </span>
        ))}
      </p>

      <section className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <VisualLabel>{t("visuals.dominant.total")}</VisualLabel>
          <span className="font-mono text-sm font-black tabular-nums text-on-surface">
            {numberFormat.format(total)}
          </span>
        </div>
        <div
          className="flex h-14 w-full overflow-hidden rounded-xl border-2 border-edge bg-surface-container-low"
          aria-hidden="true"
        >
          {terms.map((term) => {
            const share = term.amount / total;
            return (
              <div
                key={term.id}
                className="flex min-w-0 items-center justify-center overflow-hidden border-edge font-mono text-sm font-black text-state-ink transition-[width] duration-700 ease-out motion-reduce:transition-none [&:not(:last-child)]:border-r-2"
                style={{ width: `${share * 100}%`, backgroundColor: term.color }}
              >
                {share > 0.14 && term.label}
              </div>
            );
          })}
        </div>
      </section>

      <ul className="flex flex-col gap-2">
        {terms.map((term) => {
          const share = term.amount / total;
          const isLeader = term.id === leader.id;
          return (
            <li
              key={term.id}
              className={[
                "flex items-center gap-3 rounded-xl border-2 px-3 py-2 transition-colors",
                isLeader
                  ? "border-edge bg-surface-container-lowest shadow-[0_2px_0_var(--color-edge-shadow)]"
                  : "border-transparent",
              ].join(" ")}
            >
              <Swatch color={term.color} />
              <span className="w-14 font-mono text-sm font-black text-on-surface">
                {term.label}
              </span>
              <span className="min-w-0 flex-1 font-mono text-sm font-semibold tabular-nums text-on-surface-variant">
                {numberFormat.format(term.amount)}
              </span>
              <span
                className={[
                  "font-mono text-sm font-black tabular-nums",
                  isLeader ? "text-on-surface" : "text-on-surface-variant",
                ].join(" ")}
              >
                {percentFormat.format(share)}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="text-center text-sm font-bold text-on-surface-variant">
        {t("visuals.dominant.verdict")}:{" "}
        <span className="font-mono font-black text-on-surface">{leader.label}</span>
        {leader.id === "quadratic" && (
          <>
            {" "}
            → <span className="font-mono font-black text-primary">O(n²)</span>
          </>
        )}
      </p>
    </div>
  );
}
