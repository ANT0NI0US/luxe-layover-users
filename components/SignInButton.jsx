import { signInAction } from "@/app/_lib/actions";

export default function SignInButton() {
  return (
    <form action={signInAction}>
      <button className="flex items-center gap-4 rounded-sm border border-primary-300 px-6 py-3 text-base font-medium sm:gap-6 sm:px-10 sm:py-4 sm:text-lg">
        <img
          src="https://authjs.dev/img/providers/google.svg"
          alt="Google logo"
          height="24"
          width="24"
        />
        <span>Continue with Google</span>
      </button>
    </form>
  );
}
