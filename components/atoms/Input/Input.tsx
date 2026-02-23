import type { InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function Input({ className = "", error = false, ...props }: InputProps) {
  const borderClass = error
    ? "border-error focus:border-error"
    : "border-border focus:border-foreground";

  return (
    <input
      className={`w-full rounded-xl border bg-surface px-4 py-3 text-[16px] leading-6 text-foreground placeholder:text-muted-light outline-none transition-colors ${borderClass} ${className}`.trim()}
      {...props}
    />
  );
}
