"use client";

import { NavItem } from "@/components/molecules";
import { navItems } from "@/lib/data";

export function Navbar() {
  return (
    <header className="flex w-full justify-center px-4 pt-6 md:pt-8 lg:pt-10">
      <nav
        className="inline-flex items-center gap-4 rounded-2xl border border-border bg-nav-bg px-5 py-3"
        aria-label="Main navigation"
      >
        {navItems.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}
      </nav>
    </header>
  );
}
