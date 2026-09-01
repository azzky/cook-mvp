"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function Header({ data }: { data: { userId: string; email: string; name?: string } | null }) {
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Startseite" },
    { href: "/bibliothek", label: "Bibliothek" },
    { href: "/support", label: "Support" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background">
      <div className="mx-auto flex h-16 max-w-(--element-wide) items-center justify-between px-4 md:h-24 md:px-8">
        <Logo />

        <nav className="hidden items-center gap-3 font-semibold md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={
                pathname === link.href
                  ? "text-(--orange) p-2.5"
                  : "text-foreground transition hover:text-(--orange) p-2.5"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {data ? (
            <div className="relative">
              <button
                type="button"
                aria-label="Open account menu"
                aria-expanded={accountOpen}
                onClick={() => setAccountOpen((value) => !value)}
                className="flex items-center gap-2 text-sm font-medium text-foreground"
              >
                <Image src="/user.jpg" alt="" width={32} height={32} className="rounded-full" />
                <span>{data.email}</span>
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                  className={`h-3 w-3 transition-transform ${accountOpen ? "rotate-180" : ""}`}
                >
                  <path d="m2.5 4.5 3.5 3 3.5-3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-[calc(100%+16px)] z-10 w-69.5 rounded-[28px] bg-white p-4 shadow-[0_8px_24px_rgba(18,30,21,0.12)]">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-1 pb-4 text-sm font-medium text-foreground"
                    onClick={() => setAccountOpen(false)}
                  >
                    <Image src="/user.jpg" alt="" width={32} height={32} className="rounded-full" />
                    <span>{data.email}</span>
                  </Link>
                  <LogoutButton />
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/registrieren"
                className="flex h-12 items-center rounded-full bg-(--footer) px-6 font-semibold text-(--green) transition"
              >
                Anmelden
              </Link>
              <Link
                href="/registrieren"
                className="flex h-12 items-center rounded-full bg-(--orange) px-6 font-semibold text-white transition hover:opacity-90"
              >
                Registrieren
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--footer) text-foreground md:hidden"
        >
          {open ? (
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="h-[calc(100vh-4rem)] overflow-y-auto px-4 py-6 md:hidden flex flex-col justify-between">
          <div>
          {data && (
            <Link
              href="/dashboard"
              className="mb-6 block text-sm font-medium text-foreground leading-8"
              onClick={() => setOpen(false)}
            >
              <Image src="/user.jpg" alt="" width={32} height={32} className="inline-block mr-2" />
              {data.email}
            </Link>
          )}
          <nav className="flex flex-col font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`rounded-2xl p-4 ${
                  pathname === link.href ? "text-(--orange) bg-(--footer)" : "text-foreground"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <div className="flex gap-3">
            {data ? (
              <>
                <LogoutButton />
              </>
            ) : (
              <>
                <Link
                  href="/registrieren"
                  className="flex w-1/2 h-12 items-center justify-center rounded-full bg-(--footer) px-6 text-center font-semibold text-(--green) transition"
                  onClick={() => setOpen(false)}
                >
                  Anmelden
                </Link>
                <Link
                  href="/registrieren"
                  className="flex w-1/2 h-12 items-center justify-center rounded-full bg-(--orange) px-6 text-center font-semibold text-white transition hover:opacity-90"
                  onClick={() => setOpen(false)}
                >
                  Registrieren
                </Link>
              </>
            )}
            </div>
            {/* footer */}
            <div className="mt-6 border-t border-(--border) pt-6 text-sm text-(--muted) text-center">
              &copy; 2026 Cook &amp; Eat. All rights reserved.
            </div>
          </div>
        </div>
      )}
    </header>
  );
}