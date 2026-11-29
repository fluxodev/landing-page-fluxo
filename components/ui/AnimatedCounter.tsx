"use client";

import { useEffect, useRef } from "react";
import { useMotionActivity } from "@/components/motion/useMotionActivity";
import { impactCounterMotion } from "@/components/motion/mineral-motion";

/** Final value is server-rendered and semantic; only its aria-hidden twin counts. */
export default function AnimatedCounter({ value, prefix = "", suffix = "", reduceMotion = false }: { value: number; prefix?: string; suffix?: string; reduceMotion?: boolean }) {
  const host = useRef<HTMLSpanElement>(null);
  const visual = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const { active } = useMotionActivity(host, reduceMotion);
  const formatted = new Intl.NumberFormat("pt-BR").format(value);
  useEffect(() => {
    const node = visual.current;
    if (!active || started.current || !node) return;
    started.current = true;
    const format = new Intl.NumberFormat("pt-BR");
    let frame = 0;
    const start = performance.now();
    const draw = (time: number) => {
      const progress = Math.min(1, (time - start) / impactCounterMotion.durationMs);
      node.textContent = format.format(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(draw);
      else node.textContent = formatted;
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); node.textContent = formatted; };
  }, [active, formatted, value]);
  return <span ref={host}><span className="sr-only">{prefix}{formatted}{suffix}</span><span aria-hidden="true">{prefix}<span ref={visual}>{formatted}</span>{suffix}</span></span>;
}
