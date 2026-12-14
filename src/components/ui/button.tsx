import type { ComponentProps } from "react";

export type ButtonVariant = "primary" | "secondary" | "danger";

const base =
  "inline-flex min-h-11 items-center justify-center rounded-md px-5 font-semibold " +
  "transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white hover:bg-accent-strong",
  secondary:
    "border-2 border-accent bg-card text-accent hover:bg-accent/5",
  // Only for the final, destructive step (e.g. confirming a delete).
  danger: "bg-error text-white hover:bg-error/90",
};

/** Class names for a button-looking element; also used on links (e.g. Study). */
export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`.trim();
}

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}
