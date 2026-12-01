/** FLX-HOME-00 | ParticleEngine — Canvas 2D particle engine for text formation
 * and geometric morphing into official Systema planes.
 *
 * Adapted and evolved from `ParticleTitle` by saki (21st.dev, MIT License).
 * Zero React state updates per frame, tight bounding-box `getImageData`,
 * pre-cached Path2D / CanvasGradient resources, and deterministic cleanup.
 */

import {
  GENESIS_TIMING,
  MINERAL_FLOW_RGB,
  alphaConservedCanvasAlpha,
  resolveGenesisTimeline,
  resolveParticleBudget,
  type AtmosphericBlob,
  type GenesisPhase,
  type GenesisTimelineSnapshot,
  type ParticlePalette,
  type RGB,
} from "./genesis-config";
import { systemaMaterials, type SystemaMaterialSpec } from "./systema-assembly";
import type { SystemaFragmentRenderSpec, SystemaTargetCell, SystemaTargetSet } from "./systema-particle-targets";

export type DispersionMode = "smoke" | "vortex" | "sand" | "burst" | "sweep" | "absorb";
export type Box = { x: number; y: number; w: number; h: number };
export type Field = { cx: number; cy: number; rx: number; ry: number };

const MODES: readonly DispersionMode[] = ["smoke", "vortex", "sand", "burst", "sweep", "absorb"];

