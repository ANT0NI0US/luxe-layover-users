import Navigation from "@/components/header/Navigation";
import Logo from "../ui/Logo";
import { auth } from "@/app/_lib/auth";

export default async function Header() {
  const session = await auth();
  return (
    <header className="relative z-30 bg-primary-900/75 px-4 py-5 sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Logo />
        <Navigation session={session} />
      </div>
    </header>
  );
}
