"use client";

import Breadcrumbs from "@/components/Breadcrumbs";
import { useState } from "react";

const faqs = [
  {
    question: "Ist Cook&Eat® ein Online-Service für die Wochenmenüplanung?",
    answer:
      "Ja und nein. Cook&Eat® ist kein klassisches Online-Planungstool, das dir eine fixe Menüstruktur für die ganze Woche vorgibt. Cook&Eat® ist ein Kochsystem, mit dem du in einem Kochprozess zwei oder mehr Mahlzeiten zubereitest. Du entscheidest selbst, wann und wie viele Menüpläne du nutzen möchtest. So bleibt deine Menüstruktur flexibel und lässt sich an deinen tatsächlichen Alltag anpassen.",
  },
  {
    question: "Was ist ein Cook&Eat® - Menüplan?",
    answer:
      "Der einfachste Cook&Eat® - Menüplan ist ein 2-Gerichte-Plan, mit dem du zwei Gerichte in einem Kochprozess zubereitest. Zutaten und Arbeitsschritte werden dabei so kombiniert, dass du nicht für jedes Gericht wieder von vorne anfangen musst. Die Cook&Eat® - Menüpläne sind als PDF-Download online auf der Webseite erhältlich. Nach dem Download kannst du sie auch offline benutzen.",
  },
  {
    question: "Wie kann mir Cook&Eat® bei der Essensplanung helfen?",
    answer:
      "Wähle zu Beginn einer neuen Woche die Tage aus, an denen du wirklich Zeit zum Kochen hast – zum Beispiel Mittwoch und Sonntag. Suche dir für diese Tage passende Cook&Eat® - Menüpläne aus. Plane die vorbereiteten Gerichte für besonders volle Tage ein. So schaffst du wertvolle Ernährung für deinen Körper und Entlastung für deinen Kopf.",
  },
  {
    question: "Muss ich die Gerichte aus dem Cook&Eat® - Menüplan nach dem Kochen gleichzeitig essen?",
    answer:
      "Nein. Die Gerichte werden zwar in einem gemeinsamen Kochablauf zubereitet, sind aber für unterschiedliche Mahlzeiten oder Tage gedacht. Du kannst ein Gericht direkt essen und das zweite für den nächsten Tag einplanen. So hast du bereits eine weitere selbstgemachte Mahlzeit vorbereitet und musst nicht wieder von vorne anfangen.",
  },
  {
    question: "Was beinhaltet ein Cook&Eat® - Menüplan?",
    answer:
      "Ein Cook&Eat® - Menüplan als PDF enthält: ein Menü für zwei oder mehr Gerichte, eine Einkaufsliste mit Mengenangaben, eine Kochutensilien-Liste und eine bebilderte Schritt-für-Schritt-Kochanleitung. So hast du alles, was du für den Einkauf, zur Vorbereitung und zum Kochen brauchst, in einem PDF-Dokument.",
  },
  {
    question: "Für wen ist Cook&Eat® relevant und welchen Nutzen bietet es im Alltag?",
    answer:
      "Cook&Eat® bietet Zeitersparnis und mehr Kontrolle über die Ernährung im Alltag. Das System eignet sich besonders für Familien und Paare, berufstätige Menschen und alle, für die selbstgemachtes Essen einfach zum Alltag gehört.",
  },
  {
    question: "Wie kann ich das Cook&Eat® - System ausprobieren?",
    answer:
      "Der Einstieg ist unkompliziert: Wähle auf der Webseite im Bereich 'Hier starten' ein Menü aus. Zum Ausprobieren stehen sowohl ein Veggie- als auch ein Fleischmenü zur Auswahl. Nach kostenloser Registrierung kannst du deinen ersten 2-Gerichte-Plan in deinem persönlichen Account kostenlos herunterladen – ohne Abo und ohne Kreditkarte.",
  },
  {
    question: "Sind die Cook&Eat® - PDFs druckfähig?",
    answer:
      "Ja. Die Cook&Eat® - Menüpläne kannst du nach dem Download ausdrucken oder digital nutzen. So entscheidest du selbst, ob du beim Einkaufen und Kochen lieber mit einer gedruckten Version oder mit dem PDF auf deinem Gerät arbeitest.",
  },
  {
    question: "Wie spare ich mit dem Cook&Eat® - System Zeit beim Kochen?",
    answer:
      "Du wählst einen Menüplan für 2 oder mehr Gerichte aus, kaufst ein und kochst einmal für mehrere Mahlzeiten. Zutaten und Arbeitsschritte werden so kombiniert, dass du nicht für jedes Gericht wieder von vorne anfangen musst. So entsteht die Zeitersparnis bis zu 50% durch wenig Planungsaufwand, weniger Vor- und Nachbereitungszeit, gezieltes Einkaufen und gebündelte Nutzung von Zutaten.",
  },
  {
    question: "Welche Vorteile bringt mir das Cook&Eat® - System ausser der Zeitersparnis?",
    answer:
      "Neben der Zeitersparnis bringt Cook&Eat® vor allem diese Vorteile: Mehr Kontrolle über deine Ernährung, du gehst einkaufen und bestimmst damit, welche Zutaten auf deinen Tisch kommen. Gut für dein Budget: du kaufst das ein, was du tatsächlich brauchst. Weniger Foodwaste durch gebündelte Nutzung von Zutaten. Weniger Energieverbrauch durch gemeinsame Koch- und Garprozesse. Und mehr Selbstgemachtes im Alltag ohne großen Planungsaufwand.",
  },
  {
    question: "Welche Vorteile bringt mir ein Cook&Eat® - Menüplan im Vergleich zum Kochen nach Rezept?",
    answer:
      "Der größte Vorteil vom Kochen nach einem Cook&Eat® - Menüplan ist die Zeitersparnis: Der Zeitaufwand und der Abwasch halbieren sich, weil Zutaten und Abläufe klug kombiniert werden. Bebilderte Schritt-für-Schritt-Anleitungen mit wenig Text machen den Kochablauf visuell überschaubar.",
  },
  {
    question: "Ist Cook&Eat® eine Alternative zu HelloFresh?",
    answer:
      "Ja, aber mit einem anderen Prinzip. Bei Cook&Eat® kaufst du deine Zutaten selbst ein und behältst damit die Kontrolle darüber, was auf deinen Tisch kommt. Statt einer Kochbox erhältst du einen 2- oder 3-Gerichte-Plan, mit dem du in einer Kochsession zwei oder mehr Gerichte zubereitest. Cook&Eat® eignet sich damit besonders für Menschen, die selbst einkaufen und selbst kochen möchten.",
  },
  {
    question: "Gibt es bei Cook&Eat® familientaugliche Rezepte?",
    answer:
      "Ja. Bei Cook&Eat® findest du familienfreundliche Menüs. Eines der kostenlosen Probe-Menüs mit Fleisch trägt zum Beispiel das Label 'Familienzeit'. So erkennst du sofort, welche Menüpläne sich besonders gut für den Familienalltag eignen.",
  },
  {
    question: "Ist Cook&Eat® für mich als Anfänger geeignet?",
    answer:
      "Ja. Cook&Eat® eignet sich besonders für Kochanfänger: Die bebilderte Schritt-für-Schritt-Kochanleitung mit wenig Text gibt dir einen Überblick darüber, was und wann zu bearbeiten ist. Eine Einkaufsliste hilft dir, gezielt einzukaufen. Mit der Kochutensilienliste bist du von Anfang an gut organisiert und hast alles griffbereit, was du zum Kochen brauchst.",
  },
  {
    question: "Wie lange dauert eine Cook&Eat® - Kochsession?",
    answer:
      "Die Dauer hängt vom gewählten Menü ab. Für die Zubereitung von zwei Gerichten solltest du häufig mindestens 60 Minuten einplanen. Der Vorteil: Am Tag danach kannst du dich dafür entspannen – du und deine Küchengeräte.",
  },
  {
    question: "Wie viele Portionen enthält ein Cook&Eat® - Menüplan?",
    answer:
      "Ein Cook&Eat® - Menüplan ist für mindestens vier Erwachsenenportionen ausgelegt.",
  },
  {
    question: "Was ist die Bibliothek?",
    answer:
      "Die Bibliothek ist die zukünftige Cook&Eat® - 'Rezepte-Sammlung' mit einer umfassenden Auswahl an Menüplänen für unterschiedliche Bedürfnisse und Alltagssituationen. Die Bibliothek befindet sich derzeit noch im Aufbau. Bis zur Eröffnung stehen bereits kostenlose Probe-Menüs zum Kennenlernen von Cook&Eat® zur Verfügung. Du kannst deine E-Mail-Adresse hinterlassen und dich benachrichtigen lassen.",
  },
  {
    question: "Welche Grundausstattung brauche ich in meiner Küche?",
    answer:
      "Mit einer solchen Küchenausstattung bist du für die meisten Cook&Eat® - Menüpläne gut vorbereitet: Messer, Schneidebretter, ein Kochtopf mit Deckel und ca. 1,5 l Fassungsvermögen, ein Kochtopf mit 2 bis 3 l Fassungsvermögen inklusive Dampfgareinsatz und Deckel, eine Bratpfanne, eine große Schüssel, Messgläser, ein Schneebesen oder Handmixer, Kochlöffel, Pfannenwender, ein Ofenhandschuh, Sparschäler, hitzebeständige Unterlagen, Schere, Backblech mit ca. 33 cm Durchmesser, ein eckiges Backblech, ein Backrost sowie mindestens zwei Backformen in unterschiedlichen Größen.",
  },
];

