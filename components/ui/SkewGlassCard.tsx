import type { ReactNode } from "react";
import "@/styles/skew-glass-card.css";

export type SkewGlassVariant = "mineral" | "mint" | "mist";
export interface SkewGlassCardProps {
  children: ReactNode;
  variant?: SkewGlassVariant;
  size?: "default" | "compact";
  className?: string;
  active?: boolean;
}

/** SkewCards / Gradient Card Showcase, Le Thanh (@minhxthanh).
 * Adapted from the source supplied by the owner. License status: THIRD-PARTY-NOTICES.md.
 * External size never changes; expansion and translation are internal transforms.
 */
export default function SkewGlassCard({ children, variant = "mineral", size = "default", className = "", active }: SkewGlassCardProps) {
  return <div className={`skew-glass skew-glass--${variant}${size === "compact" ? " skew-glass--compact" : ""}${className ? ` ${className}` : ""}`} data-active={active}>
    <span className="skew-glass__plane" aria-hidden="true" />
    <span className="skew-glass__plane skew-glass__plane--diffuse" aria-hidden="true" />
    <span className="skew-glass__floats" aria-hidden="true"><span /><span /></span>
    <div className="skew-glass__front"><div className="skew-glass__content">{children}</div></div>
  </div>;
}
