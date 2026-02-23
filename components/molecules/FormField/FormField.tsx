import { Label } from "@/components/atoms/Label";
import { Input } from "@/components/atoms/Input";
import type { InputProps } from "@/components/atoms/Input";

export interface FormFieldProps extends Omit<InputProps, "error"> {
  label: string;
  error?: string;
}

export function FormField({
  label,
  error,
  id,
  required,
  ...inputProps
}: FormFieldProps) {
  const fieldId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={fieldId} required={required}>
        {label}
      </Label>
      <Input
        id={fieldId}
        error={!!error}
        required={required}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        aria-invalid={!!error}
        {...inputProps}
      />
      {error && (
        <p id={`${fieldId}-error`} className="text-[13px] text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
