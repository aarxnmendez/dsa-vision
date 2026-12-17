import { useTranslation } from "react-i18next";
import { findGrowthClass, type GrowthClassId } from "../../../data/bigOLesson";
import { NotationChip } from "./visualParts";

interface Lane {
  id: GrowthClassId;
  labelKey: "access" | "walk" | "pairs";
  /** Cells filled on an n × n board. */
  filled: (n: number) => number;
}

const LANES: Lane[] = [
  { id: "constant", labelKey: "access", filled: () => 1 },
  { id: "linear", labelKey: "walk", filled: (n) => n },
  { id: "quadratic", labelKey: "pairs", filled: (n) => n * n },
];

/** The same n × n board filled by an O(1), an O(n) and an O(n²) snippet. */
export function ShapesVisual({ n }: { n: number }) {
  const { t } = useTranslation("bigO");
  const cells = Array.from({ length: n * n }, (_, index) => index);

  return (
    <div className="mx-auto grid w-full max-w-3xl grid-cols-3 gap-3 py-2 sm:gap-6">
      {LANES.map((lane) => {
        const growthClass = findGrowthClass(lane.id);
        const filled = lane.filled(n);

        return (
          <section key={lane.id} className="flex min-w-0 flex-col items-center gap-2.5">
            <NotationChip notation={growthClass.notation} color={growthClass.color} />
            <h3 className="min-h-[2.5em] text-center text-xs font-extrabold leading-tight text-on-surface sm:text-sm">
              {t(`visuals.shapes.${lane.labelKey}`)}
            </h3>
            <div
              className="grid aspect-square w-full max-w-[13rem] rounded-xl border-2 border-edge bg-surface-container-low p-1"
              style={{
                gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`,
                gap: n > 8 ? "1px" : "3px",
              }}
              aria-hidden="true"
            >
              {cells.map((cell) => {
                const isFilled = cell < filled;
                return (
                  <span
                    key={cell}
                    className={[
                      "rounded-[3px] transition-colors duration-300",
                      isFilled ? "pop-in border border-edge" : "bg-surface-variant/60",
                    ].join(" ")}
                    style={isFilled ? { backgroundColor: growthClass.color } : undefined}
                  />
                );
              })}
            </div>
            <p className="text-center text-xs font-bold tabular-nums text-on-surface-variant sm:text-sm">
              {t("operations", { count: filled })}
            </p>
          </section>
        );
      })}
    </div>
  );
}
