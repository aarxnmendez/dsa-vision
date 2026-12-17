import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { generateSelectionSortSteps } from "../../algorithms/selectionSort";
import { APP_ROUTES } from "../../constants/routes";
import { buildBarHighlights } from "../../hooks/useSelectionSortVisualizer";
import { SortBarVisualizer } from "../visualizers/SortBarVisualizer";
import { Icon } from "../ui/Icon";

const DEMO_ARRAY = [42, 17, 63, 8, 35, 51, 24];
const STEP_INTERVAL_MS = 1100;
const RESTART_DELAY_MS = 2600;
/** Step shown when animations are reduced: a swap halfway through the sort. */
const STILL_STEP_RATIO = 0.55;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Live selection sort that loops on the home page, with its real narration. */
export function HeroDemo() {
  const { t, i18n } = useTranslation("catalog");
  const steps = useMemo(
    () => generateSelectionSortSteps(DEMO_ARRAY),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- locale drives the step copy
    [i18n.language],
  );
  const [isPaused, setIsPaused] = useState(prefersReducedMotion);
  const [stepIndex, setStepIndex] = useState(() =>
    isPaused ? Math.floor(steps.length * STILL_STEP_RATIO) : 0,
  );

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const isLastStep = stepIndex >= steps.length - 1;
    const timer = window.setTimeout(
      () => setStepIndex(isLastStep ? 0 : stepIndex + 1),
      isLastStep ? RESTART_DELAY_MS : STEP_INTERVAL_MS,
    );
    return () => window.clearTimeout(timer);
  }, [isPaused, stepIndex, steps.length]);

  const demoToggleLabel = isPaused ? t("home.demoPlay") : t("home.demoPause");
  const step = steps[Math.min(stepIndex, steps.length - 1)];

  return (
    <figure
      aria-label={t("home.demoAria")}
      className="tactile-card flex w-full flex-col overflow-hidden rounded-3xl bg-surface-container-lowest"
    >
      <div className="flex items-center justify-between gap-3 border-b-2 border-surface-variant px-4 py-3">
        <span className="text-sm font-black text-on-surface">
          {t("algorithms.selection-sort.title")}
        </span>
        <div className="flex items-center gap-2">
          <span className="whitespace-nowrap text-[11px] font-black tracking-wider tabular-nums text-on-surface-variant">
            {stepIndex + 1} / {steps.length}
          </span>
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={demoToggleLabel}
            title={demoToggleLabel}
            className="-my-1 flex size-8 cursor-pointer items-center justify-center rounded-lg text-on-surface transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary"
          >
            <Icon name={isPaused ? "play_arrow" : "pause"} className="text-base" />
          </button>
        </div>
      </div>

      <div aria-hidden="true" className="px-2 pt-2 sm:px-4">
        <SortBarVisualizer
          cells={step.array}
          highlights={buildBarHighlights(step)}
          stepTransitionMs={260}
          className="h-72"
        />
      </div>

      <figcaption className="flex items-end justify-between gap-4 border-t-2 border-surface-variant bg-surface-container-low px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-base font-black text-on-surface">{step.statusTitle}</p>
          <p className="line-clamp-2 min-h-10 text-sm leading-snug text-on-surface-variant">
            {step.statusDetail}
          </p>
        </div>
        <Link
          to={APP_ROUTES.selectionSort}
          className="btn-3d btn-3d-sm flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-edge bg-surface-container-lowest text-on-surface hover:bg-surface-container"
          aria-label={t("home.demoOpen")}
          title={t("home.demoOpen")}
        >
          <Icon name="arrow_forward" filled={false} />
        </Link>
      </figcaption>
    </figure>
  );
}
