import { QuestionType } from "@prisma/client";
import { t } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export const DEFAULT_QUESTIONNAIRE_SLUG = "menuplan-umfrage";

export type PublicOption = {
  id: string;
  value: string;
  label: string;
  hasTextInput: boolean;
  textPlaceholder: string | null;
};

export type PublicQuestion = {
  id: string;
  type: QuestionType;
  label: string;
  hint: string | null;
  required: boolean;
  maxSelect: number | null;
  options: PublicOption[];
};

export type PublicStep = {
  step: number;
  questions: PublicQuestion[];
};

export type PublicQuestionnaire = {
  id: string;
  slug: string;
  title: string | null;
  description: string | null;
  steps: PublicStep[];
};

export type SubmittedAnswer = {
  questionId: string;
  // Selected options; stays empty for TEXT questions.
  optionIds?: string[];
  // Free-text values keyed by option id; the key is "" for a TEXT question.
  texts?: Record<string, string>;
};

export type SubmitContext = {
  userAgent?: string | null;
  // External traffic source, document.referrer.
  referrer?: string | null;
  // Page the questionnaire was submitted from, query string included.
  landingUrl?: string | null;
  // Plan the user was trying to download when the questionnaire opened.
  mealPlanId?: string | null;
};

export type SubmitReason =
  | "auth"
  | "not_found"
  | "already_completed"
  | "invalid"
  | "incomplete";

export type SubmitResult =
  | { ok: true; responseId: string }
  | { ok: false; error: string; reason: SubmitReason; questionId?: string };

// A response row is only written on a complete submission, so its presence is
// the flag: an abandoned run leaves nothing behind and starts over.
export async function hasCompletedQuestionnaire(userId: string) {
  const count = await prisma.questionnaireResponse.count({
    where: { userId },
  });

  return count > 0;
}

// Number of distinct plans the user has downloaded.
async function countDownloadedPlans(userId: string) {
  const rows = await prisma.download.findMany({
    where: { userId },
    select: { mealPlanId: true },
    distinct: ["mealPlanId"],
  });

  return rows.length;
}

/**
 * The questionnaire gates the download for a signed-in user who already has at
 * least one download and has not completed it yet. Guests never see it — they
 * are sent to sign-up first — and a user who completed it downloads freely.
 */
export async function needsQuestionnaire(userId: string) {
  const [downloaded, completed] = await Promise.all([
    countDownloadedPlans(userId),
    hasCompletedQuestionnaire(userId),
  ]);

  return downloaded >= 1 && !completed;
}

// Questionnaire shaped for the client; steps follow the questions in the data.
export async function getQuestionnaire(
  slug: string = DEFAULT_QUESTIONNAIRE_SLUG
): Promise<PublicQuestionnaire | null> {
  const questionnaire = await prisma.questionnaire.findFirst({
    where: { slug, isActive: true },
    include: {
      questions: {
        orderBy: [{ step: "asc" }, { sortOrder: "asc" }],
        include: {
          options: { orderBy: { sortOrder: "asc" } },
        },
      },
    },
  });

  if (!questionnaire) {
    return null;
  }

  const steps: PublicStep[] = [];

  for (const question of questionnaire.questions) {
    let bucket = steps.find((item) => item.step === question.step);

    if (!bucket) {
      bucket = { step: question.step, questions: [] };
      steps.push(bucket);
    }

    bucket.questions.push({
      id: question.id,
      type: question.type,
      label: question.label,
      hint: question.hint,
      required: question.required,
      maxSelect: question.maxSelect,
      options: question.options.map((option) => ({
        id: option.id,
        value: option.value,
        label: option.label,
        hasTextInput: option.hasTextInput,
        textPlaceholder: option.textPlaceholder,
      })),
    });
  }

  return {
    id: questionnaire.id,
    slug: questionnaire.slug,
    title: questionnaire.title,
    description: questionnaire.description,
    steps,
  };
}

function parseUtm(landingUrl: string | null | undefined) {
  if (!landingUrl) {
    return {};
  }

  try {
    const params = new URL(landingUrl).searchParams;
    return {
      utmSource: params.get("utm_source"),
      utmMedium: params.get("utm_medium"),
      utmCampaign: params.get("utm_campaign"),
    };
  } catch {
    return {};
  }
}

