import type { ReactNode } from "react";

interface CanvasFocusViewProps {
  canvas: ReactNode;
  title?: string;
  detail?: string;
  playerControls: ReactNode;
}

/** Full-screen canvas with the current step and the player. */
export function CanvasFocusView({
  canvas,
  title,
  detail,
  playerControls,
}: CanvasFocusViewProps) {
  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-background">
      <div className="relative flex min-h-0 flex-1 flex-col px-3 pb-28 pt-3 sm:px-4">
        {canvas}
        {title && (
          <div className="pointer-events-none absolute left-7 top-6 z-20 max-w-md rounded-xl border-2 border-surface-variant bg-surface-container-lowest/95 px-4 py-2 shadow-sm">
            <p className="text-sm font-bold text-on-surface">{title}</p>
            <p className="text-xs text-on-surface-variant">{detail}</p>
          </div>
        )}
      </div>
      {playerControls}
    </div>
  );
}
