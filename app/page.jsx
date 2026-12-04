import Link from "next/link";
import Image from "next/image";
import bg from "@/public/bg.png";

export default function Page() {
  return (
    <section className="mt-24">
      <Image
        src={bg}
        fill
        placeholder="blur"
        quality={80}
        className="object-cover object-top"
        alt="Two Luxe Layover cabins among the mountains and pine forests of the Dolomites"
      />
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative z-10 text-center">
        <h1 className="mb-10 text-5xl font-normal tracking-tight text-primary-50 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] sm:text-6xl md:text-7xl lg:text-8xl">
          Unwind in the Dolomites
        </h1>
        <Link
          href="/cabins"
          className="mx-auto block w-fit rounded-sm bg-accent-500 p-4 text-lg font-semibold text-primary-800 transition-all hover:bg-accent-600 sm:px-6 sm:py-5 sm:text-xl lg:px-8 lg:py-6"
        >
          Discover Our Cabins
        </Link>
      </div>
    </section>
  );
}
