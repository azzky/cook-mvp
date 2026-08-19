import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import HowItWorks from "@/components/HowItWorks";
import Instagram from "@/components/Instagram,";
import ShareButton from "@/components/ShareButton";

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
  // Total number of downloads the user has made across all plans
  const userDownloadCount = downloads.length;
  // Total download count for this plan across all users
  const planDownloadCount = mealPlan._count.downloads;

  // Alias for the rest of the file
  const mealPlans = mealPlan;

  async function downloadPlan(formData: FormData) {
    "use server";

    const mealPlanId = formData.get("mealPlanId");
    if (typeof mealPlanId !== "string" || !mealPlanId) {
      return;
    }

    const currentSession = await getSession();
    if (!currentSession) {
      redirect("/register");
    }

    await prisma.download.create({
      data: {
        userId: currentSession.userId,
        mealPlanId,
      },
    });

    revalidatePath(`/library/${slug}`);
  }

  return (
    <main>
      {/* Hero section */}
      <div className="mx-auto max-w-(--element-wide) px-6 pt-6 pb-16">
        {/* Back link */}
        <Link
          href="/library"
          className="mb-8 inline-flex items-center gap-2 font-semibold text-(--muted) hover:text-(--green) transition-colors"
        >
          <Image src="/ArrowLeft.svg" alt="" width={20} height={20} />
          Back to meal plans
        </Link>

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
                  {planDownloadCount.toLocaleString()} downloads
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
                    <span className="text-sm text-(--muted)">Servings</span>
                    <span className="text-base text-foreground">{mealPlans.servings}</span>
                  </div>
                </div>
              )}
              {mealPlans.time && (
                <div className="flex gap-2 items-start">
                  <div className="flex items-center h-6 shrink-0">
                    <Image src="/ChefHatGrey.svg" alt="" width={20} height={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-(--muted)">Total cooking time</span>
                    <span className="text-base text-foreground">{mealPlans.time}</span>
                  </div>
                </div>
              )}
              <div className="flex gap-2 items-start">
                <div className="flex items-center h-6 shrink-0">
                  <Image src="/CalendarDots.svg" alt="" width={20} height={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-(--muted)">Plan ahead</span>
                  <span className="text-base text-foreground">Cook once – eat for 2 days</span>
                </div>
              </div>
            </div>

            {/* Download / CTA */}
            <div className="flex flex-col gap-2 mt-2">
              {/* Primary action button */}
              {!session ? (
                /* Guest: redirect to register */
                <Link
                  href="/register"
                  className="flex items-center justify-center gap-2 h-12 rounded-full bg-(--green) text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  <Image src="/DownloadSimple.svg" alt="" width={20} height={20} />
                  Login or Register
                </Link>
              ) : hasDownloaded && mealPlans.pdfUrl ? (
                /* Already downloaded this plan: view PDF */
                <a
                  href={mealPlans.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 h-12 rounded-full bg-(--green) text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  <Image src="/DownloadSimple.svg" alt="" width={20} height={20} />
                  View PDF
                </a>
              ) : userDownloadCount === 0 ? (
                /* Logged in, first-ever download: direct download */
                <form action={downloadPlan}>
                  <input type="hidden" name="mealPlanId" value={mealPlans.id} />
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 h-12 rounded-full bg-(--orange) text-white font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Image src="/DownloadSimple.svg" alt="" width={20} height={20} />
                    Download plan
                  </button>
                </form>
              ) : (
                /* Logged in, has downloads before but not this one: survey first */
                <form action={downloadPlan}>
                  <input type="hidden" name="mealPlanId" value={mealPlans.id} />
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 h-12 rounded-full bg-(--orange) text-white font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Image src="/DownloadSimple.svg" alt="" width={20} height={20} />
                    Take a survey &amp; download
                  </button>
                </form>
              )}

              {/* Share button */}
              <ShareButton title={mealPlans.title} />

              {!session && (
                <p className="text-center text-sm text-(--muted)">
                  Create a free account and the PDF unlocks instantly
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
