"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { X } from "lucide-react";
import { useMotionActivity } from "@/components/motion/useMotionActivity";
import { createOrbitController } from "@/components/motion/orbit-controller";
import { placeWheelItems, wheel } from "@/components/motion/tool-wheel-geometry";
import OrbitHub from "./OrbitHub";
import { useAnchoredPanel } from "./useAnchoredPanel";

export interface MineralOrbitItem { id: string; name: string; visual: ReactNode; information: ReactNode; surface?: "light" | "dark" | "blue" | "black" }
export interface MineralOrbitProps {
  id: string; label: string; items: readonly MineralOrbitItem[]; hub: ReactNode; heading?: ReactNode;
  labels: { close: string; carouselRole?: string };
  reduceMotion?: boolean;
}

/** Domain-neutral orbit. Native details are also the no-JavaScript disclosure. */
export default function MineralOrbit({ id, label, items, hub, heading, labels, reduceMotion = false }: MineralOrbitProps) {
  const root = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof createOrbitController> | null>(null);
  const summaries = useRef(new Map<string, HTMLElement>());
  const dismissed = useRef<string | null>(null);
  const hoverTarget = useRef<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [index, setIndex] = useState(0);
  const [moving, setMoving] = useState(false);
  const activity = useMotionActivity(root, reduceMotion);
  const running = activity.active && !focused && !touching && !active;
  useAnchoredPanel(summaries, active, `${id}-${active}-info`);
  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current); }, []);

  function keepOpen() { if (closeTimer.current) clearTimeout(closeTimer.current); }
  function leaveInfo() {
    hoverTarget.current = null;
    keepOpen();
    if (!pinned && !focused) closeTimer.current = setTimeout(() => { setActive(null); dismissed.current = null; }, 220);
  }

  useEffect(() => {
    const host = root.current;
    if (!host) return;
    host.dataset.enhanced = "true";
    const instance = createOrbitController(host, setIndex, setMoving);
    // Reserve enough room for future images/longer approved copy on narrow layouts.
    const panels = Array.from(host.querySelectorAll<HTMLElement>(".mineral-orbit__panel"));
    const observer = new ResizeObserver(() => {
      const height = Math.max(0, ...panels.map((panel) => panel.getBoundingClientRect().height));
      host.style.setProperty("--orbit-panel-measured", `${height}px`);
    });
    panels.forEach((panel) => observer.observe(panel));
    controller.current = instance;
    return () => { instance.dispose(); observer.disconnect(); controller.current = null; delete host.dataset.enhanced; };
  }, [items.length]);
  useEffect(() => { controller.current?.setRunning(running); }, [running, items.length]);
  useEffect(() => { controller.current?.setActivity(activity.visible && !activity.hidden); }, [activity.visible, activity.hidden]);
  useEffect(() => { controller.current?.setReduced(activity.reduced); }, [activity.reduced]);

  function close(returnFocus = false) {
    keepOpen();
    dismissed.current = active;
    if (returnFocus && active) summaries.current.get(active)?.focus();
    setActive(null);
    setPinned(false);
  }
  function move(direction: number) {
    setActive(null);
    setPinned(false);
    controller.current?.setRunning(false);
    controller.current?.move(direction, activity.reduced);
  }
  if (!items.length) return null;
  const initialPositions = placeWheelItems(0, items.length, (itemIndex) => itemIndex === 0 ? 1 : 0);
  return <div ref={root} className="mineral-orbit" role="region" tabIndex={0} aria-label={label} aria-roledescription={labels.carouselRole ?? "carrossel"} data-running={running} data-moving={moving} data-reduced={activity.reduced}
    style={{"--orbit-active-scale": wheel.activeScale} as CSSProperties}
    onPointerDown={(event) => { if (event.pointerType !== "mouse") setTouching(true); }}
    onPointerUp={() => setTouching(false)}
    onPointerCancel={() => setTouching(false)}
    onFocusCapture={(event) => setFocused((event.target as HTMLElement).matches(":focus-visible"))}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) { setFocused(false); dismissed.current = null; if (!pinned && !hoverTarget.current) setActive(null); } }}
    onKeyDown={(event) => {
      if (event.key === "Escape" && active) { event.preventDefault(); event.stopPropagation(); close(true); }
      if ((event.target === event.currentTarget || (event.target as HTMLElement).matches("summary")) && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) { event.preventDefault(); move(event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1); }
    }}>
    {heading}
    <div className="mineral-orbit__experience">
      <div className="mineral-orbit__canvas">
        <canvas className="mineral-orbit__paint" aria-hidden="true" />
        <div className="mineral-orbit__rings" aria-hidden="true" />
        <OrbitHub>{hub}</OrbitHub>
        <ul id={id} className="mineral-orbit__items" aria-label={label}>
          {items.map((item, itemIndex) => <li key={item.id}>
            <details name={id} open={active === item.id}>
              <summary className="mineral-orbit__arm" ref={(node) => { if (node) summaries.current.set(item.id, node); else summaries.current.delete(item.id); }}
                style={{ left: `${initialPositions[itemIndex].x / wheel.width * 100}%`, top: `calc(${initialPositions[itemIndex].y / wheel.width * 100}cqw + var(--wheel-extra))` } as CSSProperties}
                aria-label={item.name} aria-controls={`${id}-${item.id}-info`}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") { keepOpen(); hoverTarget.current = item.id; if (!pinned && dismissed.current !== item.id) setActive(item.id); } }}
                onPointerLeave={(event) => { if (event.pointerType === "mouse") leaveInfo(); }}
                onFocus={(event) => { if (event.currentTarget.matches(":focus-visible") && dismissed.current !== item.id) { keepOpen(); setActive(item.id); } }}
                onClick={(event) => {
                  event.preventDefault(); keepOpen(); dismissed.current = null;
                  if (pinned && active === item.id) close(); else { setActive(item.id); setPinned(true); controller.current?.goTo(itemIndex, activity.reduced); }
                }}>
                <span className="mineral-orbit__disc" data-selected={index === itemIndex} data-surface={item.surface || "light"}><span className="mineral-orbit__face">{item.visual}</span></span>
              </summary>
              <div className="mineral-orbit__panel" id={`${id}-${item.id}-info`} role="region" aria-label={item.name}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") { keepOpen(); hoverTarget.current = item.id; } }}
                onPointerLeave={(event) => { if (event.pointerType === "mouse") leaveInfo(); }}>
                {item.information}
                <button className="mineral-orbit__close" type="button" aria-label={labels.close} onClick={() => close(true)}><X size={18} aria-hidden="true" /></button>
              </div>
            </details>
          </li>)}
        </ul>
      </div>
    </div>
  </div>;
}
