import NextLink from "next/link";
import type { ComponentProps } from "react";

export interface LinkProps extends ComponentProps<typeof NextLink> {
  children: React.ReactNode;
}

export function Link({ className = "", children, ...props }: LinkProps) {
  return (
    <NextLink className={`${className}`} {...props}>
      {children}
    </NextLink>
  );
}
