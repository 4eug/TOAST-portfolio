import type { HTMLAttributes } from "react";

export type TagVariant = "default" | "accent" | "success";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
  children: React.ReactNode;
}

const variantClasses: Record<TagVariant, string> = {
  default: "bg-surface-elevated text-muted border border-border",
  accent: "bg-foreground text-background",
  success: "bg-success/10 text-success",
};

export function Tag({
  variant = "default",
  className = "",
  children,
  ...props
}: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium leading-5 ${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
