import Link from "next/link";
import { isFuture } from "date-fns";
import { auth } from "../_lib/auth";
import { getBookings, getGuest } from "../_lib/data-service";

export const metadata = {
  title: "Guest area",
};

export default async function Page() {
  const session = await auth();
  const firstName = session.user.name.split(" ").at(0);

  const [bookings, guest] = await Promise.all([
    getBookings(session.user.guestId),
    getGuest(session.user.email),
  ]);

  const upcomingCount = bookings.filter((booking) =>
    isFuture(new Date(booking.startDate)),
  ).length;

  const memberSince = new Date(guest.created_at).getFullYear();

  return (
    <div>
      <h2 className="mb-7 text-2xl font-semibold text-accent-400">
        Welcome back, {firstName}
      </h2>

      <div className="grid grid-cols-3 gap-3 sm:gap-6">
        <div className="border border-primary-800 bg-primary-900 px-3 py-4 sm:px-5 sm:py-6">
          <p className="text-xs text-primary-400 sm:text-sm">Reservations</p>
          <p className="mt-2 text-2xl font-semibold text-accent-400 sm:text-3xl">
            {bookings.length}
          </p>
        </div>
        <div className="border border-primary-800 bg-primary-900 px-3 py-4 sm:px-5 sm:py-6">
          <p className="text-xs text-primary-400 sm:text-sm">Upcoming</p>
          <p className="mt-2 text-2xl font-semibold text-accent-400 sm:text-3xl">
            {upcomingCount}
          </p>
        </div>
        <div className="border border-primary-800 bg-primary-900 px-3 py-4 sm:px-5 sm:py-6">
          <p className="text-xs text-primary-400 sm:text-sm">Member since</p>
          <p className="mt-2 text-2xl font-semibold text-accent-400 sm:text-3xl">
            {memberSince}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border border-primary-800 bg-primary-900 px-5 py-6 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-primary-300">Ready for your next getaway?</p>
        <div className="flex gap-4">
          <Link href="/cabins" className="text-accent-500 underline">
            Browse cabins
          </Link>
          <Link
            href="/account/reservations"
            className="text-accent-500 underline"
          >
            Your reservations
          </Link>
        </div>
      </div>
    </div>
  );
}
