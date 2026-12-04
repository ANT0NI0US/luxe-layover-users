"use client";

import { format } from "date-fns";
import { MdOutlineClose } from "react-icons/md";
import { useReservation } from "../ReservationContext";

export default function ReservationReminder() {
  const { range, resetRange } = useReservation();

  if (!range.from || !range.to) return null;

  return (
    <div className="fixed bottom-6 left-1/2 flex w-[calc(100%-2rem)] -translate-x-1/2 items-center justify-between gap-4 rounded-2xl bg-accent-500 px-5 py-4 text-sm font-semibold text-primary-800 shadow-xl shadow-slate-900 sm:w-auto sm:justify-start sm:gap-8 sm:rounded-full sm:px-8 sm:py-5 sm:text-base">
      <p>
        <span>👋</span> Don&apos;t forget to book your stay <br /> from{" "}
        {format(new Date(range.from), "MMM dd yyyy")} to{" "}
        {format(new Date(range.to), "MMM dd yyyy")}
      </p>
      <button
        className="rounded-full p-1 transition-all hover:bg-accent-600"
        onClick={resetRange}
      >
        <MdOutlineClose className="h-5 w-5" />
      </button>
    </div>
  );
}
