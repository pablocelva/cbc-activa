import type { SelectHTMLAttributes } from "react";
import { FormField, getFieldDescribedBy } from "./FormField";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}

export function Select({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  children,
  ...props
}: SelectProps) {
  const describedBy = getFieldDescribedBy(id, hint, error);

  return (
    <FormField
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
    >
      <select
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={[
          "min-h-12 w-full rounded-lg border bg-surface-card px-3 py-3 text-base text-ink",
          error ? "border-danger-ink" : "border-border-strong",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {children}
      </select>
    </FormField>
  );
}
