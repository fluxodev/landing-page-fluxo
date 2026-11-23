"use client";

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
}

export default function Button({ children, href, onClick, variant = "default", className }: ButtonProps) {
  const classes = clsx("flux-button", variant === "secondary" ? "flux-button-secondary" : "flux-button-primary", className);
  const content = <><span>{children}</span>{variant === "arrow" && <ArrowUpRight aria-hidden="true" size={18} />}</>;

  if (href) {
    if (/^(mailto:|tel:|https?:)/.test(href)) return <a href={href} className={classes}>{content}</a>;
    return <Link href={href} className={classes}>{content}</Link>;
  }
  return <button type="button" onClick={onClick} className={classes}>{content}</button>;
}
