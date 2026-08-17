import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { redirect } from "next/navigation";
import { PrismaClient } from "@prisma/client";
import LogoutButton from "@/components/LogoutButton";

const prisma = new PrismaClient();

export default async function Dashboard() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/register");
  }

  let payload: { userId: string; email: string; name?: string };
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload: p } = await jwtVerify(token, secret);
    payload = p as typeof payload;
  } catch {
    redirect("/register");
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      age: true,
      _count: { select: { downloads: true } },
    },
  });

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow p-8 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold text-gray-800">Личный кабинет</h1>
        <div className="space-y-2 text-gray-600">
          {payload.name && (
            <p>
              <span className="font-medium text-gray-700">Имя:</span> {payload.name}
            </p>
          )}
          <p>
            <span className="font-medium text-gray-700">Email:</span> {payload.email}
          </p>
          {user?.age != null && (
            <p>
              <span className="font-medium text-gray-700">Возраст:</span> {user.age}
            </p>
          )}
          <p>
            <span className="font-medium text-gray-700">Скачано планов:</span>{" "}
            {user?._count.downloads ?? 0}
          </p>
        </div>
        <LogoutButton />
      </div>
    </main>
  );
}