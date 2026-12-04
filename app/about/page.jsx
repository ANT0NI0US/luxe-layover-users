import Image from "next/image";
import image1 from "@/public/about-1.jpg";
import image2 from "@/public/about-2.jpg";
import { getCabins } from "../_lib/data-service";

export const revalidate = 86400;

export const metadata = {
  title: "About",
};

export default async function Page() {
  const cabins = await getCabins();

  return (
    <div className="grid grid-cols-1 items-center gap-y-12 text-base sm:text-lg lg:grid-cols-5 lg:gap-x-24 lg:gap-y-32">
      <div className="order-2 lg:order-none lg:col-span-3">
        <h1 className="mb-6 text-3xl font-medium text-accent-400 sm:mb-10 sm:text-4xl">
          Welcome to Luxe Layover
        </h1>

        <div className="space-y-8">
          <p>
            Tucked away in the heart of the Italian Dolomites, Luxe Layover is
            where mountain air meets real comfort. The cabins are lovely, but
            they&apos;re only part of the story. People come here to slow
            down, get back to nature, and spend unhurried time with the people
            they love.
          </p>
          <p>
            Our {cabins.length} cabins give you a warm place to come back to,
            and the mountains around them do the rest. Walk the forest trails,
            breathe in the clean alpine air, and end the day watching the stars
            from beside the campfire or your own hot tub.
          </p>
          <p>
            It&apos;s the kind of place where the best moments of a trip
            happen without planning: a long breakfast with a view, a quiet
            evening by the fire, a day with nowhere you need to be.
          </p>
        </div>
      </div>

      <div className="order-1 lg:order-none lg:col-span-2">
        <Image
          src={image1}
          alt="Guests gathered around a fire pit outside one of our cabins"
          placeholder="blur"
          quality={80}
        />
      </div>

      <div className="relative order-3 aspect-square lg:order-none lg:col-span-2">
        <Image
          src={image2}
          alt="The family behind Luxe Layover"
          placeholder="blur"
          quality={80}
        />
      </div>

      <div className="order-4 lg:order-none lg:col-span-3">
        <h1 className="mb-6 text-3xl font-medium text-accent-400 sm:mb-10 sm:text-4xl">
          Managed by our family since 1962
        </h1>

        <div className="space-y-8">
          <p>
            Our grandparents opened Luxe Layover in 1962, and it has stayed in
            the family ever since. Each generation has looked after it with the
            same care, and with the same simple aim: to make every guest feel
            genuinely welcome.
          </p>
          <p>
            A lot has changed since then, but the heart of the place
            hasn&apos;t. You still get the mountains on your doorstep and the
            personal attention of a family that knows its guests by name. Come
            and stay with us soon. We think it will feel a lot like coming
            home.
          </p>

          <div className="flex justify-end">
            <a
              href="/cabins"
              className="mt-4 inline-block rounded-sm bg-accent-500 px-5 py-2 text-sm font-semibold text-primary-800 transition-all hover:bg-accent-600 sm:px-6 sm:py-3 sm:text-base"
            >
              See our cabins
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
