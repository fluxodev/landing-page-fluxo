"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface HorizontalScrollerProps {
  id: string;
  label: string;
  children: ReactNode;
  labels: { previous: string; next: string; position: string };
}
/** Native scrolling; children remain server-renderable. No autoplay or motion dependency. */
export default function HorizontalScroller({ id, label, children, labels }: HorizontalScrollerProps) {
  const ref = useRef<HTMLUListElement>(null);
  const items = Children.toArray(children);
  const [position, setPosition] = useState({ index: 0, start: true, end: items.length <= 1 });
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cards = Array.from(list.children) as HTMLElement[];
        const left = list.getBoundingClientRect().left;
        let nearest = 0;
        cards.forEach((card, index) => {
          if (Math.abs(card.getBoundingClientRect().left - left) < Math.abs(cards[nearest].getBoundingClientRect().left - left)) nearest = index;
        });
        const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
        const next = { index: end ? Math.max(0, cards.length - 1) : nearest, start: list.scrollLeft <= 2, end };
        setPosition((current) => current.index === next.index && current.start === next.start && current.end === next.end ? current : next);
      });
    };
    update();
    list.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => { list.removeEventListener("scroll", update); observer.disconnect(); cancelAnimationFrame(frame); };
  }, [items.length]);
  function move(direction: number) {
    const list = ref.current;
    if (!list) return;
    const cards = Array.from(list.children) as HTMLElement[];
    const left = list.getBoundingClientRect().left;
    const target = direction > 0
      ? cards.find((card) => card.getBoundingClientRect().left > left + 2)
      : cards.slice().reverse().find((card) => card.getBoundingClientRect().left < left - 2);
    if (target) list.scrollBy({ left: target.getBoundingClientRect().left - left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  if (!items.length) return null;
  return <div className="flow-scroller">
    <ul id={id} ref={ref} className="flow-scroller__track" aria-label={label} tabIndex={0} onKeyDown={(event) => {
      if (event.target !== event.currentTarget) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); }
      if (event.key === "Home" || event.key === "End") { event.preventDefault(); event.currentTarget.scrollTo({ left: event.key === "Home" ? 0 : event.currentTarget.scrollWidth, behavior: "instant" }); }
    }}>{items.map((child, index) => <li className="flow-scroller__item" key={index}>{child}</li>)}</ul>
    <div className="flow-scroller__controls">
      <progress className="flow-progress" aria-label={labels.position} max={items.length} value={position.index + 1} />
      <span className="flow-scroller__count" aria-live="polite" aria-atomic="true">{String(position.index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
      <button type="button" aria-label={labels.previous} aria-controls={id} disabled={position.start} onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
      <button type="button" aria-label={labels.next} aria-controls={id} disabled={position.end} onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  </div>;
}
