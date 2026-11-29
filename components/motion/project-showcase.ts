/** One timeline for any collection size; no project-specific scroll positions. */
export const showcaseMotion = {
  openingFraction: .22,
  closedAngle: 90,
  desktopTravel: 620,
  mobileTravel: 360,
  stickyTop: 12,
} as const;
export function projectAtProgress(progress: number, count: number) {
  if (count <= 0) return -1;
  const p = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  const sequence = Math.max(0, (p - showcaseMotion.openingFraction) / (1 - showcaseMotion.openingFraction));
  return Math.min(count - 1, Math.floor(sequence * count));
}
export function progressForProject(index: number, count: number) {
  if (count <= 0) return 0;
  const position = Math.min(count - 1, Math.max(0, index));
  return showcaseMotion.openingFraction + (1 - showcaseMotion.openingFraction) * (position + .3) / count;
}
export function showcaseDistance(count: number, mobile: boolean) {
  return Math.max(0, count) * (mobile ? showcaseMotion.mobileTravel : showcaseMotion.desktopTravel);
}

/** Source SVG lid and base widths. The closed cover shares the base footprint. */
export function macbookLidScale(angle: number) {
  return 1 + (611.92 / 518.52 - 1) * Math.min(1, Math.max(0, angle / 90));
}
