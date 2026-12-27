import { useTranslation } from "react-i18next";
import type { SetStep } from "../../types/hashing";
import { StagePanel } from "./StagePanels";

interface SetWorkPanelProps {
  step?: SetStep;
  /** Work of the whole operation with lists, which is the length of a full bar. */
  max: number;
}

/** The questions asked to a set, next to what they would have cost with a list. */
export function SetWorkPanel({ step, max }: SetWorkPanelProps) {
  const { t } = useTranslation("structures");
  const { lookups, comparisons } = step ?? { lookups: 0, comparisons: 0 };
  const rows = [
    {
      id: "set",
      label: t("hashing.set.withSet"),
      amount: lookups,
      note: t("hashing.set.questions", { count: lookups }),
      fill: "bg-state-done",
    },
    {
      id: "list",
      label: t("hashing.set.withList"),
      amount: comparisons,
      note: t("hashing.set.comparisons", { count: comparisons }),
      fill: "bg-state-pivot",
    },
  ];

  return (
    <div className="@container w-full shrink-0 short:w-[38%]">
      <StagePanel title={t("hashing.set.work")}>
        <dl className="flex flex-col gap-1.5">
          {rows.map(({ id, label, amount, note, fill }) => (
            <div
              key={id}
              className="grid grid-cols-[6.5rem_minmax(0,1fr)_7.5rem] items-center gap-x-2 text-xs font-semibold @lg:gap-x-3 short:grid-cols-[1fr_auto] @max-[11rem]:short:grid-cols-1"
            >
              <dt className="text-on-surface-variant">{label}</dt>
              <dd className="order-last whitespace-nowrap text-right font-extrabold tabular-nums text-on-surface short:order-none @max-[11rem]:short:text-left">
                {note}
              </dd>
              <span
                aria-hidden="true"
                className="h-3 overflow-hidden rounded-full border-2 border-outline-variant bg-surface-container-lowest short:col-span-full"
              >
                <span
                  className={`block h-full transition-[width] duration-300 ${fill}`}
                  style={{ width: `${max === 0 ? 0 : Math.min(amount / max, 1) * 100}%` }}
                />
              </span>
            </div>
          ))}
        </dl>
      </StagePanel>
    </div>
  );
}
