import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "default" | "arrow" | "secondary" | "glass";
  className?: string;
  tone?: "default" | "mineral";
  type?: "button" | "submit";
  disabled?: boolean;
  /** Decorative leading icon (the label remains the accessible name). */
  icon?: ReactNode;
  /** Optional trailing arrow for variants such as `glass`. */
  trailingArrow?: boolean;
  /** Opens http(s) destinations in a new tab without leaking the opener. */
  external?: boolean;
  /** Use native navigation when the destination must initialize from its own URL. */
  reloadDocument?: boolean;
}

export default function Button({ children, href, onClick, variant = "default", className, tone = "default", type = "button", disabled = false, icon, trailingArrow = false, external = false, reloadDocument = false }: ButtonProps) {
  const classes = clsx(
    tone === "mineral" ? "mineral-button" : "flux-button",
    tone === "mineral"
      ? (variant === "secondary" && "mineral-button--secondary") || (variant === "glass" && "mineral-button--glass")
      : variant === "secondary"
        ? "flux-button-secondary"
        : "flux-button-primary",
    className,
  );
  const showArrow = variant === "arrow" || trailingArrow;
  const content = <><span className={icon ? "button-label--icon" : undefined}>{icon}{children}</span>{showArrow && <ArrowUpRight aria-hidden="true" size={18} />}</>;

  if (href) {
    if (reloadDocument || /^(mailto:|tel:|https?:)/.test(href)) return <a href={href} className={classes} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>{content}</a>;
    return <Link prefetch={false} href={href} className={classes}>{content}</Link>;
  }
  return <button type={type} disabled={disabled} onClick={onClick} className={classes}>{content}</button>;
}
