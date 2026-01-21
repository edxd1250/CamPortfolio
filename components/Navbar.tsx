"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "@/components/Button";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programs", href: "/programs" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-navy"
        >
          Cameron Nelson
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-graytext transition-colors hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
          <Button href="/contact">
            Contact
          </Button>
        </div>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy transition md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1">
            <span
              className="block h-0.5 w-5 rounded-full bg-navy transition"
            />
            <span
              className="block h-0.5 w-5 rounded-full bg-navy transition"
            />
            <span
              className="block h-0.5 w-5 rounded-full bg-navy transition"
            />
          </div>
        </button>
      </nav>
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-100 bg-white px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-graytext"
              >
                {item.label}
              </Link>
            ))}
            <Button href="/contact" className="w-full">
              Contact
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
