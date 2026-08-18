import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="mx-auto flex w-full flex-col items-center overflow-hidden rounded-3xl md:min-h-121 md:max-w-(--element-wide) md:flex-row md:rounded-4xl relative"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #E2E4E6 0%, #E3E6E8 9.5582%, #E6EAEC 18.79%, #F0F3F4 35.271%, #F4F7F8 64.363%, #EAEEF2 86.148%, #E7EBF0 100%)",
        }}
      >
        <div className="z-10 flex w-full flex-col items-start gap-1 px-6 py-12 text-left md:max-w-123 md:py-16 md:pl-16">
          <p className="font-lora text-base italic text-[#f26b1f]">
            Homemade meals for everyday life.
          </p>

          <h1 className="mt-2 font-serif text-6xl font-bold leading-none md:text-[72px] md:leading-18">
            Cook once.
            <br />
            Eat twice.
          </h1>

          <p className="mt-8 max-w-md text-base text-foreground">
            Download a 2-dish menu PDF with grocery list and step-by-step
            picture cooking instructions — and save{" "}
            <b className="font-bold">time on your weekly cooking routine</b>.
          </p>

          <div className="mt-8 flex w-full max-w-sm items-center gap-3">
            <button className="flex h-12 flex-1 items-center justify-center rounded-full bg-(--orange) px-6 font-semibold text-white transition hover:opacity-90">
              Get Started
            </button>
            <button className="flex h-12 flex-1 items-center justify-center rounded-full bg-white px-6 font-semibold text-foreground transition hover:bg-(--footer)">
              How it works
            </button>
          </div>
        </div>

        <Image
          src="/hero.jpg"
          alt="Hero image"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          priority
          className="object-cover md:object-contain md:object-right"
        />
      </section>

      {/* We all know this / Differently */}
      <section className="py-20">
        <div className="mx-auto grid max-w-(--element-wide) gap-12 px-6 md:grid-cols-2">
          <div className="md:pr-12 relative before:absolute before:-right-6 before:top-1/2 before:h-[55px] before:w-px before:-translate-y-1/2 before:bg-(--shadow)">
            <p className="text-xs font-bold uppercase tracking-wide text-(--orange)">
              We all know this
            </p>
            <h2 className="mt-4 text-4xl font-serif font-bold leading-tight md:text-5xl md:leading-13">
              Every evening — the same question: What should I cook today?
            </h2>
            <p className="mt-6 text-(--muted)">
              You&apos;re tired. The fridge is half full. You don&apos;t know
              if the ingredients go together. So it&apos;s pasta again — or
              takeout.
            </p>
          </div>
          <div className="md:pl-12">
            <h2 className="text-4xl font-serif font-bold md:text-5xl md:leading-13">
              Cook&amp;Eat does it{" "}
              <span className="italic text-(--green)">differently.</span>
            </h2>
            <p className="mt-6 text-(--muted)">
              We make your week more predictable, so you don&apos;t have to
              rely on fast food or food delivery when life gets busy —
              compromising on your health and budget.</p>
            <Link href="/library" className="mt-8 flex h-12 items-center justify-center gap-2 rounded-full bg-(--footer) px-6 font-semibold text-(--green) transition hover:bg-(--green-soft)">
              Discover menus <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="mx-auto max-w-(--element-wide) px-6">
          <p className="text-center text-xs font-bold uppercase tracking-wide text-(--orange)">
            As simple as that
          </p>
          <h2 className="mb-14 mt-4 text-center text-4xl font-serif font-bold md:text-5xl md:leading-13">
            How Cook&amp;Eat works
          </h2>

          <div className="grid gap-3 md:grid-cols-4">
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
                className="rounded-3xl border border-(--border) bg-white p-4"
              >
                <Image src={`/how-${index + 1}-2x.jpg`} alt="" width={247} height={186}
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
          className="mx-auto mt-8 rounded-4xl border border-(--shadow)" />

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

      {/* Choose your 2-dish plan */}
      <section className="bg-(--footer) rounded-4xl py-20">
        <div className="mx-auto max-w-(--element-wide) px-6 text-center">
          <h2 className="text-4xl font-serif font-bold md:text-5xl md:leading-13">
            Choose your 2-dish plan
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-(--muted)">
            Each plan is two dishes built around one shopping list. Register
            for free to download any plan as a PDF.
          </p>

          <div className="mt-14 grid gap-8 text-left md:grid-cols-[415px_415px] justify-center">
            {[
              {
                title: "Family Time",
                description: "Delicious, simple, for the whole family.",
                dishes: ["Stuffed peppers", "Sweet potato stew"],
                icon: 'UsersThree',
                pictures: ['', '']
              },
              {
                title: "Veggie",
                description: "Plant-based, filling and full of flavour.",
                dishes: ["Kohlrabi soup", "Potato gratin"],
                icon: 'Leaf',
                pictures: ['', '']
              },
            ].map((plan, _i) => (
              <div
                key={plan.title}
                className="rounded-4xl bg-white p-6 relative"
              >
                <p className="absolute flex gap-1 font-bold text-xs right-4 top-4 text-(--white) bg-(--orange) rounded-full px-3 py-1 uppercase">
                  <img src={`/${plan.icon}.svg`} alt="" width={16} height={16} />
                  label
                </p>
                <h3 className="font-serif text-2xl font-bold">{plan.title}</h3>
                <p className="mt-1 text-sm text-(--muted)">
                  {plan.description}
                </p>
                <div className="mt-5 border-t border-(--border)" />

                <ul className="mt-6 space-y-4">
                  {plan.dishes.map((dish, _j) => (
                    <li key={dish} className="flex items-center gap-3">
                      <Image src={`/menu-grid-${_i}-${_j}.jpg`} alt="" width={72} height={52} />
                      <span className="text-lg font-semibold">{dish}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3">
                  <button className="flex h-12 items-center justify-center rounded-full bg-(--footer) font-semibold text-(--green) transition hover:bg-(--green-soft)">
                    Discover menu
                  </button>
                  <button className="flex h-12 items-center justify-center rounded-full bg-(--green) font-semibold text-white transition hover:opacity-90">
                    Register &amp; download
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-sm text-(--muted)">
            Each plan includes: menu plan, grocery list, cooking guide.
          </p>
        </div>
      </section>

      {/* Instagram */}
      <section className="mx-auto max-w-5xl rounded-3xl border border-(--border) p-8 text-center md:mt-18">
        <p className="text-xs font-bold uppercase tracking-wide text-(--green)">
          Join the community
        </p>
        <h2 className="mt-4 text-4xl font-serif font-bold md:text-5xl md:leading-13">
          Follow us on Instagram
        </h2>
        <p className="mt-4 text-(--muted)">
          New menu plans, cooking tips and inspiration – right in your feed.
        </p>
        <button className="mt-8 mx-auto flex h-12 items-center gap-2 rounded-full bg-linear-to-r from-orange-400 via-pink-500 to-purple-600 pl-4 pr-6 font-semibold text-white">
          <svg width={24} height={24} fill="white" className="inline-block">
            <use href="#instagram" />
          </svg>
          Kochen_mit_system
        </button>
      </section>

      {/* Quote + Author */}
      <section className="mx-auto max-w-(--element-narrow) px-0 pb-24 md:mt-10">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl bg-(--green) p-8 text-white md:h-80">
            <p className="font-serif text-2xl font-bold leading-8">
              &ldquo;Homemade meals aren&apos;t just comforting — research
              suggests they&apos;re associated with healthier eating habits
              and lower calorie intake.&rdquo;
            </p>
            <p className="mt-8 text-base text-white/90">
              Johns Hopkins University, 2015
            </p>
          </div>

          <div className="flex flex-col items-end justify-between rounded-3xl bg-(--footer) p-8 text-right md:h-80 relative overflow-hidden">
            <Image src="/owner-1x.png" alt="" width={267} height={320} className="absolute left-0 top-0 bottom-0" />
            <h2 className="font-serif text-2xl font-bold leading-8">
              The person behind{" "}
              <span className="italic text-(--orange)">Cook&amp;Eat</span>
            </h2>
            <button className="flex h-12 items-center gap-2 rounded-full bg-(--orange) px-6 font-semibold text-white transition hover:opacity-90">
              Learn more about project →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}