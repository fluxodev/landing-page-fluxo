"use client";

import { Children, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useMotionActivity } from "@/components/motion/useMotionActivity";
import { connectionPath, processConnectionGeometry } from "@/components/motion/scroll-connection";
import ScrollConnectionLine from "./ScrollConnectionLine";
import "@/styles/horizontal-scroll-section.css";

export interface HorizontalScrollSectionProps {
  id: string;
  label: string;
  heading: ReactNode;
  children: ReactNode;
  className?: string;
  connection?: boolean;
  reduceMotion?: boolean;
}

/** Native overflow first; enhances to reversible sticky travel when the stage fits. */
export default function HorizontalScrollSection({ id, label, heading, children, className = "", connection = true, reduceMotion = false }: HorizontalScrollSectionProps) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const { reduced, active } = useMotionActivity(section, reduceMotion);
  const [geometry, setGeometry] = useState({ distance: 0, sticky: false, vertical: false });
  const [line, setLine] = useState({ path: "", width: 1, height: 1 });
  const distance = useMotionValue(0);
  const sectionStart = useMotionValue(0);
  const nativeProgress = useMotionValue(0);
  const verticalStart = useMotionValue(0);
  const verticalDistance = useMotionValue(1);
  // Window scroll is shared with the existing motion layer; measure the target
  // origin locally rather than changing document positioning for Motion's offsets.
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(() => distance.get() ? Math.min(1, Math.max(0, (scrollY.get() - sectionStart.get()) / distance.get())) : 0);
  const verticalProgress = useTransform(() => Math.min(1, Math.max(0, (scrollY.get() - verticalStart.get()) / verticalDistance.get())));
  const progress = useTransform(() => geometry.vertical ? reduced ? 1 : verticalProgress.get() : geometry.sticky ? scrollYProgress.get() : nativeProgress.get());
  const x = useTransform(() => geometry.sticky ? -progress.get() * distance.get() : 0);
  useMotionValueEvent(x, "change", value => { if (track.current) track.current.style.transform = `translateX(${value}px)`; });
  useEffect(() => { if (track.current) track.current.style.transform = `translateX(${x.get()}px)`; }, [x, geometry.sticky]);
  const items = Children.toArray(children);
  const activeIndex = useRef(0);
  useMotionValueEvent(progress, "change", value => {
    const index = Math.round(value * Math.max(0, items.length - 1));
    if (index === activeIndex.current) return;
    const cards = track.current?.querySelectorAll<HTMLElement>(".horizontal-scroll__item");
    if (cards) {
      cards[activeIndex.current]?.removeAttribute("data-active");
      cards[index]?.setAttribute("data-active", "true");
    }
    activeIndex.current = index;
  });

  useEffect(() => {
    const host = section.current, windowNode = viewport.current, rail = track.current, stageNode = stage.current;
    if (!host || !windowNode || !rail || !stageNode) return;
    const media = window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)");
    const verticalMedia = window.matchMedia("(max-width: 899px)");
    let frame = 0;
    let disposed = false;
    function measure() {
      if (!host || !windowNode || !rail || !stageNode) return;
      // offsetWidth measures layout only. A previous SVG size must not inflate
      // scrollWidth during a desktop → mobile resize (or retain stale travel).
      const nextDistance = Math.max(0, rail.offsetWidth - windowNode.clientWidth);
      const vertical = verticalMedia.matches;
      const sticky = !vertical && media.matches && !reduced && nextDistance > 0 && stageNode.scrollHeight <= window.innerHeight + 1;
      sectionStart.set(host.getBoundingClientRect().top + window.scrollY);
      distance.set(nextDistance);
      setGeometry(current => current.distance === nextDistance && current.sticky === sticky && current.vertical === vertical ? current : { distance: nextDistance, sticky, vertical });
      if (sticky) {
        windowNode.scrollLeft = 0;
      } else nativeProgress.set(nextDistance ? Math.min(1, windowNode.scrollLeft / nextDistance) : 0);
      const origin = rail.getBoundingClientRect();
      const cards = Array.from(rail.querySelectorAll<HTMLElement>(".horizontal-scroll__item")).map(item => {
        const box = item.getBoundingClientRect();
        return { x: box.left - origin.left, y: box.top - origin.top, width: box.width, height: box.height };
      });
      const styles = getComputedStyle(host);
      const clearance = parseFloat(styles.getPropertyValue("--horizontal-line-clearance")) || 24;
      const radius = parseFloat(styles.getPropertyValue("--horizontal-line-radius")) || 12;
      if (vertical && cards.length) {
        const top = origin.top + window.scrollY;
        const start = top + cards[0].y - window.innerHeight * .7;
        const end = top + cards[cards.length - 1].y + cards[cards.length - 1].height - window.innerHeight * .35;
        verticalStart.set(start);
        verticalDistance.set(Math.max(1, end - start));
      }
      const path = vertical
        ? processConnectionGeometry(cards.map((card, index) => ({ ...card, side: index % 2 === 0 ? "left" as const : "right" as const })), { clearance, radius, leadIn: 20, tailOut: 22 }).path
        : connectionPath(cards, clearance, radius);
      const nextLine = { path, width: rail.offsetWidth, height: rail.offsetHeight };
      setLine(current => current.path === nextLine.path && current.width === nextLine.width && current.height === nextLine.height ? current : nextLine);
    }
    const schedule = () => { if (!disposed) { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); } };
    const observer = new ResizeObserver(schedule);
    observer.observe(windowNode); observer.observe(rail); observer.observe(stageNode);
    observer.observe(document.body);
    media.addEventListener("change", schedule);
    verticalMedia.addEventListener("change", schedule);
    window.addEventListener("resize", schedule);
    document.fonts.ready.then(schedule);
    measure();
    return () => { disposed = true; observer.disconnect(); media.removeEventListener("change", schedule); verticalMedia.removeEventListener("change", schedule); window.removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, [reduced, distance, nativeProgress, sectionStart, verticalStart, verticalDistance, items.length]);

  function reveal(index: number) {
    const rail = track.current, host = section.current, windowNode = viewport.current;
    const item = rail?.querySelectorAll<HTMLElement>(".horizontal-scroll__item")[index];
    if (!rail || !host || !windowNode || !item) return;
    if (geometry.vertical) { item.scrollIntoView({ block: "center", behavior: "instant" }); return; }
    const target = geometry.distance * index / Math.max(1, items.length - 1);
    if (geometry.sticky) {
      windowNode.scrollLeft = 0;
      const destination = host.getBoundingClientRect().top + window.scrollY + target;
      // Browser scrolling rounds fractional CSS pixels; retain exact endpoint states.
      window.scrollTo({ top: index === 0 ? Math.floor(destination) : Math.ceil(destination), behavior: "instant" });
    } else windowNode.scrollTo({ left: target, behavior: "instant" });
  }

  return <section ref={section} id={id} aria-labelledby={`${id}-title`} className={`horizontal-scroll ${className}`} data-sticky={geometry.sticky} data-vertical={geometry.vertical} data-line={Boolean(line.path)} data-motion-active={active} data-reduced={reduced}
    style={{ "--horizontal-distance": `${geometry.distance}px` } as CSSProperties}>
    <div ref={stage} className="horizontal-scroll__stage">
      <div className="horizontal-scroll__heading">{heading}</div>
      <div ref={viewport} className="horizontal-scroll__viewport" role="region" aria-label={label} tabIndex={0}
        onScroll={() => { if (!geometry.sticky && viewport.current) nativeProgress.set(geometry.distance ? viewport.current.scrollLeft / geometry.distance : 0); }}
        onFocusCapture={event => {
          const target = event.target as HTMLElement;
          // Pointer focus must not move the link between pointerdown and click.
          // Keyboard focus retains the existing reveal behavior.
          if (!target.matches(":focus-visible")) return;
          const item = target.closest<HTMLElement>(".horizontal-scroll__item");
          if (item) reveal(Number(item.dataset.index));
        }}
        onKeyDown={event => {
          if (!(geometry.vertical ? ["ArrowUp", "ArrowDown", "Home", "End"] : ["ArrowLeft", "ArrowRight", "Home", "End"]).includes(event.key)) return;
          const focused = (event.target as HTMLElement).closest<HTMLElement>(".horizontal-scroll__item");
          const current = focused ? Number(focused.dataset.index) : Math.round(progress.get() * Math.max(0, items.length - 1));
          const index = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : Math.max(0, Math.min(items.length - 1, current + (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1)));
          event.preventDefault();
          const target = track.current?.querySelectorAll<HTMLElement>(".horizontal-scroll__item")[index];
          target?.focus({ preventScroll: true }); reveal(index);
        }}>
        <div ref={track} className="horizontal-scroll__track">
          {connection && line.path && <ScrollConnectionLine progress={progress} {...line} />}
          <ul className="horizontal-scroll__list" aria-label={label}>
            {items.map((child, index) => <li className="horizontal-scroll__item" tabIndex={-1} data-index={index} data-active={index === 0 ? "true" : undefined} key={index}>{child}</li>)}
          </ul>
        </div>
      </div>
    </div>
  </section>;
}
