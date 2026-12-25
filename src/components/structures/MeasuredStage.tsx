import { useRef, type ReactNode } from "react";
import { useElementSize, type ElementSize } from "../../hooks/useElementSize";

interface MeasuredStageProps {
  /** What the drawing shows, for those who cannot see it. */
  label: string;
  /** Draws the scene, once it is known how much room there is. */
  children: (view: ElementSize) => ReactNode;
}

/**
 * The stage of a lesson that places its pieces by hand, in pixels. The drawing is taken out
 * of the flow, so it never holds back a stage that has to shrink; if it does not fit in a
 * very small one, it scrolls.
 */
export function MeasuredStage({ label, children }: MeasuredStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const view = useElementSize(ref);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="relative min-h-[12rem] w-full min-w-0 flex-1 overflow-y-auto overflow-x-hidden short:min-h-0"
    >
      <div className="absolute inset-x-0 top-0">{view.width > 0 && children(view)}</div>
    </div>
  );
}
