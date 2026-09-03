import type { Metadata } from "next";
import { redirect } from "next/navigation";
import QuestionnaireFlow from "@/components/QuestionnaireFlow";
import { t } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import { getQuestionnaire, hasCompletedQuestionnaire } from "@/lib/questionnaire";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: t("Umfrage.metaTitle"),
  description: t("Umfrage.metaDescription"),
};

// Same-site paths only. A browser reads both "//evil.com" and "/\evil.com" as
// absolute URLs, so a leading slash on its own is not enough.
function sameSitePath(value: string | undefined) {
  return value && /^\/(?![/\\])\S*$/.test(value) ? value : null;
}

export default async function UmfragePage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string; from?: string }>;
}) {
  const { plan: planSlug, from } = await searchParams;
  const returnTo = sameSitePath(from);

  // The questionnaire belongs to the signed-in download flow: guests never see
  // it, and whoever already completed it is never asked again.
  const session = await getSession();

  if (!session) {
    redirect("/registrieren");
  }

  if (await hasCompletedQuestionnaire(session.userId)) {
    redirect(returnTo ?? (planSlug ? `/bibliothek/${planSlug}` : "/menuplane"));
  }

  const [questionnaire, plan] = await Promise.all([
    getQuestionnaire(),
    planSlug
      ? prisma.mealPlan.findUnique({
          where: { slug: planSlug },
          select: { id: true, title: true, slug: true },
        })
      : null,
  ]);

  return (
    <div className="mx-auto max-w-(--element-wide) px-4 pt-10 pb-16 md:px-6 md:pt-14 md:pb-24">
      <h1 className="text-center font-serif text-[28px] leading-9 font-bold text-foreground md:text-[32px] md:leading-10">
        {t("Umfrage.title")}
      </h1>

      <div className="mt-10 flex justify-center">
        {questionnaire ? (
          <QuestionnaireFlow
            questionnaire={questionnaire}
            plan={plan}
            returnTo={returnTo}
          />
        ) : (
          <p className="text-center text-(--muted)">
            {t("Umfrage.unavailable")}
          </p>
        )}
      </div>
    </div>
  );
}
