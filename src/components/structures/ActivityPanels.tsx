import { useTranslation } from "react-i18next";
import type { ActivityStep } from "../../types/techniques";
import { PanelChips } from "./PanelChips";
import { StagePanel, StagePanels } from "./StagePanels";

/** The question asked for each activity, and the ones that have been chosen. */
export function ActivityPanels({ step }: { step?: ActivityStep }) {
  const { t } = useTranslation("structures");
  const check = step?.check ?? null;
  const chosen = step?.chosen ?? [];

  return (
    <StagePanels>
      <StagePanel
        title={t("techniques.activities.check")}
        aside={
          check && (
            <span
              className={[
                "rounded-md border-2 border-edge px-2 text-xs font-black leading-5 text-state-ink @lg:text-sm",
                check.fits ? "bg-state-done" : "bg-state-compare",
              ].join(" ")}
            >
              {t(check.fits ? "techniques.activities.yes" : "techniques.activities.no")}
            </span>
          )
        }
      >
        <div className="flex min-h-9 items-center text-xs font-bold tabular-nums text-on-surface @lg:min-h-10 @lg:text-sm">
          {check ? <CheckText check={check} /> : (
            <p className="font-semibold leading-snug text-on-surface-variant">
              {t("techniques.activities.checkHint")}
            </p>
          )}
        </div>
      </StagePanel>
      <StagePanel
        title={t("techniques.activities.chosen")}
        aside={<span className="text-sm font-black @lg:text-base">{chosen.length}</span>}
      >
        <PanelChips
          chips={chosen.map((id) => ({ id, label: id }))}
          empty={t("techniques.activities.none")}
        />
      </StagePanel>
    </StagePanels>
  );
}

/** What is compared: two hours, or the activity with the ones that are already chosen. */
function CheckText({ check }: { check: NonNullable<ActivityStep["check"]> }) {
  const { t } = useTranslation("structures");
  const { id, otherId, hours, fits } = check;

  if (!hours) {
    return (
      <p className="leading-snug">
        {otherId
          ? t("techniques.activities.clash", { id, other: otherId })
          : t("techniques.activities.noClash", { id })}
      </p>
    );
  }
  return (
    <p className="flex items-center gap-2 @lg:gap-3">
      <Hour label={t("techniques.activities.starts")} hour={hours.start} />
      <span className="text-base font-black">{fits ? "≥" : "<"}</span>
      <Hour label={t("techniques.activities.freeFrom")} hour={hours.freeFrom} />
    </p>
  );
}

function Hour({ label, hour }: { label: string; hour: number }) {
  return (
    <span className="flex flex-col leading-tight @lg:flex-row @lg:items-baseline @lg:gap-1.5">
      <span className="whitespace-nowrap text-[10px] font-semibold text-on-surface-variant @lg:text-xs">
        {label}
      </span>
      <span className="text-sm font-black @lg:text-base">{hour}</span>
    </span>
  );
}
