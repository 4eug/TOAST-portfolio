"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";

export interface NavItemProps {
  href: string;
  label: string;
}

const base =
  "inline-flex h-11 items-center justify-center rounded-xl px-3 text-[18px] font-semibold leading-7 transition-colors";
const active =
  "rounded-md bg-nav-active text-foreground shadow-[0px_2px_10px_rgba(0,0,0,0.12)]";
const inactive = "text-muted hover:text-foreground";

export function NavItem({ href, label }: NavItemProps) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <NextLink
      href={href}
      className={`${base} ${isActive ? active : inactive}`}
      aria-current={isActive ? "page" : undefined}
    >
      {label}
    </NextLink>
  );
}
