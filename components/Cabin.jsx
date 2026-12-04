import Image from "next/image";
import { FaUsers } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlinePrivacyTip } from "react-icons/md";
import TextExpander from "@/components/TextExpander";

export default function Cabin({ cabin }) {
  const { name, maxCapacity, image, description } = cabin;

  return (
    <div className="mb-24 grid grid-cols-1 gap-10 border border-primary-800 lg:grid-cols-[3fr_4fr] lg:gap-20 lg:px-10 lg:py-3">
      <div className="relative h-[300px] w-full lg:h-full lg:-translate-x-3 lg:scale-[1.15]">
        <Image
          src={image}
          fill
          className="object-cover"
          alt={`Cabin ${name}`}
        />
      </div>

      <div className="text-start">
        <h3 className="bg-primary-950 px-4 py-3 text-4xl font-black text-accent-100 sm:text-5xl lg:mb-5 lg:w-[150%] lg:translate-x-[-254px] lg:p-6 lg:pb-1 lg:text-7xl">
          Cabin {name}
        </h3>

        <div className="px-4 py-3 lg:p-0">
          <p className="mb-10 text-base text-primary-300 sm:text-lg">
            <TextExpander>{description}</TextExpander>
          </p>

          <ul className="mb-7 flex flex-col gap-4">
            <li className="flex gap-3">
              <FaUsers className="h-5 w-5 flex-shrink-0 text-primary-600" />
              <span className="text-lg">
                Sleeps up to <span className="font-bold">{maxCapacity}</span>{" "}
                guests
              </span>
            </li>
            <li className="flex gap-3">
              <FaLocationDot className="h-5 w-5 flex-shrink-0 text-primary-600" />

              <span className="text-lg">
                Set in the heart of the Italian{" "}
                <span className="font-bold">Dolomites</span>
              </span>
            </li>
            <li className="flex gap-3">
              <MdOutlinePrivacyTip className="h-5 w-5 flex-shrink-0 text-primary-600" />

              <span className="text-lg">
                <span className="font-bold">100%</span> privacy, guaranteed
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
