"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";
import Questionnaire from "@/components/Questionnaire";
import { t } from "@/lib/i18n";
import type { PublicQuestionnaire } from "@/lib/questionnaire";

type Plan = {
  id: string;
  title: string;
  slug: string;
};

type Props = {
  questionnaire: PublicQuestionnaire;
  // Plan the user was downloading when they landed here.
  plan: Plan | null;
  // Page the user came from, to return to after the download.
  returnTo?: string | null;
};

// The form, and once it is completed the download the user came for — the gate
// is lifted by then, so that button downloads without another detour.
export default function QuestionnaireFlow({
  questionnaire,
  plan,
  returnTo,
}: Props) {
  const [isCompleted, setIsCompleted] = useState(false);

  // Where the user came from; falls back to the plan page, then to the list.
  const backHref = returnTo ?? (plan ? `/bibliothek/${plan.slug}` : "/menuplane");

  if (!isCompleted) {
    return (
      <Questionnaire
        questionnaire={questionnaire}
        mealPlanId={plan?.id}
        onCompleted={() => setIsCompleted(true)}
      />
    );
  }

  return (
    <div className="flex w-full max-w-[494px] flex-col items-center gap-5 rounded-4xl bg-(--footer) p-6">
      <Image src="/SealCheck.svg" alt="" width={56} height={56} />

      <p className="text-center font-serif text-xl leading-7 font-bold text-foreground">
        {t("QuestionnaireFlow.completed")}
      </p>

      <div className="flex w-full items-center gap-3">
        <Link
          href={backHref}
          className="flex h-12 shrink-0 items-center justify-center rounded-full border border-(--border) bg-white px-6 text-base leading-6 font-semibold text-(--green) transition hover:opacity-90"
        >
          <Image src="/ArrowLeft.svg" alt="" width={20} height={20} className="mr-2" />
          {t("QuestionnaireFlow.back")}
        </Link>

        {plan && (
          <DownloadButton
            mealPlanId={plan.id}
            questionnaireHref={null}
            returnTo={backHref}
            label={t("QuestionnaireFlow.downloadMenu")}
            className="flex h-12 w-full flex-1 items-center justify-center gap-2 rounded-full bg-(--orange) text-base leading-6 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Image src="/DownloadSimple.svg" alt="" width={20} height={20} />
          </DownloadButton>
        )}
      </div>
    </div>
  );
}
