"use client";

import Image from "next/image";
import { differenceInDays } from "date-fns";
import SubmitButton from "./ui/SubmitButton";
import { createBooking } from "@/app/_lib/actions";
import { useReservation } from "./ReservationContext";

export default function ReservationForm({ cabin, user }) {
  const { range, resetRange } = useReservation();
  const { maxCapacity, regularPrice, discount, id } = cabin;

  const startDate = range.from;
  const endDate = range.to;

  const numNights = differenceInDays(endDate, startDate);
  const cabinPrice = numNights * (regularPrice - discount);

  const bookingData = {
    startDate,
    endDate,
    numNights,
    cabinPrice,
    cabinId: id,
  };

  const createBookingWithData = createBooking.bind(null, bookingData);

  return (
    <div className="flex flex-col lg:scale-[1.01]">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-primary-800 px-5 py-2 text-primary-300 sm:px-16">
        <p>Signed in as</p>

        <div className="relative flex items-center gap-4">
          <Image
            referrerPolicy="no-referrer"
            className="rounded-full"
            src={user.image}
            alt={user.name}
            height="30"
            width="30"
          />
          <p>{user.name}</p>
        </div>
      </div>

      <form
        // action={createBookingWithData}
        action={async (formData) => {
          await createBookingWithData(formData);
          resetRange();
        }}
        className="flex flex-1 flex-col gap-5 bg-primary-900 px-5 py-8 text-base sm:px-16 sm:py-10 sm:text-lg"
      >
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests are staying?</label>
          <select
            name="numGuests"
            id="numGuests"
            className="w-full rounded-sm bg-primary-200 px-5 py-3 text-primary-800 shadow-sm"
            required
          >
            <option value="" key="">
              Choose number of guests...
            </option>
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know before you arrive?
          </label>
          <textarea
            name="observations"
            id="observations"
            className="w-full rounded-sm bg-primary-200 px-5 py-3 text-primary-800 shadow-sm"
            placeholder="Pets, allergies, special requests..."
          />
        </div>

        <div className="mt-auto flex items-center justify-end gap-6">
          {!(startDate && endDate) ? (
            <p className="text-base text-primary-300">
              Pick your dates to continue
            </p>
          ) : (
            <SubmitButton pendingLabel="Reserving...">Reserve now</SubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}
