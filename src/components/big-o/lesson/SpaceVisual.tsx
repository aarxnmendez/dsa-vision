import { useTranslation } from "react-i18next";
import { PIECE_BASE_CLASS, PIECE_STATE_CLASS } from "../../../constants/visualizerTokens";
import { SAMPLE_VALUES, findGrowthClass } from "../../../data/bigOLesson";
import { NotationChip, VisualLabel } from "./visualParts";

const CELL_CLASS =
  "pop-in flex size-8 items-center justify-center rounded-lg text-xs font-black tabular-nums sm:size-9 xl:size-11 xl:text-sm";

function InputRow({ items }: { items: readonly number[] }) {
  const { t } = useTranslation("bigO");

  return (
    <div className="flex flex-col gap-1.5">
      <VisualLabel>
        {t("visuals.space.input")}{" "}
        <span className="font-semibold normal-case tracking-normal">
          ({t("visuals.space.inputNote")})
        </span>
      </VisualLabel>
      <ol className="flex flex-wrap gap-1.5 opacity-60">
        {items.map((value, index) => (
          <li
            key={index}
            className={[PIECE_BASE_CLASS, PIECE_STATE_CLASS.idle, CELL_CLASS].join(" ")}
          >
            {value}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Extra memory of reversing in place (two indexes) against building a reversed copy. */
export function SpaceVisual({ n }: { n: number }) {
  const { t } = useTranslation("bigO");
  const items = SAMPLE_VALUES.slice(0, n);
  const constant = findGrowthClass("constant");
  const linear = findGrowthClass("linear");

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-4 py-2 md:grid-cols-2 xl:gap-6">
      <section className="flex flex-col gap-3 rounded-2xl border-2 border-surface-variant p-3 sm:p-4 xl:gap-4 xl:p-5">
        <header className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-black text-on-surface">{t("visuals.space.inPlace")}</h3>
          <NotationChip notation={constant.notation} color={constant.color} />
        </header>
        <InputRow items={items} />
        <div className="flex flex-col gap-1.5">
          <VisualLabel>
            {t("visuals.space.extra")} · <span className="text-on-surface">2</span>
          </VisualLabel>
          <div className="flex gap-1.5">
            {["i", "j"].map((name) => (
              <span
                key={name}
                className={[PIECE_BASE_CLASS, PIECE_STATE_CLASS.current, CELL_CLASS, "font-mono"].join(" ")}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border-2 border-surface-variant p-3 sm:p-4 xl:gap-4 xl:p-5">
        <header className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-black text-on-surface">{t("visuals.space.copy")}</h3>
          <NotationChip notation={linear.notation} color="var(--color-state-pivot)" />
        </header>
        <InputRow items={items} />
        <div className="flex flex-col gap-1.5">
          <VisualLabel>
            {t("visuals.space.extra")} · <span className="tabular-nums text-on-surface">{n}</span>
          </VisualLabel>
          <ol className="flex flex-wrap gap-1.5">
            {items
              .map((value, index) => ({ value, index }))
              .reverse()
              .map(({ value, index }) => (
              <li
                key={index}
                className={[PIECE_BASE_CLASS, PIECE_STATE_CLASS.pivot, CELL_CLASS].join(" ")}
              >
                {value}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
