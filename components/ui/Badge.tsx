import type { HTMLAttributes } from "react";

export type BadgeVariant = "neutral" | "brand" | "success" | "warning" | "danger";

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "border-border bg-surface-muted text-ink",
  brand: "border-brand-border bg-brand-soft text-brand-strong",
  success: "border-success-border bg-success-bg text-success-ink",
  warning: "border-warning-border bg-warning-bg text-warning-ink",
  danger: "border-danger-border bg-danger-bg text-danger-ink",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "neutral",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        VARIANT_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
