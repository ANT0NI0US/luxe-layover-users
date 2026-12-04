import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mt-4 space-y-6">
      <h1 className="text-2xl font-semibold sm:text-3xl">
        We couldn&apos;t find that page
      </h1>
      <Link
        href="/"
        className="inline-block rounded-sm bg-accent-500 px-5 py-2 text-base text-primary-800 sm:px-6 sm:py-3 sm:text-lg"
      >
        Back to the homepage
      </Link>
    </div>
  );
}
