import { Suspense } from "react";
import Filter from "@/components/cabins/Filter";
import Spinner from "@/components/ui/Spinner";
import CabinList from "@/components/cabins/CabinList";
import ReservationReminder from "@/components/cabins/ReservationReminder";

export const metadata = {
  title: "Cabins",
};

export default function Page({ searchParams }) {
  const filter = searchParams?.capacity ?? "all";

  return (
    <div>
      <h1 className="mb-5 text-3xl font-medium text-accent-400 sm:text-4xl">
        Our Luxury Cabins
      </h1>
      <p className="mb-10 text-base text-primary-200 sm:text-lg">
        Warm, comfortable cabins set right in the heart of the Italian
        Dolomites. Wake up to mountain views, spend your days on the forest
        trails, or stay in and soak in your private hot tub under the stars.
        Each cabin is a small home of your own in the mountains, made for a
        quiet, unhurried stay.
      </p>

      <div className="mb-8 flex justify-center md:justify-end">
        <Filter />
      </div>

      <Suspense fallback={<Spinner />} key={filter}>
        <CabinList filter={filter} />
        <ReservationReminder />
      </Suspense>
    </div>
  );
}
