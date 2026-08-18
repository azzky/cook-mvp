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
            As simple as that
          </p>
          <h2 className="mb-14 mt-4 text-center text-4xl font-serif font-bold md:text-5xl md:leading-13">
            How Cook&amp;Eat works
          </h2>

          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-4">
            {[
              {
                title: "Download a 2-dish menu",
                description: "Choose your menu and download it as a PDF.",
              },
              {
                title: "Go shopping",
                description:
                  "Set aside one convenient time slot in your week to prepare both dishes.",
              },
              {
                title: "1 cooking session",
                description:
                  "Shop quickly with the ready-made grocery list to avoid food waste and stay on budget.",
              },
              {
                title: "Enjoy twice",
                description:
                  "One cooking session saves time, energy, and washing up while preparing two homemade dishes.",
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
                The result:{" "}
                <span className="italic text-(--green)">enjoy twice!</span>
              </h3>
              <p className="mt-2 max-w-xl text-(--muted)">
                Two varied homemade dishes, ready for today or tomorrow —
                nutritious, stress-free and within one cooking session.
              </p>
            </div>
            <Link href="/library" className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-(--green) px-6 font-semibold text-white transition hover:opacity-90">
              Discover menus <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Your advantage */}
      <section className="py-20">
        <div className="mx-auto max-w-(--element-wide) px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-wide text-(--orange)">
            Your advantage
          </p>
          <h2 className="mt-4 text-4xl font-serif font-bold md:text-5xl md:leading-13">
            All you need – in one plan.
          </h2>

          <Image src="/dish-2x.jpg" alt="" width={618} height={420}
          className="mx-auto mt-8 w-full h-auto rounded-4xl border border-(--shadow)" />

          <div className="mt-16 grid gap-x-8 gap-y-10 text-center grid-cols-2 md:grid-cols-3">
            {[
              {
                title: "2-Dish Plan",
                description: "More homemade meals – better lifestyle",
                icon: 'Heart'
              },
              {
                title: "Ready-made grocery list",
                description: "Less food waste",
                icon: 'ListHeart'
              },
              {
                title: "PDF on the go",
                description: "Available anywhere",
                icon: 'FilePdf'
              },
              {
                title: "Picture instructions",
                description: "Cook with confidence, even as a beginner.",
                icon: 'ImageSquare'
              },
              {
                title: "Everything you need",
                description: "Is waiting in your fridge",
                icon: 'Cheese'
              },
              {
                title: "Cook once",
                description: "Save time, energy & washing up",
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