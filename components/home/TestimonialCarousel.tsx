"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useMotionActivity } from "@/components/motion/useMotionActivity";
import type { TestimonialItem } from "@/content/testimonials";
import TestimonialCard from "./TestimonialCard";
import TestimonialWarpStage from "./TestimonialWarpStage";
import {
  resolveTestimonialPose,
  TESTIMONIAL_AUTOPLAY_SECONDS,
  wrapTestimonialIndex,
} from "./testimonial-carousel-state";

export interface TestimonialCarouselLabels {
  regionLabel: string;
  previous: string;
  next: string;
  goTo: string;
  photoPlaceholderLabel: string;
  carouselRole: string;
  current: string;
  of: string;
}

export interface TestimonialCarouselProps {
  items: readonly TestimonialItem[];
  labels: TestimonialCarouselLabels;
  /** Interval in seconds between automatic transitions (default: 15s). */
  intervalSeconds?: number;
}

export { resolveTestimonialPose };

export default function TestimonialCarousel({
  items,
  labels,
  intervalSeconds = TESTIMONIAL_AUTOPLAY_SECONDS,
}: TestimonialCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const { active: motionAllowed } = useMotionActivity(carouselRef);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [paused, setPaused] = useState(false);

  const count = items.length;
  const safeIndex = count > 0 ? wrapTestimonialIndex(activeIndex, count) : 0;
  const activeItem = items[safeIndex];

  const selectIndex = useCallback(
    (nextIndex: number) => {
      if (count <= 1) return;
      setHasInteracted(true);
      setActiveIndex(wrapTestimonialIndex(nextIndex, count));
    },
    [count],
  );

  const handleStageIndexChange = useCallback(
    (nextIndex: number) => {
      setActiveIndex(wrapTestimonialIndex(nextIndex, Math.max(1, count)));
    },
    [count],
  );

  // Automatic 15-second rotation when in viewport, tab visible, not hovered/focused, and motion allowed
  useEffect(() => {
    if (count <= 1 || paused || !motionAllowed) return;
    const ms = Math.max(2000, intervalSeconds * 1000);
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => wrapTestimonialIndex(prev + 1, count));
    }, ms);
    return () => window.clearTimeout(timer);
  }, [count, paused, motionAllowed, intervalSeconds, safeIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectIndex(safeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      selectIndex(safeIndex + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectIndex(count - 1);
    }
  };

  const handleMobilePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (count <= 1 || event.button > 0) return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
  };

  const handleMobilePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || count <= 1) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      selectIndex(dx < 0 ? safeIndex + 1 : safeIndex - 1);
    }
  };

  if (count === 0) return null;

  return (
    <div
      ref={carouselRef}
      className="testimonial-carousel"
      role="region"
      aria-roledescription={labels.carouselRole}
      aria-label={labels.regionLabel}
      data-glow={activeItem?.glowTone ?? "mint"}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="testimonial-carousel__viewport">
        {/* Desktop & Tablet (> 760px): WebGL2 WarpCarousel wide-lens 3D stage */}
        <div className="testimonial-carousel__desktop-stage">
          <TestimonialWarpStage
            items={items}
            index={safeIndex}
            onIndexChange={handleStageIndexChange}
            background="#0B141B"
            warp={1}
            ariaLabel={labels.regionLabel}
          />
        </div>

        {/* Mobile (<= 760px): Stacked native card with identical FLUXO logo bite & direct portrait */}
        <div
          className="testimonial-carousel__mobile-stage"
          onPointerDown={handleMobilePointerDown}
          onPointerUp={handleMobilePointerUp}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
        >
          {activeItem && <TestimonialCard item={activeItem} pose="active" priority />}
        </div>

        {/* Accessible semantic content for screen readers & SEO indexing */}
        {activeItem && (
          <figure className="flow-visually-hidden">
            <blockquote>{activeItem.quote}</blockquote>
            <figcaption>
              {activeItem.author} — {activeItem.role}
            </figcaption>
          </figure>
        )}

        {count > 1 && (
          <div className="testimonial-carousel__arrows">
            <button
              type="button"
              className="testimonial-carousel__arrow testimonial-carousel__arrow--prev"
              onClick={() => selectIndex(safeIndex - 1)}
              aria-label={labels.previous}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M12.5 4.5L7 10L12.5 15.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className="testimonial-carousel__arrow testimonial-carousel__arrow--next"
              onClick={() => selectIndex(safeIndex + 1)}
              aria-label={labels.next}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M7.5 4.5L13 10L7.5 15.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      {count > 1 && (
        <div className="testimonial-carousel__pagination" role="group" aria-label={labels.regionLabel}>
          {items.map((item, index) => {
            const isActive = index === safeIndex;
            const formatted = String(index + 1).padStart(2, "0");
            return (
              <button
                key={item.id}
                type="button"
                className="testimonial-carousel__dot"
                aria-current={isActive ? "true" : undefined}
                aria-label={`${labels.goTo} ${formatted}: ${item.author}`}
                onClick={() => selectIndex(index)}
              >
                <span>{formatted}</span>
              </button>
            );
          })}
        </div>
      )}

      <p className="flow-visually-hidden" aria-live="polite" aria-atomic="true">
        {hasInteracted && activeItem
          ? `${labels.current} ${String(safeIndex + 1).padStart(2, "0")} ${labels.of} ${String(count).padStart(2, "0")}: ${activeItem.author}, ${activeItem.role}.`
          : ""}
      </p>
    </div>
  );
}