export function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => {
  const c = clamp(t);
  return c * c * (3 - 2 * c);
};
export const ease = (t: number) => {
  const c = clamp(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};

export function createModeBag(seed: number): () => DispersionMode {
  const r = createRng(seed);
  let bag: DispersionMode[] = [];
  let last: DispersionMode | null = null;
  return () => {
    if (!bag.length) {
      bag = MODES.slice();
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      if (bag[bag.length - 1] === last) {
        [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
    }
    last = bag.pop() as DispersionMode;
    return last;
  };
}

function blobStrength(b: AtmosphericBlob, A: Box, x: number, y: number) {
  const bw = b.fw * A.w;
  const bh = b.fh * A.h;
  const cx = A.x + b.fx * A.w + bw / 2;
  const cy = A.y + b.fy * A.h + bh / 2;
  return Math.max(0, 1 - Math.hypot((x - cx) / (bw / 2 || 1), (y - cy) / (bh / 2 || 1))) * b.a;
}

function rimMask(A: Box, x: number, y: number) {
  const r = Math.hypot(
    (x - (A.x + A.w / 2)) / (A.w / 2 || 1),
    (y - (A.y + A.h / 2)) / (A.h / 2 || 1),
  );
  return r < 0.55 ? 1 : r >= 1 ? 0 : 1 - (r - 0.55) / 0.45;
}

export function glowAt(pal: ParticlePalette, A: Box, x: number, y: number): { c: RGB; s: number } {
  let [r, g, b] = pal.page;
  let vis = 0;
  const m = rimMask(A, x, y);
  for (const bl of pal.blobs) {
    const s = blobStrength(bl, A, x, y) * m;
    r = mix(r, bl.rgb[0], s);
    g = mix(g, bl.rgb[1], s);
    b = mix(b, bl.rgb[2], s);
    vis = Math.max(vis, s);
  }
  return { c: [r, g, b], s: vis };
}

export function sampleFieldPoint(
  pal: ParticlePalette,
  rand: () => number,
  f: Field,
  A: Box,
): { x: number; y: number; c: RGB; s: number } {
  let best: { x: number; y: number; c: RGB; s: number } | null = null;
  for (let k = 0; k < 4; k++) {
    const a = rand() * 6.2831853;
    const q = Math.pow(rand(), 0.62);
    const x = f.cx + Math.cos(a) * f.rx * q;
    const y = f.cy + Math.sin(a) * f.ry * q;
    const g = glowAt(pal, A, x, y);
    if (!best || g.s > best.s) best = { x, y, c: g.c, s: g.s };
  }
  const chosen = best as { x: number; y: number; c: RGB; s: number };
  // Blend with official Mineral Flow particle tints so dispersed dust has authentic mineral depth.
  const tints = pal.particleTints;
  if (tints.length > 0) {
    const tint = tints[Math.floor(rand() * tints.length)];
    const w = 0.55 + rand() * 0.35;
    return {
      x: chosen.x,
      y: chosen.y,
      c: [
        Math.round(mix(chosen.c[0], tint[0], w)),
        Math.round(mix(chosen.c[1], tint[1], w)),
        Math.round(mix(chosen.c[2], tint[2], w)),
      ],
      s: chosen.s,
    };
  }
  return chosen;
}

export function bowAt(a: readonly [number, number], b: readonly [number, number], bend: number, t: number) {
  const e = ease(t);
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  const bow = Math.sin(e * Math.PI) * bend;
  return [mix(a[0], b[0], e) + (-dy / L) * bow, mix(a[1], b[1], e) + (dx / L) * bow, e] as const;
}

export const rgbStr = (a: RGB, b: RGB, t: number) => {
  const c = (i: 0 | 1 | 2) => Math.max(0, Math.min(255, Math.round(mix(a[i], b[i], t))));
  return `rgb(${c(0)},${c(1)},${c(2)})`;
};

function resolveCanvasFontFamily(): string {
  if (typeof document === "undefined") return "Inter, system-ui, sans-serif";
  const varFont = getComputedStyle(document.documentElement).getPropertyValue("--font-inter").trim();
  if (varFont) return `${varFont}, Inter, system-ui, sans-serif`;
  return getComputedStyle(document.body).fontFamily || "Inter, system-ui, sans-serif";
}

/** Balanced line wrapper: keeps 1 line on desktop/tablet and wraps cleanly into 2 balanced lines on mobile. */
export function wrapPhraseLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): readonly string[] {
  const trimmed = text.trim();
  if (!trimmed) return [""];
  if (ctx.measureText(trimmed).width <= maxWidth) return [trimmed];

  const words = trimmed.split(/\s+/);
  if (words.length <= 1) return [trimmed];

  // Try balanced 2-line split first (ideal for mobile headlines).
  let bestSplit = -1;
  let bestMaxLine = Infinity;
  for (let i = 1; i < words.length; i++) {
    const left = words.slice(0, i).join(" ");
    const right = words.slice(i).join(" ");
    const lw = ctx.measureText(left).width;
    const rw = ctx.measureText(right).width;
    const peak = Math.max(lw, rw);
    if (lw <= maxWidth && rw <= maxWidth && peak < bestMaxLine) {
      bestMaxLine = peak;
      bestSplit = i;
    }
  }
  if (bestSplit > 0) {
    return [words.slice(0, bestSplit).join(" "), words.slice(bestSplit).join(" ")];
  }

  // Fallback greedy multi-line wrap for longer phrases or very narrow viewports.
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

interface SampledTextCell {
  readonly rx: number;
  readonly ry: number;
  readonly rw: number;
  readonly rh: number;
  readonly dstX: number;
  readonly dstY: number;
  readonly hx: number;
  readonly hy: number;
  readonly nx: number;
  readonly ny: number;
}

interface RasterizedTextResult {
  readonly canvas: HTMLCanvasElement;
  readonly cropX: number;
  readonly cropY: number;
  readonly cells: readonly SampledTextCell[];
  readonly fontSize: number;
}

function rasterizeAndSampleText(
  text: string,
  W: number,
  H: number,
  dpr: number,
  ink: RGB,
  maxParticles: number,
  fontWeight = 600,
): RasterizedTextResult | null {
  const textCv = document.createElement("canvas");
  const o = textCv.getContext("2d");
  if (!o) return null;

  const fs =
    W >= 1100
      ? Math.min(54, Math.max(40, Math.round(W * 0.036)))
      : W >= 640
        ? Math.min(42, Math.max(32, Math.round(W * 0.046)))
        : Math.min(35, Math.max(25, Math.round(W * 0.076)));
  const lineHeight = Math.round(fs * 1.18);
  const fontSpec = `${fontWeight} ${fs}px ${resolveCanvasFontFamily()}`;

  o.font = fontSpec;
  const maxLineWidth = Math.max(180, W - (W < 600 ? 48 : 96));
  const lines = wrapPhraseLines(o, text, maxLineWidth);

  let maxMeasuredW = 1;
  for (const line of lines) {
    const m = o.measureText(line);
    const actualW =
      (m.actualBoundingBoxLeft ?? 0) + (m.actualBoundingBoxRight ?? 0) || m.width;
    if (actualW > maxMeasuredW) maxMeasuredW = actualW;
    if (m.width > maxMeasuredW) maxMeasuredW = m.width;
  }

  const blockH = lines.length * lineHeight;
  const padPx = Math.ceil(fs * 0.45);
  const centerX = W * 0.5;
  const centerY = H * 0.5;

  const cropCssX = Math.max(0, Math.floor(centerX - maxMeasuredW * 0.5 - padPx));
  const cropCssY = Math.max(0, Math.floor(centerY - blockH * 0.5 - padPx));
  const cropCssW = Math.min(W - cropCssX, Math.ceil(maxMeasuredW + padPx * 2));
  const cropCssH = Math.min(H - cropCssY, Math.ceil(blockH + padPx * 2));

  const cropX = Math.round(cropCssX * dpr);
  const cropY = Math.round(cropCssY * dpr);
  const cropW = Math.max(1, Math.round(cropCssW * dpr));
  const cropH = Math.max(1, Math.round(cropCssH * dpr));

  textCv.width = cropW;
  textCv.height = cropH;

  o.setTransform(dpr, 0, 0, dpr, -cropX, -cropY);
  o.clearRect(cropCssX, cropCssY, cropCssW, cropCssH);
  o.font = fontSpec;
  o.textAlign = "center";
  o.textBaseline = "middle";
  o.fillStyle = `rgba(${ink[0]},${ink[1]},${ink[2]},0.97)`;

  const firstLineY = centerY - ((lines.length - 1) * lineHeight) * 0.5;
  for (let i = 0; i < lines.length; i++) {
    o.fillText(lines[i], centerX, firstLineY + i * lineHeight);
  }

  // Query ONLY the tight text bounding box instead of the entire viewport.
  const imgData = o.getImageData(0, 0, cropW, cropH).data;
  let cs = Math.max(2, Math.round(2.6 * dpr));
  let rawCells: Array<[number, number, number, number]> = [];

  for (;;) {
    rawCells = [];
    for (let y = 0; y < cropH; y += cs) {
      for (let x = 0; x < cropW; x += cs) {
        const w = Math.min(cs, cropW - x);
        const h = Math.min(cs, cropH - y);
        let hit = false;
        for (let yy = y; yy < y + h && !hit; yy++) {
          const rowOffset = yy * cropW;
          for (let xx = x; xx < x + w; xx++) {
            if (imgData[(rowOffset + xx) * 4 + 3] > 10) {
              hit = true;
              break;
            }
          }
        }
        if (hit) rawCells.push([x, y, w, h]);
      }
    }
    if (rawCells.length <= maxParticles || cs >= 18) break;
    cs++;
  }

  let minX = 1e9;
  let maxX = -1e9;
  let minY = 1e9;
  let maxY = -1e9;
  for (const rc of rawCells) {
    const hx = (cropX + rc[0] + rc[2] * 0.5) / dpr;
    const hy = (cropY + rc[1] + rc[3] * 0.5) / dpr;
    if (hx < minX) minX = hx;
    if (hx > maxX) maxX = hx;
    if (hy < minY) minY = hy;
    if (hy > maxY) maxY = hy;
  }
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);

  const cells: SampledTextCell[] = rawCells.map((rc) => {
    const rx = rc[0];
    const ry = rc[1];
    const rw = rc[2];
    const rh = rc[3];
    const dstX = cropX + rx;
    const dstY = cropY + ry;
    const hx = (dstX + rw * 0.5) / dpr;
    const hy = (dstY + rh * 0.5) / dpr;
    return {
      rx,
      ry,
      rw,
      rh,
      dstX,
      dstY,
      hx,
      hy,
      nx: clamp((hx - minX) / spanX),
      ny: clamp((hy - minY) / spanY),
    };
  });

  return { canvas: textCv, cropX, cropY, cells, fontSize: fs };
}

function planMode(
  mode: DispersionMode,
  nx: number,
  ny: number,
  hx: number,
  hy: number,
  r1: number,
  r2: number,
  r3: number,
  W: number,
  H: number,
) {
  switch (mode) {
    case "smoke":
      return { delay: (1 - clamp(ny)) * 0.35 + r3 * 0.25, bend: (r1 - 0.5) * 145 };
    case "vortex":
      return {
        delay: (Math.hypot(hx - W * 0.5, hy - H * 0.5) / Math.max(1, W)) * 0.85 + r3 * 0.15,
        bend: (r2 > 0.5 ? 1 : -1) * (82 + r1 * 128),
      };
    case "sand":
      return { delay: nx * 0.55 + r3 * 0.18, bend: (r1 - 0.5) * 58 };
    case "burst":
      return { delay: r3 * 0.12, bend: (r2 - 0.5) * 30 };
    case "sweep":
      return { delay: (1 - nx) * 0.55 + r3 * 0.18, bend: -(56 + r1 * 88) };
    default:
      return { delay: r1 * 0.5, bend: (r2 - 0.5) * 96 };
  }
}

/* -------------------------------------------------------------------------- */
/* 1. Reusable Text Particle Engine (`ParticleTitle`)                         */
/* -------------------------------------------------------------------------- */

export interface TextParticleEngine {
  setActive: (on: boolean) => void;
  resize: () => void;
  destroy: () => void;
}

export interface TextParticleEngineOptions {
  readonly loop?: boolean;
  readonly travelMs?: number;
  readonly holdMs?: number;
  readonly fieldMs?: number;
}

export function createTextParticleEngine(
  cv: HTMLCanvasElement,
  text: string,
  pal: ParticlePalette,
  options?: TextParticleEngineOptions,
): TextParticleEngine | null {
  const ctx = cv.getContext("2d");
  if (!ctx) return null;

  const loop = options?.loop ?? false;
  const travelMs = options?.travelMs ?? 920;
  const holdMs = options?.holdMs ?? 2400;
  const fieldMs = options?.fieldMs ?? 480;

  const nextMode = createModeBag((Date.now() & 0xffff) ^ 0x5a5a);
  let W = 0;
  let H = 0;
  let dpr = 1;
  let field: Field = { cx: 0, cy: 0, rx: 0, ry: 0 };
  let box: Box = { x: 0, y: 0, w: 0, h: 0 };
  let raster: RasterizedTextResult | null = null;

  type TextCell = SampledTextCell & {
    r1: number;
    r2: number;
    r3: number;
    size: number;
    fx: number;
    fy: number;
    fc: RGB;
    lt: number;
    bend: number;
    pa: number;
  };

  let parts: TextCell[] = [];
  type TextPhase = "gathering" | "text" | "dissolving" | "field";
  let phase: TextPhase = "gathering";
  let mode: DispersionMode = nextMode();
  let phaseStart = 0;
  let raf = 0;
  let timer = 0;
  let intro = true;
  let active = true;
  let destroyed = false;

  function reroll() {
    const r = createRng(4219);
    for (const p of parts) {
      const q = sampleFieldPoint(pal, r, field, box);
      p.fx = q.x;
      p.fy = q.y;
      p.fc = q.c;
    }
  }

  function build() {
    W = cv.clientWidth;
    H = cv.clientHeight;
    if (W <= 0 || H <= 0) return;
    const budget = resolveParticleBudget(W);
    dpr = Math.min(budget.maxDpr, window.devicePixelRatio || 1);
    cv.width = Math.max(1, Math.round(W * dpr));
    cv.height = Math.max(1, Math.round(H * dpr));
    box = { x: 0, y: 0, w: W, h: H };
    field = { cx: W * 0.5, cy: H * 0.5, rx: Math.min(560, W * 0.42), ry: Math.min(250, H * 0.34) };

    raster = rasterizeAndSampleText(text, W, H, dpr, pal.ink, budget.maxCount, 500);
    if (!raster) return;

    const r = createRng(7);
    parts = raster.cells.map((cell) => {
      const u = r();
      const size = u < 0.62 ? 0.9 + r() * 0.8 : u < 0.9 ? 1.8 + r() * 1.4 : 3.4 + r() * 2.6;
      return {
        ...cell,
        r1: r(),
        r2: r(),
        r3: r(),
        size,
        fx: 0,
        fy: 0,
        fc: pal.ink,
        lt: 0,
        bend: 0,
        pa: 0,
      };
    });
    reroll();
  }

  function drawRealText() {
    if (!raster) return;
    const c = ctx as CanvasRenderingContext2D;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);
    c.globalAlpha = 1;
    c.drawImage(raster.canvas, 0, 0, raster.canvas.width, raster.canvas.height, raster.cropX, raster.cropY, raster.canvas.width, raster.canvas.height);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawDriftingField(now: number) {
    const c = ctx as CanvasRenderingContext2D;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const p of parts) {
      const dx = Math.cos(now * 0.0014 + p.r1 * 6.28) * 6;
      const dy = Math.sin(now * 0.0012 + p.r2 * 6.28) * 5;
      c.globalAlpha = 0.22 + p.r3 * 0.42;
      c.fillStyle = `rgb(${p.fc[0]},${p.fc[1]},${p.fc[2]})`;
      c.beginPath();
      c.arc(p.fx + dx, p.fy + dy, (p.size * 1.35) / 2, 0, 6.2832);
      c.fill();
    }
    c.globalAlpha = 1;
    if (now - phaseStart < fieldMs) {
      raf = requestAnimationFrame(drawDriftingField);
    } else {
      advance();
    }
  }

  function frame(now: number) {
    raf = 0;
    if (!raster) return;
    const c = ctx as CanvasRenderingContext2D;
    const lead = intro && phase === "gathering" ? 0.08 : 0;
    const prog = clamp((now - phaseStart) / travelMs + lead);
    const out = phase === "dissolving";

    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);

    for (const p of parts) {
      const pl = planMode(mode, p.nx, p.ny, p.hx, p.hy, p.r1, p.r2, p.r3, W, H);
      const lt = clamp((prog - pl.delay * 0.52) / 0.48);
      p.lt = lt;
      p.bend = pl.bend;
      p.pa = out ? 1 - smooth(lt / 0.18) : smooth((lt - 0.8) / 0.2);
      if (p.pa <= 0.002) continue;
      c.globalAlpha = p.pa;
      c.drawImage(raster.canvas, p.rx, p.ry, p.rw, p.rh, p.dstX, p.dstY, p.rw, p.rh);
    }

    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const p of parts) {
      const lt = p.lt;
      if (lt <= 0 || (!out && lt >= 1)) continue;
      const a: [number, number] = out ? [p.hx, p.hy] : [p.fx, p.fy];
      const b: [number, number] = out ? [p.fx, p.fy] : [p.hx, p.hy];
      const q = bowAt(a, b, out ? p.bend : -p.bend, lt);
      const e = out ? q[2] : 1 - q[2];
      let alpha = 0.14 + 0.86 * (1 - smooth((e - 0.48) / 0.52));
      alpha *= out ? 1 : smooth(lt / 0.14) * (1 - p.pa);
      if (alpha <= 0.004) continue;
      c.globalAlpha = Math.min(1, alpha);
      c.fillStyle = rgbStr(pal.ink, p.fc, smooth(e / 0.65));
      c.beginPath();
      c.arc(q[0], q[1], (p.size * mix(1, 1.65, smooth(e))) / 2, 0, 6.2832);
      c.fill();
    }
    c.globalAlpha = 1;
    if (prog < 1) raf = requestAnimationFrame(frame);
    else advance();
  }

  function stopWork() {
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function enter(next: TextPhase) {
    phase = next;
    phaseStart = performance.now();
    stopWork();
    if (!active || destroyed) return;
    if (next === "text") {
      intro = false;
      drawRealText();
      // Finite by default (zero permanent decorative loop); cycles only when `loop: true`.
      if (loop) timer = window.setTimeout(advance, holdMs);
    } else if (next === "field") {
      // Keep dispersed particles gently alive instead of clearing to an empty blank canvas.
      raf = requestAnimationFrame(drawDriftingField);
    } else {
      if (next === "dissolving") mode = nextMode();
      raf = requestAnimationFrame(frame);
    }
  }

  function advance() {
    enter(
      phase === "gathering"
        ? "text"
        : phase === "text"
          ? "dissolving"
          : phase === "dissolving"
            ? "field"
            : "gathering",
    );
  }

  build();
  enter("gathering");

  return {
    setActive(on) {
      if (on === active || destroyed) return;
      active = on;
      if (on) {
        if (phase === "text" && !loop) drawRealText();
        else enter(phase);
      } else {
        stopWork();
      }
    },
    resize() {
      if (destroyed) return;
      stopWork();
      build();
      if (active) {
        if (phase === "text" && !loop) drawRealText();
        else enter(phase);
      } else if (phase === "text") {
        drawRealText();
      }
    },
    destroy() {
      destroyed = true;
      active = false;
      raster = null;
      parts = [];
      stopWork();
    },
  };
}

