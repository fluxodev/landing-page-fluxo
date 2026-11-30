/** Deterministic assembly around the central fold, driven by native scroll. */
export const mineralMotion = {
  travelPx: 300,
  cameraCompensation: 75,
  spine: {x: -24, y: 16},
  upper: {x: 38, y: -28},
  crossbar: {x: 46, y: 34},
} as const;

/** Confirmed impact values only; independent from the orbital renderer. */
export const impactCounterMotion = {
  durationMs: 4000,
} as const;
