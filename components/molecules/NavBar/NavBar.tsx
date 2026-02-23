"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/works", label: "Works" },
  { href: "/about", label: "About" },
] as const;

export function NavBar() {
  const pathname = usePathname();

  return (
    <nav
      className="inline-flex items-center gap-4 rounded-[16px] border border-border-primary bg-bg-nav px-5 py-3"
      aria-label="Main navigation"
    >
      {navItems.map(({ href, label }) => {
        const isActive =
          pathname === href || (href !== "/" && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            className={`flex h-[44px] items-center justify-center px-3 font-semibold text-lg leading-[1.556] transition-colors ${
              isActive
                ? "rounded-[8px] bg-bg-nav text-text-primary shadow-[0px_2px_10px_0px_rgba(0,0,0,0.25)]"
                : "rounded-[12px] text-text-tertiary hover:text-text-primary"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
