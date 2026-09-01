"use client"
import Image from "next/image";
import Link from "next/link";

export default function HowItWorks({ isHomepage }: { isHomepage?: boolean }) {
    return (
        <>
        {/* How it works */}
      <section className="py-20">
        <div className="mx-auto max-w-(--element-wide) px-6">
          <p className="text-center text-xs font-bold uppercase tracking-wide text-(--orange)">
            So einfach ist das
          </p>
          <h2 className="mb-14 mt-4 text-center text-4xl font-serif font-bold md:text-5xl md:leading-13">
            So funktioniert Cook&amp;Eat
          </h2>

          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-4">
            {[
              {
                title: "2-Gerichte-Menü herunterladen",
                description: "Wähle dein Menü und lade es als PDF herunter.",
              },
              {
                title: "Einkaufen gehen",
                description:
                  "Reserviere dir eine passende Zeit in deiner Woche, um beide Gerichte vorzubereiten.",
              },
              {
                title: "1 Kochsession",
                description:
                  "Kaufe mit der fertigen Einkaufsliste schnell ein, um Lebensmittelverschwendung zu vermeiden und im Budget zu bleiben.",
              },
              {
                title: "Zweimal genießen",
                description:
                  "Eine Kochsession spart Zeit, Energie und Abwasch, während zwei hausgemachte Gerichte entstehen.",
              },
            ].map((step, index) => (
              <div
                key={step.title}
                className="shrink-0 w-[280px] snap-start rounded-3xl border border-(--border) bg-white p-4 md:w-auto"
              >
                <Image src={`/how-${isHomepage ? '' : 'pdp-'}${index + 1}-2x.jpg`} alt="" width={247} height={186}
                 className="mx-auto mb-4" />

                <h3 className="font-serif text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-(--muted)">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-6 rounded-3xl bg-(--footer) p-6 md:flex-row md:gap-16">
            <div>
              <h3 className="text-[32px] font-serif font-bold leading-10">
                Das Ergebnis:{" "}
                <span className="italic text-(--green)">zweimal genießen!</span>
              </h3>
              <p className="mt-2 max-w-xl text-(--muted)">
                Zwei abwechslungsreiche, hausgemachte Gerichte, fertig für
                heute oder morgen — nahrhaft, stressfrei und in nur einer
                Kochsession.
              </p>
            </div>
            <Link href="/menuplane" className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-(--green) px-6 font-semibold text-white transition hover:opacity-90">
              Menüs entdecken <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Your advantage */}
      <section className="py-20">
        <div className="mx-auto max-w-(--element-wide) px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-wide text-(--orange)">
            Dein Vorteil
          </p>
          <h2 className="mt-4 text-4xl font-serif font-bold md:text-5xl md:leading-13">
            Alles, was du brauchst – in einem Plan.
          </h2>

          <Image src="/dish-2x.jpg" alt="Vorschau des Cook&Eat 2-Gerichte-Menüplans mit Einkaufsliste und Kochschritten" width={618} height={420}
          className="mx-auto mt-8 w-full h-auto rounded-4xl border border-(--shadow)" />

          <div className="mt-16 grid gap-x-8 gap-y-10 text-center grid-cols-2 md:grid-cols-3">
            {[
              {
                title: "2-Gerichte-Plan",
                description: "Mehr hausgemachte Mahlzeiten – besserer Lebensstil",
                icon: 'Heart'
              },
              {
                title: "Fertige Einkaufsliste",
                description: "Weniger Lebensmittelverschwendung",
                icon: 'ListHeart'
              },
              {
                title: "PDF für unterwegs",
                description: "Überall verfügbar",
                icon: 'FilePdf'
              },
              {
                title: "Bebilderte Anleitung",
                description: "Koche mit Sicherheit, auch als Anfänger.",
                icon: 'ImageSquare'
              },
              {
                title: "Alles, was du brauchst",
                description: "Wartet schon in deinem Kühlschrank",
                icon: 'Cheese'
              },
              {
                title: "Einmal kochen",
                description: "Spare Zeit, Energie & Abwasch",
                icon: 'ChefHat'
              },
            ].map((feature, _i) => (
              <div
                key={feature.title}
                className={`
                  rounded-2xl p-6 hover:bg-(--footer) md:pr-12 relative
                  ${_i % 3 !== 2
                    ? 'before:absolute before:-right-4 before:top-1/2 before:h-13.75 before:w-px before:-translate-y-1/2 before:bg-(--shadow) max-md:before:hidden'
                    : ''
                  }
                  ${_i < 3
                    ? 'after:absolute after:-bottom-5 after:left-1/2 after:h-px after:w-13.75 after:-translate-x-1/2 after:bg-(--shadow) max-md:after-none max-md:after:hidden'
                    : ''
                  }
                `}
              >
                <img src={`/${feature.icon}.svg`} width={24} height={24} alt="" className="mx-auto mb-3"/>
                <h3 className="font-serif font-bold">{feature.title}</h3>
                <p className="mt-1 text-sm text-(--muted)">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>      
        </>
    )
}