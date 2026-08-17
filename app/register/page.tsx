"use client";

import AuthTabs from "@/components/AuthTabs";
import PlanPreview from "@/components/PlanPreview";
import Link from "next/link";
import { useState } from "react";

export default function Register() {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div className="mx-auto max-w-[440px] mt-3.5 mb-6">
    {!isSuccess && (
      <Link href="/" className="mb-6 inline-block text-[#1F5B43]">
        <img src="/ArrowLeft.svg" alt="Arrow left" className="inline-block mr-2" />
        Back
      </Link>
    )}
      <div className="grid gap-12">
        <AuthTabs isSuccess={isSuccess} setIsSuccess={setIsSuccess} />
      </div>
    </div>
  );
}