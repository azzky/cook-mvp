import Logo from "./Logo";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="rounded-t-2xl bg-(--footer)">
      <div className="mx-auto max-w-(--element-wide) px-4 py-6 md:px-8 md:py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <Logo mobileWidthClass="w-[209px]" desktopWidthClass="md:w-[170px]" />

          <nav aria-label="Rechtliche Hinweise und Support" className="flex flex-col gap-4 px-1 text-sm font-semibold text-foreground md:flex-row md:flex-wrap md:justify-end md:gap-x-8 md:gap-y-2 md:px-0 md:font-medium">
            <Link href="/terms" className="transition hover:text-(--orange)">
              Allgemeine Geschäftsbedingungen
            </Link>
            <Link href="/privacy" className="transition hover:text-(--orange)">
              Datenschutzerklärung
            </Link>
            <Link href="/impressum" className="transition hover:text-(--orange)">
              Impressum
            </Link>
            <Link href="/support" className="transition hover:text-(--orange)">
              Support
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex items-end justify-between text-sm text-foreground md:mt-6 md:border-t md:border-(--border) md:pt-6 md:text-(--muted)">
          <Link href="https://www.instagram.com/kochen_mit_system" aria-label="Instagram" className="text-(--orange)">
            <svg width={24} height={24}>
              <use href="#instagram" />
            </svg>
          </Link>
          <span>© 2026 Cook &amp; Eat</span>
        </div>
      </div>
    </footer>
  );
}