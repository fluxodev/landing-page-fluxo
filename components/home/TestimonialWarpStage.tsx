"use client";

// Spatial wide-lens WebGL2 stage adapted from Warp Carousel by Louis Studios
// (https://studios.lou15.com/?ref=21st-code) for FLUXO's horizontal Mineral Glass testimonials.

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useMotionActivity } from "@/components/motion/useMotionActivity";
import type { TestimonialItem } from "@/content/testimonials";
import {
  buildSolidSymbolMask,
  FLUXO_SYMBOL_SRC,
  GLOW_TONE_HEX,
  paintTestimonialCard,
  parseHexOrRgb,
  TESTIMONIAL_CH,
  TESTIMONIAL_CR,
  TESTIMONIAL_CW,
  type LoadedCardAssets,
} from "./testimonial-card-painter";
import {
  testimonialPoseAt,
  wrapTestimonialIndex,
  type RingPose as Pose,
} from "./testimonial-carousel-state";

export interface TestimonialWarpStageProps {
  items: readonly TestimonialItem[];
  index: number;
  onIndexChange: (index: number) => void;
  background?: string;
  warp?: number;
  ariaLabel?: string;
  className?: string;
}

const DEFAULT_FONT =
  '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, system-ui, sans-serif';

const CW = TESTIMONIAL_CW;
const CH = TESTIMONIAL_CH;
const CR = TESTIMONIAL_CR;
const FOCAL = 734.103;

/* Hermite spin curve from Louis Studios' WarpCarousel (reference frames @ 30fps). */
const TK = [0, 3, 6, 8, 10, 11, 12, 13, 14, 16, 18, 21, 25, 30, 36, 45, 55, 70, 88, 110];
const TB = [
  0, 0.02175, 0.12069, 0.22549, 0.35493, 0.43254, 0.51436, 0.5952, 0.6751, 0.83199,
  0.9709, 1.12669, 1.27958, 1.40975, 1.53561, 1.68385, 1.79183, 1.89191, 1.95233, 2,
];
const STEP_FRAMES = 72; // ~2.4s complete whip + silky settle

const SLOPES = (() => {
  const n = TK.length;
  const h = TK.slice(1).map((x, i) => x - TK[i]);
  const dl = h.map((hi, i) => (TB[i + 1] - TB[i]) / hi);
  const d = new Array<number>(n).fill(0);
  for (let k = 1; k < n - 1; k++) {
    if (dl[k - 1] * dl[k] <= 0) d[k] = 0;
    else {
      const w1 = 2 * h[k] + h[k - 1];
      const w2 = h[k] + 2 * h[k - 1];
      d[k] = (w1 + w2) / (w1 / dl[k - 1] + w2 / dl[k]);
    }
  }
  const v = (dl[0] + dl[n - 2]) / 2;
  d[0] = v;
  d[n - 1] = v;
  return d;
})();

function spin(frames: number): number {
  const scaled = (frames * 110) / STEP_FRAMES;
  if (scaled <= 0) return 0;
  if (scaled >= 110) return 1;
  let i = 0;
  while (i < TK.length - 2 && scaled > TK[i + 1]) i++;
  const h = TK[i + 1] - TK[i];
  const t = (scaled - TK[i]) / h;
  const h00 = 2 * t ** 3 - 3 * t ** 2 + 1;
  const h10 = t ** 3 - 2 * t ** 2 + t;
  const h01 = -2 * t ** 3 + 3 * t ** 2;
  const h11 = t ** 3 - t ** 2;
  return (h00 * TB[i] + h10 * h * SLOPES[i] + h01 * TB[i + 1] + h11 * h * SLOPES[i + 1]) / 2;
}

