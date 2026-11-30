/**
 * Pure configuration, colour parsing, and adaptive resolution rules for the GlassFold
 * WebGL shader background. Kept free of DOM/WebGL globals so all branches can be unit-tested.
 */

export type RgbVec3 = [number, number, number];

export interface GlassFoldPaletteDefaults {
  /** Deep Mineral (#174F58) — body of each folded glass pane. */
  readonly color1: string;
  /** Obsidian (#0B141B) — deep mineral dark background. */
  readonly color2: string;
  /** Flow Mint (#66E2C5) — specular lit creases and inner glass edges. */
  readonly color3: string;
  readonly speed: number;
  readonly scale: number;
  readonly noise: number;
  /** Initial phase (seconds) so static/reduced-motion frames show balanced sculptural folds. */
  readonly initialPhase: number;
}

export const FLUXO_GLASS_FOLD_DEFAULTS: GlassFoldPaletteDefaults = {
  color1: "#174F58",
  color2: "#0B141B",
  color3: "#66E2C5",
  speed: 0.3,
  scale: 0.92,
  noise: 0.055,
  initialPhase: 1.85,
} as const;

export interface AdaptiveBufferInput {
  readonly cssWidth: number;
  readonly cssHeight: number;
  readonly devicePixelRatio?: number;
  readonly hardwareConcurrency?: number;
  readonly deviceMemory?: number;
}

export interface AdaptiveBufferSize {
  readonly width: number;
  readonly height: number;
  readonly effectiveDpr: number;
  readonly tier: "low" | "mobile" | "tablet" | "desktop";
}

const TIER_LIMITS = {
  low: { maxDpr: 1.0, maxPixels: 640_000 },
  mobile: { maxDpr: 1.25, maxPixels: 720_000 },
  tablet: { maxDpr: 1.35, maxPixels: 1_150_000 },
  desktop: { maxDpr: 1.5, maxPixels: 1_850_000 },
} as const;

/**
 * Computes safe WebGL drawingBuffer dimensions that preserve aspect ratio while
 * capping DPR and total fragment count across mobile, tablet, desktop, and low-end GPUs.
 */
export function computeGlassFoldBufferSize({
  cssWidth,
  cssHeight,
  devicePixelRatio = 1,
  hardwareConcurrency,
  deviceMemory,
}: AdaptiveBufferInput): AdaptiveBufferSize {
  const safeCssW = Math.max(1, Number.isFinite(cssWidth) ? cssWidth : 1);
  const safeCssH = Math.max(1, Number.isFinite(cssHeight) ? cssHeight : 1);
  const rawDpr = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;

  const isLowCapability =
    (typeof hardwareConcurrency === "number" && hardwareConcurrency > 0 && hardwareConcurrency <= 4) ||
    (typeof deviceMemory === "number" && deviceMemory > 0 && deviceMemory <= 4);

  const tier: AdaptiveBufferSize["tier"] = isLowCapability
    ? "low"
    : safeCssW <= 640
      ? "mobile"
      : safeCssW <= 1100
        ? "tablet"
        : "desktop";

  const { maxDpr, maxPixels } = TIER_LIMITS[tier];
  let dpr = Math.min(rawDpr, maxDpr);

  const rawPixels = safeCssW * dpr * (safeCssH * dpr);
  if (rawPixels > maxPixels) {
    dpr *= Math.sqrt(maxPixels / rawPixels);
  }

  const width = Math.max(1, Math.floor(safeCssW * dpr));
  const height = Math.max(1, Math.floor(safeCssH * dpr));

  return {
    width,
    height,
    effectiveDpr: Number(dpr.toFixed(4)),
    tier,
  };
}

const FALLBACK_VEC3: RgbVec3 = [11 / 255, 20 / 255, 27 / 255];

/**
 * Parses #RGB, #RRGGBB, or rgb()/rgba() strings into normalized [0..1] WebGL vec3 tuples.
 * Returns `fallback` when malformed so uniforms never receive NaN.
 */
export function parseShaderColor(
  input: string,
  fallback: RgbVec3 = FALLBACK_VEC3,
): RgbVec3 {
  const raw = input.trim();
  if (!raw) return fallback;

  if (raw.startsWith("#")) {
    const hex = raw.slice(1);
    const expanded =
      hex.length === 3
        ? `${hex[0]}${hex[0]}${hex[1]}${hex[1]}${hex[2]}${hex[2]}`
        : hex.slice(0, 6);
    if (/^[0-9a-fA-F]{6}$/.test(expanded)) {
      const n = Number.parseInt(expanded, 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    }
    return fallback;
  }

  const rgbMatch = raw.match(
    /^rgba?\(\s*([\d.]+)(?:\s*,\s*|\s+)([\d.]+)(?:\s*,\s*|\s+)([\d.]+)/i,
  );
  if (rgbMatch) {
    const r = Math.max(0, Math.min(255, Number(rgbMatch[1])));
    const g = Math.max(0, Math.min(255, Number(rgbMatch[2])));
    const b = Math.max(0, Math.min(255, Number(rgbMatch[3])));
    if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
      return [r / 255, g / 255, b / 255];
    }
  }

  return fallback;
}

/**
 * Extracts a CSS custom property name from `var(--token-name)` syntax when present.
 */
export function extractCssVarName(input: string): string | null {
  const match = input.trim().match(/^var\(\s*(--[a-zA-Z0-9-_]+)\s*(?:,[^)]+)?\)$/);
  return match ? match[1] : null;
}

/**
 * Advances shader elapsed time smoothly without jumps after offscreen/tab pauses.
 */
export function stepShaderTime(
  elapsed: number,
  lastMs: number | null,
  nowMs: number,
  speed: number,
): { elapsed: number; lastMs: number } {
  const safeSpeed = Number.isFinite(speed) ? Math.max(0, speed) : 0;
  if (lastMs === null || !Number.isFinite(nowMs) || nowMs <= lastMs) {
    return { elapsed, lastMs: nowMs };
  }
  const dtSeconds = Math.min((nowMs - lastMs) / 1000, 0.065);
  return {
    elapsed: elapsed + dtSeconds * safeSpeed,
    lastMs: nowMs,
  };
}
