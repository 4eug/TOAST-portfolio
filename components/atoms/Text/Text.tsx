import type { HTMLAttributes } from "react";

export type TextVariant = "body" | "body-lg" | "muted" | "caption";

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  variant?: TextVariant;
  as?: "p" | "span";
  children: React.ReactNode;
}

export function Text({
  variant,
  as: Component = "p",
  className = "",
  children,
  ...props
}: TextProps) {
  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}
