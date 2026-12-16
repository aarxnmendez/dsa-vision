import { cloneElement, useRef, type ReactElement, type ReactNode } from "react";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import type { PlayerControlsProps } from "../controls/PlayerControls";

interface CanvasFocusViewProps {
  canvas: ReactNode;
  legend: ReactNode;
  /** State of the algorithm beside the drawing, such as its queue and its output. */
  panels?: ReactNode;
  title?: string;
  detail?: string;
  /** A `<PlayerControls />` element; it is drawn with every control. */
  playerControls: ReactElement<PlayerControlsProps>;
}

/** Full-screen canvas with the current step, the legend and the player. */
export function CanvasFocusView({
  canvas,
  legend,
  panels,
  title,
  detail,
  playerControls,
}: CanvasFocusViewProps) {
  const viewRef = useRef<HTMLDivElement>(null);
  useFocusTrap(viewRef);

  return (
    <div
      ref={viewRef}
      tabIndex={-1}
      className="stage-in fixed inset-0 z-[90] flex flex-col gap-3 bg-background p-3 focus:outline-none sm:p-4"
    >
      <div className="relative flex min-h-0 flex-1 flex-col">
        {canvas}
        {title && (
          <div
            aria-live="polite"
            className="pointer-events-none absolute left-3 top-3 z-20 max-w-[min(34rem,calc(100%-8rem))] rounded-xl border-2 border-edge bg-surface-container-lowest/95 px-4 py-2 shadow-[3px_3px_0_var(--color-edge-shadow)]"
          >
            <p className="text-sm font-black leading-snug text-on-surface">{title}</p>
            <p className="line-clamp-2 text-xs leading-snug text-on-surface-variant">
              {detail}
            </p>
          </div>
        )}
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 hidden rounded-xl bg-surface-container-lowest/90 px-3 py-2 md:block [@media(max-height:500px)]:hidden">
          {legend}
        </div>
      </div>
      {panels && (
        <div className="shrink-0 [@media(max-height:500px)]:hidden">{panels}</div>
      )}
      <div className="mx-auto w-full max-w-3xl shrink-0">
        {cloneElement(playerControls, { part: "full" })}
      </div>
    </div>
  );
}
