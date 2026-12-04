import Link from "next/link";

export default function Page() {
  return (
    <div className="space-y-6 mt-4">
      <h1 className="text-2xl font-semibold sm:text-3xl">
        Thank you, we&apos;ve received your reservation
      </h1>
      <Link
        href="/account/reservations"
        className="inline-block text-lg text-accent-500 underline sm:text-xl"
      >
        View and manage your reservations &rarr;
      </Link>
    </div>
  );
}
