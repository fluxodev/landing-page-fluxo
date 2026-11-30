"use client";

/**
 * GlassFold — Animated WebGL folded-glass shader background.
 * Adapted from GradFlow by Meer Bahadin (https://gradflow.meerbahadin.dev | https://github.com/meerbahadin/gradflow),
 * licensed under the MIT License (see docs/THIRD-PARTY-NOTICES.md).
 *
 * Technical adaptations for FLUXO Mineral Glass:
 * - No permanent offscreen GPU loop: suspends rAF via IntersectionObserver, Page Visibility API,
 *   live prefers-reduced-motion media query, speed === 0, or external `paused` control.
 * - Jump-free time accumulation across pauses.
 * - ResizeObserver-driven adaptive DPR and total pixel cap (zero layout reads per frame).
 * - Static uniform caching (hex/CSS-var -> RGB vec3 computed only when props change).
 * - Explicit shader/program/attribute/buffer verification without non-null assertions.
 * - Full WebGL resource disposal plus webglcontextlost / webglcontextrestored recovery.
 */

import { useEffect, useRef } from "react";
import {
  computeGlassFoldBufferSize,
  extractCssVarName,
  FLUXO_GLASS_FOLD_DEFAULTS,
  parseShaderColor,
  stepShaderTime,
  type RgbVec3,
} from "@/components/motion/glass-fold-config";

export interface GlassFoldProps {
  /** The body of each glass pane. Accepts #hex, rgb(), or var(--token). */
  color1?: string;
  /** The background. Accepts #hex, rgb(), or var(--token). */
  color2?: string;
  /** The lit edges. Accepts #hex, rgb(), or var(--token). */
  color3?: string;
  /** Animation speed. 0 freezes it on a static frame. */
  speed?: number;
  /** How tightly the folds are packed. Higher is more, smaller folds. */
  scale?: number;
  /** Film grain, 0 to 0.5. */
  noise?: number;
  /** Optional external pause control (e.g. accessible motion toggle). */
  paused?: boolean;
  className?: string;
}

const VERTEX = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT = `
  precision highp float;

  uniform float u_time;
  uniform vec3 u_color1;
  uniform vec3 u_color2;
  uniform vec3 u_color3;
  uniform float u_scale;
  uniform float u_noise;
  uniform vec2 u_resolution;
  varying vec2 vUv;

  float grain(vec2 st) {
    return fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5453);
  }

  // centered coordinates, y in [-0.5, 0.5], x stretched by the aspect ratio
  vec2 centered(vec2 uv) {
    vec2 p = uv - 0.5;
    p.x *= u_resolution.x / max(u_resolution.y, 1.0);
    return p;
  }

  mat2 rot(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  // panes of glass folded over each other. Each pane has one creased edge
  // that catches the light and thins out to nothing behind it; panes screen
  // over one another, so overlaps get brighter instead of darker.
  vec3 shade(vec2 uv, float time) {
    vec2 q = rot(0.6) * centered(uv) * 2.0 * u_scale;
    float t = time * 0.6;
    float pixel = 2.0 * u_scale / max(u_resolution.y, 1.0);

    vec3 color = mix(u_color2, u_color2 * 0.45, clamp(length(centered(uv)) * 1.3, 0.0, 1.0));

    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float bend = mod(fi, 2.0) * 2.0 - 1.0;

      float crease = (fi - 2.5) * 0.4
                   + 0.26 * sin(q.x * (1.05 + 0.12 * fi) + fi * 1.9 + t * (0.25 + 0.05 * fi))
                   + 0.1 * bend * q.x * q.x;
      float s = q.y - crease;
      float pane = smoothstep(-pixel, pixel, s);
      float back = max(s, 0.0);

      // thick near the crease, clear further in
      float body = exp(-back * 1.7);
      float fresnel = exp(-back * 8.0);
      // the lit edge, and a fainter line just inside it for the glass's thickness
      float rim = exp(-back * 80.0);
      float inner = exp(-pow((back - 0.045) / 0.014, 2.0));
      float bloom = exp(-abs(s) * 20.0);

      vec3 tint = mix(u_color1, u_color3, clamp(fresnel * 0.6 + 0.08 + 0.14 * sin(fi * 2.1 + q.x * 0.8 + t * 0.2), 0.0, 1.0));
      vec3 light = tint * pane * (body * 0.42 + fresnel * 0.4)
                 + u_color3 * (pane * (rim * 0.6 + inner * 0.12) + bloom * 0.1);

      // screen blend
      color += light * (1.0 - color);
    }

    return clamp(color, 0.0, 1.0);
  }

  void main() {
    vec3 color = shade(vUv, u_time);
    if (u_noise > 0.001) {
      float g = grain(vUv * 200.0 + u_time * 0.1);
      color *= 1.0 - u_noise * 0.4 + u_noise * g * 0.4;
    }
    gl_FragColor = vec4(color, 1.0);
  }
`;

