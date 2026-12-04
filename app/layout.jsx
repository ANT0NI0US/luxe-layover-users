import { Josefin_Sans } from "next/font/google";
import Header from "@/components/header/Header";
import { ReservationProvider } from "@/components/ReservationContext";
import "@/app/_styles/globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://luxe-layover-users.vercel.app";
const title = "Luxe Layover | Boutique Cabins in the Italian Dolomites";
const description =
  "Family-run luxury cabins in the heart of the Italian Dolomites, surrounded by mountain peaks and quiet pine forests. Browse cabins and book your stay online.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s / Luxe Layover",
    default: title,
  },
  description,
  keywords: [
    "Luxe Layover",
    "Dolomites cabins",
    "Italy cabin rental",
    "mountain cabin booking",
    "luxury cabins Italy",
    "Trentino-Alto Adige",
  ],
  authors: [{ name: "Luxe Layover" }],
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Luxe Layover",
    title,
    description,
    images: [
      {
        url: "https://res.cloudinary.com/dnekgcumk/image/upload/v1796415724/luxe_layover_users_ooyblg.png",
        width: 1200,
        height: 630,
        alt: "Luxe Layover — Boutique Cabins in the Italian Dolomites",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [
      "https://res.cloudinary.com/dnekgcumk/image/upload/v1796415724/luxe_layover_users_ooyblg.png",
    ],
  },
};

const lodgingJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "Luxe Layover",
  description,
  url: siteUrl,
  image:
    "https://res.cloudinary.com/dnekgcumk/image/upload/v1796415724/luxe_layover_users_ooyblg.png",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Trentino-Alto Adige",
    addressCountry: "IT",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefin.className} relative flex min-h-screen flex-col bg-primary-950 text-primary-100 antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(lodgingJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />

        <div className="grid flex-1 px-4 py-8 sm:px-8 sm:py-12">
          <main className="mx-auto w-full max-w-7xl">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>
      </body>
    </html>
  );
}
