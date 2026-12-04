import Link from "next/link";

export default function LoginMessage() {
  return (
    <div className="grid h-40 bg-primary-800 sm:h-auto">
      <p className="self-center py-12 text-lg sm:text-xl">
        <Link href="/login" className="text-accent-500 underline">
          Sign in
        </Link>{" "}
        to reserve this
        <br /> cabin for your dates
      </p>
    </div>
  );
}
