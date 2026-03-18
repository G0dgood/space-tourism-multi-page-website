"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/", id: "00" },
  { name: "Destination", href: "/destination", id: "01" },
  { name: "Crew", href: "/crew", id: "02" },
  { name: "Technology", href: "/technology", id: "03" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="relative z-50 flex items-center justify-between p-6 md:p-0 md:pl-10 lg:pt-10">
      <Link href="/" className="md:ml-6 lg:ml-12">
        <Image src="/assets/shared/logo.svg" alt="Space Logo" width={48} height={48} className="h-10 w-10 md:h-12 md:w-12" />
      </Link>

      <div className="hidden h-[1px] flex-grow bg-white/25 lg:relative lg:left-8 lg:z-10 lg:block" />

      <nav className="md:block">
        {/* Desktop Menu */}
        <ul className="hidden backdrop-blur-3xl bg-white/5 md:flex md:gap-8 md:px-12 lg:gap-12 lg:pl-32 lg:pr-40 h-24 items-center">
          {navLinks.map((link) => (
            <li key={link.id} className="h-full">
              <Link
                href={link.href}
                className={`nav-text flex h-full items-center border-b-4 transition-all duration-300 hover:border-white/50 ${
                  isActive(link.href) ? "border-white" : "border-transparent"
                }`}
              >
                <span className="mr-3 font-bold md:hidden lg:inline">{link.id}</span>
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="relative z-50 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <Image
            src={isOpen ? "/assets/shared/icon-close.svg" : "/assets/shared/icon-hamburger.svg"}
            alt="Menu Icon"
            width={24}
            height={21}
          />
        </button>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-y-0 right-0 z-40 w-64 backdrop-blur-3xl bg-white/5 transition-transform duration-300 md:hidden ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <ul className="flex flex-col gap-8 pl-8 pt-32">
            {navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`nav-text flex items-center border-r-4 transition-all duration-300 ${
                    isActive(link.href) ? "border-white" : "border-transparent"
                  }`}
                >
                  <span className="mr-3 font-bold">{link.id}</span>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
