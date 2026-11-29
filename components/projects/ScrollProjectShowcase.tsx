"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useMotionActivity } from "@/components/motion/useMotionActivity";
import { projectAtProgress, progressForProject, showcaseDistance, showcaseMotion, macbookLidScale } from "@/components/motion/project-showcase";
import { MacbookPro } from "@/components/ui/macbook-pro";
import { IphoneFrame } from "@/components/ui/iphone-frame";
import { BrowserFrame } from "@/components/ui/browser-frame";

export interface ScrollProjectShowcaseProps {
  id: string;
  heading: ReactNode;
  items: { id: string; name: string; logo?: { src: string; alt: string } }[];
  panels: ReactNode[];
  reduceMotion?: boolean;
}

/** The mechanism knows collection positions, never a project's identity or demo. */
export default function ScrollProjectShowcase({ id, heading, items, panels, reduceMotion = false }: ScrollProjectShowcaseProps) {
  const host = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const { reduced, active } = useMotionActivity(stage, reduceMotion);
  const instance = useId().replace(/:/g, "");
  const [geometry, setGeometry] = useState({ enhanced: false, distance: 0 });
  const [selected, setSelected] = useState(0);
  const currentIndex = useRef(0);
  const origin = useMotionValue(0);
  const travel = useMotionValue(0);
  const { scrollY } = useScroll();
  const progress = useTransform(() => travel.get() ? Math.min(1, Math.max(0, (scrollY.get() - origin.get()) / travel.get())) : 0);
  const angle = useTransform(progress, [0, showcaseMotion.openingFraction], [showcaseMotion.closedAngle, 0]);
  const lift = useTransform(progress, [0, 1], [10, -10]);

  function synchronize(value: number) {
    if (!geometry.enhanced || !active) return;
    const index = projectAtProgress(value, items.length);
    if (index >= 0 && currentIndex.current !== index) {
      if (document.activeElement?.closest(".project-panel")) tabs.current?.querySelectorAll<HTMLElement>("a")[index]?.focus({ preventScroll: true });
      currentIndex.current = index;
      setSelected(index);
    }
  }
  useMotionValueEvent(progress, "change", synchronize);
  useMotionValueEvent(angle, "change", value => { if (active && geometry.enhanced) {
    host.current?.style.setProperty("--device-open-angle", `${value}deg`);
    host.current?.style.setProperty("--device-lid-scale", String(macbookLidScale(value)));
    host.current?.style.setProperty("--device-closure", String(Math.max(0, (value - 82) / 8)));
  } });
  useMotionValueEvent(lift, "change", value => { if (active && geometry.enhanced) host.current?.style.setProperty("--project-lift", `${value}px`); });

  useEffect(() => {
    if (!active || !geometry.enhanced) return;
    host.current?.style.setProperty("--device-open-angle", `${angle.get()}deg`);
    host.current?.style.setProperty("--device-lid-scale", String(macbookLidScale(angle.get())));
    host.current?.style.setProperty("--device-closure", String(Math.max(0, (angle.get() - 82) / 8)));
    const frame = requestAnimationFrame(() => {
      const index = projectAtProgress(progress.get(), items.length);
      if (index >= 0 && currentIndex.current !== index) { currentIndex.current = index; setSelected(index); }
    });
    return () => cancelAnimationFrame(frame);
  }, [active, geometry.enhanced, angle, progress, items.length]);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let frame = 0;
    let disposed = false;
    const measure = () => {
      const width = window.innerWidth, height = window.innerHeight;
      const mobile = width <= 700;
      // Natural layout on tablets/short screens; no illegibly compressed laptop.
      const enhanced = !reduced && items.length > 0 && ((mobile && height >= 780) || (width >= 1100 && height >= 700));
      const distance = enhanced ? showcaseDistance(items.length, mobile) : 0;
      origin.set(node.getBoundingClientRect().top + window.scrollY - showcaseMotion.stickyTop);
      travel.set(distance);
      setGeometry(current => current.enhanced === enhanced && current.distance === distance ? current : { enhanced, distance });
    };
    const schedule = () => { if (!disposed) { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); } };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("resize", schedule);
    document.fonts.ready.then(schedule);
    measure();
    return () => { disposed = true; observer.disconnect(); window.removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, [reduced, origin, travel, items.length]);

  function select(index: number) {
    if (!items.length) return;
    currentIndex.current = index;
    setSelected(index);
    if (geometry.enhanced) {
      window.scrollTo({ top: Math.ceil(origin.get() + progressForProject(index, items.length) * travel.get()), behavior: "instant" });
    }
  }
  if (!items.length) return null;
  const tabId = (index: number) => `${id}-${instance}-tab-${index}`;
  const panelId = (index: number) => `${id}-${instance}-panel-${index}`;
  return <section id={id} ref={host} className="project-showcase" aria-labelledby={`${id}-title`} data-enhanced={geometry.enhanced} data-active-project={items[selected]?.id} data-motion-active={active}
    style={{ "--showcase-distance": `${geometry.distance}px` } as CSSProperties}>
    <div ref={stage} className="project-showcase__stage">
      {heading}
      <div className="showcase-device">
        <MacbookPro width={1300} height={800}>
          <IphoneFrame>
            <BrowserFrame label="Apresentação dos projetos" tabs={<div ref={tabs} className="project-tabs" role={geometry.enhanced ? "tablist" : undefined} aria-label="Selecionar projeto"
              onKeyDown={event => {
                if (!geometry.enhanced || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
                event.preventDefault();
                const index = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (selected + (event.key === "ArrowRight" ? 1 : -1) + items.length) % items.length;
                select(index); tabs.current?.querySelectorAll<HTMLElement>("a")[index]?.focus({ preventScroll: true });
              }}>
              {items.map((item, index) => <a id={tabId(index)} key={item.id} href={`#${panelId(index)}`} role={geometry.enhanced ? "tab" : undefined}
                aria-selected={geometry.enhanced ? selected === index : undefined} aria-controls={geometry.enhanced ? panelId(index) : undefined}
                tabIndex={geometry.enhanced && selected !== index ? -1 : 0} data-selected={selected === index}
                onClick={event => { if (geometry.enhanced) { event.preventDefault(); select(index); } }}>
                {item.logo && <Image src={item.logo.src} alt="" width={22} height={22} />}<span>{item.name}</span>
              </a>)}
            </div>}>
              {panels.map((panel, index) => <div id={panelId(index)} key={items[index].id} className="project-panel" role={geometry.enhanced ? "tabpanel" : undefined} aria-labelledby={tabId(index)} hidden={geometry.enhanced && selected !== index} tabIndex={geometry.enhanced ? 0 : undefined}>{panel}</div>)}
            </BrowserFrame>
          </IphoneFrame>
        </MacbookPro>
      </div>
      <div className="project-showcase__footer"><span className="project-showcase__hint">{geometry.enhanced ? "Role para explorar · ou selecione uma aba" : "Explore os projetos"}</span><div className="project-progress" aria-label="Projetos disponíveis">{items.map((item,index) => <a key={item.id} href={`#${panelId(index)}`} aria-label={`Ver ${item.name}`} aria-current={geometry.enhanced && selected === index ? "step" : undefined} onClick={event=>{if(geometry.enhanced){event.preventDefault();select(index);}}}><span aria-hidden="true" />{String(index+1).padStart(2,"0")}</a>)}</div><span className="project-showcase__review">Demonstrações conceituais · em revisão</span></div>
    </div>
  </section>;
}