function glowShape(pose: Pose): [number, number, number] {
  const [px, pz, ps] = pose;
  const c = Math.cos(ps);
  const sn = Math.sin(ps);
  if (c <= 0.02) return [0, 1, 0];
  const A = px;
  const B = FOCAL + pz;
  const tNear = B - 0.5 * CW * Math.abs(sn);
  let m = 0;
  let mx = 0;
  let mxx = 0;
  for (let u = -360; u <= 360; u += 4) {
    const h = Math.exp(-((Math.abs(u) / 185) ** 4));
    if (h < 0.003) continue;
    const k = u / 1.5 / FOCAL;
    const den = sn * k - c;
    if (Math.abs(den) < 1e-4) continue;
    const s = (A - B * k) / den;
    const t = B + s * sn;
    if (t < 4) continue;
    if ((u / 1.5 / FOCAL) * t * sn - t * c >= 0) continue;
    const dsdk = (B * c - A * sn) / (den * den);
    const soft = Math.min(Math.abs(dsdk / FOCAL) * 2.2, 40) + 0.5;
    const cov = Math.max(0, Math.min(1, (CW * 0.5 - Math.abs(s)) / soft + 0.5));
    if (cov <= 0) continue;
    const near = Math.min(1, FOCAL / t);
    const rel = Math.exp(-((Math.max(t - tNear, 0) / 48) ** 1.5));
    const w = cov * near * near * rel * c * h;
    m += w;
    mx += w * u;
    mxx += w * u * u;
  }
  if (m < 0.5) return [0, 1, 0];
  const mu = mx / m;
  const sd = Math.sqrt(Math.max(1, mxx / m - mu * mu));
  const r = Math.max(12, sd / 0.581);
  return [mu, r, Math.min(0.65, (m * 4) / (1.813 * r))];
}

