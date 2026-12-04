"use client";
import { useRef, type ReactNode } from "react";
import { useMotionActivity } from "@/components/motion/useMotionActivity";

/** Pause the requested floating motion when offscreen, hidden or reduced. */
export default function BrandMotion({children}: {children: ReactNode}) {
  const ref = useRef<HTMLDivElement>(null);
  const { active } = useMotionActivity(ref);
  return <div ref={ref} className="cases-ecosystem" aria-label="Empresas e plataformas Korus, Alfa Tabelas e UNE" data-motion-active={active}>{children}</div>;
}
