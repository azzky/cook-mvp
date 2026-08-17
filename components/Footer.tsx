import Logo from "./Logo";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--footer)] rounded-t-2xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-8 py-10 md:flex-row md:items-center md:justify-between">
        <Logo />

        <div className="flex gap-8 text-sm font-medium text-[#16231B]">
          <Link href="#" className="transition hover:text-[#E97A2F]">
            Terms &amp; Conditions
          </Link>
          <Link href="#" className="transition hover:text-[#E97A2F]">
            Privacy Policy
          </Link>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-[#E5E1D8] px-8 py-6 text-sm text-[#6d746f] md:flex-row md:items-center md:justify-between">
        <Link href="#" className="font-medium text-[#1F5B43]">
          <svg width={24} height={24} className="inline-block mr-2 text-[#FD7E00]">
            <use href="#instagram" />
          </svg>
          Follow us on Instagram
        </Link>
        <span>© 2026 Cook &amp; Eat</span>
      </div>
    </footer>
  );
}