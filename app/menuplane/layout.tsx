import type { Metadata } from "next";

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

export default function MenuPlansLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}