"use client";

/** Reusable `ParticleTitle` component adapted from saki (`21st.dev`, MIT License)
 * to FLUXO's Mineral Flow design system, Inter typography, and shared `ParticleEngine`.
 *
 * Defaults to finite execution (`loop = false`) to comply with FLUXO's zero-infinite-loop
 * performance policy, while supporting `loop = true` when explicitly requested.
 */

import { useEffect, useRef, useState } from "react";
import {
  MINERAL_DARK_PALETTE,
  MINERAL_LIGHT_PALETTE,
  type RGB,
} from "@/components/motion/genesis-config";
import {
  createTextParticleEngine,
  type TextParticleEngine,
} from "@/components/motion/particle-engine";
import { useMotionActivity } from "@/components/motion/useMotionActivity";

function useIsDarkSurface(explicitSurface?: "light" | "dark") {
  const [dark, setDark] = useState(explicitSurface === "dark");
  useEffect(() => {
    if (explicitSurface) return;
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const read = () => {
      const explicit =
        root.classList.contains("dark") || root.dataset.theme === "dark"
          ? true
          : root.classList.contains("light") || root.dataset.theme === "light"
            ? false
            : null;
      setDark(explicit ?? mq.matches);
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
    mq.addEventListener("change", read);
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", read);
    };
  }, [explicitSurface]);
  return explicitSurface ? explicitSurface === "dark" : dark;
}

const cssRgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

export interface ParticleTitleProps {
  /** Title text. Accessible semantic element stays in the DOM for assistive tech. */
  text?: string;
  /** Semantic tag; avoids forcing a duplicate `<h1>` when used inside a page. */
  as?: "h2" | "h3" | "p";
  /** Explicit Mineral Flow surface tone; auto-detects when omitted. */
  surface?: "light" | "dark";
  /** Finite single convergence by default (`false`); set `true` for continuous cycles. */
  loop?: boolean;
  className?: string;
}

const BLOB_CLASSES = [
  "left-[6%] top-[10%] w-[60%] h-[76%]",
  "left-[40%] top-[20%] w-[54%] h-[68%]",
  "left-[34%] top-[42%] w-[46%] h-[56%]",
  "left-[18%] top-[36%] w-[48%] h-[52%]",
] as const;

export function ParticleTitle({
  text = "Ideias em movimento.",
  as: Tag = "h2",
  surface,
  loop = false,
  className = "",
}: ParticleTitleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<TextParticleEngine | null>(null);
  const { active, reduced } = useMotionActivity(containerRef);
  const isDark = useIsDarkSurface(surface);
  const pal = isDark ? MINERAL_DARK_PALETTE : MINERAL_LIGHT_PALETTE;
  const [canvasFailed, setCanvasFailed] = useState(false);

  useEffect(() => {
    const cv = canvasRef.current;
    if (reduced || !cv) return;
    const engine = createTextParticleEngine(cv, text, pal, { loop });
    if (!engine) {
      queueMicrotask(() => setCanvasFailed(true));
      return;
    }
    engineRef.current = engine;

    let size = `${cv.clientWidth}x${cv.clientHeight}`;
    let rz = 0;
    const ro = new ResizeObserver(() => {
      const next = `${cv.clientWidth}x${cv.clientHeight}`;
      if (next === size) return;
      size = next;
      clearTimeout(rz);
      rz = window.setTimeout(() => engine.resize(), 180);
    });
    ro.observe(cv);

    return () => {
      clearTimeout(rz);
      ro.disconnect();
      engine.destroy();
      engineRef.current = null;
    };
  }, [reduced, pal, text, loop]);

  useEffect(() => {
    engineRef.current?.setActive(active);
  }, [active]);

  const showStaticText = reduced || canvasFailed;

  return (
    <div
      ref={containerRef}
      className={`relative isolate flex h-[360px] w-full items-center justify-center overflow-hidden ${className}`}
      style={{
        backgroundColor: cssRgba(pal.page, 1),
        fontFamily: "var(--fluxo-font-body)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          WebkitMaskImage: "radial-gradient(closest-side, #000 55%, transparent 100%)",
          maskImage: "radial-gradient(closest-side, #000 55%, transparent 100%)",
        }}
      >
        {pal.blobs.map((b, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${BLOB_CLASSES[i % BLOB_CLASSES.length]}`}
            style={{
              background: `radial-gradient(closest-side, ${cssRgba(b.rgb, b.a)}, ${cssRgba(b.rgb, 0)} 100%)`,
            }}
          />
        ))}
      </div>

      {!showStaticText && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
      )}

      <Tag
        className={
          showStaticText
            ? "relative z-10 m-0 px-6 text-center text-3xl font-semibold tracking-tight"
            : "absolute m-[-1px] h-px w-px overflow-hidden whitespace-nowrap border-0 p-0 [clip:rect(0,0,0,0)]"
        }
        style={{ color: cssRgba(pal.ink, 0.96) }}
      >
        {text}
      </Tag>
    </div>
  );
}

export default ParticleTitle;
