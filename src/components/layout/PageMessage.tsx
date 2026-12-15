import type { ReactNode } from "react";

interface PageMessageProps {
  eyebrow?: string;
  title: string;
  detail: string;
  /** Links or buttons that lead out of the message. */
  children: ReactNode;
}

export const MESSAGE_ACTION_CLASS =
  "btn-3d btn-3d-sm inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-edge px-5 text-sm font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Full-page message for addresses that do not exist and pages that failed to load. */
export function PageMessage({ eyebrow, title, detail, children }: PageMessageProps) {
  return (
    <div className="flex min-h-[70dvh] flex-1 flex-col items-center justify-center gap-4 px-6 py-8 text-center">
      {eyebrow && (
        <span className="rounded-full border-2 border-edge bg-state-compare px-3 py-1 text-xs font-black uppercase tracking-wider text-state-ink shadow-[0_2px_0_var(--color-edge-shadow)]">
          {eyebrow}
        </span>
      )}
      <h1 className="max-w-xl text-balance font-display text-3xl font-black leading-tight tracking-tight text-on-surface sm:text-4xl">
        {title}
      </h1>
      <p className="max-w-md text-pretty text-base leading-relaxed text-on-surface-variant">
        {detail}
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}
