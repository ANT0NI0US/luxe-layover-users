"use client";

export default function Error({ error, reset }) {
  return (
    <main className="flex flex-col items-start justify-center gap-6">
      <h1 className="text-2xl font-semibold sm:text-3xl">Sorry, something went wrong on our end</h1>
      <p className="break-words text-lg">{error.message}</p>

      <button
        className="inline-block rounded-sm bg-accent-500 px-5 py-2 text-base text-primary-800 sm:px-6 sm:py-3 sm:text-lg"
        onClick={reset}
      >
        Try again
      </button>
    </main>
  );
}
