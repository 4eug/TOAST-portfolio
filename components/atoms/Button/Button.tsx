import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "inline-flex items-center justify-center gap-1 bg-bg-brand text-text-alt font-medium rounded-full cursor-pointer transition-opacity hover:opacity-90 px-4 py-3.5 text-sm lg:px-6 lg:py-4 lg:text-base",
  ghost:
    "inline-flex items-center gap-1 text-text-secondary font-medium text-base cursor-pointer hover:opacity-80 transition-opacity",
};

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`${variantClasses[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
