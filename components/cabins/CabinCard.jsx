import Image from "next/image";
import Link from "next/link";
import { FaUsers } from "react-icons/fa";

export default function CabinCard({ cabin }) {
  const { id, name, maxCapacity, regularPrice, discount, image } = cabin;

  return (
    <div className="flex flex-col overflow-hidden rounded-md border border-primary-800 xl:flex-row">
      <div className="relative h-[200px] w-full xl:h-full xl:flex-1">
        <Image
          src={image}
          fill
          alt={`Cabin ${name}`}
          className="border-r border-primary-800 object-cover"
        />
      </div>

      <div className="flex-grow">
        <div className="bg-primary-950 px-7 pb-4 pt-5">
          <h3 className="mb-3 text-2xl font-semibold text-accent-500">
            Cabin {name}
          </h3>

          <div className="mb-2 flex items-center gap-3">
            <FaUsers className="h-5 w-5 text-primary-600" />

            <p className="text-lg text-primary-200">
              Sleeps up to <span className="font-bold">{maxCapacity}</span> guests
            </p>
          </div>

          <p className="flex items-baseline justify-end gap-3">
            {discount > 0 ? (
              <>
                <span className="text-3xl font-[350]">
                  ${regularPrice - discount}
                </span>
                <span className="font-semibold text-primary-600 line-through">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-3xl font-[350]">${regularPrice}</span>
            )}
            <span className="text-primary-200">/ night</span>
          </p>
        </div>

        <div className="border-t border-t-primary-800 bg-primary-950 text-right">
          <Link
            href={`/cabins/${id}`}
            className="inline-block border-l border-primary-800 px-4 py-3 text-sm transition-all hover:bg-accent-600 hover:text-primary-900 sm:px-6 sm:py-4 sm:text-base"
          >
            View cabin &amp; book &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