function CaretCircleUp() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11.5" stroke="#b0bdb5" />
      <path d="M8 14l4-4 4 4" stroke="#586a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CaretCircleDown() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11.5" stroke="#b0bdb5" />
      <path d="M8 10l4 4 4-4" stroke="#586a5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SupportPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-(--element-wide) px-4 pt-4 pb-8 md:px-6 md:pt-14 md:pb-14">
      <Breadcrumbs
        items={[
          { href: "/", label: "Startseite" },
          { label: "Hilfe & Support" },
        ]}
      />
      <div className="flex flex-col items-center px-6 pb-16 md:pb-24">
      {/* Header text */}
      <div className="w-full max-w-149.5 text-center">
        <p className="font-sans text-xs font-bold uppercase tracking-wider text-(--orange)">
          Hilfe&nbsp;&amp;&nbsp;Support
        </p>
        <h1 className="mt-3 font-serif text-5xl font-bold leading-[1.08] text-foreground">
          Häufig gestellte<br />Fragen
        </h1>
        <p className="mt-4 font-sans text-base text-(--muted)">
          Alles, was du über Cook&amp;Eat wissen möchtest — auf einen Blick.
        </p>
      </div>

      {/* FAQ accordion */}
      <div className="mt-10 flex w-full max-w-149.5 flex-col gap-2.5">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={i}
              className="rounded-2xl bg-(--footer) p-4"
            >
              <button
                className="flex w-full items-center justify-between gap-3 text-left"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                <span className="font-serif text-[18px] font-semibold leading-6 text-foreground">
                  {faq.question}
                </span>
                <span className="shrink-0">
                  {isOpen ? <CaretCircleUp /> : <CaretCircleDown />}
                </span>
              </button>
              {isOpen && (
                <p className="mt-2 font-sans text-base leading-6 text-foreground">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact CTA */}
      <div className="mt-10 flex max-md:flex-col w-full max-w-161.5 items-center justify-between gap-6 md:gap-16 rounded-3xl border border-(--border) p-6">
        <div className="flex flex-col gap-2">
          <p className="font-serif text-xl font-bold leading-6 text-foreground">
            Du hast noch Fragen?
          </p>
          <p className="font-sans text-base leading-6 text-(--muted) max-md:text-center">
            Wir helfen gerne weiter.
          </p>
        </div>
        <a
          href="mailto:support@cookeat.app"
          className="shrink-0 rounded-full bg-(--green) px-6 py-3 font-sans text-base font-semibold leading-6 text-white transition hover:opacity-90"
        >
          Support kontaktieren
        </a>
      </div>
      </div>
    </div>
  );
}