const DEFAULT_C1 = parseShaderColor(FLUXO_GLASS_FOLD_DEFAULTS.color1);
const DEFAULT_C2 = parseShaderColor(FLUXO_GLASS_FOLD_DEFAULTS.color2);
const DEFAULT_C3 = parseShaderColor(FLUXO_GLASS_FOLD_DEFAULTS.color3);

function resolveColorVec3(value: string, fallback: RgbVec3): RgbVec3 {
  const varName = extractCssVarName(value);
  if (varName && typeof window !== "undefined") {
    const resolved = window
      .getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim();
    if (resolved) return parseShaderColor(resolved, fallback);
  }
  return parseShaderColor(value, fallback);
}

interface GLResources {
  gl: WebGLRenderingContext;
  program: WebGLProgram;
  vertexShader: WebGLShader;
  fragmentShader: WebGLShader;
  buffer: WebGLBuffer;
  uniforms: {
    time: WebGLUniformLocation;
    color1: WebGLUniformLocation;
    color2: WebGLUniformLocation;
    color3: WebGLUniformLocation;
    scale: WebGLUniformLocation;
    noise: WebGLUniformLocation;
    resolution: WebGLUniformLocation;
  };
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createGLResources(canvas: HTMLCanvasElement): GLResources | null {
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: "low-power",
    });
  } catch {
    return null;
  }
  if (!gl || gl.isContextLost()) return null;

  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX);
  if (!vertexShader) return null;

  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  if (!fragmentShader) {
    gl.deleteShader(vertexShader);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  const positionLocation = gl.getAttribLocation(program, "position");
  if (positionLocation < 0) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  const time = gl.getUniformLocation(program, "u_time");
  const color1 = gl.getUniformLocation(program, "u_color1");
  const color2 = gl.getUniformLocation(program, "u_color2");
  const color3 = gl.getUniformLocation(program, "u_color3");
  const scale = gl.getUniformLocation(program, "u_scale");
  const noise = gl.getUniformLocation(program, "u_noise");
  const resolution = gl.getUniformLocation(program, "u_resolution");

  if (!time || !color1 || !color2 || !color3 || !scale || !noise || !resolution) {
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }

  return {
    gl,
    program,
    vertexShader,
    fragmentShader,
    buffer,
    uniforms: { time, color1, color2, color3, scale, noise, resolution },
  };
}

function disposeGLResources(resources: GLResources | null, contextLost: boolean) {
  if (!resources || contextLost) return;
  const { gl, buffer, program, vertexShader, fragmentShader } = resources;
  if (gl.isContextLost()) return;
  gl.deleteBuffer(buffer);
  gl.deleteProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
}

