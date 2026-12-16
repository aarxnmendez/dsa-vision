import type { ReactNode } from "react";

interface ExplanationPanelShellProps {
  children: ReactNode;
}

/** Scrollable theory for the lesson's "Theory" tab; a query container for its layout. */
export function ExplanationPanelShell({ children }: ExplanationPanelShellProps) {
  return (
    <div className="@container h-full min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5">
      {children}
    </div>
  );
}
