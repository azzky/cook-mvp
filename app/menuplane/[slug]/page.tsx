import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import HowItWorks from "@/components/HowItWorks";
import Instagram from "@/components/Instagram,";
import ShareButton from "@/components/ShareButton";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import { t } from "@/lib/i18n";
import { needsQuestionnaire } from "@/lib/questionnaire";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mealPlan = await prisma.mealPlan.findUnique({
    where: { slug },
    select: { title: true },
  });

  return {
    title: mealPlan ? `${mealPlan.title} - Cook&Eat` : "Recipe Plan - Cook&Eat",
    description: mealPlan?.title ? `Download the ${mealPlan.title} 2-dish menu plan with grocery list and cooking instructions.` : "Explore our 2-dish menu plans.",
  };
}

export default async function LibraryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const session = await getSession();

  const mealPlan = await prisma.mealPlan.findUnique({
    where: { slug },
    include: { _count: { select: { downloads: true } } },
  });

  if (!mealPlan) {
    notFound();
  }

  const downloads = session
    ? await prisma.download.findMany({
        where: { userId: session.userId },
        select: { mealPlanId: true },
      })
    : [];

  // Whether the current user has downloaded this specific plan
  const hasDownloaded = new Set(downloads.map((d) => d.mealPlanId)).has(mealPlan.id);
  // Total download count for this plan across all users
  const planDownloadCount = mealPlan._count.downloads;

  // Whether the questionnaire still gates this user's downloads.
  const questionnairePending = session
    ? await needsQuestionnaire(session.userId)
    : false;

  // Alias for the rest of the file
  const mealPlans = mealPlan;

  return (
    <main>
      {/* Hero section */}
      <div className="mx-auto max-w-(--element-wide) px-6 pt-6 pb-16">
      <Breadcrumbs
        items={[
          { href: "/", label: "Startseite" },
          { href: "/bibliothek", label: "Menüpläne" },
          { label: mealPlans.title },
        ]}
      />
        {/* Two-column layout */}
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12 lg:items-start">
          {/* Left: plan preview image */}
          <div className="lg:w-[55%] shrink-0">
            <div className="relative rounded-3xl border border-(--border) overflow-hidden aspect-4/3 bg-(--footer)">
              {mealPlans.thumbnail && (
                <Image
                  src={mealPlans.thumbnail}
                  alt={mealPlans.title}
                  fill
                  className="object-cover"
                />
              )}
            </div>
          </div>

          {/* Right: details */}
          <div className="flex flex-col gap-4 lg:flex-1">
            {/* Badges */}
            <div className="flex gap-3 flex-wrap items-center">
              {mealPlans.plan && (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[rgba(25,115,58,0.08)] text-(--green) text-xs font-bold uppercase tracking-wide">
                  {mealPlans.plan}
                </span>
              )}
              {planDownloadCount >= 0 && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[rgba(253,126,0,0.1)] text-(--orange) text-xs font-bold uppercase tracking-wide">
                  {planDownloadCount.toLocaleString()} Downloads
                </span>
              )}
            </div>

            {/* Title + subtitle */}
            <div className="flex flex-col gap-2">
              <h1 className="font-serif font-bold text-5xl leading-[1.08] text-foreground">
                {mealPlans.title}
              </h1>
              {mealPlans.description && (
                <p className="text-(--muted)">{mealPlans.description}</p>
              )}
            </div>

            {/* Uptitle / description paragraph */}
            {(mealPlans as { uptitle?: string | null }).uptitle && (
              <p className="text-foreground">{(mealPlans as { uptitle?: string | null }).uptitle}</p>
            )}

            {/* Meta features */}
            <div className="flex flex-col gap-3">
              {mealPlans.servings && (
                <div className="flex gap-2 items-start">
                  <div className="flex items-center h-6 shrink-0">
                    <Image src="/ForkKnife.svg" alt="" width={20} height={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-(--muted)">Portionen</span>
                    <span className="text-base text-foreground">{mealPlans.servings} pro Gericht</span>
                  </div>
                </div>
              )}
              {mealPlans.time && (
                <div className="flex gap-2 items-start">
                  <div className="flex items-center h-6 shrink-0">
                    <Image src="/ChefHatGrey.svg" alt="" width={20} height={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-(--muted)">Gesamte Kochzeit</span>
                    <span className="text-base text-foreground">ca. {mealPlans.time} Min.</span>
                  </div>
                </div>
              )}
              <div className="flex gap-2 items-start">
                <div className="flex items-center h-6 shrink-0">
                  <Image src="/CalendarDots.svg" alt="" width={20} height={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-(--muted)">Vorausplanung</span>
                  <span className="text-base text-foreground">Einmal kochen – 2 Tage essen</span>
                </div>
              </div>
            </div>

            {/* Download / CTA */}
            <div className="flex flex-col gap-2 mt-2">
              {/* Primary action button */}
              {!session ? (
                /* Guest: redirect to register */
                <Link
                  href="/registrieren"
                  className="flex items-center justify-center gap-2 h-12 rounded-full bg-(--green) text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  <Image src="/DownloadSimple.svg" alt="" width={20} height={20} />
                  Anmelden oder Registrieren
                </Link>
              ) : (
                /* Signed in: the questionnaire gates the download when pending */
                <DownloadButton
                  mealPlanId={mealPlans.id}
                  questionnaireHref={
                    questionnairePending ? `/umfrage?plan=${mealPlans.slug}` : null
                  }
                  label={hasDownloaded ? t("Download.view") : t("Download.download")}
                  className={`w-full flex items-center justify-center gap-2 h-12 rounded-full ${
                    hasDownloaded ? "bg-(--green)" : "bg-(--orange)"
                  } text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-70`}
                >
                  <Image src="/DownloadSimple.svg" alt="" width={20} height={20} />
                </DownloadButton>
              )}

              {/* Share button */}
              <ShareButton title={mealPlans.title} />

              {!session && (
                <p className="text-center text-sm text-(--muted)">
                  Erstelle ein kostenloses Konto und das PDF wird sofort freigeschaltet
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <HowItWorks isHomepage={false} />
      <Instagram />
    </main>
  );
}
