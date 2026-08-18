"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is a 2-dish menu plan?",
    answer:
      "A 2-dish menu plan contains two complementary dishes that you prepare in a single cooking session. You cook once — and have two ready meals: one for today, one for tomorrow.",
  },
  {
    question: "What exactly does the PDF contain?",
    answer:
      "The PDF includes a full ingredient list, step-by-step cooking instructions, nutritional info, and tips for storing leftovers — everything you need for a smooth cooking session.",
  },
  {
    question: "Who are the menu plans suitable for?",
    answer:
      "Our menu plans are designed for anyone who wants to cook efficiently at home — from beginners to experienced cooks, singles, couples, and families alike.",
  },
  {
    question: "How long does cooking take approximately?",
    answer:
      "Most menu plans are designed to be completed in 45–60 minutes for both dishes combined, since you cook them in a single session.",
  },
  {
    question: "Can I print the PDFs?",
    answer:
      "Yes! Every PDF is print-ready. You can print it at home and follow the steps comfortably in your kitchen.",
  },
  {
    question: "How often do new menu plans appear?",
    answer:
      "New menu plans are added to the library regularly. Check back often — or follow us on Instagram to be notified when something new drops.",
  },
  {
    question: "Are the ingredients available in regular supermarkets?",
    answer:
      "Absolutely. All recipes are designed around everyday ingredients you can find at any standard supermarket — no specialty stores needed.",
  },
  {
    question: "How can I contact Cook&Eat?",
    answer:
      "Use the 'Contact support' button below to send us a message. We're happy to help and will get back to you as soon as possible.",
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
    <main className="flex flex-col items-center px-6 py-16 md:py-24">
      {/* Header text */}
      <div className="w-full max-w-149.5 text-center">
        <p className="font-sans text-xs font-bold uppercase tracking-wider text-(--orange)">
          Help&nbsp;&amp;&nbsp;Support
        </p>
        <h1 className="mt-3 font-serif text-5xl font-bold leading-[1.08] text-foreground">
          Frequently<br />asked questions
        </h1>
        <p className="mt-4 font-sans text-base text-(--muted)">
          Everything you want to know about Cook&amp;Eat — at a glance.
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
            Still have a question?
          </p>
          <p className="font-sans text-base leading-6 text-(--muted) max-md:text-center">
            We&apos;re happy to help.
          </p>
        </div>
        <a
          href="mailto:support@cookeat.app"
          className="shrink-0 rounded-full bg-(--green) px-6 py-3 font-sans text-base font-semibold leading-6 text-white transition hover:opacity-90"
        >
          Contact support
        </a>
      </div>
    </main>
  );
}
