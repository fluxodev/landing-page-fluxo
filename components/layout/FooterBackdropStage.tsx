"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import {useMotionActivity} from "@/components/motion/useMotionActivity";
import type { GlassFoldProps } from "@/components/ui/glass-fold";

/**
 * Isolated client stage for the Mineral Glass Footer background:
 * - Preserves SSR static folded-glass fallback before JS/WebGL initializes, without JS, or on context loss.
 * - Dynamically imports `GlassFold` only when the visitor approaches the footer (`rootMargin: 380px`),
 *   avoiding competition with Hero LCP and initial bundle execution.
 */
export default function FooterBackdropStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const {reduced}=useMotionActivity(stageRef);
  const [Renderer, setRenderer] = useState<ComponentType<GlassFoldProps> | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reduced) return;

    let cancelled = false;
    const loadShader = () => {
      import("@/components/ui/glass-fold")
        .then((mod) => {
          if (!cancelled) {
            setRenderer(() => mod.GlassFold);
          }
        })
        .catch(() => {
          // Static SVG/CSS fallback remains visible automatically
        });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          loadShader();
        }
      },
      { rootMargin: "380px 0px" },
    );
    observer.observe(stage);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [reduced]);

  return (
    <div ref={stageRef} className="mineral-footer__backdrop" aria-hidden="true">
      {/* Static folded-glass composition: active before WebGL init, without JS/WebGL, or during context loss */}
      <div className="mineral-footer__fallback">
        <svg
          className="mineral-footer__fallback-svg"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="fluxo-gf-pane-1" x1="180" y1="80" x2="1180" y2="820" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--fluxo-mint)" stopOpacity="0.22" />
              <stop offset="28%" stopColor="var(--fluxo-deep)" stopOpacity="0.62" />
              <stop offset="100%" stopColor="var(--fluxo-obsidian)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fluxo-gf-pane-2" x1="420" y1="40" x2="1480" y2="760" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--fluxo-teal)" stopOpacity="0.26" />
              <stop offset="36%" stopColor="var(--fluxo-deep)" stopOpacity="0.54" />
              <stop offset="100%" stopColor="var(--fluxo-obsidian)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="fluxo-gf-pane-3" x1="120" y1="680" x2="1440" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--fluxo-deep)" stopOpacity="0.5" />
              <stop offset="52%" stopColor="var(--fluxo-teal)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="var(--fluxo-mint)" stopOpacity="0.14" />
            </linearGradient>
            <linearGradient id="fluxo-gf-rim" x1="0" y1="780" x2="1600" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--fluxo-teal)" stopOpacity="0.18" />
              <stop offset="48%" stopColor="var(--fluxo-mint)" stopOpacity="0.62" />
              <stop offset="100%" stopColor="var(--fluxo-white)" stopOpacity="0.34" />
            </linearGradient>
          </defs>

          <path
            d="M-120 690C240 480 620 210 1120 -60L1680 -60L1680 940L-120 940Z"
            fill="url(#fluxo-gf-pane-1)"
          />
          <path
            d="M-120 690C240 480 620 210 1120 -60"
            stroke="url(#fluxo-gf-rim)"
            strokeWidth="1.6"
          />

          <path
            d="M140 940C470 620 910 340 1660 80L1660 940Z"
            fill="url(#fluxo-gf-pane-2)"
          />
          <path
            d="M140 940C470 620 910 340 1660 80"
            stroke="url(#fluxo-gf-rim)"
            strokeWidth="1.5"
          />

          <path
            d="M-80 310C360 220 760 360 1660 180L1660 940L-80 940Z"
            fill="url(#fluxo-gf-pane-3)"
          />
          <path
            d="M-80 310C360 220 760 360 1660 180"
            stroke="var(--fluxo-mint)"
            strokeOpacity="0.34"
            strokeWidth="1.2"
          />
          <path
            d="M520 940C860 720 1210 530 1660 410"
            stroke="var(--fluxo-mint)"
            strokeOpacity="0.42"
            strokeWidth="1.35"
          />
        </svg>
      </div>

      {Renderer && !reduced && (
        <Renderer
          color1="var(--fluxo-deep)"
          color2="var(--fluxo-obsidian)"
          color3="var(--fluxo-mint)"
          speed={0.3}
          scale={0.92}
          noise={0.055}
          className="mineral-footer__canvas"
        />
      )}

      {/* Controlled contrast veil keeping headline, copy, and links crisp across every shader frame */}
      <div className="mineral-footer__veil" />
    </div>
  );
}
