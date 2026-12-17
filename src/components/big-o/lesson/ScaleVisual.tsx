import { useTranslation } from "react-i18next";
import {
  GROWTH_CLASSES,
  SECONDS_PER_OPERATION,
  UNIVERSE_AGE_SECONDS,
} from "../../../data/bigOLesson";
import { useNumberFormat } from "../../../hooks/useNumberFormat";
import { useDurationLabel } from "./useDurationLabel";
import { Swatch } from "./visualParts";

/** The time axis runs on a log scale from one microsecond to the age of the universe. */
const LOG_MIN = -6;
const LOG_MAX = Math.log10(UNIVERSE_AGE_SECONDS);
const SECONDS_PER_DAY = 86_400;
const SECONDS_PER_YEAR = 365.25 * SECONDS_PER_DAY;

const FAST_COLOR = "var(--color-state-done)";
const SLOW_COLOR = "var(--color-state-compare)";
const TOO_SLOW_COLOR = "var(--color-state-pivot)";

function axisShare(seconds: number): number {
  const position = (Math.log10(Math.max(seconds, 1e-6)) - LOG_MIN) / (LOG_MAX - LOG_MIN);
  return Math.min(Math.max(position, 0.015), 1);
}

function verdictColor(seconds: number): string {
  if (seconds < 1) {
    return FAST_COLOR;
  }
  return seconds < SECONDS_PER_DAY ? SLOW_COLOR : TOO_SLOW_COLOR;
}

const MARKERS = [
  { key: "oneSecond", seconds: 1, className: "" },
  { key: "oneDay", seconds: SECONDS_PER_DAY, className: "" },
  // Too close to "1 day" on narrow screens.
  { key: "oneYear", seconds: SECONDS_PER_YEAR, className: "max-sm:hidden" },
] as const;

/** How long each complexity family takes for n operations of one microsecond. */
export function ScaleVisual({ n }: { n: number }) {
  const { t } = useTranslation("bigO");
  const numberFormat = useNumberFormat();
  const durationLabel = useDurationLabel();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 py-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="font-mono text-2xl font-black tabular-nums text-on-surface sm:text-3xl">
          n = {numberFormat.format(n)}
        </p>
        <p className="rounded-lg border-2 border-surface-variant px-2 py-1 font-mono text-xs font-bold text-on-surface-variant">
          {t("visuals.scale.assumption")}
        </p>
      </div>

      <div role="table" aria-label={t("visuals.scale.tableAria", { n: numberFormat.format(n) })} className="flex flex-col gap-2.5">
        <div role="rowgroup" className="relative ml-[6rem] mr-0 h-4 sm:ml-[7rem] sm:mr-[9.5rem]" aria-hidden="true">
          {MARKERS.map((marker) => (
            <span
              key={marker.key}
              className={[
                "absolute -translate-x-1/2 whitespace-nowrap text-[10px] font-black uppercase tracking-wide text-on-surface-variant",
                marker.className,
              ].join(" ")}
              style={{ left: `${axisShare(marker.seconds) * 100}%` }}
            >
              {t(`visuals.scale.${marker.key}`)}
            </span>
          ))}
        </div>

        <div role="rowgroup" className="flex flex-col gap-2.5">
          {GROWTH_CLASSES.map((growthClass) => {
            const seconds = growthClass.operations(n) * SECONDS_PER_OPERATION;
            const isForever = !Number.isFinite(seconds) || seconds > UNIVERSE_AGE_SECONDS;
            const color = verdictColor(seconds);

            return (
              <div
                key={growthClass.id}
                role="row"
                className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-2 gap-y-1 sm:grid-cols-[6.5rem_minmax(0,1fr)_9rem]"
              >
                <span role="rowheader" className="flex items-center gap-1.5 whitespace-nowrap font-mono text-[11px] font-black text-on-surface sm:text-xs">
                  <Swatch color={growthClass.color} />
                  {growthClass.notation}
                </span>
                <span role="cell" className="relative h-7 rounded-lg border-2 border-edge bg-surface-container-low">
                  {MARKERS.map((marker) => (
                    <span
                      key={marker.key}
                      aria-hidden="true"
                      className={[
                        "absolute inset-y-0 border-l-2 border-dashed border-outline/60",
                        marker.className,
                      ].join(" ")}
                      style={{ left: `${axisShare(marker.seconds) * 100}%` }}
                    />
                  ))}
                  <span
                    className={[
                      "absolute inset-y-0 left-0 rounded-md border-r-2 border-edge transition-[width,background-color] duration-700 ease-out motion-reduce:transition-none",
                      isForever ? "bg-[repeating-linear-gradient(135deg,transparent_0_6px,rgb(0_0_0/0.18)_6px_12px)]" : "",
                    ].join(" ")}
                    style={{ width: `${axisShare(seconds) * 100}%`, backgroundColor: color }}
                  />
                </span>
                <span
                  role="cell"
                  className={[
                    "col-start-2 text-right font-mono text-xs font-black leading-tight tabular-nums sm:col-start-3",
                    isForever ? "text-error" : "text-on-surface",
                  ].join(" ")}
                >
                  {durationLabel(seconds)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-semibold text-on-surface-variant">
        <span className="inline-flex items-center gap-1.5">
          <Swatch color={FAST_COLOR} /> {t("visuals.scale.fast")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Swatch color={SLOW_COLOR} /> {t("visuals.scale.slow")}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Swatch color={TOO_SLOW_COLOR} /> {t("visuals.scale.tooSlow")}
        </span>
      </div>
    </div>
  );
}
