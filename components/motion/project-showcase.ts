/** One timeline for any collection size; no project-specific scroll positions. */
export const showcaseMotion = {
  desktopTravel: 620,
  mobileTravel: 360,
  stickyTop: 0,
} as const;

export function projectAtProgress(progress: number, count: number) {
  if (count <= 0) return -1;
  const p = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  return Math.min(count - 1, Math.floor(p * count));
}

export function progressForProject(index: number, count: number) {
  if (count <= 0) return 0;
  const position = Math.min(count - 1, Math.max(0, index));
  return (position + .3) / count;
}

export function showcaseDistance(count: number, mobile: boolean) {
  return Math.max(0, count) * (mobile ? showcaseMotion.mobileTravel : showcaseMotion.desktopTravel);
}
