"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function MainContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHomepage = pathname === "/";

  return (
    <main className={`flex-1 ${isHomepage ? "" : "px-4 md:px-0"}`}>
      {children}
    </main>
  );
}