const VERT = `#version 300 es
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec2 uRes;
uniform float uUnit;
uniform vec4 uPose[8];
uniform vec3 uGlowCol[8];
uniform vec3 uGlowShape[8];
uniform vec3 uBg;
uniform float uWarp;
uniform float uMix;
out vec4 outColor;

const float F = ${FOCAL.toFixed(2)};
const float CW = ${CW.toFixed(1)};
const float CH = ${CH.toFixed(1)};
const float CR = ${CR.toFixed(1)};

// Smooth C1/C2 monotonic wide-angle horizontal lens: never folds through zero slope and never clamps at 360,
// so the side wings curve continuously all the way to the viewport edges without any vertical pinch or cut line.
float lensH(float a){
  if (a <= 226.0) return a;
  float x = a - 226.0;
  return 226.0 + x / (1.0 + 0.0152 * x * uWarp);
}

float lensS(float a){
  float t = clamp((a - 236.0) / 112.0, 0.0, 2.2);
  return 1.0 + uWarp * (0.44 * pow(t, 1.55) + 0.04 * smoothstep(310.0, 380.0, a));
}

float sdRound(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

// Premultiplied colour of one card along a source ray (respects alpha cutout of FLUXO logo bite)
vec4 shadeCard(vec4 pose, vec2 ps, float fx, float fy, out float depth){
  depth = 1e9;
  if (pose.w < 0.0) return vec4(0.0);
  float k = ps.x / F;
  float c = cos(pose.z), sn = sin(pose.z);
  float den = sn * k - c;
  if (abs(den) < 1e-5) return vec4(0.0);
  float A = pose.x, B = F + pose.y;
  float s = (A - B * k) / den;
  float t = B + s * sn;
  if (t < 4.0) return vec4(0.0);
  float y = t * ps.y / F;
  float dsdk = (B * c - A * sn) / (den * den);
  float fs = min(abs(dsdk / F) * fx, 48.0);
  float fyc = min(t / F * fy, 48.0);
  vec2 p = vec2(s, y);
  float d = sdRound(p, vec2(CW, CH) * 0.5, CR);
  vec2 q = abs(p) - vec2(CW, CH) * 0.5 + CR;
  vec2 n = q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  if (q.x > 0.0 && q.y > 0.0) n = normalize(q);
  float fp = length(vec2(fs * n.x, fyc * n.y)) + 1e-4;
  if (d > fp) return vec4(0.0);
  float cov = clamp(0.5 - d / fp, 0.0, 1.0);
  if (cov <= 0.0) return vec4(0.0);
  vec2 uv = vec2(s / CW + 0.5, 0.5 - y / CH);
  vec4 tex = textureGrad(uTex, vec3(uv, pose.w), vec2(fs / CW, 0.0), vec2(0.0, fyc / CH));
  float a = tex.a * cov;
  if (a <= 1e-3) return vec4(0.0);
  depth = t;
  // Slightly dim recessed side cards smoothly by depth so the front testimonial commands hierarchy
  float depthFade = mix(1.0, 0.72, clamp((t - F) / 290.0, 0.0, 1.0));
  return vec4(tex.rgb * depthFade, tex.a) * cov;
}

vec4 scene(vec2 ps, float fx, float fy, int base){
  vec4 col[4];
  float dep[4];
  for (int i = 0; i < 4; i++) col[i] = shadeCard(uPose[base + i], ps, fx, fy, dep[i]);
  for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3; j++)
      if (j < 3 - i && dep[j] > dep[j+1]) {
        float td = dep[j]; dep[j] = dep[j+1]; dep[j+1] = td;
        vec4 tc = col[j]; col[j] = col[j+1]; col[j+1] = tc;
      }
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 4; i++) acc += (1.0 - acc.a) * col[i];
  return acc;
}

vec4 glowAt(vec2 pu, float halfH, int base){
  vec4 sum = vec4(0.0);
  float gH = min(halfH, 166.0);
  float dy = min(abs((gH - 12.0) - pu.y), abs(pu.y + (gH - 12.0)));
  if (dy > 38.0) return sum;
  for (int i = 0; i < 4; i++){
    vec3 sh = uGlowShape[base + i];
    if (sh.z <= 0.0) continue;
    float E = exp(-pow(abs(pu.x - sh.x) / sh.y, 4.0));
    if (E < 0.002) continue;
    float v = exp(-pow(dy / (16.5 * (0.45 + 0.55 * sqrt(E))), 3.0));
    float w = sh.z * E * v;
    sum += vec4(uGlowCol[base + i] * w, w);
  }
  return sum;
}

vec3 stage(vec2 pu, float halfH, int base){
  vec4 g = glowAt(pu, halfH, base);
  if (g.a <= 0.0) return uBg;
  float I = clamp(g.a, 0.0, 1.0);
  vec3 target = g.rgb / g.a;
  return mix(uBg, target, I * 0.34);
}

vec3 render(vec2 pu, float halfH, int base){
  float au = abs(pu.x);
  float px = 1.0 / uUnit;
  vec3 bg = stage(pu, halfH, base);
  vec3 col;
  if (au <= 226.0 || uWarp <= 0.0) {
    vec4 c = scene(pu, px, px, base);
    col = c.rgb + (1.0 - c.a) * bg;
  } else {
    // Continuous wide-lens lateral flare: smooth isotropic optical defocus + subtle Mineral prism dispersion
    float e = 0.036 * uWarp * smoothstep(248.0, 360.0, au);
    float S0 = lensS(au);
    float sg = pu.x < 0.0 ? -1.0 : 1.0;
    float lensProgress = smoothstep(230.0, 358.0, au);
    float blurX = 1.0 + 26.0 * pow(lensProgress, 1.55) * uWarp;
    float blurY = 1.0 + 22.0 * pow(lensProgress, 1.45) * uWarp;
    float gain = 1.0 + 0.12 * smoothstep(270.0, 355.0, au) * uWarp;
    // Softly blend outer lateral wing brightness into Obsidian near extreme edges so it flows seamlessly
    float wingVig = 1.0 - 0.34 * smoothstep(315.0, 395.0, au);
    for (int ch = 0; ch < 3; ch++){
      float off = uWarp * (ch == 0 ? -5.2 : (ch == 1 ? 0.0 : 4.4));
      float disp = smoothstep(244.0, 352.0, au);
      float h = lensH(au) + off * disp;
      float h0 = lensH(au - 0.5) + off * smoothstep(244.0, 352.0, au - 0.5);
      float h1 = lensH(au + 0.5) + off * smoothstep(244.0, 352.0, au + 0.5);
      float fx = px * max(abs(h1 - h0), 0.22) * blurX;
      float S = S0 * (ch == 0 ? 1.0 + e : (ch == 1 ? 1.0 : 1.0 - e));
      vec4 c = scene(vec2(sg * h, pu.y / S), fx, (px / S) * blurY, base);
      c.rgb = min(c.rgb * gain * wingVig, vec3(c.a));
      col[ch] = (c.rgb + (1.0 - c.a) * bg)[ch];
    }
  }
  // Smooth vertical feather near the top & bottom of the stage so wings NEVER hit a horizontal cut line
  float vFade = 1.0 - smoothstep(halfH - 46.0, halfH - 2.0, abs(pu.y));
  return mix(uBg, col, vFade);
}

void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 pu = (fc - 0.5 * uRes) / uUnit;
  float halfH = 0.5 * uRes.y / uUnit;
  vec3 col = render(pu, halfH, 0);
  if (uMix > 0.0) col = mix(col, render(pu, halfH, 4), uMix);
  outColor = vec4(col, 1.0);
}`;

