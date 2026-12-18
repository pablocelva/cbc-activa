import type { InputHTMLAttributes } from "react";
import { FormField, getFieldDescribedBy } from "./FormField";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}

export function Input({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  ...props
}: InputProps) {
  const describedBy = getFieldDescribedBy(id, hint, error);

  return (
    <FormField
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={[
          "min-h-12 w-full rounded-lg border bg-surface-card px-3 py-3 text-base text-ink placeholder:text-ink-muted",
          error ? "border-danger-ink" : "border-border-strong",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    </FormField>
  );
}
