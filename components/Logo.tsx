import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <div className="w-[139px] md:w-[170px]">
      <Link href="/">
        <Image src="/logo.svg" alt="Logo" width={170} height={20} className="inline-block mr-2" />
      </Link>
    </div>
  );
}