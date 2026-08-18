import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

export default async function LibraryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  console.log(slug)
  const session = await getSession();

  if (!session) {
    redirect("/register");
  }

  const [mealPlans, downloads] = await Promise.all([
    prisma.mealPlan.findUnique({
      where: { slug: slug }
    }),
    prisma.download.findMany({
      where: { userId: session.userId },
      select: { mealPlanId: true },
    }),
  ]);

  const downloadedIds = new Set(downloads.map((d) => d.mealPlanId));

  if (!mealPlans) {
    notFound();
  }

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

  console.log(mealPlans);
  console.log(downloadedIds);

  return (
    <main className="mx-auto max-w-(--element-wide) px-6 py-12">
      <h1 className="text-3xl font-serif font-bold text-foreground">
        {mealPlans.title}
      </h1>
      <p>{mealPlans?.description}</p>
      <p>{mealPlans?.servings}</p>
    </main>
  );
}
