import type { LabelHTMLAttributes } from "react";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
  required?: boolean;
}

export function Label({
  className = "",
  children,
  required = false,
  ...props
}: LabelProps) {
  return (
    <label
      className={`block text-[14px] font-medium leading-5 text-foreground ${className}`.trim()}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-0.5 text-error" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}
