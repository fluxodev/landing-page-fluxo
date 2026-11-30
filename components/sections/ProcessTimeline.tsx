"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { useMotionActivity } from "@/components/motion/useMotionActivity";
import {
  processConnectionGeometry,
  resolveProcessProgress,
  type ProcessCardRect,
  type ProcessProgressAnchor,
} from "@/components/motion/scroll-connection";
import ScrollConnectionLine from "@/components/ui/ScrollConnectionLine";

export interface ProcessTimelineProps {
  children: ReactNode;
  label?: string;
  reduceMotion?: boolean;
}

interface TimelineMetrics {
  stageTop: number;
  anchors: ProcessProgressAnchor[];
  thresholds: number[];
}

/**
 * Interactive vertical zig-zag timeline.
 * Measures actual card positions via ResizeObserver (zero per-frame layout reads)
 * and drives the shared ScrollConnectionLine plus subtle step highlights from
 * native scroll without React state updates on scroll frames.
 */
export default function ProcessTimeline({
  children,
  label = "Etapas do processo de desenvolvimento",
  reduceMotion = false,
}: ProcessTimelineProps) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const { reduced, active } = useMotionActivity(root, reduceMotion);
  const [line, setLine] = useState({ path: "", width: 1, height: 1 });
  const metrics = useRef<TimelineMetrics>({ stageTop: 0, anchors: [], thresholds: [] });
  const stateSignature = useRef("");

  const progress = useMotionValue(0);
  const { scrollY } = useScroll();
  const items = Children.toArray(children);

  const applyStepHighlights = useCallback((value: number, forceAll = false) => {
    const container = list.current;
    if (!container) return;
    const { thresholds } = metrics.current;
    let reachedCount = 0;
    if (forceAll) {
      reachedCount = thresholds.length;
    } else {
      for (let i = 0; i < thresholds.length; i++) {
        if (value >= thresholds[i] - 0.002) reachedCount = i + 1;
      }
    }
    const currentIndex = forceAll ? -1 : reachedCount - 1;
    const nextSignature = `${reachedCount}:${currentIndex}:${forceAll ? 1 : 0}`;
    if (stateSignature.current === nextSignature) return;
    stateSignature.current = nextSignature;

    const nodes = container.querySelectorAll<HTMLElement>(".process-timeline__item");
    nodes.forEach((node, index) => {
      const isReached = index < reachedCount;
      const isCurrent = index === currentIndex;
      const spotlight = node.querySelector<HTMLElement>(".mineral-spotlight");
      if (isReached) {
        node.setAttribute("data-reached", "true");
        spotlight?.setAttribute("data-active", "true");
      } else {
        node.removeAttribute("data-reached");
        spotlight?.removeAttribute("data-active");
      }
      if (isCurrent) {
        node.setAttribute("data-current", "true");
      } else {
        node.removeAttribute("data-current");
      }
    });
  }, []);

  const updateFromScroll = useCallback(
    (currentScrollY: number) => {
      if (reduced) {
        progress.set(1);
        applyStepHighlights(1, true);
        return;
      }
      const { stageTop, anchors } = metrics.current;
      if (anchors.length < 2) return;
      const viewportH = window.innerHeight || 1;
      const yStart = anchors[0].y;
      const yEnd = anchors[anchors.length - 1].y;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - viewportH);
      const startScroll = stageTop + yStart - viewportH * 0.7;
      const rawEndScroll = stageTop + yEnd - viewportH * 0.62;
      const endScroll = Math.max(startScroll + 1, Math.min(rawEndScroll, maxScroll - 8));

      if (currentScrollY <= startScroll) {
        progress.set(0);
        applyStepHighlights(0, false);
        return;
      }
      if (currentScrollY >= endScroll) {
        progress.set(1);
        applyStepHighlights(1, false);
        return;
      }

      const ratio = (currentScrollY - startScroll) / (endScroll - startScroll);
      const focusY = yStart + ratio * (yEnd - yStart);
      const nextProgress = resolveProcessProgress(focusY, anchors);
      progress.set(nextProgress);
      applyStepHighlights(nextProgress, false);
    },
    [applyStepHighlights, progress, reduced],
  );

  useMotionValueEvent(scrollY, "change", (latest) => {
    updateFromScroll(latest);
  });

  useEffect(() => {
    const host = root.current;
    const listNode = list.current;
    if (!host || !listNode) return;

    let frame = 0;
    let disposed = false;

    function measure() {
      if (!host || !listNode || disposed) return;
      const stageTop = host.getBoundingClientRect().top + window.scrollY;
      const hostStyles = getComputedStyle(host);
      const clearance = parseFloat(hostStyles.getPropertyValue("--process-line-clearance")) || 18;
      const radius = parseFloat(hostStyles.getPropertyValue("--process-line-radius")) || 28;
      const leadIn = parseFloat(hostStyles.getPropertyValue("--process-line-lead")) || 28;
      const tailOut = parseFloat(hostStyles.getPropertyValue("--process-line-tail")) || 34;

      const stepNodes = Array.from(listNode.querySelectorAll<HTMLElement>(".process-timeline__item"));
      const cards: ProcessCardRect[] = stepNodes.map((node) => {
        const side = node.dataset.side === "right" ? "right" : "left";
        const angleDeg = reduced
          ? 0
          : parseFloat(getComputedStyle(node).getPropertyValue("--process-card-tilt")) || 0;
        return {
          x: node.offsetLeft,
          y: node.offsetTop,
          width: node.offsetWidth,
          height: node.offsetHeight,
          side,
          angleDeg,
        };
      });

      const geometry = processConnectionGeometry(cards, { clearance, radius, leadIn, tailOut });
      metrics.current = {
        stageTop,
        anchors: geometry.anchors,
        thresholds: geometry.thresholds,
      };
      stateSignature.current = "";

      const nextWidth = Math.max(1, host.offsetWidth);
      const nextHeight = Math.max(1, host.offsetHeight);
      setLine((current) =>
        current.path === geometry.path && current.width === nextWidth && current.height === nextHeight
          ? current
          : { path: geometry.path, width: nextWidth, height: nextHeight },
      );

      updateFromScroll(window.scrollY);
    }

    const schedule = () => {
      if (disposed) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    const observer = new ResizeObserver(schedule);
    observer.observe(host);
    observer.observe(listNode);
    observer.observe(document.body);
    listNode
      .querySelectorAll<HTMLElement>(".process-timeline__item")
      .forEach((node) => observer.observe(node));
    window.addEventListener("resize", schedule, { passive: true });
    document.fonts?.ready.then(schedule);
    schedule();

    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [reduced, items.length, updateFromScroll]);

  const enhanced = Boolean(line.path);

  return (
    <div
      ref={root}
      className="process-timeline"
      data-enhanced={enhanced ? "true" : undefined}
      data-motion-active={active}
      data-reduced={reduced}
    >
      {enhanced && (
        <ScrollConnectionLine
          progress={progress}
          path={line.path}
          width={line.width}
          height={line.height}
          className="process-timeline__connection"
          staticMode={reduced}
          hidePointWhenIdle
        />
      )}
      <ol ref={list} className="process-timeline__list" aria-label={label}>
        {items.map((child, index) => {
          const side = index % 2 === 0 ? "left" : "right";
          return (
            <li
              key={index}
              className="process-timeline__item"
              data-side={side}
              data-step-index={index}
            >
              <div className="process-timeline__tilt">{child}</div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