export async function submitQuestionnaire(
  slug: string,
  answers: SubmittedAnswer[],
  context: SubmitContext = {}
): Promise<SubmitResult> {
  // The questionnaire belongs to the signed-in download flow only.
  const session = await getSession();

  if (!session) {
    return { ok: false, error: t("Questionnaire.unauthorized"), reason: "auth" };
  }

  // One response per user; a second submission would skew the export.
  if (await hasCompletedQuestionnaire(session.userId)) {
    return {
      ok: false,
      error: t("Questionnaire.alreadyCompleted"),
      reason: "already_completed",
    };
  }

  const questionnaire = await prisma.questionnaire.findFirst({
    where: { slug, isActive: true },
    include: {
      questions: {
        include: { options: true },
      },
    },
  });

  if (!questionnaire) {
    return {
      ok: false,
      error: t("Questionnaire.notFound"),
      reason: "not_found",
    };
  }

  const answerByQuestionId = new Map(answers.map((a) => [a.questionId, a]));

  const cleaned: {
    questionId: string;
    text: string | null;
    options: { optionId: string; text: string | null }[];
  }[] = [];

  for (const question of questionnaire.questions) {
    const answer = answerByQuestionId.get(question.id);
    const optionIds = answer?.optionIds ?? [];
    const texts = answer?.texts ?? {};

    if (question.type === QuestionType.TEXT) {
      const text = (texts[""] ?? "").trim();

      if (question.required && !text) {
        return {
          ok: false,
          error: t("Questionnaire.incomplete"),
          reason: "incomplete",
          questionId: question.id,
        };
      }

      if (text) {
        cleaned.push({ questionId: question.id, text, options: [] });
      }

      continue;
    }

    const validOptions = question.options.filter((option) =>
      optionIds.includes(option.id)
    );

    if (validOptions.length !== optionIds.length) {
      return {
        ok: false,
        error: t("Questionnaire.invalidAnswer"),
        reason: "invalid",
        questionId: question.id,
      };
    }

    if (question.type === QuestionType.SINGLE && validOptions.length > 1) {
      return {
        ok: false,
        error: t("Questionnaire.singleOnly"),
        reason: "invalid",
        questionId: question.id,
      };
    }

    if (question.maxSelect && validOptions.length > question.maxSelect) {
      return {
        ok: false,
        error: t("Questionnaire.maxSelect", { max: question.maxSelect }),
        reason: "invalid",
        questionId: question.id,
      };
    }

    if (question.required && validOptions.length === 0) {
      return {
        ok: false,
        error: t("Questionnaire.incomplete"),
        reason: "incomplete",
        questionId: question.id,
      };
    }

    if (validOptions.length > 0) {
      cleaned.push({
        questionId: question.id,
        text: null,
        options: validOptions.map((option) => ({
          optionId: option.id,
          text: option.hasTextInput
            ? (texts[option.id] ?? "").trim() || null
            : null,
        })),
      });
    }
  }

  const plan = context.mealPlanId
    ? await prisma.mealPlan.findUnique({
        where: { id: context.mealPlanId },
        select: { id: true },
      })
    : null;

  const response = await prisma.questionnaireResponse.create({
    data: {
      questionnaireId: questionnaire.id,
      userId: session.userId,
      userEmail: session.email,
      mealPlanId: plan?.id ?? null,
      userAgent: context.userAgent ?? null,
      referrer: context.referrer ?? null,
      landingUrl: context.landingUrl ?? null,
      ...parseUtm(context.landingUrl),
      answers: {
        create: cleaned.map((answer) => ({
          questionId: answer.questionId,
          text: answer.text,
          options: {
            create: answer.options.map((option) => ({
              optionId: option.optionId,
              text: option.text,
            })),
          },
        })),
      },
    },
  });

  return { ok: true, responseId: response.id };
}

export type DownloadResult =
  | { ok: true; url: string }
  | {
      ok: false;
      error: string;
      reason: "auth" | "questionnaire" | "not_found" | "no_pdf";
    };

/**
 * Records a download and hands back the PDF link. The gate is enforced here —
 * the UI only mirrors it.
 */
export async function recordDownload(
  mealPlanId: string
): Promise<DownloadResult> {
  const session = await getSession();

  if (!session) {
    return { ok: false, error: t("Download.unauthorized"), reason: "auth" };
  }

  const plan = await prisma.mealPlan.findUnique({
    where: { id: mealPlanId },
    select: { id: true, pdfUrl: true },
  });

  if (!plan) {
    return { ok: false, error: t("Download.notFound"), reason: "not_found" };
  }

  // Nothing to hand out: do not spend the user's free download on an empty plan.
  if (!plan.pdfUrl) {
    return { ok: false, error: t("Download.noPdf"), reason: "no_pdf" };
  }

  const existing = await prisma.download.findFirst({
    where: { userId: session.userId, mealPlanId },
    select: { id: true },
  });

  // Opening a plan again is not a new download — neither for the gate nor for
  // the counters shown on the plan pages and the dashboard.
  if (existing) {
    return { ok: true, url: plan.pdfUrl };
  }

  if (await needsQuestionnaire(session.userId)) {
    return {
      ok: false,
      error: t("Download.questionnairePending"),
      reason: "questionnaire",
    };
  }

  await prisma.download.create({
    data: { userId: session.userId, mealPlanId },
  });

  return { ok: true, url: plan.pdfUrl };
}
