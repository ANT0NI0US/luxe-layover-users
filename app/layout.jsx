import { Josefin_Sans } from "next/font/google";
import Header from "@/components/header/Header";
import { ReservationProvider } from "@/components/ReservationContext";
import "@/app/_styles/globals.css";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    template: "%s / Luxe Layover",
    default: "Welcome / Luxe Layover",
  },
  description:
    "Family-run luxury cabins in the heart of the Italian Dolomites, surrounded by mountain peaks and quiet pine forests.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${josefin.className} relative flex min-h-screen flex-col bg-primary-950 text-primary-100 antialiased`}
      >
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