interface GLState {
  gl: WebGL2RenderingContext;
  prog: WebGLProgram;
  tex: WebGLTexture;
  loc: Record<string, WebGLUniformLocation | null>;
}

function createGL(canvas: HTMLCanvasElement): GLState | null {
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;
  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.bindAttribLocation(prog, 0, "aPos");
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture();
  if (!tex) return null;
  const loc: Record<string, WebGLUniformLocation | null> = {};
  for (const name of [
    "uTex",
    "uRes",
    "uUnit",
    "uPose",
    "uGlowCol",
    "uGlowShape",
    "uBg",
    "uWarp",
    "uMix",
  ]) {
    loc[name] = gl.getUniformLocation(prog, name);
  }
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  (tex as unknown as { aniso: unknown }).aniso = aniso;
  return { gl, prog, tex, loc };
}

function uploadCards(st: GLState, canvases: HTMLCanvasElement[]) {
  const { gl, tex } = st;
  if (!canvases.length) return;
  const w = canvases[0].width;
  const h = canvases[0].height;
  gl.bindTexture(gl.TEXTURE_2D_ARRAY, tex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.RGBA8, w, h, canvases.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  canvases.forEach((cv, i) => {
    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, cv);
  });
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const an = (tex as unknown as { aniso: { TEXTURE_MAX_ANISOTROPY_EXT: number } | null }).aniso;
  if (an) gl.texParameterf(gl.TEXTURE_2D_ARRAY, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
}

function drawFallback2D(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  unit: number,
  poses: { pose: Pose; layer: number }[],
  canvases: HTMLCanvasElement[],
  bg: string,
) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  const proj = (X: number, Zb: number, Y: number) => {
    const D = FOCAL + Zb;
    return [w / 2 + ((X * FOCAL) / D) * unit, h / 2 - ((Y * FOCAL) / D) * unit];
  };
  const ordered = poses
    .filter((p) => p.layer >= 0)
    .map((p) => ({ ...p, depth: p.pose[1] }))
    .sort((a, b) => b.depth - a.depth);
  const strips = 32;
  const eps = 1.5 / Math.max(unit, 0.25);
  const half = CW / 2;
  for (const it of ordered) {
    const [cx, zb, psi] = it.pose;
    const cv = canvases[it.layer];
    if (!cv) continue;
    const tpu = cv.width / CW;
    const cs = Math.cos(psi);
    const sn = Math.sin(psi);
    const at = (sv: number, y: number) => proj(cx + sv * cs, zb + sv * sn, y);
    for (let i = 0; i < strips; i++) {
      const s0 = -half + (CW * i) / strips - (i > 0 ? eps : 0);
      const s1 = -half + (CW * (i + 1)) / strips + (i < strips - 1 ? eps : 0);
      if (FOCAL + zb + s0 * sn < 10 || FOCAL + zb + s1 * sn < 10) continue;
      ctx.save();
      ctx.beginPath();
      const p0 = at(s0, CH / 2);
      const p1 = at(s1, CH / 2);
      const p2 = at(s1, -CH / 2);
      const p3 = at(s0, -CH / 2);
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(p2[0], p2[1]);
      ctx.lineTo(p3[0], p3[1]);
      ctx.closePath();
      ctx.clip();
      const sm = (s0 + s1) / 2;
      const mt = at(sm, CH / 2);
      const mb = at(sm, -CH / 2);
      const sx0 = (s0 + half) * tpu;
      const sw = (s1 - s0) * tpu;
      const a = (p1[0] - p0[0]) / sw;
      const b = (p1[1] - p0[1]) / sw;
      const c = (mb[0] - mt[0]) / cv.height;
      const d = (mb[1] - mt[1]) / cv.height;
      const smx = (sm + half) * tpu;
      const ox = (mt[0] + mb[0]) / 2 - a * smx - c * (cv.height / 2);
      const oy = (mt[1] + mb[1]) / 2 - b * smx - d * (cv.height / 2);
      ctx.setTransform(a, b, c, d, ox, oy);
      const x0 = Math.max(0, sx0 - 1);
      const x1 = Math.min(cv.width, sx0 + sw + 1);
      ctx.drawImage(cv, x0, 0, x1 - x0, cv.height, x0, 0, x1 - x0, cv.height);
      ctx.restore();
    }
  }
}