/* -------------------------------------------------------------------------- */
/* 2. Systema Genesis Finite Morph Engine                                     */
/*    Dispersão → Ideia → Transformação → Microassembly → Hero SVG Handoff    */
/* -------------------------------------------------------------------------- */

interface GenesisParticle {
  readonly id: number;
  readonly r1: number;
  readonly r2: number;
  readonly r3: number;
  readonly size: number;
  /** Initial dispersed Mineral Flow field coordinates & color. */
  readonly fx: number;
  readonly fy: number;
  readonly fc: RGB;
  readonly fcCss: string;
  readonly gatherLut: readonly string[];
  /** Continuous breeze velocity (px/s) for ambient depth motes — zero stationary dots. */
  readonly breezeVx: number;
  readonly breezeVy: number;
  /** Text target cell (present when `hasText` is true). */
  readonly hasText: boolean;
  readonly rx: number;
  readonly ry: number;
  readonly rw: number;
  readonly rh: number;
  readonly dstX: number;
  readonly dstY: number;
  readonly hx: number;
  readonly hy: number;
  readonly gatherDelay: number;
  readonly gatherBend: number;
  /** Systema plane microfragment target (present when `hasBrand` is true). */
  readonly hasBrand: boolean;
  readonly fragmentIndex: number;
  readonly sx: number;
  readonly sy: number;
  readonly cellW: number;
  readonly cellH: number;
  readonly brandRgb: RGB;
  readonly brandAlpha: number;
  readonly bridgeRgb: RGB;
  readonly morphLutA: readonly string[];
  readonly morphLutB: readonly string[];
  readonly morphDelay: number;
  readonly morphBend: number;
  /** Scratch runtime fields (reused in-place, zero per-frame allocations). */
  lt: number;
  pa: number;
}

