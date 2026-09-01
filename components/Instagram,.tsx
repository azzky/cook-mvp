"use client";
import Link from "next/link";

export default function Instagram() {
  return (
    <section className="mx-4 max-w-5xl rounded-3xl border border-(--border) p-6 text-center md:mx-auto md:mt-18 md:p-8">
        <p className="text-xs font-bold uppercase tracking-wide text-(--green)">
          Werde Teil der Community
        </p>
        <h2 className="mt-4 text-4xl font-serif font-bold md:text-5xl md:leading-13">
          Folge uns auf Instagram
        </h2>
        <p className="mt-4 text-(--muted)">
          Neue Menüpläne, Kochtipps und Inspiration – direkt in deinem Feed.
        </p>
        <Link href="https://www.instagram.com/kochen_mit_system" className="mt-8 mx-auto flex h-12 items-center gap-2 rounded-full bg-linear-to-r from-orange-400 via-pink-500 to-purple-600 pl-4 pr-6 font-semibold text-white w-fit">
          <svg width={24} height={24} fill="white" className="inline-block">
            <use href="#instagram" />
          </svg>
          Kochen_mit_system
        </Link>
    </section>
  );
}