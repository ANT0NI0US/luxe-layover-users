import Image from "next/image";
import NavLink from "./NavLink";

export default function UserLink({ session, onClick }) {
  return (
    <NavLink href="/account" onClick={onClick}>
      {session?.user?.image ? (
        <div className="flex items-center gap-4">
          <Image
            height={40}
            width={40}
            className="rounded-full"
            src={session.user.image}
            alt={session.user.name}
            referrerPolicy="no-referrer"
          />
          <span>Guest area</span>
        </div>
      ) : (
        "Guest area"
      )}
    </NavLink>
  );
}
