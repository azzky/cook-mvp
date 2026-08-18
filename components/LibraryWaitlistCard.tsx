"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";

type Props = {
  initialEmail?: string;
  initialResult?: WaitlistResult | null;
};

type WaitlistResult = {
  status: "created" | "existing";
  email: string;
};

export default function LibraryWaitlistCard({
  initialEmail = "",
  initialResult = null,
}: Props) {
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<WaitlistResult | null>(initialResult);

  const trimmedEmail = useMemo(() => email.trim(), [email]);

  useEffect(() => {
    let isCancelled = false;
    const normalized = initialEmail.trim().toLowerCase();

    if (!normalized || result) {
      return;
    }

    async function checkExistingEmail() {
      try {
        const response = await fetch(
          `/api/library-waitlist?email=${encodeURIComponent(normalized)}`,
          { method: "GET" }
        );

        if (!response.ok) {
          return;
        }

        const payload = await response.json();

        if (!isCancelled && payload?.status === "existing" && typeof payload?.email === "string") {
          setResult({ status: "existing", email: payload.email });
        }
      } catch {
        // Fail silently and keep form state visible.
      }
    }

    checkExistingEmail();

    return () => {
      isCancelled = true;
    };
  }, [initialEmail, result]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmedEmail) {
      setError("Please enter your email.");
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/library-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const payload = await response.json();

      if (!response.ok) {
        setError(
          typeof payload?.error === "string"
            ? payload.error
            : "Something went wrong. Please try again."
        );
        return;
      }

      setResult({
        status: payload.status,
        email: payload.email,
      });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  if (result) {
    return (
      <div className="w-full rounded-3xl border border-(--border) bg-white px-6 py-8 shadow-[0_20px_45px_rgba(16,53,42,0.08)] sm:rounded-4xl sm:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <Image src="/SealCheck.svg" alt="Success" width={64} height={64} />
          <div className="space-y-2">
            <h3 className="font-serif text-[28px] leading-8 font-bold text-foreground sm:text-[32px]">Thank you!</h3>
            <p className="text-sm leading-5 text-(--muted) sm:text-base sm:leading-6">
              We&apos;ll email you at <span className="font-bold text-foreground">{result.email}</span> as soon as
              the Full Library opens.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="w-full rounded-3xl bg-white p-6 shadow-[0_20px_45px_rgba(16,53,42,0.08)] sm:rounded-4xl sm:p-8"
    >
      <div className="space-y-5">
        <div className="space-y-2.25 text-center">
          <h3 className="font-serif text-[18px] font-bold leading-5 text-foreground sm:text-[22px] sm:leading-6">Get notified when it opens</h3>
          <p className="text-sm leading-5 text-(--muted)">
            Leave your e-mail and we&apos;ll let you know the moment the full library is available.
          </p>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-(--border) bg-white px-3.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-[#97a39b]"
              aria-label="Email"
              autoComplete="email"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="h-12 w-full rounded-full bg-(--orange) text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? "Sending..." : "Notify me"}
          </button>

          <p className="text-center text-xs leading-4 text-[#586a5e]">
            We&apos;ll only use your e-mail to notify you about the library. See our{" "}
            <a href="/privacy" className="font-medium text-(--green)">
              Privacy Policy
            </a>
            .
          </p>
          {error && <p className="text-center text-sm text-(--red)">{error}</p>}
        </div>
      </div>
    </form>
  );
}
