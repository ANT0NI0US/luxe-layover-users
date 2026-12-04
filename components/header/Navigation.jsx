"use client";

import { useState } from "react";
import { MdClose, MdMenu } from "react-icons/md";
import NavLink from "./NavLink";
import UserLink from "./UserLink";

const links = [
  { name: "Cabins", href: "/cabins" },
  { name: "About", href: "/about" },
];

export default function Navigation({ session }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleNavBar = () => setIsOpen((prev) => !prev);

  return (
    <nav className="text-xl">
      {/* Desktop Navigation */}
      <ul className="hidden md:flex md:items-center md:gap-16">
        {links.map((link) => (
          <li key={link.href}>
            <NavLink href={link.href}>{link.name}</NavLink>
          </li>
        ))}
        <li>
          <UserLink session={session} />
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="transition-colors hover:text-accent-400 md:hidden"
        onClick={toggleNavBar}
      >
        {isOpen ? <MdClose size={32} /> : <MdMenu size={32} />}
      </button>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 right-0 mt-6 flex flex-col border-t border-primary-700/50 bg-primary-900/60 shadow-lg backdrop-blur-md backdrop-saturate-150 transition-all duration-300 ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        } md:hidden`}
      >
        <ul className="flex flex-col gap-4 divide-y-2 divide-gray-500 p-4 pt-0">
          {links.map((link) => (
            <li key={link.href}>
              <NavLink href={link.href} onClick={toggleNavBar}>
                {link.name}
              </NavLink>
            </li>
          ))}
          <li>
            <UserLink session={session} onClick={toggleNavBar} />
          </li>
        </ul>
      </div>
    </nav>
  );
}
