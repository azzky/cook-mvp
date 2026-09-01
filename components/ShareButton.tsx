"use client";

import { useState } from "react";
import Image from "next/image";

export default function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // user cancelled or not supported
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <button
      onClick={handleShare}
      className="w-full flex items-center justify-center gap-2 h-12 rounded-full bg-(--footer) text-(--green) font-semibold hover:opacity-90 transition-opacity cursor-pointer"
    >
      <Image src="/ShareNetwork.svg" alt="" width={20} height={20} />
      {copied ? "Link copied!" : "Mit Freunden teilen"}
    </button>
  );
}
