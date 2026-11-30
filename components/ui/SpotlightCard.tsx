"use client";

// Optical reference: GlowCard / Spotlight Card by Hossain Jahed (EaseMize).
// Supplied by the project owner. Attribution: docs/THIRD-PARTY-NOTICES.md.
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import "@/styles/spotlight-card.css";

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  variant?: "obsidian" | "deep" | "white" | "form" | "paper";
  size?: "default" | "compact";
  /** Subtle ambient highlight when reached/selected by scroll or state. */
  active?: boolean;
  /** Multiplier from 0 to 1. Defaults to the shared design token. */
  intensity?: number;
  /** Spotlight radius in CSS pixels. Layout controls the card's dimensions. */
  spotlightSize?: number;
  enabled?: boolean;
}

/** Local coordinates drive surface, masked border and diffused outer light together. */
export default function SpotlightCard({ children, className = "", variant = "obsidian", size = "default", active, intensity, spotlightSize, enabled = true }: SpotlightCardProps) {
  function syncPointer(event: PointerEvent<HTMLDivElement>) {
    const host = event.currentTarget;
    if (!enabled || event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    const rect = host.getBoundingClientRect();
    host.style.setProperty("--spotlight-x", `${(event.clientX - rect.left).toFixed(2)}px`);
    host.style.setProperty("--spotlight-y", `${(event.clientY - rect.top).toFixed(2)}px`);
    host.style.setProperty("--spotlight-active", "1");
  }
  function resetPointer(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.setProperty("--spotlight-active", "0");
  }
  const style = {
    ...(intensity !== undefined && Number.isFinite(intensity) ? { "--spotlight-intensity": Math.max(0, Math.min(1, intensity)) } : {}),
    ...(spotlightSize !== undefined && Number.isFinite(spotlightSize) ? { "--spotlight-size": `${Math.max(1, spotlightSize)}px` } : {}),
  } as CSSProperties;
  return <div className={`mineral-spotlight mineral-spotlight--${variant}${size === "compact" ? " mineral-spotlight--compact" : ""}${className ? ` ${className}` : ""}`} style={style} data-spotlight-enabled={enabled} data-active={active !== undefined ? String(active) : undefined}
    onPointerEnter={syncPointer} onPointerMove={syncPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
    <span className="mineral-spotlight__halo" aria-hidden="true" />
    <div className="mineral-spotlight__content">{children}</div>
  </div>;
}
