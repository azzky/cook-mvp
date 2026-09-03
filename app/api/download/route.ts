import { t } from "@/lib/i18n";
import { recordDownload } from "@/lib/questionnaire";

const STATUS = {
  auth: 401,
  not_found: 404,
  no_pdf: 404,
  questionnaire: 403,
} as const;

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (typeof body?.mealPlanId !== "string" || !body.mealPlanId) {
      return Response.json({ error: t("Download.notFound") }, { status: 400 });
    }

    const result = await recordDownload(body.mealPlanId);

    if (!result.ok) {
      return Response.json(result, { status: STATUS[result.reason] });
    }

    return Response.json(result);
  } catch {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}
