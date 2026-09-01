import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kostenlos registrieren & Menüplan herunterladen | Cook&Eat",
  description:
    "Erstelle dein kostenloses Cook&Eat-Konto und lade deinen 2-Gerichte-Menüplan sofort als PDF herunter.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
