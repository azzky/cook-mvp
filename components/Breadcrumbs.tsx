"use client";

import Link from "next/link";

export default function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="flex items-center gap-2 mb-8">
      {items.map((item, index) => (
        <span key={index} className="inline-flex items-center gap-2">
          {item.href ? (
            <Link href={item.href} className="inline-flex items-center gap-2 font-semibold text-(--muted) hover:text-(--green) transition-colors">
              {item.label}
            </Link>
          ) : (
            <span>{item.label}</span>
          )}
          {index < items.length - 1 && <span>{'>'}</span>}
        </span>
      ))}
    </nav>
  );
}