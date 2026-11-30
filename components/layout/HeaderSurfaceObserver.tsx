"use client";

import { useEffect, useRef } from "react";
import { classifySurfaceColor, type HeaderSurface } from "./header-surface";

function isLandmarkElement(element: Element): element is HTMLElement {
  if (!(element instanceof HTMLElement)) return false;
  if (element.hasAttribute("data-header-surface")) return true;
  const tag = element.tagName;
  return tag === "SECTION" || tag === "FOOTER" || tag === "MAIN" || tag === "BODY" || element.classList.contains("mineral-home");
}

function detectHeaderSurface(header: HTMLElement): HeaderSurface {
  const rect = header.getBoundingClientRect();
  const probeY = Math.max(1, Math.min(window.innerHeight - 1, Math.round(rect.top + rect.height * 0.5)));
  const probeX = Math.round(window.innerWidth * 0.5);
  const stack = document.elementsFromPoint(probeX, probeY);

  for (const node of stack) {
    if (header.contains(node) || !isLandmarkElement(node)) continue;
    const explicit = node.dataset.headerSurface;
    if (explicit === "light" || explicit === "dark") return explicit;
    const surface = classifySurfaceColor(window.getComputedStyle(node).backgroundColor);
    if (surface) return surface;
  }

  return "light";
}

/** Zero-render client island: syncs data-surface and data-scrolled directly onto <header>. */
export default function HeaderSurfaceObserver() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const header = marker.current?.closest<HTMLElement>("header.mineral-header");
    if (!header) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrolled = window.scrollY > 24 ? "true" : "false";
      if (header.dataset.scrolled !== scrolled) header.dataset.scrolled = scrolled;
      const surface = detectHeaderSurface(header);
      if (header.dataset.surface !== surface) header.dataset.surface = surface;
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <span ref={marker} hidden aria-hidden="true" />;
}
