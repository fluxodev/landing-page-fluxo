import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "default" | "arrow" | "secondary";
  className?: string;
  tone?: "default" | "mineral";
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function Button({ children, href, onClick, variant = "default", className, tone = "default", type = "button", disabled = false }: ButtonProps) {
  const classes = clsx(tone === "mineral" ? "mineral-button" : "flux-button",
    tone === "mineral" ? (variant === "secondary" && "mineral-button--secondary") : (variant === "secondary" ? "flux-button-secondary" : "flux-button-primary"), className);
  const content = <><span>{children}</span>{variant === "arrow" && <ArrowUpRight aria-hidden="true" size={18} />}</>;

  if (href) {
    if (/^(mailto:|tel:|https?:)/.test(href)) return <a href={href} className={classes}>{content}</a>;
    return <Link href={href} className={classes}>{content}</Link>;
  }
  return <button type={type} disabled={disabled} onClick={onClick} className={classes}>{content}</button>;
}
