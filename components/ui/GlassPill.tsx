import type { CSSProperties, ReactNode } from "react";
import "@/styles/glass-pill.css";

export type GlassPillVariant = "light" | "dark";

export interface GlassPillProps {
  children: ReactNode;
  icon?: ReactNode;
  variant?: GlassPillVariant;
  className?: string;
  /** Translucency intensity from 0 (opaque) to 1 (fully transparent). Defaults to variant token. */
  translucency?: number;
}

/** Shared Mineral Glass pill for floating callouts, service tags and case highlights. */
export default function GlassPill({
  children,
  icon,
  variant = "light",
  className = "",
  translucency,
}: GlassPillProps) {
  const style =
    translucency !== undefined && Number.isFinite(translucency)
      ? ({ "--glass-pill-alpha": Number((1 - Math.max(0, Math.min(1, translucency))).toFixed(3)) } as CSSProperties)
      : undefined;

  return (
    <span
      className={`glass-pill glass-pill--${variant}${icon ? "" : " glass-pill--without-icon"}${className ? ` ${className}` : ""}`}
      style={style}
    >
      {icon && <span className="glass-pill__icon" aria-hidden="true">{icon}</span>}
      <span className="glass-pill__label">{children}</span>
    </span>
  );
}
