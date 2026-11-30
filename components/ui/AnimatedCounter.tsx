"use client";

import { useEffect, useRef } from "react";
import { useMotionActivity } from "@/components/motion/useMotionActivity";
import { impactCounterMotion } from "@/components/motion/mineral-motion";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { formatCounter } from "@/components/motion/counter-format";

/** Final value is server-rendered and semantic; only its aria-hidden twin counts. */
export default function AnimatedCounter({ value, prefix = "", suffix = "", reduceMotion = false, animation = "entry", decimals = 0 }: { value: number; prefix?: string; suffix?: string; reduceMotion?: boolean; animation?: "entry" | "scroll"; decimals?: number }) {
  if (animation === "scroll") return <ScrollCounter value={value} prefix={prefix} suffix={suffix} reduceMotion={reduceMotion} decimals={decimals} />;
  return <EntryCounter value={value} prefix={prefix} suffix={suffix} reduceMotion={reduceMotion} decimals={decimals} />;
}

function EntryCounter({value, prefix, suffix, reduceMotion, decimals}: {value: number; prefix: string; suffix: string; reduceMotion: boolean; decimals: number}) {
  const host = useRef<HTMLSpanElement>(null);
  const visual = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const { active } = useMotionActivity(host, reduceMotion);
  const formatted = formatCounter(value, 1, decimals);
  useEffect(() => {
    const node = visual.current;
    if (!active || started.current || !node) return;
    started.current = true;
    let frame = 0;
    const start = performance.now();
    const draw = (time: number) => {
      const progress = Math.min(1, (time - start) / impactCounterMotion.durationMs);
      node.textContent = formatCounter(value, 1 - (1 - progress) ** 3, decimals);
      if (progress < 1) frame = requestAnimationFrame(draw);
      else node.textContent = formatted;
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); node.textContent = formatted; };
  }, [active, formatted, value, decimals]);
  return <span ref={host}><span className="sr-only">{prefix}{formatted}{suffix}</span><span aria-hidden="true">{prefix}<span ref={visual}>{formatted}</span>{suffix}</span></span>;
}

function ScrollCounter({value, prefix, suffix, reduceMotion, decimals}: {value: number; prefix: string; suffix: string; reduceMotion: boolean; decimals: number}) {
  const host = useRef<HTMLSpanElement>(null);
  const visual = useRef<HTMLSpanElement>(null);
  const { reduced, hidden } = useMotionActivity(host, reduceMotion);
  const { scrollYProgress } = useScroll({target: host, offset: ["start 100%", "end 88%"]});
  const formatted = formatCounter(value, 1, decimals);
  const paint = (progress: number) => {
    const node = visual.current;
    const text = formatCounter(value, progress, decimals);
    if (node && node.textContent !== text) node.textContent = text;
  };
  useMotionValueEvent(scrollYProgress, "change", progress => { if (!reduced && !hidden) paint(progress); });
  useEffect(() => {
    const node = visual.current;
    if (node) node.textContent = reduced ? formatted : formatCounter(value, scrollYProgress.get(), decimals);
  }, [reduced, hidden, value, decimals, formatted, scrollYProgress]);
  return <span ref={host}><span className="sr-only">{prefix}{formatted}{suffix}</span><span aria-hidden="true">{prefix}<span ref={visual}>{formatted}</span>{suffix}</span></span>;
}
