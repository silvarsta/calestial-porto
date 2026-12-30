import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const BASE_CLASSES =
  "type-button inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] px-5 py-2.5 tracking-[0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:-translate-y-0.5 active:translate-y-0 disabled:translate-y-0 disabled:opacity-50 disabled:shadow-none";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[var(--shadow-subtle)] hover:bg-[var(--primary-hover)] hover:shadow-[var(--shadow-hover)]",
  secondary:
    "border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--foreground)] hover:border-[var(--primary)] hover:bg-[var(--surface)] hover:shadow-[var(--shadow-subtle)]",
  ghost: "bg-transparent text-[var(--foreground)] hover:bg-[var(--accent)]",
};

export function buttonClasses(variant: ButtonVariant = "primary", className = ""): string {
  return `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim();
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly leadingIcon?: ReactNode;
  readonly trailingIcon?: ReactNode;
  readonly children: ReactNode;
}

export function Button({
  variant = "primary",
  type = "button",
  className = "",
  leadingIcon,
  trailingIcon,
  children,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, className)} {...props}>
      {leadingIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {leadingIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {trailingIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {trailingIcon}
        </span>
      ) : null}
    </button>
  );
}
