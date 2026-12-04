"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({ children, pendingLabel }) {
  const { pending } = useFormStatus();

  return (
    <button
      className="rounded-sm bg-accent-500 px-5 py-3 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300 sm:px-8 sm:py-4"
      disabled={pending}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
