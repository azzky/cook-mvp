import Link from "next/link";
import Image from "next/image";

type LogoProps = {
  className?: string;
  mobileWidthClass?: string;
  desktopWidthClass?: string;
};

export default function Logo({
  className,
  mobileWidthClass = "w-[139px]",
  desktopWidthClass = "md:w-[170px]",
}: LogoProps) {
  return (
    <div className={`${mobileWidthClass} ${desktopWidthClass} ${className ?? ""}`.trim()}>
      <Link href="/">
        <Image src="/logo.svg" alt="Logo" width={170} height={20} className="inline-block mr-2" />
      </Link>
    </div>
  );
}