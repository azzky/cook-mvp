"use client";

export default function LogoutButton() {
  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    location.href = "/registrieren";
  }

  return (
    <button
      onClick={logout}
      className="w-full rounded-xl bg-[var(--red-bg)] px-4 py-2 font-semibold text-[var(--red)] hover:bg-[var(--red-bg)] transition-colors"
    >
      Abmelden
    </button>
  );
}
