import { useEffect, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { DESKTOP_QUERY } from "../../constants/layout";
import {
  SPEED_DEFAULT_MS,
  clampPlaybackSpeed,
} from "../../constants/player";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import {
  isEditableTarget,
  isOverlayOpen,
  keepsArrowKeys,
  keepsSpaceKey,
} from "../../utils/keyboard";
import { NextLessonLink } from "../course/NextLessonLink";
import { guideTarget } from "../guide/guideSteps";
import { useLessonSetup } from "../layout/lessonSetup";
import { LessonSetupButton } from "../layout/LessonSetupButton";
import { Icon } from "../ui/Icon";
import { KeyboardHint } from "./KeyboardHint";

/**
 * Where the controls are drawn. A lesson shows the "stepper" (step counter and arrows)
 * in its narration card, the "bar" (data, play, timeline, speed) under the stage and the
 * "follow-up" (where to start, then the next lesson) below the narration. "full" joins
 * everything for the fullscreen view.
 */
export type PlayerControlsPart = "bar" | "stepper" | "follow-up" | "full";

export interface PlayerControlsProps {
  currentIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number;
  canGoBack: boolean;
  canGoForward: boolean;
  onNext: () => void;
  onPrev: () => void;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
  /** Jump to a step from the timeline; -1 is the idle state before the first step. */
  onSeek?: (index: number) => void;
  part?: PlayerControlsPart;
  /** Opens the lesson's theory; set while the theory is not on screen. */
  onOpenTheory?: () => void;
}

/** Playback rates offered by the speed chip, as multiples of the default step delay. */
const SPEED_RATES = [0.5, 1, 2, 4] as const;

function rateToDelay(rate: number): number {
  return clampPlaybackSpeed(Math.round(SPEED_DEFAULT_MS / rate));
}

function closestRateIndex(speed: number): number {
  let bestIndex = 0;
  let bestDistance = Infinity;
  SPEED_RATES.forEach((rate, index) => {
    const distance = Math.abs(rateToDelay(rate) - speed);
    if (distance < bestDistance) {
      bestIndex = index;
      bestDistance = distance;
    }
  });
  return bestIndex;
}

const ICON_BUTTON_CLASS = [
  "btn-3d btn-3d-sm flex shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-edge",
  "disabled:cursor-not-allowed disabled:opacity-40",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
].join(" ");

const NEUTRAL_BUTTON_CLASS = `${ICON_BUTTON_CLASS} bg-surface-container-lowest text-on-surface hover:bg-surface-container-low`;

const PRIMARY_BUTTON_CLASS = `${ICON_BUTTON_CLASS} bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container`;

export function PlayerControls({
  currentIndex,
  totalSteps,
  isPlaying,
  speed,
  canGoBack,
  canGoForward,
  onNext,
  onPrev,
  onPlay,
  onPause,
  onReset,
  onSpeedChange,
  onSeek,
  part = "full",
  onOpenTheory,
}: PlayerControlsProps) {
  const { t } = useTranslation("common");
  const setup = useLessonSetup();
  const closeSetup = setup?.close;
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const ownsKeyboard = part === "bar" || part === "full";
  const showsSetup = part === "bar" && isDesktop;

  // The docked setup panel covers the narration, so it makes way as soon as a step runs.
  useEffect(() => {
    if (showsSetup && (isPlaying || currentIndex >= 0)) {
      closeSetup?.();
    }
  }, [closeSetup, currentIndex, isPlaying, showsSetup]);

  useEffect(() => {
    if (!ownsKeyboard) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey ||
        isEditableTarget(event.target) ||
        isOverlayOpen()
      ) {
        return;
      }

      if (event.key === " ") {
        if (keepsSpaceKey(event.target) || totalSteps === 0) {
          return;
        }
        event.preventDefault();
        if (isPlaying) {
          onPause();
        } else {
          onPlay();
        }
      } else if (keepsArrowKeys(event.target)) {
        return;
      } else if (event.key === "ArrowRight" && canGoForward) {
        event.preventDefault();
        onNext();
      } else if (event.key === "ArrowLeft" && canGoBack) {
        event.preventDefault();
        onPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    canGoBack,
    canGoForward,
    isPlaying,
    onNext,
    onPause,
    onPlay,
    onPrev,
    ownsKeyboard,
    totalSteps,
  ]);

  const isIdle = currentIndex < 0;
  const isFinished = totalSteps > 0 && currentIndex === totalSteps - 1;
  const stepLabel = isIdle
    ? t("lesson.ready")
    : t("lesson.stepOf", { current: currentIndex + 1, total: totalSteps });

  const previousButton = (
    <button
      type="button"
      onClick={onPrev}
      disabled={!canGoBack}
      aria-label={t("lesson.previousStep")}
      title={t("lesson.previousStep")}
      className={`${NEUTRAL_BUTTON_CLASS} size-10`}
    >
      <Icon name="chevron_left" className="text-xl" filled={false} />
    </button>
  );

  const nextButton = (
    <button
      type="button"
      onClick={onNext}
      disabled={!canGoForward}
      aria-label={t("lesson.nextStep")}
      title={t("lesson.nextStep")}
      className={`${PRIMARY_BUTTON_CLASS} size-10`}
    >
      <Icon name="chevron_right" className="text-xl" filled={false} />
    </button>
  );

  if (part === "stepper") {
    // On a phone the timeline already has the count next to it.
    return (
      <div className="flex items-center justify-between gap-3 max-sm:hidden short:hidden">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-[11px] font-black uppercase tracking-wider text-on-surface-variant tabular-nums">
            {stepLabel}
          </span>
          <KeyboardHint arrows="steps" space="play" />
        </div>
        {isDesktop && (
          <div className="flex items-center gap-2">
            {previousButton}
            {nextButton}
          </div>
        )}
      </div>
    );
  }

  if (part === "follow-up") {
    if (isFinished) {
      return <NextLessonLink className="lesson-cta mt-2 lg:mt-3 low:mt-2 short:mt-1.5" />;
    }
    // Small screens already show both a tab for the theory and the data button.
    if (!isIdle || !isDesktop || (!setup && !onOpenTheory)) {
      return null;
    }
    return (
      <div className="mt-3 flex flex-wrap gap-2">
        {setup && (
          <button
            type="button"
            onClick={setup.open}
            className={`${NEUTRAL_BUTTON_CLASS} h-9 grow gap-1.5 px-3 text-sm font-extrabold`}
          >
            <Icon name="sliders" className="text-base" filled={false} />
            {t("lesson.changeData")}
          </button>
        )}
        {onOpenTheory && (
          <button
            type="button"
            onClick={onOpenTheory}
            className={`${NEUTRAL_BUTTON_CLASS} h-9 grow gap-1.5 px-3 text-sm font-extrabold`}
          >
            <Icon name="theory" className="text-base" filled={false} />
            {t("lesson.readTheory")}
          </button>
        )}
      </div>
    );
  }

  const progressPercent =
    totalSteps > 0 ? ((currentIndex + 1) / totalSteps) * 100 : 0;
  const rateIndex = closestRateIndex(speed);
  const nextRate = SPEED_RATES[(rateIndex + 1) % SPEED_RATES.length];

  // On desktop the arrows are in the narration card. On a phone they belong here, under
  // the timeline, always within reach of the thumb.
  const showsArrows = part === "full" || !isDesktop;
  const playLabel = isPlaying
    ? t("player.pause")
    : isFinished
      ? t("player.replay")
      : t("player.play");

  return (
    <div
      {...(part === "bar" ? guideTarget("controls") : {})}
      className="tactile-card flex w-full items-center gap-2 rounded-2xl bg-surface-container-lowest p-2 max-sm:flex-wrap max-sm:justify-between sm:gap-3"
    >
      {showsArrows && previousButton}

      {showsSetup && <LessonSetupButton onOpen={isPlaying ? onPause : undefined} />}

      <button
        type="button"
        onClick={isPlaying ? onPause : onPlay}
        disabled={totalSteps === 0}
        className={`${PRIMARY_BUTTON_CLASS} h-10 gap-1.5 px-3 text-sm font-extrabold sm:min-w-[7.75rem] sm:px-4`}
      >
        <Icon name={isPlaying ? "pause" : "play_arrow"} className="text-lg" />
        <span className="max-[379px]:sr-only">{playLabel}</span>
      </button>

      {showsArrows && nextButton}

      <button
        type="button"
        onClick={onReset}
        aria-label={t("player.reset")}
        title={t("player.reset")}
        className={`${NEUTRAL_BUTTON_CLASS} size-10 max-sm:-order-1`}
      >
        <Icon name="refresh" className="text-lg" filled={false} />
      </button>

      <div className="flex min-w-0 flex-1 items-center gap-2 px-1 max-sm:-order-2 max-sm:basis-full">
        <input
          type="range"
          min={-1}
          max={Math.max(totalSteps - 1, -1)}
          step={1}
          value={currentIndex}
          disabled={!onSeek || totalSteps === 0}
          onChange={(event) => onSeek?.(Number(event.target.value))}
          aria-label={t("lesson.seekAria")}
          aria-valuetext={stepLabel}
          className="tactile-range min-w-0 flex-1"
          style={{ "--range-progress": `${progressPercent}%` } as CSSProperties}
        />
        <span className="shrink-0 text-xs font-extrabold tabular-nums text-on-surface-variant">
          {Math.max(currentIndex + 1, 0)}/{totalSteps}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onSpeedChange(rateToDelay(nextRate))}
        aria-label={`${t("player.playbackSpeedAria")}: ${SPEED_RATES[rateIndex]}×`}
        title={t("player.speed")}
        className={`${NEUTRAL_BUTTON_CLASS} h-10 min-w-14 gap-1 px-2 text-sm font-extrabold tabular-nums`}
      >
        <Icon name="gauge" className="text-base max-sm:hidden" filled={false} />
        {SPEED_RATES[rateIndex]}×
      </button>
    </div>
  );
}
