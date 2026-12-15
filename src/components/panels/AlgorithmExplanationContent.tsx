import { useTranslation } from "react-i18next";
import { sectionLabelClass } from "../ui/sectionLabel";
import { CheatSheetLink } from "./CheatSheetLink";

export interface ComplexityRow {
  label: string;
  value: string;
}

export interface AlgorithmExplanationData {
  howItWorks: string;
  keyConcepts: string[];
  complexityRows: ComplexityRow[];
  whenToUse: string[];
}

type AlgorithmExplanationContentProps = AlgorithmExplanationData;

export function AlgorithmExplanationContent({
  howItWorks,
  keyConcepts,
  complexityRows,
  whenToUse,
}: AlgorithmExplanationContentProps) {
  const { t } = useTranslation("common");

  const bulletList = (items: string[]) => (
    <ul className="mt-2 flex flex-col gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2 font-body-md text-body-md leading-relaxed text-on-surface-variant"
        >
          <span className="shrink-0 font-bold text-primary">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );

  // Two columns once the panel is wide enough (the desktop stage); one on phones.
  return (
    <div className="mx-auto grid max-w-5xl gap-6 @xl:grid-cols-2 @xl:gap-x-8">
      <div className="flex flex-col gap-6">
        <section>
          <h3 className={sectionLabelClass}>{t("explanation.howItWorks")}</h3>
          <p className="mt-2 font-body-md text-body-md leading-relaxed text-on-surface">
            {howItWorks}
          </p>
        </section>

        <section>
          <h3 className={sectionLabelClass}>{t("explanation.keyConcepts")}</h3>
          {bulletList(keyConcepts)}
        </section>
      </div>

      <div className="flex flex-col gap-6">
        <section>
          <h3 className={sectionLabelClass}>{t("explanation.complexityBreakdown")}</h3>
          <div className="mt-2 overflow-hidden rounded-xl border-2 border-surface-variant">
            <table className="w-full text-left">
              <tbody>
                {complexityRows.map((row, index) => (
                  <tr
                    key={row.label}
                    className={
                      index % 2 === 0 ? "bg-surface-container-lowest" : "bg-surface-container-low"
                    }
                  >
                    <th
                      scope="row"
                      className="px-3 py-2.5 text-sm font-semibold leading-snug text-on-surface-variant"
                    >
                      {row.label}
                    </th>
                    <td className="px-3 py-2.5 text-right text-sm font-bold leading-snug text-primary">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <CheatSheetLink />
          </div>
        </section>

        <section>
          <h3 className={sectionLabelClass}>{t("explanation.whenToUse")}</h3>
          {bulletList(whenToUse)}
        </section>
      </div>
    </div>
  );
}
