import { useTranslation } from "react-i18next";
import {
  QUIZ_OPTIONS,
  QUIZ_QUESTIONS,
  type QuizAnswer,
  type QuizQuestion,
} from "../../../data/bigOLesson";
import { Icon } from "../../ui/Icon";

export type QuizAnswers = Partial<Record<QuizQuestion["id"], QuizAnswer>>;

interface QuizVisualProps {
  questionIndex: number;
  answers: QuizAnswers;
  onAnswer: (questionId: QuizQuestion["id"], answer: QuizAnswer) => void;
  onSelectQuestion: (index: number) => void;
}

const OPTION_CLASS =
  "btn-3d btn-3d-sm inline-flex h-11 min-w-[5.5rem] cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-edge px-3 font-mono text-sm font-black disabled:cursor-default";

/** Four snippets to classify; each answer reveals whether it was right and why. */
export function QuizVisual({
  questionIndex,
  answers,
  onAnswer,
  onSelectQuestion,
}: QuizVisualProps) {
  const { t } = useTranslation("bigO");
  const question = QUIZ_QUESTIONS[questionIndex];
  const chosen = answers[question.id];
  const isAnswered = chosen !== undefined;
  const isCorrect = chosen === question.answer;
  const nextUnanswered = QUIZ_QUESTIONS.findIndex(
    (candidate, index) => index !== questionIndex && answers[candidate.id] === undefined,
  );

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 py-2">
      <nav aria-label={t("visuals.quiz.questionsAria")} className="flex justify-center gap-2">
        {QUIZ_QUESTIONS.map((candidate, index) => {
          const answer = answers[candidate.id];
          const tone =
            answer === undefined
              ? "bg-surface-container-lowest text-on-surface"
              : answer === candidate.answer
                ? "bg-state-done text-state-ink"
                : "bg-state-pivot text-state-ink";
          return (
            <button
              key={candidate.id}
              type="button"
              onClick={() => onSelectQuestion(index)}
              aria-current={index === questionIndex ? "step" : undefined}
              aria-label={t("visuals.quiz.question", { number: index + 1 })}
              className={[
                "btn-3d btn-3d-sm flex size-10 cursor-pointer items-center justify-center rounded-xl border-2 border-edge text-sm font-black",
                tone,
                index === questionIndex ? "outline-2 outline-offset-2 outline-primary" : "",
              ].join(" ")}
            >
              {answer === undefined ? (
                index + 1
              ) : (
                <Icon name={answer === candidate.answer ? "check" : "close"} />
              )}
            </button>
          );
        })}
      </nav>

      <p className="text-center text-base font-extrabold text-on-surface">
        {t("visuals.quiz.prompt")}
      </p>

      <pre className="overflow-x-auto rounded-2xl border-2 border-edge bg-code-bg px-4 py-3.5 font-mono text-[13px] leading-relaxed text-code-text shadow-[3px_3px_0_var(--color-edge-shadow)]">
        <code>{question.code.join("\n")}</code>
      </pre>

      <div className="flex flex-wrap justify-center gap-2">
        {QUIZ_OPTIONS.map((option) => {
          const isRightOption = option === question.answer;
          const isChosen = option === chosen;
          const tone = !isAnswered
            ? "bg-surface-container-lowest text-on-surface hover:bg-primary-fixed"
            : isRightOption
              ? "bg-state-done text-state-ink"
              : isChosen
                ? "bg-state-pivot text-state-ink"
                : "bg-surface-container-lowest text-on-surface-variant opacity-50";
          return (
            <button
              key={option}
              type="button"
              disabled={isAnswered}
              aria-pressed={isChosen}
              onClick={() => onAnswer(question.id, option)}
              className={[OPTION_CLASS, tone].join(" ")}
            >
              {isAnswered && isRightOption && <Icon name="check" className="text-base" />}
              {option}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="min-h-[5.5rem]">
        {isAnswered && (
          <div
            className={[
              "lesson-cta flex flex-col gap-2 rounded-2xl border-2 p-3 sm:flex-row sm:items-center sm:gap-4",
              isCorrect
                ? "border-edge bg-state-done/25"
                : "border-edge bg-state-pivot/20",
            ].join(" ")}
          >
            <div className="min-w-0 flex-1">
              <p className="text-sm font-black text-on-surface">
                {isCorrect
                  ? t("visuals.quiz.correct")
                  : t("visuals.quiz.wrong", { answer: question.answer })}
              </p>
              <p className="mt-0.5 text-sm text-on-surface">
                {t(`visuals.quiz.explanations.${question.id}`)}
              </p>
            </div>
            {nextUnanswered !== -1 && (
              <button
                type="button"
                onClick={() => onSelectQuestion(nextUnanswered)}
                className="btn-3d btn-3d-sm inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 self-end rounded-xl border-2 border-edge bg-primary px-3 text-sm font-extrabold text-on-primary hover:bg-primary-container hover:text-on-primary-container sm:self-auto"
              >
                {t("visuals.quiz.next")}
                <Icon name="arrow_forward" className="text-base" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
