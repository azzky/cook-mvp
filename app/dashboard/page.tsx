import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import LogoutButton from "@/components/LogoutButton";

export const metadata = {
  title: "Dashboard - Cook&Eat",
  description: "Your Cook&Eat dashboard with account details and download history.",
};

export default async function Dashboard() {
  const payload = await getSession();

  if (!payload) {
    redirect("/registrieren");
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
        <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
        <div className="space-y-2 text-gray-600">
          {payload.name && (
            <p>
              <span className="font-medium text-gray-700">Name:</span> {payload.name}
            </p>
          )}
          <p>
            <span className="font-medium text-gray-700">Email:</span> {payload.email}
          </p>
          {user?.age != null && (
            <p>
              <span className="font-medium text-gray-700">Age:</span> {user.age}
            </p>
          )}
          <p>
            <span className="font-medium text-gray-700">Downloaded plans:</span>{" "}
            {user?._count.downloads ?? 0}
          </p>
        </div>
        <LogoutButton />
      </div>
    </main>
  );
}