import { useId, useRef } from "react";
import { useTranslation } from "react-i18next";
import { GROWTH_CLASSES } from "../../../data/bigOLesson";
import { useElementSize } from "../../../hooks/useElementSize";
import { useNumberFormat } from "../../../hooks/useNumberFormat";
import { Swatch } from "./visualParts";

const X_MAX = 32;
const Y_MAX = 128;
const X_TICKS = [0, 8, 16, 24, 32];
const Y_TICKS = [0, 32, 64, 96, 128];
const PADDING = { top: 26, right: 14, bottom: 26, left: 40 };
const SAMPLE_STEP = 0.125;

/** Growth curves drawn from 1 up to the current n, with their values in a legend. */
export function CurvesVisual({ n }: { n: number }) {
  const { t } = useTranslation("bigO");
  const clipId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const { width, height } = useElementSize(containerRef);
  const valueFormat = useNumberFormat({ maximumFractionDigits: 1 });

  const plotWidth = Math.max(width - PADDING.left - PADDING.right, 0);
  const plotHeight = Math.max(height - PADDING.top - PADDING.bottom, 0);
  const x = (value: number) => PADDING.left + (value / X_MAX) * plotWidth;
  const y = (value: number) => PADDING.top + plotHeight - (Math.min(value, Y_MAX * 1.2) / Y_MAX) * plotHeight;

  const pathFor = (operations: (size: number) => number) => {
    const points: string[] = [];
    for (let size = 1; size <= n + 1e-9; size += SAMPLE_STEP) {
      points.push(`${points.length === 0 ? "M" : "L"}${x(size).toFixed(1)},${y(operations(size)).toFixed(1)}`);
    }
    return points.join(" ");
  };

  return (
    <div className="flex min-h-[16rem] w-full flex-1 flex-col gap-3 lg:flex-row">
      <div ref={containerRef} className="relative min-h-[13rem] min-w-0 flex-1">
        {width > 0 && height > 0 && (
          <svg
            width={width}
            height={height}
            className="absolute inset-0 overflow-visible"
            role="img"
            aria-label={t("visuals.curves.chartAria", { n })}
          >
            <defs>
              <clipPath id={clipId}>
                <rect x={PADDING.left} y={PADDING.top - 4} width={plotWidth + 4} height={plotHeight + 4} />
              </clipPath>
            </defs>

            {Y_TICKS.map((tick) => (
              <g key={`y-${tick}`}>
                <line
                  x1={PADDING.left}
                  x2={PADDING.left + plotWidth}
                  y1={y(tick)}
                  y2={y(tick)}
                  stroke="var(--color-surface-variant)"
                  strokeWidth={tick === 0 ? 2 : 1}
                />
                <text
                  x={PADDING.left - 8}
                  y={y(tick)}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className="fill-on-surface-variant text-[11px] font-semibold tabular-nums"
                >
                  {tick}
                </text>
              </g>
            ))}
            {X_TICKS.map((tick) => (
              <text
                key={`x-${tick}`}
                x={x(tick)}
                y={PADDING.top + plotHeight + 17}
                textAnchor="middle"
                className="fill-on-surface-variant text-[11px] font-semibold tabular-nums"
              >
                {tick}
              </text>
            ))}
            <text
              x={PADDING.left}
              y={PADDING.top - 12}
              className="fill-on-surface-variant text-[11px] font-bold"
            >
              {t("visuals.curves.axisOperations")}
            </text>

            <line
              x1={x(n)}
              x2={x(n)}
              y1={PADDING.top}
              y2={PADDING.top + plotHeight}
              stroke="var(--color-primary)"
              strokeWidth={2}
              strokeDasharray="4 4"
            />
            <text
              x={x(n)}
              y={PADDING.top - 12}
              textAnchor={n > X_MAX * 0.85 ? "end" : "middle"}
              className="fill-primary text-xs font-black tabular-nums"
            >
              n = {n}
            </text>

            <g clipPath={`url(#${clipId})`}>
              {GROWTH_CLASSES.map((growthClass) => {
                const d = pathFor(growthClass.operations);
                return (
                  <g key={growthClass.id}>
                    <path d={d} fill="none" stroke="var(--color-edge)" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                    <path d={d} fill="none" stroke={growthClass.color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                );
              })}
              {GROWTH_CLASSES.map((growthClass) => {
                const value = growthClass.operations(n);
                if (value > Y_MAX) {
                  return null;
                }
                return (
                  <circle
                    key={growthClass.id}
                    cx={x(n)}
                    cy={y(value)}
                    r={5}
                    fill={growthClass.color}
                    stroke="var(--color-edge)"
                    strokeWidth={2}
                  />
                );
              })}
            </g>
          </svg>
        )}
      </div>

      <ul className="grid shrink-0 grid-cols-2 gap-1.5 sm:grid-cols-3 lg:w-48 lg:grid-cols-1 lg:content-center">
        {[...GROWTH_CLASSES].reverse().map((growthClass) => {
          const value = growthClass.operations(n);
          const isOffChart = value > Y_MAX;
          return (
            <li
              key={growthClass.id}
              className="flex items-center gap-2 rounded-lg border-2 border-surface-variant bg-surface-container-lowest px-2 py-1.5"
            >
              <Swatch color={growthClass.color} />
              <span className="min-w-0 flex-1 truncate font-mono text-xs font-black text-on-surface">
                {growthClass.notation}
              </span>
              <span
                className={[
                  "font-mono text-xs font-bold tabular-nums",
                  isOffChart ? "text-error" : "text-on-surface-variant",
                ].join(" ")}
                title={isOffChart ? t("visuals.curves.offChart") : undefined}
              >
                {valueFormat.format(value)}
                {isOffChart && " ↑"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
