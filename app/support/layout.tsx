export const metadata = {
  title: "Häufige Fragen zu Cook&Eat – Hilfe & Support",
  description: "Alles Wichtige zu Cook&Eat auf einen Blick: Was ist ein 2-Gerichte-Menüplan, was enthält das PDF, wie lange dauert das Kochen und mehr. Fragen offen? Kontaktiere unseren Support.",
  keywords: "Cook&Eat FAQ, Cook&Eat Support, Menüplan Fragen, Cook&Eat Kontakt",
  canonical: "https://cookeat.app/support",
  openGraph: {
    title: "Cook&Eat – Häufige Fragen (FAQ)",
    description: "Antworten auf die wichtigsten Fragen zu Menüplänen, PDFs, Kochzeit und Zutaten – und ein direkter Draht zum Support.",
    type: "website",
    url: "https://cookeat.app/support",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cook&Eat FAQ – Fragen & Antworten",
    description: "Was ist ein 2-Gerichte-Menüplan? Was steckt im PDF? Alle Antworten auf einen Blick.",
  },
};

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
