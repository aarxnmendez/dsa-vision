import type { CSSProperties, ReactNode } from "react";

/** Small uppercase heading used inside the Big-O visuals. */
export function VisualLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={[
        "text-[11px] font-black uppercase tracking-wider text-on-surface-variant",
        className,
      ].join(" ")}
    >
      {children}
    </h3>
  );
}

/** Complexity chip filled with its family colour, e.g. "O(n²)". */
export function NotationChip({
  notation,
  color,
  className = "",
}: {
  notation: string;
  color: string;
  className?: string;
}) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-lg border-2 border-edge px-2 py-0.5 font-mono text-xs font-black text-state-ink",
        className,
      ].join(" ")}
      style={{ backgroundColor: color } as CSSProperties}
    >
      {notation}
    </span>
  );
}

/** Square colour sample for inline legends. */
export function Swatch({ color, className = "" }: { color: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={["inline-block size-3 shrink-0 rounded-[4px] border-2 border-edge", className].join(" ")}
      style={{ backgroundColor: color }}
    />
  );
}
