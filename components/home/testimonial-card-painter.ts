import { logoFragments } from "@/components/brand/logo-fragments";
import type { TestimonialGlowTone, TestimonialItem } from "@/content/testimonials";

/** Card geometry in 720-wide WarpCarousel stage units (horizontal editorial card). */
export const TESTIMONIAL_CW = 412;
export const TESTIMONIAL_CH = 240;
export const TESTIMONIAL_CR = 14;

/** Official FLUXO Systema symbol raster (428 × 300) used for the negative-space corner bite. */
export const FLUXO_SYMBOL_SRC = "/brand/01-Simbolo-colorido.png";

/**
 * 42-colour (6 × 7) B-spline Mineral Flow meshes.
 * Keeps a dark Obsidian/Deep Mineral core on the left for high-contrast reading while giving
 * the outer rims rich Mineral Teal / Flow Mint luminance so the WarpCarousel lateral lens flare glows.
 */
const MINERAL_MESHES: Record<TestimonialGlowTone, string[]> = {
  mint: [
    "#195a63", "#113840", "#0d262d", "#0c2229", "#10333b", "#1e6e74",
    "#154b54", "#0d252c", "#0b181f", "#0b181f", "#0f2c34", "#1b5f66",
    "#123f47", "#0b1c23", "#0b141b", "#0b161d", "#103139", "#227d7a",
    "#13434c", "#0b1b22", "#0b141b", "#0c1920", "#123840", "#29998c",
    "#164f58", "#0c1f27", "#0b161d", "#0d1f27", "#15444d", "#2bb8a6",
    "#1b6169", "#0f2932", "#0c1c24", "#102830", "#19535c", "#3ccbb4",
    "#237d80", "#143842", "#0e222b", "#122f38", "#1f666e", "#66e2c5",
  ],
  teal: [
    "#1e6872", "#133f48", "#0d2830", "#0c2229", "#11353e", "#1b5d67",
    "#17525c", "#0e2830", "#0b1920", "#0b181f", "#102e37", "#195660",
    "#14444e", "#0c1d24", "#0b141b", "#0b171e", "#11333c", "#1f6e76",
    "#154852", "#0c1c23", "#0b141b", "#0c1a22", "#133a44", "#24868a",
    "#18545f", "#0d2129", "#0c171f", "#0e2129", "#174852", "#28a29c",
    "#1e6973", "#102b35", "#0d1e26", "#112a33", "#1b5863", "#2bb8a6",
    "#289296", "#163d48", "#0f252e", "#14323c", "#216d77", "#52d6bc",
  ],
  deep: [
    "#174f58", "#10333b", "#0c2229", "#0b1e25", "#0f2d35", "#195862",
    "#14434c", "#0c2229", "#0b161d", "#0b161d", "#0e2830", "#174f58",
    "#113942", "#0b1920", "#0b141b", "#0b151c", "#0f2c34", "#1b5d67",
    "#123d46", "#0b1920", "#0b141b", "#0c181f", "#11333c", "#1f6f78",
    "#154750", "#0c1d24", "#0b151c", "#0d1d25", "#143e48", "#24898e",
    "#195761", "#0e262f", "#0c1a22", "#0f252e", "#184d58", "#2bb8a6",
    "#21757d", "#13353f", "#0e2028", "#122b34", "#1c5e69", "#47cdb4",
  ],
};

export const GLOW_TONE_HEX: Record<TestimonialGlowTone, string> = {
  mint: "#66E2C5",
  teal: "#2BB8A6",
  deep: "#1E7E8A",
};

