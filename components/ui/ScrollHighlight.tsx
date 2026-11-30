"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useMotionActivity } from "@/components/motion/useMotionActivity";

/** Inline box fragments repeat the background, preserving wrapped text and layout. */
export default function ScrollHighlight({ children }: { children: ReactNode }) {
  const target = useRef<HTMLElement>(null);
  const { reduced } = useMotionActivity(target);
  const { scrollYProgress } = useScroll({ target, offset: ["start 88%", "end 65%"] });
  const backgroundSize = useTransform(scrollYProgress, value => `${value * 100}% 100%`);
  return <motion.mark ref={target} className="scroll-highlight" style={{ backgroundSize: reduced ? "100% 100%" : backgroundSize }}>{children}</motion.mark>;
}
