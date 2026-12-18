import type { HTMLAttributes } from "react";

export type AlertVariant = "info" | "success" | "warning" | "danger";

const VARIANT_CLASSES: Record<AlertVariant, string> = {
  info: "border-brand-border bg-brand-soft text-brand-strong",
  success: "border-success-border bg-success-bg text-success-ink",
  warning: "border-warning-border bg-warning-bg text-warning-ink",
  danger: "border-danger-border bg-danger-bg text-danger-ink",
};

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
}

export function Alert({
  variant = "info",
  title,
  role,
  className = "",
  children,
  ...props
}: AlertProps) {
  const resolvedRole = role ?? (variant === "danger" ? "alert" : undefined);

  return (
    <div
      role={resolvedRole}
      className={[
        "rounded-xl border p-4 text-sm leading-6",
        VARIANT_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {title && <p className="mb-1 font-semibold">{title}</p>}
      {children}
    </div>
  );
}
