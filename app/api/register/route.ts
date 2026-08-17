import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import { SignJWT } from "jose";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const existing = await prisma.user.findUnique({
      where: { email: body.email },
    });

    if (existing) {
      return Response.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    const hash = await bcrypt.hash(body.password, 10);

    const age =
      body.age !== undefined && body.age !== null && body.age !== ""
        ? parseInt(body.age, 10)
        : null;

    const user = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        password: hash,
        age: age !== null && !Number.isNaN(age) ? age : null,
        marketing: Boolean(body.marketing),
      },
    });

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);

    const token = await new SignJWT({
      userId: user.id,
      email: user.email,
      name: user.name ?? undefined,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(secret);

    const response = Response.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });

    response.headers.append(
      "Set-Cookie",
      `token=${token}; HttpOnly; Path=/; Max-Age=604800; SameSite=Lax`
    );

    return response;
  } catch {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}