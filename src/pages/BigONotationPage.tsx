import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { BigOLessonControls } from "../components/big-o/lesson/BigOLessonControls";
import { BigOReferencePanel } from "../components/big-o/lesson/BigOReferencePanel";
import { CasesVisual } from "../components/big-o/lesson/CasesVisual";
import { CountVisual } from "../components/big-o/lesson/CountVisual";
import { CurvesVisual } from "../components/big-o/lesson/CurvesVisual";
import { DominantVisual } from "../components/big-o/lesson/DominantVisual";
import { QuizVisual, type QuizAnswers } from "../components/big-o/lesson/QuizVisual";
import { ScaleVisual } from "../components/big-o/lesson/ScaleVisual";
import { ShapesVisual } from "../components/big-o/lesson/ShapesVisual";
import { SpaceVisual } from "../components/big-o/lesson/SpaceVisual";
import { useDurationLabel } from "../components/big-o/lesson/useDurationLabel";
import { AlgorithmPageShell } from "../components/layout/AlgorithmPageShell";
import { VisualizerLayout } from "../components/layout/VisualizerLayout";
import { CodePanel } from "../components/panels/CodePanel";
import { ExplanationPanelShell } from "../components/panels/ExplanationPanelShell";
import {
  BIG_O_CHAPTERS,
  CHAPTER_CONTROLS,
  DOMINANT_TERMS,
  QUIZ_QUESTIONS,
  SECONDS_PER_OPERATION,
  SEARCH_VALUES,
  findGrowthClass,
  searchComparisons,
  type BigOChapterId,
  type SearchCase,
} from "../data/bigOLesson";
import { BIG_O_CHAPTER_CODE, BIG_O_CHAPTER_FOCUS } from "../data/bigOLessonCode";
import { useNumberFormat } from "../hooks/useNumberFormat";

const CHAPTER_PARAM = "chapter";
const SEARCH_TICK_MS = 600;

function readChapterIndex(value: string | null): number {
  const index = Number(value ?? "1") - 1;
  return Number.isInteger(index) && index >= 0 && index < BIG_O_CHAPTERS.length ? index : 0;
}

function defaultSizeIndex(chapter: BigOChapterId): number {
  const control = CHAPTER_CONTROLS[chapter];
  return control.kind === "size" ? control.defaultIndex : 0;
}

/**
 * The Big-O lesson: eight short chapters, each with an interactive visual. It uses the
 * same frame as the visualizers, with chapters in place of steps.
 */
