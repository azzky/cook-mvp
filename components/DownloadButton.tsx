"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { t } from "@/lib/i18n";

type Props = {
  mealPlanId: string;
  label: string;
  className?: string;
  children?: React.ReactNode;
  // Where to send the user while the questionnaire still gates the download.
  questionnaireHref?: string | null;
  // Where to go after a successful download; stay put when not given.
  returnTo?: string;
};

// Download entry point for a signed-in user. While the questionnaire is
// pending the click leads to it instead; /api/download enforces the same rule.
export default function DownloadButton({
  mealPlanId,
  label,
  className,
  children,
  questionnaireHref,
  returnTo,
}: Props) {
  const router = useRouter();
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onClick() {
    if (questionnaireHref) {
      // Remember the exact page we are leaving, so the questionnaire can send
      // the user back here — the plan pages are served under two URL prefixes.
      const from = encodeURIComponent(window.location.pathname);
      router.push(`${questionnaireHref}&from=${from}`);
      return;
    }

    setIsBusy(true);
    setError(null);

    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mealPlanId }),
      });

      const payload = await response.json();

      if (!response.ok || !payload?.ok) {
        setError(payload?.error ?? t("Download.failed"));
        return;
      }

      if (payload.url) {
        // Open in a new tab so the user keeps the page they were on. Popup
        // blockers can refuse a window opened after an await — fall back to
        // navigating this tab, which browser back still undoes.
        const opened = window.open(payload.url, "_blank", "noopener,noreferrer");

        if (!opened) {
          window.location.href = payload.url;
          return;
        }
      }

      if (returnTo) {
        router.push(returnTo);
        return;
      }

      router.refresh();
    } catch {
      setError(t("Download.failed"));
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <>
      <button type="button" disabled={isBusy} onClick={onClick} className={className}>
        {children}
        {label}
      </button>

      {error && <p className="mt-2 text-center text-sm text-(--red)">{error}</p>}
    </>
  );
}
