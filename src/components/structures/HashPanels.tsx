import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useNumberFormat } from "../../hooks/useNumberFormat";
import {
  OPEN_CAPACITY,
  type HashSum,
  type ProbeFormula,
  type ProbingKind,
} from "../../types/hashing";

interface HashPanelProps {
  title: string;
  /** What matters most of the panel, beside its title. */
  aside?: ReactNode;
  children: ReactNode;
}

/** A box under the stage with the arithmetic behind the step. */
export function HashPanel({ title, aside, children }: HashPanelProps) {
  return (
    <section className="flex min-w-0 flex-col gap-1.5 rounded-xl border-2 border-surface-variant bg-surface-container-low p-2 @lg:gap-2 @lg:p-3 short:gap-0.5 short:p-1.5">
      <div className="flex min-h-6 flex-wrap items-center justify-between gap-x-2 tabular-nums text-on-surface">
        <h2 className="text-[11px] font-bold leading-tight text-on-surface-variant @lg:uppercase @lg:tracking-wider">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

/** Two of those boxes, side by side or, on a low screen, in a column by the stage. */
export function HashPanels({ children }: { children: ReactNode }) {
  return (
    <div className="@container w-full shrink-0 short:w-[38%]">
      <div className="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] gap-2 @lg:gap-3 short:grid-cols-1 short:gap-1.5">
        {children}
      </div>
    </div>
  );
}

/** A calculation and its result, which is the place in the table to go to. */
export function HashFormula({ children, result }: { children: ReactNode; result: number }) {
  return (
    <p className="flex items-center gap-1.5 whitespace-nowrap text-xs font-bold @lg:text-sm">
      {children} =
      <span className="min-w-6 rounded-md border-2 border-edge bg-state-current px-1 text-center font-black leading-5 text-state-ink">
        {result}
      </span>
    </p>
  );
}

/** From a key to its bucket, with the codes of its letters. */
export function HashSumPanel({ sum }: { sum: HashSum | null }) {
  const { t } = useTranslation("structures");

  return (
    <HashPanel
      title={t("hashing.function")}
      aside={
        sum && sum.index !== null ? (
          <HashFormula result={sum.index}>
            {sum.total} % {sum.capacity}
          </HashFormula>
        ) : null
      }
    >
      <div className="flex min-h-9 items-center gap-0.5 font-bold tabular-nums text-on-surface @lg:min-h-10 @lg:gap-1.5">
        {sum ? (
          <>
            {sum.codes.map((code, index) => (
              <span
                key={index}
                className="flex min-w-0 max-w-9 flex-1 flex-col items-center rounded-md bg-surface-container-lowest py-0.5 leading-tight"
              >
                <span className="text-sm font-black">{sum.key[index]}</span>
                <span className="text-[10px] font-semibold tracking-tight text-on-surface-variant @lg:text-[11px] @max-[11rem]:hidden">
                  {code}
                </span>
              </span>
            ))}
            <span className="ml-0.5 whitespace-nowrap text-xs @lg:text-sm">= {sum.total}</span>
          </>
        ) : (
          <p className="text-xs font-semibold leading-snug text-on-surface-variant">
            {t("hashing.functionHint")}
          </p>
        )}
      </div>
    </HashPanel>
  );
}

/** The sums behind a probe: the slot of the key itself and the length of its jumps. */
export function ProbePanel({ formula, kind }: { formula: ProbeFormula | null; kind: ProbingKind }) {
  const { t } = useTranslation("structures");

  return (
    <HashPanel
      title={t("hashing.function")}
      aside={
        formula && formula.from !== null ? (
          <HashFormula result={formula.index}>
            ({formula.from} + {formula.stride}) % {OPEN_CAPACITY}
          </HashFormula>
        ) : null
      }
    >
      <div className="flex min-h-9 flex-col justify-center whitespace-nowrap text-xs font-bold tabular-nums text-on-surface @lg:min-h-10 @lg:text-sm @max-[11rem]:text-[10px]">
        {formula ? (
          <>
            <p className="flex items-center gap-1.5">
              <PanelTerm>{t("hashing.open.home")}</PanelTerm>
              {formula.key} % {OPEN_CAPACITY} = {formula.key % OPEN_CAPACITY}
            </p>
            {formula.stride !== null && (
              <p className="flex items-center gap-1.5">
                <PanelTerm>{t("hashing.open.stride")}</PanelTerm>
                {kind === "double" && `1 + ${formula.key} % ${OPEN_CAPACITY - 1} = `}
                {formula.stride}
              </p>
            )}
          </>
        ) : (
          <p className="whitespace-normal font-semibold leading-snug text-on-surface-variant @lg:text-xs">
            {t(`hashing.open.hint.${kind}`)}
          </p>
        )}
      </div>
    </HashPanel>
  );
}

function PanelTerm({ children }: { children: ReactNode }) {
  return <span className="font-semibold text-on-surface-variant">{children}</span>;
}

interface LoadPanelProps {
  size: number;
  capacity: number;
  /** Load from which the table grows, if it does. */
  limit?: number;
  /** Slots that hold no key and yet make searches longer. */
  marks?: number;
  /** Whether the step is about it. */
  isChecked?: boolean;
}

/** How full a table is, next to how full it can get. */
export function LoadPanel({
  size,
  capacity,
  limit,
  marks = 0,
  isChecked = false,
}: LoadPanelProps) {
  const { t } = useTranslation("structures");
  const format = useNumberFormat({ maximumFractionDigits: 2 });
  const load = size / capacity;
  const isOver = limit !== undefined && load > limit;
  const share = (part: number) => `${Math.min(part / capacity, 1) * 100}%`;

  return (
    <HashPanel
      title={t("hashing.load")}
      aside={
        <p className="flex items-baseline gap-1.5 whitespace-nowrap">
          <span className="text-xs font-semibold text-on-surface-variant">
            {size}/{capacity}
          </span>
          <span className="text-sm font-black @lg:text-base">{format.format(load)}</span>
        </p>
      }
    >
      <div className="flex min-h-9 flex-col justify-center gap-1.5 @lg:min-h-10 short:min-h-0">
        <div
          className={[
            "relative flex h-3.5 overflow-hidden rounded-full border-2 bg-surface-container-lowest transition-colors",
            isChecked ? "border-edge" : "border-outline-variant",
          ].join(" ")}
        >
          <div
            className={`h-full transition-[width,background-color] duration-300 ${isOver ? "bg-state-pivot" : "bg-state-done"}`}
            style={{ width: share(size) }}
          />
          <div
            className="h-full bg-outline-variant transition-[width] duration-300"
            style={{ width: share(marks) }}
          />
          {limit !== undefined && (
            <span className="absolute inset-y-0 w-0.5 bg-edge" style={{ left: `${limit * 100}%` }} />
          )}
        </div>
        <p className="text-[10px] font-semibold leading-tight text-on-surface-variant @lg:text-[11px] short:hidden">
          {limit === undefined
            ? t("hashing.open.marks", { count: marks })
            : t("hashing.limit", { limit: format.format(limit) })}
        </p>
      </div>
    </HashPanel>
  );
}
