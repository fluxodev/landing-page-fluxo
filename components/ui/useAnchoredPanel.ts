"use client";

import { useEffect, type RefObject } from "react";

/** Context panel below a moving anchor. Top layer avoids clipping and parent stacking contexts. */
export function useAnchoredPanel(anchors: RefObject<Map<string, HTMLElement>>, active: string | null, panelId: string) {
  useEffect(() => {
    if (!active) return;
    const anchor = anchors.current.get(active);
    const panel = document.getElementById(panelId);
    if (!anchor || !panel) return;
    const topLayer = typeof panel.showPopover === "function";
    let frame = 0;
    function position() {
      frame = 0;
      if (!anchor || !panel) return;
      const rect = anchor.getBoundingClientRect();
      const gutter = 16;
      const width = Math.min(400, window.innerWidth - gutter * 2);
      const left = Math.max(gutter, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - gutter));
      panel.style.position = topLayer ? "absolute" : "fixed";
      panel.style.inset = "auto";
      panel.style.margin = "0";
      panel.style.width = `${width}px`;
      panel.style.left = `${left + (topLayer ? window.scrollX : 0)}px`;
      panel.style.top = `${rect.bottom + 12 + (topLayer ? window.scrollY : 0)}px`;
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(position); };
    if (topLayer) panel.setAttribute("popover", "manual");
    panel.dataset.anchored = "true";
    position();
    if (topLayer) panel.showPopover();
    const observer = new MutationObserver(schedule);
    observer.observe(anchor, {attributes: true, attributeFilter: ["style"]});
    const resize = new ResizeObserver(schedule);
    resize.observe(anchor);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, {passive: true, capture: true});
    return () => {
      observer.disconnect(); resize.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
      if (topLayer && panel.matches(":popover-open")) panel.hidePopover();
      panel.removeAttribute("popover"); delete panel.dataset.anchored;
      panel.removeAttribute("style");
    };
  }, [anchors, active, panelId]);
}
