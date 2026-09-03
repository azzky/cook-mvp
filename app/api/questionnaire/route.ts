import {
  DEFAULT_QUESTIONNAIRE_SLUG,
  submitQuestionnaire,
  type SubmittedAnswer,
} from "@/lib/questionnaire";
import { t } from "@/lib/i18n";

const STATUS = {
  auth: 401,
  not_found: 404,
  already_completed: 409,
  invalid: 400,
  incomplete: 400,
} as const;

function parseAnswers(value: unknown): SubmittedAnswer[] | null {
  if (!Array.isArray(value)) {
    return null;
  }

  const answers: SubmittedAnswer[] = [];

  for (const entry of value) {
    if (typeof entry !== "object" || entry === null) {
      return null;
    }

    const { questionId, optionIds, texts } = entry as Record<string, unknown>;

    if (typeof questionId !== "string" || !questionId) {
      return null;
    }

    if (
      optionIds !== undefined &&
      (!Array.isArray(optionIds) ||
        optionIds.some((id) => typeof id !== "string"))
    ) {
      return null;
    }

    if (
      texts !== undefined &&
      (typeof texts !== "object" ||
        texts === null ||
        Array.isArray(texts) ||
        Object.values(texts).some((text) => typeof text !== "string"))
    ) {
      return null;
    }

    answers.push({
      questionId,
      optionIds: optionIds as string[] | undefined,
      // Free text goes into a TEXT column; cap it so a request cannot store
      // megabytes per answer.
      texts: texts
        ? Object.fromEntries(
            Object.entries(texts as Record<string, string>).map(
              ([key, text]) => [key, text.slice(0, TEXT_LIMIT)]
            )
          )
        : undefined,
    });
  }

  return answers;
}

const TEXT_LIMIT = 1000;
const URL_LIMIT = 2048;

function parseString(value: unknown, limit: number) {
  return typeof value === "string" ? value.slice(0, limit) : null;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const slug =
      typeof body?.slug === "string" ? body.slug : DEFAULT_QUESTIONNAIRE_SLUG;

    const answers = parseAnswers(body?.answers);

    if (!answers) {
      return Response.json(
        { error: t("Questionnaire.invalidAnswer") },
        { status: 400 }
      );
    }

    const result = await submitQuestionnaire(slug, answers, {
      userAgent: parseString(req.headers.get("user-agent"), URL_LIMIT),
      referrer: parseString(body?.referrer, URL_LIMIT),
      landingUrl: parseString(body?.landingUrl, URL_LIMIT),
      mealPlanId: parseString(body?.mealPlanId, TEXT_LIMIT),
    });

    return Response.json(result, {
      status: result.ok ? 200 : STATUS[result.reason],
    });
  } catch {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
