import { useEffect, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import {
  BIG_O_CHAPTERS,
  SEARCH_CASES,
  type ChapterControl,
  type SearchCase,
} from "../../../data/bigOLesson";
import { useNumberFormat } from "../../../hooks/useNumberFormat";
import {
  isEditableTarget,
  isOverlayOpen,
  keepsArrowKeys,
  keepsSpaceKey,
} from "../../../utils/keyboard";
import type { PlayerControlsPart } from "../../controls/PlayerControls";
import { KeyboardHint } from "../../controls/KeyboardHint";
import { NextLessonLink } from "../../course/NextLessonLink";
import { guideTarget } from "../../guide/guideSteps";
import { Icon } from "../../ui/Icon";

export interface BigOLessonControlsProps {
  chapterIndex: number;
  onChapterChange: (index: number) => void;
  control: ChapterControl;
  isPlaying: boolean;
  onTogglePlay: () => void;
  sizeIndex: number;
  onSizeIndexChange: (index: number) => void;
  searchCase: SearchCase;
  onSearchCaseChange: (searchCase: SearchCase) => void;
  quizCorrect: number;
  quizTotal: number;
  onQuizReset: () => void;
  part?: PlayerControlsPart;
}

const BUTTON_CLASS = [
  "btn-3d btn-3d-sm flex shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-edge",
  "disabled:cursor-not-allowed disabled:opacity-40",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
].join(" ");

const NEUTRAL_BUTTON_CLASS = `${BUTTON_CLASS} bg-surface-container-lowest text-on-surface hover:bg-surface-container-low`;
const PRIMARY_BUTTON_CLASS = `${BUTTON_CLASS} bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container`;

/**
 * Controls of the Big-O lesson, drawn in the same places as a visualizer's player:
 * chapter navigation in the narration card and the chapter's own input in the bar.
 */
export function BigOLessonControls({
  chapterIndex,
  onChapterChange,
  control,
  isPlaying,
  onTogglePlay,
  sizeIndex,
  onSizeIndexChange,
  searchCase,
  onSearchCaseChange,
  quizCorrect,
  quizTotal,
  onQuizReset,
  part = "bar",
}: BigOLessonControlsProps) {
  const { t } = useTranslation("bigO");
  const numberFormat = useNumberFormat();
  const ownsKeyboard = part === "bar";
  const canAnimate = control.kind !== "quiz";
  const isFirst = chapterIndex === 0;
  const isLast = chapterIndex === BIG_O_CHAPTERS.length - 1;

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
        if (canAnimate && !keepsSpaceKey(event.target)) {
          event.preventDefault();
          onTogglePlay();
        }
      } else if (keepsArrowKeys(event.target)) {
        return;
      } else if (event.key === "ArrowRight" && !isLast) {
        event.preventDefault();
        onChapterChange(chapterIndex + 1);
      } else if (event.key === "ArrowLeft" && !isFirst) {
        event.preventDefault();
        onChapterChange(chapterIndex - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canAnimate, chapterIndex, isFirst, isLast, onChapterChange, onTogglePlay, ownsKeyboard]);

  if (part === "stepper") {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-[11px] font-black uppercase tracking-wider text-on-surface-variant tabular-nums">
              {t("chapterOf", { current: chapterIndex + 1, total: BIG_O_CHAPTERS.length })}
            </span>
            <KeyboardHint arrows="chapters" space="animate" />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChapterChange(chapterIndex - 1)}
              disabled={isFirst}
              aria-label={t("previousChapter")}
              title={t("previousChapter")}
              className={`${NEUTRAL_BUTTON_CLASS} size-10`}
            >
              <Icon name="chevron_left" className="text-xl" filled={false} />
            </button>
            <button
              type="button"
              onClick={() => onChapterChange(chapterIndex + 1)}
              disabled={isLast}
              aria-label={t("nextChapter")}
              title={t("nextChapter")}
              className={`${PRIMARY_BUTTON_CLASS} size-10`}
            >
              <Icon name="chevron_right" className="text-xl" filled={false} />
            </button>
          </div>
        </div>
        <nav aria-label={t("chaptersAria")} className="flex gap-1">
          {BIG_O_CHAPTERS.map((chapter, index) => (
            <button
              key={chapter}
              type="button"
              onClick={() => onChapterChange(index)}
              aria-current={index === chapterIndex ? "step" : undefined}
              aria-label={t("goToChapter", {
                number: index + 1,
                title: t(`chapters.${chapter}.title`),
              })}
              title={t(`chapters.${chapter}.title`)}
              className="group flex h-4 flex-1 cursor-pointer items-center"
            >
              <span
                className={[
                  "h-1.5 w-full rounded-full transition-colors",
                  index === chapterIndex
                    ? "bg-primary"
                    : "bg-surface-variant group-hover:bg-outline",
                ].join(" ")}
              />
            </button>
          ))}
        </nav>
      </div>
    );
  }

  if (part === "follow-up") {
    return isLast ? <NextLessonLink className="lesson-cta mt-3" /> : null;
  }

  const playButton = (label: string) => (
    <button
      type="button"
      onClick={onTogglePlay}
      aria-label={isPlaying ? t("controls.pause") : label}
      className={`${PRIMARY_BUTTON_CLASS} h-10 gap-1.5 px-3 text-sm font-extrabold sm:px-4`}
    >
      <Icon name={isPlaying ? "pause" : "play_arrow"} className="text-lg" />
      <span className="hidden sm:inline">{isPlaying ? t("controls.pause") : label}</span>
    </button>
  );

  return (
    <div
      {...guideTarget("controls")}
      className="tactile-card flex w-full items-center gap-2 rounded-2xl bg-surface-container-lowest p-2 sm:gap-3"
    >
      {control.kind === "size" && (
        <>
          {playButton(t("controls.animate"))}
          <div className="flex min-w-0 flex-1 items-center gap-2 px-1">
            <span className="shrink-0 font-mono text-sm font-black text-on-surface-variant">n</span>
            <input
              type="range"
              min={0}
              max={control.values.length - 1}
              step={1}
              value={sizeIndex}
              onChange={(event) => onSizeIndexChange(Number(event.target.value))}
              aria-label={t("controls.sizeAria")}
              aria-valuetext={`n = ${numberFormat.format(control.values[sizeIndex])}`}
              className="tactile-range min-w-0 flex-1"
              style={
                {
                  "--range-progress": `${(sizeIndex / Math.max(control.values.length - 1, 1)) * 100}%`,
                } as CSSProperties
              }
            />
          </div>
          <span className="min-w-16 shrink-0 rounded-lg border-2 border-edge bg-primary-fixed px-2 py-1.5 text-center font-mono text-sm font-black tabular-nums text-on-primary-fixed">
            {numberFormat.format(control.values[sizeIndex])}
          </span>
        </>
      )}

      {control.kind === "case" && (
        <>
          {playButton(t("controls.search"))}
          <div
            role="group"
            aria-label={t("controls.caseAria")}
            className="flex min-w-0 flex-1 justify-end gap-1.5 sm:gap-2"
          >
            {SEARCH_CASES.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === searchCase}
                onClick={() => onSearchCaseChange(option)}
                className={[
                  BUTTON_CLASS,
                  "h-10 min-w-0 flex-1 px-2 text-sm font-extrabold sm:max-w-32",
                  option === searchCase
                    ? "bg-primary-fixed text-on-primary-fixed"
                    : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
                ].join(" ")}
              >
                {t(`controls.cases.${option}`)}
              </button>
            ))}
          </div>
        </>
      )}

      {control.kind === "quiz" && (
        <>
          <p className="min-w-0 flex-1 px-2 text-sm font-extrabold tabular-nums text-on-surface">
            {t("controls.score", { correct: quizCorrect, total: quizTotal })}
          </p>
          <button
            type="button"
            onClick={onQuizReset}
            className={`${NEUTRAL_BUTTON_CLASS} h-10 gap-1.5 px-3 text-sm font-extrabold`}
          >
            <Icon name="refresh" className="text-base" filled={false} />
            {t("controls.retry")}
          </button>
        </>
      )}
    </div>
  );
}
