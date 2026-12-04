"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({ href, children, onClick }) {
  const pathName = usePathname();
  const isActive = pathName === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`transition-colors hover:text-accent-400 ${isActive ? "text-accent-400" : ""} ${onClick ? "block pl-5 pt-5" : ""}`}
    >
      {children}
    </Link>
  );
}
