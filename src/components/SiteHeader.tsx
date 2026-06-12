"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/papers", label: "Papers" },
  { href: "/notes", label: "Notes" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-measure items-baseline justify-between px-6 py-5">
        <Link href="/" className="font-serif text-body font-semibold">
          {site.name}
        </Link>
        <nav className="flex gap-5 font-sans text-meta">
          {navItems.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={
                  active
                    ? "text-ink underline decoration-accent-soft decoration-2 underline-offset-4"
                    : "text-faint transition-colors hover:text-accent"
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
