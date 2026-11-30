"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const query = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (notify: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const subscribeVisibility = (notify: () => void) => {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
};
const getReduced = () => window.matchMedia(query).matches;
const getHidden = () => document.hidden;
const conservative = () => true;

/** Shared lifecycle for deliberate motion. External reduction can only reduce motion. */
export function useMotionActivity(ref: RefObject<HTMLElement | null>, reduceMotion = false) {
  const reduced = useSyncExternalStore(subscribeMotion, getReduced, conservative) || reduceMotion;
  const hidden = useSyncExternalStore(subscribeVisibility, getHidden, conservative);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);
  return { active: visible && !hidden && !reduced, reduced, visible, hidden };
}