export function parseHexOrRgb(
  color: string,
  fallback: [number, number, number] = [11, 20, 27],
): [number, number, number] {
  const s = (color || "").trim();
  const hex = /^#([0-9a-f]{3,8})$/i.exec(s);
  if (hex) {
    let h = hex[1];
    if (h.length <= 4) h = h.split("").map((x) => x + x).join("");
    const n = parseInt(h.slice(0, 6), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const rgb = /^rgba?\(([^)]+)\)$/i.exec(s);
  if (rgb) {
    const parts = rgb[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    return [parts[0] || 0, parts[1] || 0, parts[2] || 0];
  }
  return fallback;
}

function bspline(t: number, out: number[]) {
  const it = 1 - t;
  out[0] = (it * it * it) / 6;
  out[1] = (3 * t * t * t - 6 * t * t + 4) / 6;
  out[2] = (-3 * t * t * t + 3 * t * t + 3 * t + 1) / 6;
  out[3] = (t * t * t) / 6;
}

function paintMesh(ctx: CanvasRenderingContext2D, w: number, h: number, colors: string[]) {
  const grid = colors.map((c) => parseHexOrRgb(c));
  const img = ctx.createImageData(w, h);
  const d = img.data;
  const wx = new Float32Array(w * 4);
  const ix = new Int32Array(w * 4);
  const tmp = [0, 0, 0, 0];
  for (let x = 0; x < w; x++) {
    const u = ((x + 0.5) / w) * 5;
    const i = Math.floor(u);
    bspline(u - i, tmp);
    for (let k = 0; k < 4; k++) {
      wx[x * 4 + k] = tmp[k];
      ix[x * 4 + k] = Math.min(5, Math.max(0, i - 1 + k));
    }
  }
  const row = new Float32Array(6 * 3);
  let seed = 1234567;
  for (let y = 0; y < h; y++) {
    const v = ((y + 0.5) / h) * 6;
    const j = Math.floor(v);
    bspline(v - j, tmp);
    row.fill(0);
    for (let k = 0; k < 4; k++) {
      const jj = Math.min(6, Math.max(0, j - 1 + k));
      const wy = tmp[k];
      for (let i = 0; i < 6; i++) {
        const c = grid[jj * 6 + i];
        row[i * 3] += c[0] * wy;
        row[i * 3 + 1] += c[1] * wy;
        row[i * 3 + 2] += c[2] * wy;
      }
    }
    for (let x = 0; x < w; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      for (let k = 0; k < 4; k++) {
        const wgt = wx[x * 4 + k];
        const i3 = ix[x * 4 + k] * 3;
        r += row[i3] * wgt;
        g += row[i3 + 1] * wgt;
        b += row[i3 + 2] * wgt;
      }
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      const n = (seed / 0x7fffffff - 0.5) * 1.4;
      const o = (y * w + x) * 4;
      d[o] = Math.max(0, Math.min(255, r + n));
      d[o + 1] = Math.max(0, Math.min(255, g + n));
      d[o + 2] = Math.max(0, Math.min(255, b + n));
      d[o + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

/**
 * Converts `01-Simbolo-colorido.png` into a pure, seam-free solid silhouette canvas.
 * `01-Simbolo-colorido.png` has internal Illustrator facet seams where alpha dips to ~110;
 * flood-filling the exterior from `(0, 0)` forces 100% of internal pixels to solid alpha = 255
 * while preserving smooth anti-aliasing exclusively on the outer contour.
 */
export function buildSolidSymbolMask(img: HTMLImageElement): HTMLCanvasElement {
  const w = img.naturalWidth || 428;
  const h = img.naturalHeight || 300;
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext("2d");
  if (!ctx) return cv;

  ctx.drawImage(img, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  const total = w * h;

  // Mark exterior transparent pixels reachable from the border (alpha < 28)
  const exterior = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;
  const seedIfExterior = (idx: number) => {
    if (exterior[idx] === 0 && d[idx * 4 + 3] < 28) {
      exterior[idx] = 1;
      queue[tail++] = idx;
    }
  };
  for (let x = 0; x < w; x++) {
    seedIfExterior(x);
    seedIfExterior((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    seedIfExterior(y * w);
    seedIfExterior(y * w + (w - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) seedIfExterior(idx - 1);
    if (x < w - 1) seedIfExterior(idx + 1);
    if (y > 0) seedIfExterior(idx - w);
    if (y < h - 1) seedIfExterior(idx + w);
  }

  // Any pixel touching `exterior` is on the outer anti-aliased edge; all enclosed pixels are 100% solid 255
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const o = idx * 4;
      if (exterior[idx] === 1) {
        d[o] = 255;
        d[o + 1] = 255;
        d[o + 2] = 255;
        d[o + 3] = 0;
        continue;
      }
      const touchesExterior =
        (x > 0 && exterior[idx - 1] === 1) ||
        (x < w - 1 && exterior[idx + 1] === 1) ||
        (y > 0 && exterior[idx - w] === 1) ||
        (y < h - 1 && exterior[idx + w] === 1);

      d[o] = 255;
      d[o + 1] = 255;
      d[o + 2] = 255;
      d[o + 3] = touchesExterior ? Math.min(255, Math.round((d[o + 3] / 250) * 255)) : 255;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return cv;
}

function parseObjectPosition(pos?: string): [number, number] {
  if (!pos) return [0.5, 0.14];
  const parts = pos.trim().split(/\s+/);
  const parsePart = (raw: string | undefined, fallback: number) => {
    if (!raw) return fallback;
    if (raw === "center") return 0.5;
    if (raw === "top" || raw === "left") return 0;
    if (raw === "bottom" || raw === "right") return 1;
    if (raw.endsWith("%")) {
      const n = parseFloat(raw) / 100;
      return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : fallback;
    }
    return fallback;
  };
  return [parsePart(parts[0], 0.5), parsePart(parts[1], 0.14)];
}

function isOpaqueCornerImage(img: HTMLImageElement): boolean {
  try {
    const probe = document.createElement("canvas");
    probe.width = 4;
    probe.height = 4;
    const pctx = probe.getContext("2d");
    if (!pctx) return false;
    pctx.drawImage(img, 0, 0, 4, 4);
    const data = pctx.getImageData(0, 0, 4, 4).data;
    return data[3] > 220 && data[15] > 220;
  } catch {
    return false;
  }
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FX";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function stampFluxoSymbolFallback(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  bw: number,
  bh: number,
) {
  if (typeof Path2D === "undefined") return;
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(bw / 428, bh / 300);
  // Stroke with round join fuses adjacent Systema paths so zero internal seam appears before raster loads
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  for (const frag of logoFragments) {
    const p = new Path2D(frag.path);
    ctx.fill(p);
    ctx.stroke(p);
  }
  ctx.restore();
}

export interface LoadedCardAssets {
  symbolMask: HTMLCanvasElement | null;
  photos: Map<string, HTMLImageElement>;
}

/**
 * Paints one horizontal FLUXO Testimonial Card onto `cv` at high resolution.
 * - Photo sits directly inside the main card (flush with bottom, 2:3 1000x1500, zero inner box).
 * - Top-right corner is cleanly bitten out ("mordida") with a solid seam-free FLUXO silhouette.
 */
export function paintTestimonialCard(
  cv: HTMLCanvasElement,
  item: TestimonialItem,
  assets: LoadedCardAssets,
  family: string,
) {
  const w = cv.width;
  const h = cv.height;
  const ctx = cv.getContext("2d");
  if (!ctx) return;

  const k = w / TESTIMONIAL_CW;
  const tone = item.glowTone ?? "mint";

  // 1. Paint B-spline Mineral Flow mesh onto full buffer
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  paintMesh(ctx, w, h, MINERAL_MESHES[tone]);

  // Switch to stage-unit coordinates (412 × 240)
  ctx.setTransform(k, 0, 0, k, 0, 0);

  // 2. Subtle Mineral Glass specular sheen & ambient studio glow on the right
  const sheen = ctx.createLinearGradient(0, 0, TESTIMONIAL_CW * 0.75, TESTIMONIAL_CH);
  sheen.addColorStop(0, "rgba(241, 245, 242, 0.085)");
  sheen.addColorStop(0.38, "rgba(102, 226, 197, 0.025)");
  sheen.addColorStop(1, "rgba(11, 20, 27, 0.28)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, TESTIMONIAL_CW, TESTIMONIAL_CH);

  const portraitGlow = ctx.createRadialGradient(316, 128, 8, 316, 128, 118);
  portraitGlow.addColorStop(0, "rgba(102, 226, 197, 0.14)");
  portraitGlow.addColorStop(0.55, "rgba(43, 184, 166, 0.06)");
  portraitGlow.addColorStop(1, "rgba(11, 20, 27, 0)");
  ctx.fillStyle = portraitGlow;
  ctx.fillRect(190, 0, 222, TESTIMONIAL_CH);

  // 3. Person's 1000×1500 (2:3) portrait directly on the main card floor — NO inner container box
  const slotH = 230;
  const slotW = (slotH * 2) / 3;
  const slotX = TESTIMONIAL_CW - slotW - 24;
  const slotY = TESTIMONIAL_CH - slotH;

  const photoImg = item.photo ? assets.photos.get(item.photo.src) : undefined;
  if (photoImg && photoImg.naturalWidth > 0 && photoImg.naturalHeight > 0) {
    const iw = photoImg.naturalWidth;
    const ih = photoImg.naturalHeight;
    const targetRatio = slotW / slotH;
    const srcRatio = iw / ih;
    const [ox, oy] = parseObjectPosition(item.photo?.objectPosition);

    let sx = 0;
    let sy = 0;
    let sw = iw;
    let sh = ih;
    if (srcRatio > targetRatio) {
      sw = ih * targetRatio;
      sx = (iw - sw) * ox;
    } else if (srcRatio < targetRatio) {
      sh = iw / targetRatio;
      sy = (ih - sh) * oy;
    }

    if (isOpaqueCornerImage(photoImg)) {
      const off = document.createElement("canvas");
      off.width = Math.max(2, Math.round(slotW * k));
      off.height = Math.max(2, Math.round(slotH * k));
      const octx = off.getContext("2d");
      if (octx) {
        octx.drawImage(photoImg, sx, sy, sw, sh, 0, 0, off.width, off.height);
        octx.globalCompositeOperation = "destination-in";
        const fadeX = octx.createLinearGradient(0, 0, off.width * 0.22, 0);
        fadeX.addColorStop(0, "rgba(0,0,0,0)");
        fadeX.addColorStop(1, "rgba(0,0,0,1)");
        octx.fillStyle = fadeX;
        octx.fillRect(0, 0, off.width, off.height);
        const fadeY = octx.createLinearGradient(0, 0, 0, off.height * 0.14);
        fadeY.addColorStop(0, "rgba(0,0,0,0)");
        fadeY.addColorStop(1, "rgba(0,0,0,1)");
        octx.fillStyle = fadeY;
        octx.fillRect(0, 0, off.width, off.height);
        ctx.drawImage(off, slotX, slotY, slotW, slotH);
      }
    } else {
      ctx.drawImage(photoImg, sx, sy, sw, sh, slotX, slotY, slotW, slotH);
    }
  } else {
    ctx.save();
    ctx.fillStyle = "rgba(11, 20, 27, 0.28)";
    ctx.beginPath();
    ctx.arc(slotX + slotW * 0.52, slotY + slotH * 0.44, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(102, 226, 197, 0.32)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#66E2C5";
    ctx.font = `600 13px ${family}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(getInitials(item.author), slotX + slotW * 0.52, slotY + slotH * 0.44 + 0.5);
    ctx.restore();
  }

  // 4. Editorial Quote Mark + Quote + Author & Role on the left
  const leftX = 28;
  const maxQuoteWidth = slotX - leftX - 10;

  ctx.save();
  ctx.translate(leftX, 26);
  ctx.scale(0.52, 0.52);
  ctx.fillStyle = "#66E2C5";
  ctx.shadowColor = "rgba(102, 226, 197, 0.32)";
  ctx.shadowBlur = 10 * k;
  if (typeof Path2D !== "undefined") {
    ctx.fill(
      new Path2D(
        "M13.6 34H0V21.2C0 14.13 1.72 8.72 5.16 4.96C8.68 1.2 13.76 -0.4 20.4 0.16V8.48C16.4 8.48 13.52 9.48 11.76 11.48C10.08 13.48 9.28 16.32 9.36 20H18.4V34H13.6ZM39.2 34H25.6V21.2C25.6 14.13 27.32 8.72 30.76 4.96C34.28 1.2 39.36 -0.4 44 0.16V8.48C41.2 8.56 38.92 9.56 37.16 11.48C35.48 13.48 34.68 16.32 34.76 20H44V34H39.2Z",
      ),
    );
  }
  ctx.restore();

  let quotePx = 11.2;
  let lineH = 16.8;
  ctx.font = `400 ${quotePx}px ${family}`;
  let lines = wrapLines(ctx, item.quote, maxQuoteWidth);
  while (lines.length > 6 && quotePx > 8.8) {
    quotePx -= 0.6;
    lineH = quotePx * 1.48;
    ctx.font = `400 ${quotePx}px ${family}`;
    lines = wrapLines(ctx, item.quote, maxQuoteWidth);
  }

  ctx.fillStyle = "#F1F5F2";
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  const quoteStartY = 66;
  lines.slice(0, 7).forEach((line, idx) => {
    ctx.fillText(line, leftX, quoteStartY + idx * lineH);
  });

  const dividerY = TESTIMONIAL_CH - 52;
  ctx.fillStyle = "rgba(163, 179, 185, 0.2)";
  ctx.fillRect(leftX, dividerY, Math.min(148, maxQuoteWidth), 0.75);

  ctx.fillStyle = "#F1F5F2";
  ctx.font = `600 10.2px ${family}`;
  ctx.fillText(item.author, leftX, TESTIMONIAL_CH - 32);

  ctx.fillStyle = "#A3B3B9";
  ctx.font = `400 7.4px ${family}`;
  ctx.fillText(item.role, leftX, TESTIMONIAL_CH - 18);

  // 5. Outer specular Mineral Glass rim + Top-Right FLUXO Logo "Bite" ("Mordida" sem linha interna!)
  const biteW = 92;
  const biteH = (biteW * 300) / 428;
  const biteX = TESTIMONIAL_CW - 80;
  const biteY = -9;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0.6, 0.6, TESTIMONIAL_CW - 1.2, TESTIMONIAL_CH - 1.2, TESTIMONIAL_CR - 0.5);
  const borderGrad = ctx.createLinearGradient(0, 0, TESTIMONIAL_CW, TESTIMONIAL_CH);
  borderGrad.addColorStop(0, "rgba(241, 245, 242, 0.26)");
  borderGrad.addColorStop(0.5, "rgba(163, 179, 185, 0.16)");
  borderGrad.addColorStop(1, "rgba(102, 226, 197, 0.28)");
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.restore();

  // Subtle uniform glass rim along the outer perimeter of the bite ONLY (using the solid silhouette)
  if (assets.symbolMask) {
    ctx.save();
    ctx.globalCompositeOperation = "source-atop";
    ctx.shadowColor = "rgba(190, 232, 224, 0.34)";
    ctx.shadowBlur = 1.3 * k;
    ctx.drawImage(assets.symbolMask, biteX, biteY, biteW, biteH);
    ctx.restore();
  }

  // Clip outer rounded corners cleanly
  ctx.save();
  ctx.globalCompositeOperation = "destination-in";
  ctx.beginPath();
  ctx.roundRect(0, 0, TESTIMONIAL_CW, TESTIMONIAL_CH, TESTIMONIAL_CR);
  ctx.fillStyle = "#000";
  ctx.fill();
  ctx.restore();

  // Punch out 100% solid seam-free FLUXO silhouette (zero internal line!)
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  if (assets.symbolMask) {
    ctx.drawImage(assets.symbolMask, biteX, biteY, biteW, biteH);
  } else {
    ctx.fillStyle = "#000";
    ctx.strokeStyle = "#000";
    stampFluxoSymbolFallback(ctx, biteX, biteY, biteW, biteH);
  }
  ctx.restore();
}