export function GlassFold({
  color1 = FLUXO_GLASS_FOLD_DEFAULTS.color1,
  color2 = FLUXO_GLASS_FOLD_DEFAULTS.color2,
  color3 = FLUXO_GLASS_FOLD_DEFAULTS.color3,
  speed = FLUXO_GLASS_FOLD_DEFAULTS.speed,
  scale = FLUXO_GLASS_FOLD_DEFAULTS.scale,
  noise = FLUXO_GLASS_FOLD_DEFAULTS.noise,
  paused = false,
  className,
}: GlassFoldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const liveConfig = useRef({
    color1,
    color2,
    color3,
    speed,
    scale,
    noise,
    paused,
  });

  const controllerRef = useRef<{
    syncUniformProps: () => void;
    syncPlayback: () => void;
  } | null>(null);

  useEffect(() => {
    liveConfig.current = { color1, color2, color3, speed, scale, noise, paused };
    controllerRef.current?.syncUniformProps();
    controllerRef.current?.syncPlayback();
  }, [color1, color2, color3, speed, scale, noise, paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let contextLost = false;
    let resources: GLResources | null = null;
    let frameId = 0;
    let elapsed = FLUXO_GLASS_FOLD_DEFAULTS.initialPhase;
    let lastMs: number | null = null;

    let inViewport = false;
    let pageHidden = document.hidden;
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionMedia.matches;

    let cssWidth = Math.max(1, canvas.clientWidth);
    let cssHeight = Math.max(1, canvas.clientHeight);
    let bufferWidth = 0;
    let bufferHeight = 0;
    let uniformsDirty = true;

    let cachedColors = {
      raw1: "",
      raw2: "",
      raw3: "",
      vec1: DEFAULT_C1,
      vec2: DEFAULT_C2,
      vec3: DEFAULT_C3,
    };

    const setRenderedState = (rendered: boolean) => {
      const value = rendered ? "true" : "false";
      if (canvas.dataset.rendered !== value) {
        canvas.dataset.rendered = value;
      }
      const motionState =
        prefersReducedMotion || liveConfig.current.paused || liveConfig.current.speed <= 0
          ? "static"
          : inViewport && !pageHidden
            ? "running"
            : "suspended";
      if (canvas.dataset.motionState !== motionState) {
        canvas.dataset.motionState = motionState;
      }
    };

    const updateCachedColors = () => {
      const cfg = liveConfig.current;
      if (
        cfg.color1 !== cachedColors.raw1 ||
        cfg.color2 !== cachedColors.raw2 ||
        cfg.color3 !== cachedColors.raw3
      ) {
        cachedColors = {
          raw1: cfg.color1,
          raw2: cfg.color2,
          raw3: cfg.color3,
          vec1: resolveColorVec3(cfg.color1, DEFAULT_C1),
          vec2: resolveColorVec3(cfg.color2, DEFAULT_C2),
          vec3: resolveColorVec3(cfg.color3, DEFAULT_C3),
        };
        uniformsDirty = true;
      }
    };

    const applyBufferSize = () => {
      if (!resources || contextLost) return;
      const nav = window.navigator as Navigator & { deviceMemory?: number };
      const next = computeGlassFoldBufferSize({
        cssWidth,
        cssHeight,
        devicePixelRatio: window.devicePixelRatio || 1,
        hardwareConcurrency: nav.hardwareConcurrency,
        deviceMemory: nav.deviceMemory,
      });
      if (next.width !== bufferWidth || next.height !== bufferHeight) {
        bufferWidth = next.width;
        bufferHeight = next.height;
        canvas.width = bufferWidth;
        canvas.height = bufferHeight;
        resources.gl.viewport(0, 0, bufferWidth, bufferHeight);
        uniformsDirty = true;
      }
    };

    const ensureResources = (): boolean => {
      if (disposed || contextLost) return false;
      if (resources) return true;
      resources = createGLResources(canvas);
      if (!resources) {
        setRenderedState(false);
        return false;
      }
      bufferWidth = 0;
      bufferHeight = 0;
      uniformsDirty = true;
      updateCachedColors();
      applyBufferSize();
      return true;
    };

    const drawFrame = (nowMs: number, advanceTime: boolean) => {
      if (!ensureResources() || !resources) return;
      const cfg = liveConfig.current;
      if (advanceTime) {
        const stepped = stepShaderTime(elapsed, lastMs, nowMs, cfg.speed);
        elapsed = stepped.elapsed;
        lastMs = stepped.lastMs;
      } else {
        lastMs = null;
      }

      const { gl, program, uniforms } = resources;
      gl.useProgram(program);

      if (uniformsDirty) {
        updateCachedColors();
        const safeScale = Number.isFinite(cfg.scale) ? Math.max(0.2, Math.min(4, cfg.scale)) : 0.92;
        const safeNoise = Number.isFinite(cfg.noise) ? Math.max(0, Math.min(0.5, cfg.noise)) : 0.055;
        gl.uniform3fv(uniforms.color1, cachedColors.vec1);
        gl.uniform3fv(uniforms.color2, cachedColors.vec2);
        gl.uniform3fv(uniforms.color3, cachedColors.vec3);
        gl.uniform1f(uniforms.scale, safeScale);
        gl.uniform1f(uniforms.noise, safeNoise);
        gl.uniform2f(uniforms.resolution, bufferWidth, bufferHeight);
        uniformsDirty = false;
      }

      gl.uniform1f(uniforms.time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      setRenderedState(true);
    };

    const shouldAnimate = () => {
      const cfg = liveConfig.current;
      return (
        !disposed &&
        !contextLost &&
        inViewport &&
        !pageHidden &&
        !prefersReducedMotion &&
        !cfg.paused &&
        cfg.speed > 0
      );
    };

    const stopLoop = () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
      lastMs = null;
    };

    const tick = (nowMs: number) => {
      frameId = 0;
      if (!shouldAnimate()) {
        lastMs = null;
        if (resources && !contextLost) setRenderedState(true);
        return;
      }
      drawFrame(nowMs, true);
      if (shouldAnimate()) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const syncPlayback = () => {
      if (disposed || contextLost) return;
      if (shouldAnimate()) {
        if (frameId === 0) {
          frameId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
        // When near/in viewport in static mode (reduced motion, paused, or speed 0), paint a crisp still frame
        if (inViewport && !pageHidden) {
          drawFrame(performance.now(), false);
        } else if (resources) {
          setRenderedState(true);
        }
      }
    };

    const syncUniformProps = () => {
      uniformsDirty = true;
      if (!shouldAnimate() && inViewport && !pageHidden && !contextLost) {
        drawFrame(performance.now(), false);
      }
    };

    controllerRef.current = { syncUniformProps, syncPlayback };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      const nextW = Math.max(1, Math.round(entry ? entry.contentRect.width : canvas.clientWidth));
      const nextH = Math.max(1, Math.round(entry ? entry.contentRect.height : canvas.clientHeight));
      if (nextW === cssWidth && nextH === cssHeight && bufferWidth > 0) return;
      cssWidth = nextW;
      cssHeight = nextH;
      if (resources && !contextLost) {
        applyBufferSize();
        drawFrame(performance.now(), false);
      }
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inViewport = Boolean(entry?.isIntersecting);
        syncPlayback();
      },
      { rootMargin: "140px 0px", threshold: 0 },
    );
    intersectionObserver.observe(canvas);

    const handleVisibilityChange = () => {
      pageHidden = document.hidden;
      syncPlayback();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      syncPlayback();
    };
    motionMedia.addEventListener("change", handleMotionChange);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
      resources = null;
      setRenderedState(false);
    };

    const handleContextRestored = () => {
      contextLost = false;
      resources = null;
      uniformsDirty = true;
      if (inViewport && !pageHidden) {
        drawFrame(performance.now(), false);
      }
      syncPlayback();
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    setRenderedState(false);

    return () => {
      disposed = true;
      controllerRef.current = null;
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionMedia.removeEventListener("change", handleMotionChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      disposeGLResources(resources, contextLost);
      resources = null;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-rendered="false"
      data-motion-state="suspended"
      className={className}
      style={{ display: "block", width: "100%", height: "100%", pointerEvents: "none" }}
    />
  );
}

export default GlassFold;
