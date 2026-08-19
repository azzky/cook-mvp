"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function Header({ data }: { data: { userId: string; email: string; name?: string } | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/library", label: "Library" },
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
            <>
              <Link href="/dashboard" className="text-sm font-medium text-foreground">
                <Image src="/user.jpg" alt="" width={32} height={32} className="inline-block mr-2" />
                {data.email}
              </Link>
              {/* <LogoutButton /> */}
            </>
          ) : (
            <>
              <Link
                href="/register"
                className="flex h-12 items-center rounded-full bg-(--footer) px-6 font-semibold text-(--green) transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="flex h-12 items-center rounded-full bg-(--orange) px-6 font-semibold text-white transition hover:opacity-90"
              >
                Get Started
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
                  href="/register"
                  className="flex w-1/2 h-12 items-center justify-center rounded-full bg-(--footer) px-6 text-center font-semibold text-(--green) transition"
                  onClick={() => setOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="flex w-1/2 h-12 items-center justify-center rounded-full bg-(--orange) px-6 text-center font-semibold text-white transition hover:opacity-90"
                  onClick={() => setOpen(false)}
                >
                  Get Started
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