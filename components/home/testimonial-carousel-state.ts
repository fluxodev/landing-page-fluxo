export type TestimonialCardPose = "active" | "prev" | "next" | "hidden" | "static";

export type RingPose = [number, number, number];

/** Default autoplay cadence requested for the testimonials ring (15 seconds). */
export const TESTIMONIAL_AUTOPLAY_SECONDS = 15;

export function wrapTestimonialIndex(value: number, total: number): number {
  if (total <= 0) return 0;
  return ((value % total) + total) % total;
}

export function resolveTestimonialPose(
  index: number,
  activeIndex: number,
  total: number,
): TestimonialCardPose {
  if (total <= 1) return "static";
  const current = wrapTestimonialIndex(activeIndex, total);
  if (index === current) return "active";
  if (total === 2) return "next";
  if (index === wrapTestimonialIndex(current - 1, total)) return "prev";
  if (index === wrapTestimonialIndex(current + 1, total)) return "next";
  return "hidden";
}

/**
 * 3D ring pose for horizontal card (CW = 412, CH = 240) on a 720-unit WarpCarousel stage:
 * - q = 0: [0, 0, 0] -> spans [-206, +206] inside the flat unwarped [-232, +232] window.
 * - q = ±1: spans [±223.2, ±397.0] angled inward (~35.5°), feeding directly into lensH/lensS (232..360).
 */
export function testimonialPoseAt(q: number): RingPose {
  const s = q < 0 ? -1 : 1;
  const a = Math.abs(q);
  if (a <= 1) {
    const t = a;
    const h01 = 3 * t * t - 2 * t * t * t;
    const cx = 432 * h01 + 36 * (t * (1 - t));
    const zb = 255 * Math.pow(t, 1.4);
    const psi = 0.62 * Math.pow(t, 1.15);
    return [s * cx, zb, s * psi];
  }
  const d = a - 1;
  const cx = 432 + 390 * d + 80 * d * d;
  const zb = 255 + 95 * Math.min(1, d);
  const psi = 0.62 + 0.22 * Math.min(1, d);
  return [s * cx, zb, s * psi];
}