interface LiveState {
  P: number;
  from: number;
  to: number;
  t0: number;
  v: number;
  mode: "rest" | "spin" | "drag" | "spring" | "fade";
  fadeFrom: number;
  fadeT0: number;
  dragX: number;
  dragP: number;
  downX: number;
  moved: boolean;
  lastT: number;
}

export default function TestimonialWarpStage({
  items,
  index,
  onIndexChange,
  background = "#0B141B",
  warp = 1,
  ariaLabel = "Depoimentos",
  className = "",
}: TestimonialWarpStageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reduced } = useMotionActivity(wrapRef);
  const [ringStep, setRingStep] = useState(index);

  // Repeat list until >= 4 so 3 testimonials wrap smoothly around both left & right wings without jumping
  const ringList = useMemo(() => {
    if (!items.length) return [];
    const out: TestimonialItem[] = [];
    while (out.length < 4) out.push(...items);
    return out;
  }, [items]);

  const realCount = items.length;
  const N = ringList.length;

  // Sync controlled `index` prop -> continuous `ringStep` via shortest wrap delta
  const prevControlled = useRef(index);
  useEffect(() => {
    if (prevControlled.current === index || realCount <= 1) return;
    let delta = index - prevControlled.current;
    if (Math.abs(delta) > realCount / 2) {
      delta -= Math.sign(delta) * realCount;
    }
    prevControlled.current = index;
    setRingStep((prev) => prev + delta);
  }, [index, realCount]);

  const live = useRef<LiveState>({
    P: index,
    from: index,
    to: index,
    t0: 0,
    v: 0,
    mode: "rest",
    fadeFrom: index,
    fadeT0: 0,
    dragX: 0,
    dragP: 0,
    downX: 0,
    moved: false,
    lastT: 0,
  });

  const handles = useRef<{ kick: () => void; draw: () => void; repaint: () => void }>({
    kick: () => {},
    draw: () => {},
    repaint: () => {},
  });

  const advanceToStep = useCallback(
    (nextRingStep: number) => {
      if (realCount <= 1) return;
      const wrapped = wrapTestimonialIndex(nextRingStep, realCount);
      prevControlled.current = wrapped;
      setRingStep(nextRingStep);
      onIndexChange(wrapped);
    },
    [onIndexChange, realCount],
  );

  // Trigger spin or reduced-motion fade when `ringStep` changes
  const lastRingStep = useRef(ringStep);
  useEffect(() => {
    if (lastRingStep.current === ringStep) return;
    const delta = ringStep - lastRingStep.current;
    lastRingStep.current = ringStep;
    const L = live.current;
    const now = performance.now() / 1000;
    if (reduced) {
      L.fadeFrom = L.P;
      L.P = Math.round(L.P) + delta;
      L.to = L.P;
      L.mode = "fade";
      L.fadeT0 = now;
    } else if (L.mode !== "spring") {
      const target = Math.round(L.to) + delta;
      L.from = L.P;
      L.to = target;
      L.t0 = now;
      L.mode = "spin";
    }
    handles.current.kick();
  }, [ringStep, reduced]);

  // Main WebGL2 / Canvas2D lifecycle
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas || N === 0) return;

    let gls = createGL(canvas);
    const ctx2d = gls ? null : canvas.getContext("2d");
    let cardCanvases: HTMLCanvasElement[] = [];
    let texW = 0;
    let raf = 0;
    let disposed = false;

    const bg = parseHexOrRgb(background, [11, 20, 27]);
    const glowCols = ringList.map((item) =>
      parseHexOrRgb(GLOW_TONE_HEX[item.glowTone ?? "mint"], [102, 226, 197]),
    );

    const assets: LoadedCardAssets = {
      symbolMask: null,
      photos: new Map(),
    };

    const paintAll = (w: number) => {
      cardCanvases = ringList.map((item) => {
        const cv = document.createElement("canvas");
        cv.width = w;
        cv.height = Math.round((w * CH) / CW);
        paintTestimonialCard(cv, item, assets, DEFAULT_FONT);
        return cv;
      });
      texW = w;
      if (gls) uploadCards(gls, cardCanvases);
    };

    let W = 0;
    let H = 0;
    let unit = 1;
    const resize = (forcePaint = false) => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(2, Math.round(r.width * dpr));
      H = Math.max(2, Math.round(r.height * dpr));
      if (canvas.width !== W) canvas.width = W;
      if (canvas.height !== H) canvas.height = H;
      // Anchor 720 stage units directly to the stage width so left/right borders always map to ±360
      unit = W / 720;
      const want = Math.min(1920, Math.max(720, Math.round(CW * unit * 1.15)));
      if (forcePaint || want !== texW) paintAll(want);
    };

    const poseSet = (P: number) => {
      const ids = Array.from({ length: N }, (_, c) => ({
        c,
        q: wrapTestimonialIndex(c - P + N / 2, N) - N / 2,
      }))
        .sort((a, b) => Math.abs(a.q) - Math.abs(b.q))
        .slice(0, 4);
      return ids.map(({ c, q }) =>
        Math.abs(q) > 2.05
          ? { pose: [0, 0, 0] as Pose, layer: -1 }
          : { pose: testimonialPoseAt(q), layer: c },
      );
    };

    const L = live.current;
    const progressAt = (now: number) => {
      if (L.mode === "spin") {
        const f = (now - L.t0) * 30;
        L.P = L.from + (L.to - L.from) * spin(f);
        if (f >= STEP_FRAMES) {
          L.P = L.to;
          L.mode = "rest";
        }
      } else if (L.mode === "spring") {
        const dt = Math.min(0.034, Math.max(0, now - L.lastT));
        L.lastT = now;
        const sub = 4;
        for (let i = 0; i < sub; i++) {
          const acc = -60 * (L.P - L.to) - 13 * L.v;
          L.v += (acc * dt) / sub;
          L.P += (L.v * dt) / sub;
        }
        if (Math.abs(L.P - L.to) < 4e-4 && Math.abs(L.v) < 3e-3) {
          L.P = L.to;
          L.v = 0;
          L.mode = "rest";
        }
      } else if (L.mode === "fade") {
        const m = Math.min(1, (now - L.fadeT0) / 0.42);
        if (m >= 1) L.mode = "rest";
        return { P: L.P, Pb: L.fadeFrom, mix: 1 - m * m * (3 - 2 * m) };
      }
      return { P: L.P, Pb: 0, mix: 0 };
    };

    const poseArr = new Float32Array(32);
    const glowArr = new Float32Array(24);
    const shapeArr = new Float32Array(24);
    const fill = (set: { pose: Pose; layer: number }[], off: number) => {
      set.forEach((s, i) => {
        const j = off + i;
        poseArr[j * 4] = s.pose[0];
        poseArr[j * 4 + 1] = s.pose[1];
        poseArr[j * 4 + 2] = s.pose[2];
        poseArr[j * 4 + 3] = s.layer;
        const gc = s.layer >= 0 ? glowCols[s.layer] : [102, 226, 197];
        glowArr[j * 3] = gc[0] / 255;
        glowArr[j * 3 + 1] = gc[1] / 255;
        glowArr[j * 3 + 2] = gc[2] / 255;
        const gs = s.layer >= 0 ? glowShape(s.pose) : [0, 1, 0];
        shapeArr[j * 3] = gs[0];
        shapeArr[j * 3 + 1] = gs[1];
        shapeArr[j * 3 + 2] = gs[2];
      });
    };

    const draw = (now: number) => {
      if (disposed) return;
      const { P, Pb, mix } = progressAt(now);
      const setA = poseSet(P);
      if (gls) {
        const { gl, prog, loc } = gls;
        gl.viewport(0, 0, W, H);
        gl.useProgram(prog);
        fill(setA, 0);
        if (mix > 0) fill(poseSet(Pb), 4);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, gls.tex);
        gl.uniform1i(loc.uTex, 0);
        gl.uniform2f(loc.uRes, W, H);
        gl.uniform1f(loc.uUnit, unit);
        gl.uniform4fv(loc.uPose, poseArr);
        gl.uniform3fv(loc.uGlowCol, glowArr);
        gl.uniform3fv(loc.uGlowShape, shapeArr);
        gl.uniform3f(loc.uBg, bg[0] / 255, bg[1] / 255, bg[2] / 255);
        gl.uniform1f(loc.uWarp, realCount > 1 ? Math.max(0, Math.min(1, warp)) : 0);
        gl.uniform1f(loc.uMix, mix);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else if (ctx2d) {
        const css = `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`;
        drawFallback2D(ctx2d, W, H, unit, setA, cardCanvases, css);
        if (mix > 0) {
          ctx2d.globalAlpha = mix;
          drawFallback2D(ctx2d, W, H, unit, poseSet(Pb), cardCanvases, css);
          ctx2d.globalAlpha = 1;
        }
      }
    };

    const loop = () => {
      raf = 0;
      if (disposed) return;
      draw(performance.now() / 1000);
      if (L.mode !== "rest") {
        raf = window.requestAnimationFrame(loop);
      }
    };

    const kick = () => {
      if (!raf && !disposed) raf = window.requestAnimationFrame(loop);
    };

    const repaint = () => {
      if (disposed) return;
      resize(true);
      draw(performance.now() / 1000);
    };

    handles.current = { kick, draw: () => draw(performance.now() / 1000), repaint };

    // Load official FLUXO symbol, build seam-free solid silhouette mask, and repaint textures
    const symbolImg = new window.Image();
    symbolImg.decoding = "async";
    symbolImg.onload = () => {
      assets.symbolMask = buildSolidSymbolMask(symbolImg);
      repaint();
    };
    symbolImg.src = FLUXO_SYMBOL_SRC;

    const uniqueSrcs = new Set<string>();
    for (const item of items) {
      if (item.photo?.src) uniqueSrcs.add(item.photo.src);
    }
    uniqueSrcs.forEach((src) => {
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => {
        assets.photos.set(src, img);
        repaint();
      };
      img.src = src;
    });

    resize(true);
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now() / 1000);
    });
    ro.observe(wrap);

    const onLost = (e: Event) => {
      e.preventDefault();
    };
    const onRestored = () => {
      gls = createGL(canvas);
      repaint();
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);

    const fonts = (document as unknown as { fonts?: FontFaceSet }).fonts;
    fonts?.ready?.then(repaint).catch(() => {});
    fonts?.addEventListener?.("loadingdone", repaint);

    draw(performance.now() / 1000);

    return () => {
      disposed = true;
      if (raf) window.cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      fonts?.removeEventListener?.("loadingdone", repaint);
      if (gls) {
        gls.gl.deleteTexture(gls.tex);
        gls.gl.deleteProgram(gls.prog);
      }
    };
  }, [ringList, items, background, warp, N, realCount]);

  /* ---------------- Drag & Click Wing Interaction ---------------- */
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (realCount <= 1 || e.button > 0) return;
    const L = live.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    L.mode = "drag";
    L.dragX = e.clientX;
    L.downX = e.clientX;
    L.dragP = L.P;
    L.v = 0;
    L.moved = false;
    L.lastT = performance.now() / 1000;
    handles.current.kick();
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (L.mode !== "drag" || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    const unitCss = r.width / 720;
    const now = performance.now() / 1000;
    const P = L.dragP - (e.clientX - L.dragX) / Math.max(120, unitCss * 360);
    const dt = Math.max(1 / 240, now - L.lastT);
    L.v = 0.6 * L.v + 0.4 * ((P - L.P) / dt);
    L.P = P;
    L.lastT = now;
    if (Math.abs(e.clientX - L.downX) > 5) L.moved = true;
    handles.current.draw();
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (L.mode !== "drag" || !wrapRef.current) return;
    const now = performance.now() / 1000;
    if (!L.moved) {
      L.mode = "rest";
      const r = wrapRef.current.getBoundingClientRect();
      const unitCss = r.width / 720;
      const u = (e.clientX - r.left - r.width / 2) / Math.max(0.25, unitCss);
      if (u > 220) advanceToStep(lastRingStep.current + 1);
      else if (u < -220) advanceToStep(lastRingStep.current - 1);
      return;
    }
    if (now - L.lastT > 0.08) L.v = 0;
    const target = Math.round(L.P + L.v * 0.16);
    L.to = target;
    L.mode = "spring";
    L.lastT = now;
    if (target !== lastRingStep.current) {
      lastRingStep.current = target;
      const wrapped = wrapTestimonialIndex(target, realCount);
      prevControlled.current = wrapped;
      setRingStep(target);
      onIndexChange(wrapped);
    }
    handles.current.kick();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (realCount <= 1) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      advanceToStep(lastRingStep.current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      advanceToStep(lastRingStep.current - 1);
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`testimonial-warp-stage${className ? ` ${className}` : ""}`}
      aria-label={ariaLabel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onKeyDown={onKeyDown}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="testimonial-warp-stage__canvas" />
    </div>
  );
}
