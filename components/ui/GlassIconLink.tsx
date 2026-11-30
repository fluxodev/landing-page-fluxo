import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import SpotlightCard from "./SpotlightCard";

export interface GlassIconLinkProps {
  href: string;
  label: string;
  icon: ReactNode;
  external?: boolean;
  className?: string;
}

/**
 * Shared circular Mineral Glass icon link.
 * Reuses SpotlightCard's local pointer-driven radial light and masked mineral border
 * without adding global listeners or duplicating pointer tracking logic.
 */
export default function GlassIconLink({
  href,
  label,
  icon,
  external = false,
  className,
}: GlassIconLinkProps) {
  const isExternalProtocol = /^(mailto:|tel:|https?:)/.test(href);
  const linkClassName = clsx("glass-icon-link", className);

  const surface = (
    <SpotlightCard
      variant="deep"
      spotlightSize={88}
      intensity={0.92}
      className="glass-icon-link__surface"
    >
      <span className="glass-icon-link__glyph" aria-hidden="true">
        {icon}
      </span>
    </SpotlightCard>
  );

  if (isExternalProtocol) {
    return (
      <a
        href={href}
        aria-label={label}
        className={linkClassName}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {surface}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={label} className={linkClassName}>
      {surface}
    </Link>
  );
}
