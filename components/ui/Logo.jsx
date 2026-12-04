import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";

export default function Logo() {
  return (
    <Link href="/" className="z-30 flex items-center gap-4">
      <Image
        src={logo}
        quality={80}
        alt="Luxe Layover logo"
        className="h-[50px] w-[50px] sm:h-[60px] sm:w-[60px]"
      />
      <span className="text-lg font-semibold text-primary-100 sm:text-xl">
        Luxe Layover
      </span>
    </Link>
  );
}
