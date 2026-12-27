import type { ReactNode } from "react";

interface StagePanelProps {
  title: string;
  /** What matters most of the panel, beside its title. */
  aside?: ReactNode;
  children: ReactNode;
}

/** A box under the stage with what is behind the step. */
export function StagePanel({ title, aside, children }: StagePanelProps) {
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

interface StagePanelsProps {
  /** Both as wide; if not, the first one gets more room. */
  areEven?: boolean;
  children: ReactNode;
}

/** Two of those boxes, side by side or, on a low screen, in a column by the stage. */
export function StagePanels({ areEven = false, children }: StagePanelsProps) {
  return (
    <div className="@container w-full shrink-0 short:w-[38%]">
      <div
        className={[
          "grid gap-2 @lg:gap-3 short:grid-cols-1 short:gap-1.5",
          areEven ? "grid-cols-2" : "grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]",
        ].join(" ")}
      >
        {children}
      </div>
    </div>
  );
}

/** A calculation and its result. */
export function PanelFormula({ children, result }: { children: ReactNode; result: ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 whitespace-nowrap text-xs font-bold @lg:text-sm">
      {children} =
      <span className="min-w-6 rounded-md border-2 border-edge bg-state-current px-1 text-center font-black leading-5 text-state-ink">
        {result}
      </span>
    </p>
  );
}