const LUT_STEPS = 9;
function buildColorLut(from: RGB, to: RGB): readonly string[] {
  const lut = new Array<string>(LUT_STEPS);
  for (let s = 0; s < LUT_STEPS; s++) {
    lut[s] = rgbStr(from, to, s / (LUT_STEPS - 1));
  }
  return lut;
}
function pickLut(lut: readonly string[], t: number): string {
  const idx = Math.max(0, Math.min(LUT_STEPS - 1, (t * (LUT_STEPS - 1) + 0.5) | 0));
  return lut[idx];
}

interface CachedCanvasPlane {
  readonly spec: SystemaFragmentRenderSpec;
  readonly path2d: Path2D;
  readonly fillGradient: CanvasGradient;
  readonly edgeGradient: CanvasGradient;
  readonly ux: number;
  readonly uy: number;
  readonly vx: number;
  readonly vy: number;
}

function createCanvasLinearGradient(
  ctx: CanvasRenderingContext2D,
  material: SystemaMaterialSpec,
): CanvasGradient {
  const grad = ctx.createLinearGradient(material.x1, material.y1, material.x2, material.y2);
  for (const stop of material.stops) {
    grad.addColorStop(stop.offset, `rgba(${stop.rgb[0]},${stop.rgb[1]},${stop.rgb[2]},${stop.opacity})`);
  }
  return grad;
}

