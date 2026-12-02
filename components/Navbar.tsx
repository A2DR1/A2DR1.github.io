"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "home", href: "/" },
  { label: "projects", href: "/projects" },
  { label: "blog", href: "/blog" },
  { label: "contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="max-w-3xl mx-auto px-4 sm:px-6 pt-8">
      <nav className="flex gap-1 border-b border-line" aria-label="Main">
        {navLinks.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 sm:px-4 py-2 -mb-px text-sm border-b-2 transition-colors ${
                active ? "border-link text-ink font-medium" : "border-transparent text-dim hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
