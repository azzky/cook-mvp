import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export default async function LibraryPage() {
  const session = await getSession();

  if (!session) {
    redirect("/register");
  }

  const [mealPlans, downloads] = await Promise.all([
    prisma.mealPlan.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.download.findMany({
      where: { userId: session.userId },
      select: { mealPlanId: true },
    }),
  ]);

  const downloadedIds = new Set(downloads.map((d) => d.mealPlanId));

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

    revalidatePath("/library");
  }

  return (
    <main className="mx-auto max-w-(--element-wide) px-6 py-12">
      <h1 className="text-3xl font-serif font-bold text-foreground">
        Your library
      </h1>

      {mealPlans.length === 0 ? (
        <p className="mt-6 text-gray-600">No meal plans available yet.</p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mealPlans.map((plan) => {
            const isDownloaded = downloadedIds.has(plan.id);
            console.log(plan);

            return (
              <div
                key={plan.id}
                className="rounded-3xl border border-(--shadow) p-6"
              >
                <h2 className="text-xl font-semibold text-foreground">
                  {plan.title}
                </h2>
                {plan.description && (
                  <p className="mt-2 text-sm text-gray-600">
                    {plan.description}
                  </p>
                )}
                <Link href={`library/${plan.slug}`}>View plan</Link>

                {isDownloaded ? (
                  plan.pdfUrl ? (
                    <Link
                      href={plan.pdfUrl}
                      className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-(--green) px-5 font-semibold text-white transition hover:opacity-90"
                    >
                      Open PDF
                    </Link>
                  ) : (
                    <p className="mt-4 text-sm font-medium text-(--green)">
                      Downloaded
                    </p>
                  )
                ) : (
                  <form action={downloadPlan} className="mt-4">
                    <input type="hidden" name="mealPlanId" value={plan.id} />
                    <button
                      type="submit"
                      className="h-10 rounded-full bg-(--orange) px-5 font-semibold text-white transition hover:opacity-90"
                    >
                      Download
                    </button>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
