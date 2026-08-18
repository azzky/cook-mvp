import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

function normalizeEmail(value: unknown): string {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = normalizeEmail(searchParams.get("email"));

    if (!email || !isValidEmail(email)) {
      return Response.json({ status: "invalid" }, { status: 400 });
    }

    const existing = await prisma.libraryWaitlistEmail.findUnique({
      where: { email },
      select: { email: true },
    });

    if (!existing) {
      return Response.json({ status: "absent" });
    }

    return Response.json({
      status: "existing",
      email: existing.email,
    });
  } catch {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = normalizeEmail(body?.email);

    if (!email || !isValidEmail(email)) {
      return Response.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    try {
      const created = await prisma.libraryWaitlistEmail.create({
        data: { email },
      });

      return Response.json({
        status: "created",
        email: created.email,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        return Response.json({
          status: "existing",
          email,
        });
      }

      throw error;
    }
  } catch {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