export function BigONotationPage() {
  const { t } = useTranslation("bigO");
  const numberFormat = useNumberFormat({ maximumFractionDigits: 1 });
  const percentFormat = useNumberFormat({ style: "percent", maximumFractionDigits: 1 });
  const durationLabel = useDurationLabel();
  const [searchParams, setSearchParams] = useSearchParams();
  const chapterIndex = readChapterIndex(searchParams.get(CHAPTER_PARAM));
  const chapter = BIG_O_CHAPTERS[chapterIndex];
  const control = CHAPTER_CONTROLS[chapter];

  const [sizeIndexes, setSizeIndexes] = useState<Partial<Record<BigOChapterId, number>>>({});
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchCase, setSearchCase] = useState<SearchCase>("worst");
  const [searchProgress, setSearchProgress] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers>({});
  const [questionIndex, setQuestionIndex] = useState(0);

  const sizeIndex = sizeIndexes[chapter] ?? defaultSizeIndex(chapter);
  const n = control.kind === "size" ? control.values[sizeIndex] : SEARCH_VALUES.length;
  const searchTotal = searchComparisons(searchCase);
  const quizCorrect = QUIZ_QUESTIONS.filter(
    (question) => quizAnswers[question.id] === question.answer,
  ).length;

  const setSizeIndex = useCallback(
    (index: number) => setSizeIndexes((previous) => ({ ...previous, [chapter]: index })),
    [chapter],
  );

  const goToChapter = useCallback(
    (index: number) => {
      const next = Math.min(Math.max(index, 0), BIG_O_CHAPTERS.length - 1);
      setIsPlaying(false);
      setSearchParams(next === 0 ? {} : { [CHAPTER_PARAM]: String(next + 1) }, {
        replace: true,
        preventScrollReset: true,
      });
    },
    [setSearchParams],
  );

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (control.kind === "size" && sizeIndex >= control.values.length - 1) {
      setSizeIndex(0);
    }
    if (control.kind === "case" && searchProgress >= searchTotal) {
      setSearchProgress(0);
    }
    setIsPlaying(control.kind !== "quiz");
  }, [control, isPlaying, searchProgress, searchTotal, setSizeIndex, sizeIndex]);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    if (control.kind === "size") {
      const timer = window.setTimeout(() => {
        if (sizeIndex >= control.values.length - 1) {
          setIsPlaying(false);
        } else {
          setSizeIndex(sizeIndex + 1);
        }
      }, control.tickMs);
      return () => window.clearTimeout(timer);
    }

    if (control.kind === "case") {
      const timer = window.setTimeout(() => {
        if (searchProgress >= searchTotal) {
          setIsPlaying(false);
        } else {
          setSearchProgress(searchProgress + 1);
        }
      }, SEARCH_TICK_MS);
      return () => window.clearTimeout(timer);
    }
  }, [control, isPlaying, searchProgress, searchTotal, setSizeIndex, sizeIndex]);

  const changeSearchCase = (nextCase: SearchCase) => {
    setSearchCase(nextCase);
    setSearchProgress(0);
    setIsPlaying(true);
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuestionIndex(0);
  };

  const liveText = (): string => {
    switch (chapter) {
      case "count":
        return t("chapters.count.live", { n, ops: n + 2 });
      case "shapes":
        return t("chapters.shapes.live", { n, n2: n * n });
      case "dominant": {
        const amounts = DOMINANT_TERMS.map((term) => term.value(n));
        const total = amounts.reduce((sum, amount) => sum + amount, 0);
        return t("chapters.dominant.live", {
          n: numberFormat.format(n),
          share: percentFormat.format(amounts[0] / total),
        });
      }
      case "curves":
        return t("chapters.curves.live", {
          n,
          quadratic: numberFormat.format(findGrowthClass("quadratic").operations(n)),
          log: numberFormat.format(findGrowthClass("log").operations(n)),
        });
      case "scale":
        return t("chapters.scale.live", {
          n: numberFormat.format(n),
          linearithmic: durationLabel(
            findGrowthClass("linearithmic").operations(n) * SECONDS_PER_OPERATION,
          ),
          quadratic: durationLabel(
            findGrowthClass("quadratic").operations(n) * SECONDS_PER_OPERATION,
          ),
        });
      case "cases":
        return t("chapters.cases.live", {
          comparisons: Math.min(searchProgress, searchTotal),
          n: SEARCH_VALUES.length,
        });
      case "space":
        return t("chapters.space.live", { n });
      case "quiz":
        return t("chapters.quiz.live", { correct: quizCorrect, total: QUIZ_QUESTIONS.length });
    }
  };

  const visual = (() => {
    switch (chapter) {
      case "count":
        return <CountVisual n={n} />;
      case "shapes":
        return <ShapesVisual n={n} />;
      case "dominant":
        return <DominantVisual n={n} />;
      case "curves":
        return <CurvesVisual n={n} />;
      case "scale":
        return <ScaleVisual n={n} />;
      case "cases":
        return <CasesVisual searchCase={searchCase} progress={searchProgress} />;
      case "space":
        return <SpaceVisual n={n} />;
      case "quiz":
        return (
          <QuizVisual
            questionIndex={questionIndex}
            answers={quizAnswers}
            onAnswer={(questionId, answer) =>
              setQuizAnswers((previous) => ({ ...previous, [questionId]: answer }))
            }
            onSelectQuestion={setQuestionIndex}
          />
        );
    }
  })();

  const paragraphs = t(`chapters.${chapter}.body`).split("\n\n");

  return (
    <VisualizerLayout
      title={t("title")}
      description={t("description")}
      guideVariant="chapters"
    >
      <AlgorithmPageShell
        longNarrationKey={chapter}
        hero={
          <div key={chapter} className="stage-in flex min-h-0 w-full flex-1 flex-col justify-center-safe">
            {visual}
          </div>
        }
        statusSection={
          <div className="mt-2.5 flex flex-col gap-2.5">
            <h2 className="text-lg font-black leading-tight text-on-surface lg:text-xl">
              {t(`chapters.${chapter}.title`)}
            </h2>
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-on-surface-variant">
                {paragraph}
              </p>
            ))}
            <p className="self-start rounded-lg border-2 border-edge bg-primary-fixed px-2.5 py-1 font-mono text-[13px] font-bold tabular-nums text-on-primary-fixed">
              {liveText()}
            </p>
            <div className="rounded-xl border-2 border-dashed border-outline p-2.5 text-sm leading-snug text-on-surface">
              <span className="mr-1 font-black text-primary">{t("keyIdea")}:</span>
              {t(`chapters.${chapter}.key`)}
            </div>
          </div>
        }
        codeColumn={
          <CodePanel
            key={chapter}
            code={BIG_O_CHAPTER_CODE[chapter]}
            activeKey={BIG_O_CHAPTER_FOCUS[chapter]}
            showStepFooter={false}
          />
        }
        explanationColumn={
          <ExplanationPanelShell>
            <BigOReferencePanel />
          </ExplanationPanelShell>
        }
        playerControls={
          <BigOLessonControls
            chapterIndex={chapterIndex}
            onChapterChange={goToChapter}
            control={control}
            isPlaying={isPlaying}
            onTogglePlay={togglePlay}
            sizeIndex={sizeIndex}
            onSizeIndexChange={(index) => {
              setIsPlaying(false);
              setSizeIndex(index);
            }}
            searchCase={searchCase}
            onSearchCaseChange={changeSearchCase}
            quizCorrect={quizCorrect}
            quizTotal={QUIZ_QUESTIONS.length}
            onQuizReset={resetQuiz}
          />
        }
      />
    </VisualizerLayout>
  );
}
