import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import LibraryWaitlistCard from "@/components/LibraryWaitlistCard";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Volle Bibliothek - Über 30 Menüpläne für Mitglieder | Cook&Eat",
  description:
    "Bald verfügbar: die Cook&Eat Bibliothek mit über 30 weiteren 2-Gerichte-Menüplänen in allen Kategorien - exklusiv für Mitglieder. Jetzt eintragen und als Erste/r informiert werden.",
  keywords:
    "Cook&Eat Bibliothek, Menüpläne Mitglieder, Cook&Eat Warteliste, mehr Rezepte Cook&Eat",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/bibliothek",
  },
  openGraph: {
    title: "Cook&Eat - Die volle Bibliothek kommt bald",
    description:
      "Über 30 weitere Menüpläne in allen Kategorien, exklusiv für Mitglieder. Trag dich jetzt ein und wir informieren dich, sobald es losgeht.",
  },
  twitter: {
    title: "Cook&Eat Bibliothek - bald verfügbar",
    description: "30+ neue Menüpläne für Mitglieder. Jetzt eintragen, nichts verpassen.",
  },
};

export default async function LibraryPage() {
  const session = await getSession();

  const mealPlans = await prisma.mealPlan.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      recipes: {
        orderBy: { sortOrder: "asc" },
        include: {
          recipe: {
            select: {
              id: true,
              title: true,
              thumbnail: true,
            },
          },
        },
      },
    },
  });

  const downloads = session
    ? await prisma.download.findMany({
        where: { userId: session.userId },
        select: { mealPlanId: true },
      })
    : [];

  const downloadedIds = new Set(downloads.map((d) => d.mealPlanId));
  const userDownloadCount = downloads.length;
  const showcasePlans = mealPlans.slice(0, 2);

  async function downloadPlan(formData: FormData) {
    "use server";

    const mealPlanId = formData.get("mealPlanId");
    if (typeof mealPlanId !== "string" || !mealPlanId) {
      return;
    }

    const currentSession = await getSession();
    if (!currentSession) {
      redirect("/registrieren");
    }

    await prisma.download.create({
      data: {
        userId: currentSession.userId,
        mealPlanId,
      },
    });

    revalidatePath("/menuplane");
  }

  return (
    <div className="pb-12 md:pb-16">
      <section className="mx-auto max-w-(--element-wide) px-4 pt-4 pb-8 md:px-6 md:pt-14 md:pb-14">
        <Breadcrumbs
          items={[
            { href: "/", label: "Startseite" },
            { label: "Menüpläne" },
          ]}
        />
        <div className="mx-auto max-w-82 text-center md:max-w-145">
          <p className="px-1 py-2 text-xs font-bold uppercase tracking-wide text-(--orange)">Nur für Mitglieder</p>
          <h1 className="font-serif text-[32px] leading-10 font-bold text-foreground md:text-5xl md:leading-[1.08]">Die volle Bibliothek kommt bald</h1>
          <p className="mt-2 text-base leading-6 text-(--muted) md:mt-4">
            Über 30 weitere Menüpläne in allen Kategorien, exklusiv für Mitglieder.
          </p>
        </div>

        <div className="relative mx-auto mt-6 max-w-190 md:mt-10">
          <div className="w-screen -mx-8 md:mx-auto md:w-full">
            <Image
              src="/library-bg-m.webp"
              alt="Library menu preview"
              width={328}
              height={364}
              className="h-auto w-full rounded-4xl object-cover md:hidden"
              priority
            />
            <Image
              src="/library-bg-d.webp"
              alt="Library menu preview"
              width={1480}
              height={890}
              className="hidden h-auto w-full rounded-[28px] object-cover md:block"
              priority
            />
          </div>

          <div className="absolute z-10 mx-auto max-w-82 md:inset-x-0 top-1/2 mt-0 md:max-w-115 -translate-y-1/2 md:px-2">
            <LibraryWaitlistCard initialEmail={session?.email ?? ""} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-(--element-wide) overflow-hidden rounded-4xl bg-(--footer) py-8 md:rounded-4xl md:px-6 md:py-12 lg:px-12">
        <div className="mx-auto max-w-190 px-4 text-center">
          <h2 className="font-serif text-[44px] leading-10 font-bold text-foreground md:text-5xl md:leading-[1.08]">Wähle deinen 2-Gerichte-Plan</h2>
          <p className="mt-2 text-base leading-6 text-(--muted) md:mt-4">
            Jeder Plan besteht aus zwei Gerichten mit einer gemeinsamen Einkaufsliste. Registriere dich kostenlos, um jeden Plan als PDF herunterzuladen.
          </p>
        </div>

        {showcasePlans.length === 0 ? (
          <p className="mt-10 text-center text-(--muted)">Noch keine Essenspläne verfügbar.</p>
        ) : (
          <div className="mt-6 grid gap-3 px-4 md:mt-10 md:gap-6 md:px-0 lg:grid-cols-2">
            {showcasePlans.map((plan) => {
              const isDownloaded = downloadedIds.has(plan.id);
              const recipePreview = plan.recipes.slice(0, 2);

              return (
                <article key={plan.id} className="relative rounded-4xl bg-white p-6">
                  <div className="absolute right-4 top-4 hidden items-center gap-1 rounded-full bg-(--orange) px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white md:inline-flex">
                    <Image
                      src={(plan.plan ?? "").toLowerCase().includes("veg") ? "/Leaf.svg" : "/UsersThree.svg"}
                      alt=""
                      width={16}
                      height={16}
                    />
                    Label
                  </div>

                  <div className="pr-0 md:pr-16">
                    <h3 className="font-serif text-[28px] leading-8 font-bold text-foreground md:text-3xl">{plan.title}</h3>
                    {plan.description && <p className="mt-2 text-sm leading-5 text-(--muted)">{plan.description}</p>}
                  </div>

                  <div className="mt-5 border-t border-(--border) pt-4">
                    <div className="space-y-4">
                      {recipePreview.length > 0 ? (
                        recipePreview.map((item) => (
                          <div key={item.recipe.id} className="flex items-center gap-3">
                            <div className="relative h-13 w-18 overflow-hidden bg-(--footer)">
                              {item.recipe.thumbnail ? (
                                <Image
                                  src={item.recipe.thumbnail}
                                  alt={item.recipe.title}
                                  fill
                                  className="object-cover"
                                />
                              ) : null}
                            </div>
                            <p className="text-base font-semibold leading-6 text-foreground">{item.recipe.title}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-(--muted)">Rezepte werden veröffentlicht, sobald dieser Plan verfügbar ist.</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <Link
                      href={`/bibliothek/${plan.slug}`}
                      className="flex h-12 w-full items-center justify-center rounded-full bg-(--footer) text-sm font-semibold text-(--green) transition hover:opacity-90"
                    >
                      Menü entdecken
                    </Link>

                    {isDownloaded && plan.pdfUrl ? (
                      <Link
                        href={plan.pdfUrl}
                        className="flex h-12 w-full items-center justify-center rounded-full bg-(--green) text-sm font-semibold text-white transition hover:opacity-90"
                      >
                        PDF öffnen
                      </Link>
                    ) : !session ? (
                      <Link
                        href="/registrieren"
                        className="flex h-12 w-full items-center justify-center rounded-full bg-(--green) text-sm font-semibold text-white transition hover:opacity-90"
                      >
                        Registrieren &amp; herunterladen
                      </Link>
                    ) : (
                      <form action={downloadPlan}>
                        <input type="hidden" name="mealPlanId" value={plan.id} />
                        <button
                          type="submit"
                          className="h-12 w-full rounded-full bg-(--green) text-sm font-semibold text-white transition hover:opacity-90"
                        >
                          {userDownloadCount === 0 ? "Plan herunterladen" : "Umfrage ausfüllen & herunterladen"}
                        </button>
                      </form>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="mt-8 px-4 text-center text-base leading-6 text-(--muted)">
          Jeder Plan enthält: Menüplan, Einkaufsliste, Kochanleitung.
        </p>
      </section>
    </div>
  );
}
