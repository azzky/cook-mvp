"use client";

import { useMemo, useState } from "react";
import FloatingLabelInput from "@/components/FloatingLabelInput";
import QuestionOption from "@/components/QuestionOption";
import { t } from "@/lib/i18n";
import type {
  PublicQuestion,
  PublicQuestionnaire,
  SubmitResult,
} from "@/lib/questionnaire";

type AnswerState = {
  optionIds: string[];
  texts: Record<string, string>;
};

type Props = {
  questionnaire: PublicQuestionnaire;
  // Plan the user was downloading when the questionnaire opened.
  mealPlanId?: string;
  // Called once the answers are stored; the host decides what happens next.
  onCompleted: () => void;
};

const EMPTY_ANSWER: AnswerState = { optionIds: [], texts: {} };

const CARD =
  "flex w-full max-w-[494px] flex-col items-end gap-6 rounded-4xl bg-(--footer) p-6";

const PRIMARY_BUTTON =
  "flex h-10 min-w-30 items-center justify-center rounded-full bg-(--green) px-6 text-base leading-6 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";

const GHOST_BUTTON =
  "flex h-10 items-center justify-center rounded-full px-6 text-base leading-6 font-semibold text-(--green) transition hover:opacity-90";

function isAnswered(question: PublicQuestion, answer: AnswerState) {
  if (!question.required) {
    return true;
  }

  if (question.type === "TEXT") {
    return (answer.texts[""] ?? "").trim().length > 0;
  }

  if (answer.optionIds.length === 0) {
    return false;
  }

  // An option with a free-text field is selected — the text is required.
  return question.options
    .filter((option) => option.hasTextInput && answer.optionIds.includes(option.id))
    .every((option) => (answer.texts[option.id] ?? "").trim().length > 0);
}

export default function Questionnaire({
  questionnaire,
  mealPlanId,
  onCompleted,
}: Props) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  const steps = questionnaire.steps;
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  const canContinue = useMemo(
    () =>
      (step?.questions ?? []).every((question) =>
        isAnswered(question, answers[question.id] ?? EMPTY_ANSWER)
      ),
    [step, answers]
  );

  function updateAnswer(questionId: string, patch: Partial<AnswerState>) {
    setAnswers((prev) => {
      const current = prev[questionId] ?? EMPTY_ANSWER;
      return { ...prev, [questionId]: { ...current, ...patch } };
    });
    setError(null);
  }

  function selectSingle(question: PublicQuestion, optionId: string) {
    updateAnswer(question.id, { optionIds: [optionId] });
  }

  function toggleMultiple(question: PublicQuestion, optionId: string) {
    const current = answers[question.id] ?? EMPTY_ANSWER;
    updateAnswer(question.id, {
      optionIds: current.optionIds.includes(optionId)
        ? current.optionIds.filter((id) => id !== optionId)
        : [...current.optionIds, optionId],
    });
  }

  function setText(questionId: string, key: string, value: string) {
    const current = answers[questionId] ?? EMPTY_ANSWER;
    updateAnswer(questionId, { texts: { ...current.texts, [key]: value } });
  }

  async function submit() {
    setIsSending(true);
    setError(null);

    try {
      const response = await fetch("/api/questionnaire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: questionnaire.slug,
          mealPlanId: mealPlanId ?? null,
          landingUrl: window.location.href,
          referrer: document.referrer || null,
          answers: Object.entries(answers).map(([questionId, answer]) => ({
            questionId,
            optionIds: answer.optionIds,
            texts: answer.texts,
          })),
        }),
      });

      const payload: SubmitResult | { error?: string } = await response.json();

      if (!response.ok || !("ok" in payload) || !payload.ok) {
        setError(
          ("error" in payload && payload.error) ||
            t("Questionnaire.failed")
        );
        return;
      }

      onCompleted();
    } catch {
      setError(t("Questionnaire.failed"));
    } finally {
      setIsSending(false);
    }
  }

  if (!step) {
    return null;
  }

  return (
    <div className={CARD}>
      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full flex-col gap-3">
          <p className="text-sm leading-5 text-[#586A5E]">
            {t("Questionnaire.progress", {
              current: stepIndex + 1,
              total: steps.length,
            })}
          </p>

          <div className="flex w-full items-center gap-2">
            {steps.map((item, index) => (
              <span
                key={item.step}
                className={`h-1 flex-1 rounded-full ${
                  index <= stepIndex ? "bg-(--green)" : "bg-(--border)"
                }`}
              />
            ))}
          </div>
        </div>

        {step.questions.length === 0 && (
          <p className="text-sm leading-5 text-[#586A5E]">
            {t("Questionnaire.noQuestions")}
          </p>
        )}

        {step.questions.map((question) => {
          const answer = answers[question.id] ?? EMPTY_ANSWER;
          const isMultiple = question.type === "MULTIPLE";
          const limitReached =
            isMultiple &&
            question.maxSelect !== null &&
            answer.optionIds.length >= question.maxSelect;

          return (
            <div
              key={question.id}
              role={isMultiple ? "group" : "radiogroup"}
              aria-labelledby={`question-${question.id}`}
              className="flex w-full flex-col gap-3"
            >
              <p
                id={`question-${question.id}`}
                className="font-serif text-base leading-6 font-bold text-foreground"
              >
                {question.label}
                {!question.required && (
                  <span className="ml-1 font-sans text-sm font-normal text-[#586A5E]">
                    {t("Questionnaire.optional")}
                  </span>
                )}
              </p>

              {question.hint && (
                <p className="text-sm leading-5 text-[#586A5E]">{question.hint}</p>
              )}

              {question.type === "TEXT" ? (
                <FloatingLabelInput
                  label={question.label}
                  value={answer.texts[""] ?? ""}
                  onChange={(e) => setText(question.id, "", e.target.value)}
                />
              ) : (
                question.options.map((option) => {
                  const isChecked = answer.optionIds.includes(option.id);

                  return (
                    <div key={option.id} className="flex w-full flex-col gap-3">
                      <QuestionOption
                        type={isMultiple ? "checkbox" : "radio"}
                        name={question.id}
                        value={option.value}
                        checked={isChecked}
                        disabled={limitReached && !isChecked}
                        onChange={() =>
                          isMultiple
                            ? toggleMultiple(question, option.id)
                            : selectSingle(question, option.id)
                        }
                      >
                        {option.label}
                      </QuestionOption>

                      {option.hasTextInput && isChecked && (
                        <FloatingLabelInput
                          label={option.textPlaceholder ?? t("Questionnaire.answerPlaceholder")}
                          value={answer.texts[option.id] ?? ""}
                          onChange={(e) => setText(question.id, option.id, e.target.value)}
                        />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          );
        })}

        {error && <p className="text-sm leading-5 text-(--red)">{error}</p>}
      </div>

      <div className="flex items-center gap-3">
        {stepIndex > 0 && (
          <button
            type="button"
            onClick={() => setStepIndex((prev) => prev - 1)}
            className={GHOST_BUTTON}
          >
            {t("Questionnaire.back")}
          </button>
        )}

        <button
          type="button"
          disabled={!canContinue || isSending}
          onClick={() => (isLastStep ? submit() : setStepIndex((prev) => prev + 1))}
          className={PRIMARY_BUTTON}
        >
          {isLastStep
            ? isSending
              ? t("Questionnaire.sending")
              : t("Questionnaire.finish")
            : t("Questionnaire.next")}
        </button>
      </div>
    </div>
  );
}
