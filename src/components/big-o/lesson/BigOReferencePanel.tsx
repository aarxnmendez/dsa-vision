import { useTranslation } from "react-i18next";
import { findGrowthClass } from "../../../data/bigOLesson";
import { CheatSheetLink } from "../../panels/CheatSheetLink";
import { NotationChip } from "./visualParts";

type Dimension = "time" | "space";

/** Reference of the complexity families for the Theory tab; two columns when wide. */
export function BigOReferencePanel() {
  const { t } = useTranslation("bigO");

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-5">
      <p className="text-sm leading-relaxed text-on-surface-variant">{t("reference.intro")}</p>
      {(["time", "space"] as Dimension[]).map((dimension) => {
        const rows = t(`reference.${dimension}.rows`, { returnObjects: true });
        return (
          <section key={dimension} className="flex flex-col gap-2">
            <h3 className="text-[11px] font-black uppercase tracking-wider text-on-surface-variant">
              {t(`reference.${dimension}.label`)}
            </h3>
            <ul className="grid gap-2 @xl:grid-cols-2">
              {rows.map((row) => {
                const { notation, color } = findGrowthClass(row.family);
                return (
                  <li
                    key={row.family}
                    className="flex flex-col gap-1 rounded-xl border-2 border-surface-variant bg-surface-container-lowest p-3"
                  >
                    <div className="flex items-center gap-2">
                      <NotationChip notation={notation} color={color} />
                      <span className="text-sm font-black text-on-surface">{row.name}</span>
                    </div>
                    <p className="text-sm leading-snug text-on-surface-variant">{row.description}</p>
                    <p className="text-xs font-semibold text-on-surface-variant">
                      <span className="font-black text-on-surface">{t("reference.examples")}:</span>{" "}
                      {row.examples}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
      <CheatSheetLink />
    </div>
  );
}
