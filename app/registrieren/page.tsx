"use client";
import Breadcrumbs from "@/components/Breadcrumbs"; 
import AuthTabs from "@/components/AuthTabs";
import { useState } from "react";

export default function Register() {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div className="mx-auto max-w-[440px] mt-3.5 mb-6">
    {!isSuccess && (
      <Breadcrumbs
        items={[
          { href: "/", label: "Startseite" },
          { label: "Registrieren" },
        ]}
      />
    )}
      <div className="grid gap-12">
        <AuthTabs isSuccess={isSuccess} setIsSuccess={setIsSuccess} />
      </div>
    </div>
  );
}