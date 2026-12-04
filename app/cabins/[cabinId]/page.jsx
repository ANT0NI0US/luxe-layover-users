import { Suspense } from "react";
import { notFound } from "next/navigation";
import Cabin from "@/components/Cabin";
import Reservation from "@/components/Reservation";
import Spinner from "@/components/ui/Spinner";
import { getCabin, getCabins } from "@/app/_lib/data-service";

export async function generateMetadata({ params }) {
  const cabin = await getCabin(params.cabinId);
  if (!cabin) notFound();
  const { name } = cabin;
  return { title: `Cabin ${name}` };
}

export async function generateStaticParams() {
  const cabins = await getCabins();

  const ids = cabins.map((cabin) => ({ cabinId: String(cabin.id) }));

  return ids;
}

export default async function Page({ params }) {
  const cabin = await getCabin(params.cabinId);

  if (!cabin) notFound();

  return (
    <div className="mx-auto mt-8 max-w-6xl">
      <Cabin cabin={cabin} />

      <div>
        <h2 className="mb-10 text-3xl font-semibold text-accent-400 sm:text-4xl lg:text-5xl">
          Book Cabin {cabin.name} now, pay when you arrive.
        </h2>

        <Suspense fallback={<Spinner />}>
          <Reservation cabin={cabin} />
        </Suspense>
      </div>
    </div>
  );
}