export interface GenesisEngineCallbacks {
  readonly isSystemReady?: () => boolean;
  readonly onFrame?: (snapshot: GenesisTimelineSnapshot) => void;
  readonly onPhaseChange?: (phase: GenesisPhase) => void;
  readonly onComplete?: () => void;
  readonly onError?: (error: unknown) => void;
}

export interface GenesisParticleEngine {
  setPaused: (paused: boolean) => void;
  destroy: () => void;
}

export function createGenesisParticleEngine(
  cv: HTMLCanvasElement,
  phrase: string,
  palette: ParticlePalette,
  resolveTargets: (width: number, height: number, targetCount: number) => SystemaTargetSet,
  callbacks?: GenesisEngineCallbacks,
): GenesisParticleEngine | null {
  const ctx = cv.getContext("2d");
  if (!ctx) return null;

  let W = 0;
  let H = 0;
  let dpr = 1;
  let raster: RasterizedTextResult | null = null;
  let targetSet: SystemaTargetSet | null = null;
  let particles: GenesisParticle[] = [];
  let cachedPlanes: CachedCanvasPlane[] = [];
  let raf = 0;
  let startTime = 0;
  let pausedAt = 0;
  let dissolveStartedAtMs: number | null = null;
  let paused = false;
  let destroyed = false;
  let lastPhase: GenesisPhase = "idle";

  function buildScene(): boolean {
    W = cv.clientWidth || window.innerWidth;
    H = cv.clientHeight || window.innerHeight;
    if (W <= 0 || H <= 0) return false;

    const nav = typeof navigator !== "undefined" ? (navigator as Navigator & { deviceMemory?: number }) : undefined;
    const budget = resolveParticleBudget(W, {
      hardwareConcurrency: nav?.hardwareConcurrency,
      deviceMemory: nav?.deviceMemory,
    });

    dpr = Math.min(budget.maxDpr, window.devicePixelRatio || 1);
    cv.width = Math.max(1, Math.round(W * dpr));
    cv.height = Math.max(1, Math.round(H * dpr));

    raster = rasterizeAndSampleText(phrase, W, H, dpr, palette.ink, budget.maxCount, 600);
    if (!raster || raster.cells.length === 0) return false;

    targetSet = resolveTargets(W, H, Math.max(budget.targetCount, Math.round(raster.cells.length * 0.92)));
    if (!targetSet || targetSet.cells.length === 0) return false;

    // Pre-build Path2D and CanvasGradients once outside the RAF loop.
    cachedPlanes = targetSet.planes.map((spec) => {
      const m = spec.matrix;
      return {
        spec,
        path2d: new Path2D(spec.fragment.path),
        fillGradient: createCanvasLinearGradient(ctx!, spec.material),
        edgeGradient: createCanvasLinearGradient(ctx!, systemaMaterials.edge),
        ux: m.m11,
        uy: m.m12,
        vx: m.m21,
        vy: m.m22,
      };
    });

    const box: Box = { x: 0, y: 0, w: W, h: H };
    const field: Field = {
      cx: W * 0.5,
      cy: H * 0.5,
      rx: Math.min(640, W * 0.44),
      ry: Math.min(300, H * 0.35),
    };

    const cx = W * 0.5;
    const cy = H * 0.5;

    // Sort both text cells and Systema cells by polar sector around viewport center
    // so text dissolves radially into the nearest Systema planes with cohesive flow.
    const polarKey = (x: number, y: number) => {
      const angle = Math.atan2(y - cy, x - cx);
      const radius = Math.hypot(x - cx, y - cy) / Math.max(W, H);
      return angle + radius * 0.14;
    };

    const sortedText = raster.cells.slice().sort((a, b) => polarKey(a.hx, a.hy) - polarKey(b.hx, b.hy));
    const sortedBrand = targetSet.cells.slice().sort((a, b) => polarKey(a.x, a.y) - polarKey(b.x, b.y));

    const totalCount = Math.max(sortedText.length, sortedBrand.length);
    const rng = createRng(20261201);

    const bridgePalette: readonly RGB[] = [
      MINERAL_FLOW_RGB.teal,
      MINERAL_FLOW_RGB.teal,
      MINERAL_FLOW_RGB.silver,
      MINERAL_FLOW_RGB.mint,
      MINERAL_FLOW_RGB.mint,
    ];

    particles = new Array<GenesisParticle>(totalCount);
    for (let i = 0; i < totalCount; i++) {
      const r1 = rng();
      const r2 = rng();
      const r3 = rng();
      const u = rng();
      const size = u < 0.64 ? 1.0 + rng() * 0.85 : u < 0.9 ? 1.9 + rng() * 1.35 : 3.4 + rng() * 2.3;
      const fp = sampleFieldPoint(palette, rng, field, box);

      const hasText = i < sortedText.length;
      const tc: SampledTextCell | null = hasText ? sortedText[i] : null;
      const hx = tc ? tc.hx : fp.x + (r1 - 0.5) * 44;
      const hy = tc ? tc.hy : fp.y + (r2 - 0.5) * 36;
      const ny = tc ? tc.ny : clamp(hy / H);

      const gatherDelay = clamp(
        (Math.hypot(hx - cx, hy - cy) / Math.max(1, W * 0.58)) * 0.4 +
          (1 - clamp(ny)) * 0.24 +
          r3 * 0.36,
      );
      const gatherBend = (r2 > 0.5 ? 1 : -1) * (88 + r1 * 135);

      const hasBrand = i < sortedBrand.length;
      const bc: SystemaTargetCell = hasBrand
        ? sortedBrand[i]
        : sortedBrand[i % sortedBrand.length];

      // Surplus text particles drift slightly beyond the target plane as they fade out.
      const sx = hasBrand ? bc.x : bc.x + (r1 - 0.5) * 48;
      const sy = hasBrand ? bc.y : bc.y + (r2 - 0.5) * 48;
      const distNorm = Math.min(1, Math.hypot(hx - cx, hy - cy) / (Math.max(1, W) * 0.32));
      const morphDelay = distNorm * 0.42 + r3 * 0.3;
      const morphBend = (r2 > 0.5 ? 1 : -1) * (32 + r1 * 74);
      const bridgeTint = bridgePalette[bc.fragmentIndex % bridgePalette.length];
      const startMorphRgb = hasText ? palette.ink : fp.c;

      particles[i] = {
        id: i,
        r1,
        r2,
        r3,
        size,
        fx: fp.x,
        fy: fp.y,
        fc: fp.c,
        fcCss: `rgb(${fp.c[0]},${fp.c[1]},${fp.c[2]})`,
        gatherLut: buildColorLut(palette.ink, fp.c),
        breezeVx: (r1 - 0.5) * 42,
        breezeVy: -(16 + r2 * 28),
        hasText,
        rx: tc ? tc.rx : 0,
        ry: tc ? tc.ry : 0,
        rw: tc ? tc.rw : 0,
        rh: tc ? tc.rh : 0,
        dstX: tc ? tc.dstX : 0,
        dstY: tc ? tc.dstY : 0,
        hx,
        hy,
        gatherDelay,
        gatherBend,
        hasBrand,
        fragmentIndex: bc.fragmentIndex,
        sx,
        sy,
        cellW: bc.cellW,
        cellH: bc.cellH,
        brandRgb: bc.rgb,
        brandAlpha: bc.alpha,
        bridgeRgb: bridgeTint,
        morphLutA: buildColorLut(startMorphRgb, bridgeTint),
        morphLutB: buildColorLut(bridgeTint, bc.rgb),
        morphDelay,
        morphBend,
        lt: 0,
        pa: 0,
      };
    }
    return true;
  }

  function renderFrame(now: number) {
    raf = 0;
    if (destroyed || paused || !raster || !targetSet) return;

    const elapsed = Math.max(0, now - startTime);
    const minHoldCompleteAt = GENESIS_TIMING.gatheringEndMs + GENESIS_TIMING.minMessageHoldMs;
    if (
      dissolveStartedAtMs === null &&
      elapsed >= minHoldCompleteAt &&
      (!callbacks?.isSystemReady || callbacks.isSystemReady())
    ) {
      // Refresh Hero target coordinates right before leaving the phrase so all loaded fonts/images are accounted for.
      refreshBrandTargets();
      dissolveStartedAtMs = elapsed;
    }

    const snap = resolveGenesisTimeline(elapsed, dissolveStartedAtMs);

    if (snap.phase !== lastPhase) {
      lastPhase = snap.phase;
      callbacks?.onPhaseChange?.(snap.phase);
    }
    callbacks?.onFrame?.(snap);

    const c = ctx as CanvasRenderingContext2D;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, cv.width, cv.height);

    if (snap.phase === "dispersing" || snap.phase === "gatheringText") {
      const prog = snap.textGather;
      const tSec = elapsed * 0.001;
      // 1) Draw crystallized crisp text cells for arrived particles (`ParticleTitle` exact lock-in).
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!p.hasText) continue;
        const lt = clamp((prog - p.gatherDelay * 0.54) / 0.46);
        p.lt = lt;
        const pa = smooth((lt - 0.8) / 0.2);
        p.pa = pa;
        if (pa <= 0.003) continue;
        c.globalAlpha = pa;
        c.drawImage(raster.canvas, p.rx, p.ry, p.rw, p.rh, p.dstX, p.dstY, p.rw, p.rh);
      }

      // 2) Draw actively gliding curved particles (`lt > 0`, zero stationary parked dots!)
      //    plus continuous laminar breeze motes for atmospheric depth.
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const ambientStep = Math.max(16, Math.floor(particles.length / 52));
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!p.hasText || p.lt <= 0) {
          if (i % ambientStep === 0) {
            const ax = p.fx + p.breezeVx * tSec + Math.sin(tSec * 1.9 + p.r1 * 6.283) * 12;
            const ay = p.fy + p.breezeVy * tSec + Math.cos(tSec * 1.6 + p.r2 * 6.283) * 10;
            c.globalAlpha = (0.14 + p.r3 * 0.22) * (1 - prog * 0.35);
            c.fillStyle = p.fcCss;
            c.beginPath();
            c.arc(ax, ay, (p.size * 1.25) * 0.5, 0, 6.2832);
            c.fill();
          }
          continue;
        }

        const lt = p.lt;
        if (lt >= 1) continue;
        const q = bowAt([p.fx, p.fy], [p.hx, p.hy], -p.gatherBend, lt);
        const rem = 1 - q[2];
        let alpha = 0.12 + 0.88 * (1 - smooth((rem - 0.45) / 0.55));
        alpha *= smooth(lt / 0.15) * (1 - p.pa);
        if (alpha <= 0.004) continue;
        c.globalAlpha = Math.min(1, alpha);
        c.fillStyle = pickLut(p.gatherLut, smooth(rem / 0.62));
        c.beginPath();
        c.arc(q[0], q[1], (p.size * mix(1, 1.7, smooth(rem))) * 0.5, 0, 6.2832);
        c.fill();
      }
      c.globalAlpha = 1;
    } else if (snap.phase === "message") {
      // Crisp, high-contrast full phrase + continuous laminar breeze motes in outer field.
      c.globalAlpha = 1;
      c.drawImage(
        raster.canvas,
        0,
        0,
        raster.canvas.width,
        raster.canvas.height,
        raster.cropX,
        raster.cropY,
        raster.canvas.width,
        raster.canvas.height,
      );
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const tSec = elapsed * 0.001;
      const step = Math.max(18, Math.floor(particles.length / 42));
      for (let i = 0; i < particles.length; i += step) {
        const p = particles[i];
        const ax = p.fx + p.breezeVx * tSec * 0.55 + Math.sin(tSec * 1.7 + p.r1 * 6.283) * 14;
        const ay = p.fy + p.breezeVy * tSec * 0.45 + Math.cos(tSec * 1.4 + p.r2 * 6.283) * 11;
        c.globalAlpha = 0.1 + p.r3 * 0.15;
        c.fillStyle = p.fcCss;
        c.beginPath();
        c.arc(ax, ay, (p.size * 1.15) * 0.5, 0, 6.2832);
        c.fill();
      }
      c.globalAlpha = 1;
    } else if (
      snap.phase === "dissolvingText" ||
      snap.phase === "assemblingFragments" ||
      snap.phase === "revealingHero"
    ) {
      const mp = snap.morphProgress;
      const planeConsolidation = smooth((mp - 0.78) / 0.22);

      // 1) Dissolving crisp text cells at the start of transformation (0 -> 0.20 local progress).
      if (mp < 0.48) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!p.hasText) continue;
          const dep = p.morphDelay * 0.25;
          const lt = clamp((mp - dep) / Math.max(0.25, 1 - dep));
          p.lt = lt;
          const textAlpha = 1 - smooth(lt / 0.2);
          if (textAlpha <= 0.003) continue;
          c.globalAlpha = textAlpha;
          c.drawImage(raster.canvas, p.rx, p.ry, p.rw, p.rh, p.dstX, p.dstY, p.rw, p.rh);
        }
      }

      // 2) Draw crisp vector Systema planes consolidating beneath/into the micro-facets,
      //    modulated by alpha-conserving SVG handoff weight during `revealingHero`.
      if (planeConsolidation > 0.004) {
        const ox = targetSet.stageOffsetX * dpr;
        const oy = targetSet.stageOffsetY * dpr;
        for (let f = 0; f < cachedPlanes.length; f++) {
          const cp = cachedPlanes[f];
          const m = cp.spec.matrix;
          const clampedFaceAlpha = Math.min(0.94, cp.spec.averageAlpha);
          const handoffWeight =
            snap.svgHandoff > 0
              ? alphaConservedCanvasAlpha(clampedFaceAlpha, snap.svgHandoff) / Math.max(0.01, clampedFaceAlpha)
              : 1;
          const planeAlpha = clamp(planeConsolidation * handoffWeight);
          if (planeAlpha <= 0.003) continue;

          c.setTransform(
            dpr * m.m11,
            dpr * m.m12,
            dpr * m.m21,
            dpr * m.m22,
            ox + dpr * m.dx,
            oy + dpr * m.dy,
          );
          c.globalAlpha = planeAlpha;
          c.fillStyle = cp.fillGradient;
          c.fill(cp.path2d);
          c.strokeStyle = cp.edgeGradient;
          c.lineWidth = 0.55;
          c.lineJoin = "round";
          c.stroke(cp.path2d);
        }
      }

      // 3) Draw morphing particles: circular dust -> oriented architectural Systema micro-facets!
      const microVisibility = 1 - planeConsolidation * 0.96;
      if (microVisibility > 0.005) {
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dep = p.morphDelay * 0.25;
          const lt = clamp((mp - dep) / Math.max(0.25, 1 - dep));
          if (lt <= 0.002) continue;

          const startX = p.hasText ? p.hx : p.fx;
          const startY = p.hasText ? p.hy : p.fy;
          const q = bowAt([startX, startY], [p.sx, p.sy], p.morphBend, lt);

          if (!p.hasBrand) {
            const fadeOut = (1 - smooth(lt / 0.72)) * smooth(lt / 0.12) * microVisibility;
            if (fadeOut <= 0.004) continue;
            c.globalAlpha = fadeOut * 0.65;
            c.fillStyle = pickLut(p.morphLutA, smooth(lt / 0.5));
            c.beginPath();
            c.arc(q[0], q[1], (p.size * 1.1) * 0.5, 0, 6.2832);
            c.fill();
            continue;
          }

          const appear = p.hasText ? smooth(lt / 0.1) : 0.2 + 0.8 * smooth(lt / 0.35);
          const targetAlpha = mix(0.88, p.brandAlpha, smooth((lt - 0.45) / 0.55));
          const alpha = clamp(appear * targetAlpha * microVisibility);
          if (alpha <= 0.004) continue;

          // Zero-allocation LUT color bridge: Ink -> Mineral Flow luminescence -> exact Systema gradient sample.
          const colorStr =
            lt < 0.46
              ? pickLut(p.morphLutA, smooth(lt / 0.46))
              : pickLut(p.morphLutB, smooth((lt - 0.46) / 0.54));

          c.globalAlpha = alpha;
          c.fillStyle = colorStr;

          if (lt < 0.38) {
            const radius = (p.size * mix(1.05, 1.45, Math.sin(lt * Math.PI))) * 0.5;
            c.beginPath();
            c.arc(q[0], q[1], radius, 0, 6.2832);
            c.fill();
          } else {
            // Hybrid morph (Alternativa C): circular grain -> oriented Systema micro-parallelogram!
            const facetT = smooth((lt - 0.38) / 0.62);
            const cp = cachedPlanes[p.fragmentIndex];
            const grow = mix(0.42, 0.56, facetT);
            const hw = p.cellW * grow;
            const hh = p.cellH * grow;
            const ux = cp.ux * hw;
            const uy = cp.uy * hw;
            const vx = cp.vx * hh;
            const vy = cp.vy * hh;
            const x = q[0];
            const y = q[1];

            c.beginPath();
            c.moveTo(x - ux - vx, y - uy - vy);
            c.lineTo(x + ux - vx, y + uy - vy);
            c.lineTo(x + ux + vx, y + uy + vy);
            c.lineTo(x - ux + vx, y - uy + vy);
            c.closePath();
            c.fill();
          }
        }
      }
      c.globalAlpha = 1;
    }

    if (snap.phase === "complete") {
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, cv.width, cv.height);
      callbacks?.onComplete?.();
      return;
    }

    raf = requestAnimationFrame(renderFrame);
  }

  try {
    if (!buildScene()) {
      return null;
    }
  } catch (err) {
    callbacks?.onError?.(err);
    return null;
  }

  startTime = performance.now();

  function refreshBrandTargets() {
    if (!targetSet || particles.length === 0) return;
    const nextTargets = resolveTargets(W, H, targetSet.cells.length);
    if (!nextTargets || nextTargets.cells.length === 0) return;
    targetSet = nextTargets;
    cachedPlanes = targetSet.planes.map((spec) => {
      const m = spec.matrix;
      return {
        spec,
        path2d: new Path2D(spec.fragment.path),
        fillGradient: createCanvasLinearGradient(ctx!, spec.material),
        edgeGradient: createCanvasLinearGradient(ctx!, systemaMaterials.edge),
        ux: m.m11,
        uy: m.m12,
        vx: m.m21,
        vy: m.m22,
      };
    });
    const cx = W * 0.5;
    const cy = H * 0.5;
    const polarKey = (x: number, y: number) => {
      const angle = Math.atan2(y - cy, x - cx);
      const radius = Math.hypot(x - cx, y - cy) / Math.max(W, H);
      return angle + radius * 0.14;
    };
    const sortedBrand = targetSet.cells.slice().sort((a, b) => polarKey(a.x, a.y) - polarKey(b.x, b.y));
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const hasBrand = i < sortedBrand.length;
      const bc = hasBrand ? sortedBrand[i] : sortedBrand[i % sortedBrand.length];
      (p as { hasBrand: boolean }).hasBrand = hasBrand;
      (p as { fragmentIndex: number }).fragmentIndex = bc.fragmentIndex;
      (p as { sx: number }).sx = hasBrand ? bc.x : bc.x + (p.r1 - 0.5) * 48;
      (p as { sy: number }).sy = hasBrand ? bc.y : bc.y + (p.r2 - 0.5) * 48;
      (p as { cellW: number }).cellW = bc.cellW;
      (p as { cellH: number }).cellH = bc.cellH;
      (p as { brandRgb: RGB }).brandRgb = bc.rgb;
      (p as { brandAlpha: number }).brandAlpha = bc.alpha;
      (p as { morphLutB: readonly string[] }).morphLutB = buildColorLut(p.bridgeRgb, bc.rgb);
    }
  }

  // Never rebuild text particles mid-flight (prevents hitches); only refresh Hero targets silently before dissolution.
  if (typeof document !== "undefined" && document.fonts) {
    document.fonts.ready
      .then(() => {
        if (destroyed || paused || dissolveStartedAtMs !== null) return;
        requestAnimationFrame(() => {
          if (!destroyed && !paused && dissolveStartedAtMs === null) {
            refreshBrandTargets();
          }
        });
      })
      .catch(() => {
        // Safe fallback to initial targets if font promise rejects.
      });
  }

  raf = requestAnimationFrame(renderFrame);

  return {
    setPaused(nextPaused: boolean) {
      if (destroyed || nextPaused === paused) return;
      paused = nextPaused;
      if (paused) {
        pausedAt = performance.now();
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        const hiddenDuration = Math.max(0, performance.now() - pausedAt);
        // If hidden briefly, shift startTime to avoid a visual jump; if hidden long, finish cleanly.
        if (hiddenDuration < 4000) {
          startTime += hiddenDuration;
          raf = requestAnimationFrame(renderFrame);
        } else {
          callbacks?.onComplete?.();
        }
      }
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      paused = true;
      cancelAnimationFrame(raf);
      raf = 0;
      raster = null;
      targetSet = null;
      particles = [];
      cachedPlanes = [];
    },
  };
}
