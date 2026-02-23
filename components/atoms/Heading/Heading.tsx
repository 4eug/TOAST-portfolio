import type { HTMLAttributes } from "react";

export type HeadingLevel = "h1" | "h2" | "h3";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level: HeadingLevel;
  children: React.ReactNode;
}

export function Heading({
  level,
  className = "",
  children,
  ...props
}: HeadingProps) {
  const Component = level;
  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}
