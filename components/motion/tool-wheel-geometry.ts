// Adapted from Tool Wheel by Louis Studios. MIT; see docs/THIRD-PARTY-NOTICES.md.
// Original: https://studios.lou15.com/?ref=21st-code
// Compact full circle, centered hub, enlarged source proportions and a five-second connected hold.
export const wheel = {
  width: 939, height: 939, geometryOffset: 0,
  cx: 469, ringCy: 469, radius: 360, hubCy: 469, focusCy: 818.5,
  discRadius: 45, activeScale: 1.735, hubRadius: 78.125, haloRadius: 86.875, pull: 10.5,
  interval: 2.2, rotationDuration: .9, dwellSeconds: 5,
  pauseDuration: .18, switchAt: .518, scaleDuration: 9.5 / 30, cometLength: 30,
  characters: "{}[]()<>/*@%&#:;+=01",
} as const;
export const glyphTracks: readonly (readonly [number, number, number, string])[] = [
  [161.1,64.72,.477,"000000000000001111111110111111111100000011111111111110010000000000"],
  [-152.9,68.57,.305,"000000000000011111111111111110100011111111111111110000000000000000"],
  [62.5,69.84,.387,"000000001000111111011011111111111111101111111011001110000000000000"],
  [10.2,66.69,.281,"000000000000010110011110000001111111111111111111110000000000000000"],
  [-107.5,64.17,.324,"000000000000000000000100010111111111111110001111111111101111110000"],
  [-56.8,65.33,.334,"000000000000000000000001111111111111111111111111001111111111000000"],
  [114.4,67.82,.097,"000000000000000000000000000000111111111101001111100000000000000000"],
];
export const mod = (value: number, count: number) => ((value % count) + count) % count;
export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
export const easeInOutQuad = (time: number) => time < .5 ? 2 * time * time : 1 - Math.pow(-2 * time + 2, 2) / 2;
export interface WheelTween {from: number; to: number; start: number}
export function scaleAt(tween: WheelTween | undefined, time: number, reduced = false) {
  if (!tween) return 0;
  const progress = reduced ? 1 : easeInOutQuad(clamp01((time - tween.start) / wheel.scaleDuration));
  return tween.from + (tween.to - tween.from) * progress;
}
export interface WheelPosition {index: number; unwrapped: number; x: number; y: number; scale: number}
/** The original placeItems math, with one representative per real item, at 360 / count. */
export function placeWheelItems(rotation: number, count: number, scale: (unwrapped: number) => number): WheelPosition[] {
  return Array.from({length: count}, (_, index) => {
    const unwrapped = index + Math.round((rotation - index) / count) * count;
    const off = unwrapped - rotation;
    const degrees = 90 + off * 360 / count;
    const dd = Math.abs(degrees - 90);
    const pull = wheel.pull * Math.max(0, 1 - (dd / 12) * (dd / 12));
    const angle = degrees * Math.PI / 180;
    const radius = wheel.radius - pull;
    return {index, unwrapped, x: wheel.cx + radius * Math.cos(angle), y: wheel.ringCy + radius * Math.sin(angle) + wheel.geometryOffset, scale: 1 + (wheel.activeScale - 1) * scale(unwrapped)};
  });
}
/** Original segmented signal route: hub loop → connector → focus loop → connector. */
export function signalPoint(distance: number): [number, number] {
  const loop = 2 * Math.PI * wheel.haloRadius;
  const segment = wheel.focusCy - wheel.haloRadius - (wheel.hubCy + wheel.haloRadius);
  let s = mod(distance, 2 * loop + 2 * segment);
  if (s < loop) {
    const angle = Math.PI / 2 - s / wheel.haloRadius;
    return [wheel.cx + wheel.haloRadius * Math.cos(angle), wheel.hubCy + wheel.haloRadius * Math.sin(angle) + wheel.geometryOffset];
  }
  s -= loop;
  if (s < segment) return [wheel.cx, wheel.hubCy + wheel.haloRadius + s + wheel.geometryOffset];
  s -= segment;
  if (s < loop) {
    const angle = -Math.PI / 2 + s / wheel.haloRadius;
    return [wheel.cx + wheel.haloRadius * Math.cos(angle), wheel.focusCy + wheel.haloRadius * Math.sin(angle) + wheel.geometryOffset];
  }
  return [wheel.cx, wheel.focusCy - wheel.haloRadius - (s - loop) + wheel.geometryOffset];
}
