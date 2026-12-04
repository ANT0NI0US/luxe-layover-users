import SignInButton from "@/components/SignInButton";

export const metadata = {
  title: "Sign in",
};

export default function Page() {
  return (
    <div className="mt-10 flex flex-col items-start gap-10">
      <h2 className="text-2xl font-semibold sm:text-3xl">
        Sign in to your Luxe Layover guest area
      </h2>

      <SignInButton />
    </div>
  );
}
