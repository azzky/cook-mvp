import HowItWorks from "@/components/HowItWorks";
import Instagram from "@/components/Instagram,";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Cook&Eat - Cook Once, Eat Twice",
  description: "Download 2-dish menu PDFs with grocery lists and step-by-step cooking instructions. Save time on your weekly cooking routine.",
};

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
        <div className="z-10 flex w-full flex-col items-start gap-1 px-4 pt-8 pb-4 text-left md:max-w-123 md:py-16 md:pl-16">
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

          <div className="mt-8 flex max-md:flex-col w-full max-w-sm items-center gap-3">
            <Link href="/register" className="max-md:w-full flex h-12 md:flex-1 items-center justify-center rounded-full bg-(--orange) px-6 font-semibold text-white transition hover:opacity-90">
              Get Started
            </Link>
            <a href="#how-it-works" className="max-md:w-full flex h-12 md:flex-1 items-center justify-center rounded-full bg-white px-6 font-semibold text-foreground transition hover:bg-(--footer)">
              How it works
            </a>
          </div>
        </div>

        <Image
          src="/hero.jpg"
          alt="Hero image"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          priority
          className="hidden md:block md:object-contain md:object-right"
        />
      </section>

      {/* We all know this / Differently */}
      <section className="py-20">
        <div className="mx-auto grid max-w-(--element-wide) gap-8 px-6 md:gap-12 md:grid-cols-2">
          <div className="md:pr-12 relative before:absolute before:-right-6 before:top-1/2 before:h-13.75 before:w-px before:-translate-y-1/2 before:bg-(--shadow) max-md:before:hidden">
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

      <div id="how-it-works" className="h-0"></div>
      <HowItWorks isHomepage />
      {/* Choose your 2-dish plan */}
      <section className="bg-(--footer) rounded-4xl py-8 md:py-20">
        <div className="mx-auto max-w-(--element-wide) px-6 text-center">
          <h2 className="text-4xl font-serif font-bold md:text-5xl md:leading-13">
            Choose your 2-dish plan
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-(--muted)">
            Each plan is two dishes built around one shopping list. Register
            for free to download any plan as a PDF.
          </p>

          <div className="mt-8 grid gap-3 text-left md:mt-14 md:gap-8 md:grid-cols-[415px_415px] justify-center">
            {[
              {
                title: "Family Time",
                description: "Delicious, simple, for the whole family.",
                dishes: ["Stuffed peppers", "Sweet potato stew"],
                icon: 'UsersThree',
                link: '/library/family-time'
              },
              {
                title: "Veggie",
                description: "Plant-based, filling and full of flavour.",
                dishes: ["Kohlrabi soup", "Potato gratin"],
                icon: 'Leaf',
                link: '/library/veggie'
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
                  <Link href={plan.link} className="flex h-12 items-center justify-center rounded-full bg-(--footer) font-semibold text-(--green) transition hover:bg-(--green-soft)">
                    Discover menu
                  </Link>
                  <Link href="/register" className="flex h-12 items-center justify-center rounded-full bg-(--green) font-semibold text-white transition hover:opacity-90">
                    Register &amp; download
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-10 text-sm text-(--muted)">
            Each plan includes: menu plan, grocery list, cooking guide.
          </p>
        </div>
      </section>

      <Instagram />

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
            <Link href="/support" className="flex h-12 items-center gap-2 rounded-full bg-(--orange) px-6 font-semibold text-white transition hover:opacity-90">
              Learn more about project →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}