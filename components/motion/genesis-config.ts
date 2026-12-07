/** FLX-HOME-00 | Systema Genesis — Centralized opening configuration, palette,
 * readiness-gated timeline state machine, asset preloader, and session policy.
 */

export type RGB = readonly [number, number, number];

export interface AtmosphericBlob {
  readonly rgb: RGB;
  readonly a: number;
  readonly fx: number;
  readonly fy: number;
  readonly fw: number;
  readonly fh: number;
}

export interface ParticlePalette {
  readonly ink: RGB;
  readonly page: RGB;
  readonly blobs: readonly AtmosphericBlob[];
  readonly particleTints: readonly RGB[];
}

/** Official Mineral Flow chromatic system (Manual da Marca v1.0, p. 06). */
export const MINERAL_FLOW_RGB = {
  obsidian: [11, 20, 27] as RGB,
  deep: [23, 79, 88] as RGB,
  mint: [102, 226, 197] as RGB,
  white: [241, 245, 242] as RGB,
  silver: [163, 179, 185] as RGB,
  teal: [43, 184, 166] as RGB,
  paper: [255, 255, 255] as RGB,
} as const;

/** Light Mineral White opening atmosphere — zero purple, orange, or off-brand blues. */
export const MINERAL_LIGHT_PALETTE: ParticlePalette = {
  ink: MINERAL_FLOW_RGB.obsidian,
  page: MINERAL_FLOW_RGB.white,
  blobs: [
    { rgb: MINERAL_FLOW_RGB.silver, a: 0.44, fx: 0.06, fy: 0.1, fw: 0.6, fh: 0.76 },
    { rgb: MINERAL_FLOW_RGB.paper, a: 0.86, fx: 0.4, fy: 0.2, fw: 0.54, fh: 0.68 },
    { rgb: MINERAL_FLOW_RGB.mint, a: 0.22, fx: 0.34, fy: 0.42, fw: 0.46, fh: 0.56 },
    { rgb: MINERAL_FLOW_RGB.deep, a: 0.14, fx: 0.18, fy: 0.36, fw: 0.48, fh: 0.52 },
  ],
  particleTints: [
    MINERAL_FLOW_RGB.obsidian,
    MINERAL_FLOW_RGB.deep,
    MINERAL_FLOW_RGB.teal,
    MINERAL_FLOW_RGB.silver,
    MINERAL_FLOW_RGB.mint,
  ],
};

/** Dark Obsidian atmosphere — shared by ParticleTitle on dark surfaces and Hero handoff. */
export const MINERAL_DARK_PALETTE: ParticlePalette = {
  ink: MINERAL_FLOW_RGB.white,
  page: MINERAL_FLOW_RGB.obsidian,
  blobs: [
    { rgb: MINERAL_FLOW_RGB.deep, a: 0.48, fx: 0.06, fy: 0.1, fw: 0.62, fh: 0.78 },
    { rgb: MINERAL_FLOW_RGB.teal, a: 0.22, fx: 0.44, fy: 0.22, fw: 0.54, fh: 0.68 },
    { rgb: MINERAL_FLOW_RGB.silver, a: 0.16, fx: 0.3, fy: 0.44, fw: 0.44, fh: 0.56 },
  ],
  particleTints: [
    MINERAL_FLOW_RGB.white,
    MINERAL_FLOW_RGB.silver,
    MINERAL_FLOW_RGB.teal,
    MINERAL_FLOW_RGB.mint,
    MINERAL_FLOW_RGB.deep,
  ],
};

export type GenesisPhase =
  | "idle"
  | "dispersing"
  | "gatheringText"
  | "message"
  | "dissolvingText"
  | "assemblingFragments"
  | "revealingHero"
  | "complete"
  | "skipped"
  | "interrupted"
  | "unsupported";

/** Opening loading-screen timings:
 *  - Pre-gate: 0..2200ms continuous fluid convergence (`dispersing` -> `gatheringText` without any static stall)
 *    -> >=2400ms legible hold (`message`) while gating on full system readiness (all homepage images, fonts, and DOM loaded).
 *  - Post-gate (once phrase hold >= 2400ms AND assets are ready):
 *    0..750ms dissolvingText -> 750..1450ms assemblingFragments -> 1450..1900ms revealingHero.
 *  - Header remains hidden until post-gate `headerRevealPostMs` (1380ms), NEVER before the phrase.
 */
export const GENESIS_TIMING = {
  dispersingEndMs: 480,
  gatheringEndMs: 2400,
  minMessageHoldMs: 2400,
  maxAssetWaitMs: 8000,
  postDissolvingEndMs: 780,
  postAssemblingEndMs: 1500,
  headerRevealPostMs: 1420,
  postCompleteAtMs: 1950,
  safetyTimeoutMs: 12000,
  interruptFadeMs: 180,
} as const;

export interface GenesisTimelineSnapshot {
  readonly phase: Exclude<GenesisPhase, "idle" | "skipped" | "interrupted" | "unsupported">;
  readonly elapsedMs: number;
  /** 0 -> 1 convergence into institutional phrase (0..2050ms). */
  readonly textGather: number;
  /** 0 -> 1 progress through the minimum readable hold. */
  readonly textHold: number;
  /** 0 -> 1 continuous flight from phrase into Systema microfragments (post-hold 0..1400ms). */
  readonly morphProgress: number;
  /** 0 -> 1 tonal surface migration from Mineral White (#F1F5F2) to Obsidian (#0B141B). */
  readonly surfaceDarkness: number;
  /** 1 -> 0 opacity of the Genesis backdrop veil as Header & Hero copy emerge. */
  readonly backdropOpacity: number;
  /** True ONLY during final Hero unveiling — guarantees Header never appears before or during the phrase. */
  readonly headerVisible: boolean;
  /** 0 -> 1 SVG handoff weight u for alpha-conserved Canvas-to-SVG crossfade. */
  readonly svgHandoff: number;
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth01 = (v: number) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};

/** Pure deterministic state-machine projection.
 *  @param rawElapsedMs Milliseconds since opening started.
 *  @param dissolveStartedAtMs Timestamp (in elapsedMs) when both `minMessageHoldMs` AND `systemReady` unlocked dissolution, or `null` while still holding on the phrase.
 */
export function resolveGenesisTimeline(
  rawElapsedMs: number,
  dissolveStartedAtMs: number | null = GENESIS_TIMING.gatheringEndMs + GENESIS_TIMING.minMessageHoldMs,
): GenesisTimelineSnapshot {
  const T = GENESIS_TIMING;
  if (!Number.isFinite(rawElapsedMs)) {
    return {
      phase: "complete",
      elapsedMs: T.gatheringEndMs + T.minMessageHoldMs + T.postCompleteAtMs,
      textGather: 1,
      textHold: 1,
      morphProgress: 1,
      surfaceDarkness: 1,
      backdropOpacity: 0,
      headerVisible: true,
      svgHandoff: 1,
    };
  }

  const elapsedMs = Math.max(0, rawElapsedMs);

  // Pre-dissolution stages: dispersing -> gatheringText -> message (held until system ready).
  // `textGather` advances continuously and linearly from `0.12 -> 1.0` from millisecond 0
  // (preserving saki's ParticleTitle fluidity with zero initial stall or frozen particles).
  if (dissolveStartedAtMs === null || elapsedMs < dissolveStartedAtMs) {
    let phase: GenesisTimelineSnapshot["phase"];
    if (elapsedMs < T.dispersingEndMs) phase = "dispersing";
    else if (elapsedMs < T.gatheringEndMs) phase = "gatheringText";
    else phase = "message";

    const textGather =
      elapsedMs >= T.gatheringEndMs
        ? 1
        : clamp01(0.12 + 0.88 * (elapsedMs / T.gatheringEndMs));

    const textHold =
      elapsedMs <= T.gatheringEndMs
        ? 0
        : clamp01((elapsedMs - T.gatheringEndMs) / T.minMessageHoldMs);

    return {
      phase,
      elapsedMs,
      textGather,
      textHold,
      morphProgress: 0,
      surfaceDarkness: 0,
      backdropOpacity: 1,
      headerVisible: false,
      svgHandoff: 0,
    };
  }

  // Post-dissolution stages: dissolvingText -> assemblingFragments -> revealingHero -> complete.
  const postMs = Math.max(0, elapsedMs - dissolveStartedAtMs);
  let phase: GenesisTimelineSnapshot["phase"];
  if (postMs < T.postDissolvingEndMs) phase = "dissolvingText";
  else if (postMs < T.postAssemblingEndMs) phase = "assemblingFragments";
  else if (postMs < T.postCompleteAtMs) phase = "revealingHero";
  else phase = "complete";

  const morphProgress = clamp01(postMs / T.postAssemblingEndMs);
  const surfaceDarkness = smooth01((postMs - 60) / 1240);
  const backdropOpacity = 1 - smooth01((postMs - 1340) / 500);
  const headerVisible = postMs >= T.headerRevealPostMs;
  const svgHandoff = smooth01((postMs - 1540) / (T.postCompleteAtMs - 1540));

  return {
    phase,
    elapsedMs,
    textGather: 1,
    textHold: 1,
    morphProgress,
    surfaceDarkness,
    backdropOpacity,
    headerVisible,
    svgHandoff,
  };
}

/** Smooth chromatic curve from Mineral White (#F1F5F2) through Deep Mineral slate into Obsidian (#0B141B). */
export function interpolateGenesisSurfaceRgb(darkness: number): RGB {
  const t = clamp01(darkness);
  const white = MINERAL_FLOW_RGB.white;
  const obsidian = MINERAL_FLOW_RGB.obsidian;
  const deep = MINERAL_FLOW_RGB.deep;
  const mineralBell = Math.sin(t * Math.PI) * 0.24;
  const mixChannel = (i: 0 | 1 | 2) => {
    const linear = white[i] + (obsidian[i] - white[i]) * t;
    const tinted = linear + (deep[i] - linear) * mineralBell;
    return Math.max(0, Math.min(255, Math.round(tinted)));
  };
  return [mixChannel(0), mixChannel(1), mixChannel(2)];
}

/** Alpha-conserving Canvas multiplier when compositing over an SVG layer at `svgOpacity = u`. */
export function alphaConservedCanvasAlpha(faceAlpha: number, svgHandoff: number): number {
  const a = clamp01(faceAlpha);
  const u = clamp01(svgHandoff);
  if (u <= 0) return a;
  if (u >= 1 || a <= 0) return 0;
  const denom = Math.max(0.001, 1 - u * a);
  return clamp01((a * (1 - u)) / denom);
}

export interface ParticleBudgetSpec {
  readonly targetCount: number;
  readonly maxCount: number;
  readonly maxDpr: number;
}

export function resolveParticleBudget(
  width: number,
  options?: { hardwareConcurrency?: number; deviceMemory?: number },
): ParticleBudgetSpec {
  const constrained =
    (typeof options?.hardwareConcurrency === "number" && options.hardwareConcurrency > 0 && options.hardwareConcurrency <= 4) ||
    (typeof options?.deviceMemory === "number" && options.deviceMemory > 0 && options.deviceMemory <= 4);
  const factor = constrained ? 0.72 : 1;

  if (width < 768) {
    const targetCount = Math.max(440, Math.round(640 * factor));
    return { targetCount, maxCount: Math.max(540, Math.round(800 * factor)), maxDpr: 1.75 };
  }
  if (width < 1100) {
    const targetCount = Math.max(700, Math.round(1020 * factor));
    return { targetCount, maxCount: Math.max(860, Math.round(1260 * factor)), maxDpr: 1.85 };
  }
  const targetCount = Math.max(920, Math.round(1320 * factor));
  return { targetCount, maxCount: Math.max(1150, Math.round(1620 * factor)), maxDpr: 2 };
}

export interface GenesisEligibilityInput {
  readonly pathname: string;
  readonly homePath?: string;
  readonly search?: string;
  readonly hash?: string;
  readonly scrollY: number;
  readonly reducedMotion: boolean;
  readonly canvasSupported: boolean;
  /** True when already played in the current in-memory SPA runtime (prevents replay on `/cases` -> `/`). */
  readonly spaCompleted: boolean;
  readonly navigationType?: string;
  readonly initialEntryPathname?: string;
  readonly isDevelopment?: boolean;
}

export type GenesisSkipReason =
  | "eligible"
  | "dev-replay"
  | "non-home"
  | "reduced-motion"
  | "no-canvas"
  | "anchor"
  | "restored-scroll"
  | "bfcache"
  | "internal-navigation"
  | "spa-already-completed";

export interface GenesisEligibilityResult {
  readonly shouldRun: boolean;
  readonly initialPhase: "dispersing" | "skipped" | "unsupported";
  readonly reason: GenesisSkipReason;
  readonly isReplay: boolean;
}

export function isDevGenesisReplayQuery(search = "", isDevelopment = false): boolean {
  if (!isDevelopment || !search) return false;
  const params = new URLSearchParams(search.startsWith("?") ? search : `?${search}`);
  return params.get("genesis") === "1" || params.get("intro") === "replay";
}

/** Opening loader eligibility:
 *  - Runs on fresh document loads and full reloads at the top of `/` (acting as the site's opening loading screen).
 *  - Skips on internal SPA navigation (`/cases` -> `/`), `#anchor` links (`/#contato`), restored mid-page scroll,
 *    BFCache back/forward returns, `prefers-reduced-motion: reduce`, or missing Canvas 2D.
 */
export function evaluateGenesisEligibility(input: GenesisEligibilityInput): GenesisEligibilityResult {
  if (input.pathname !== (input.homePath ?? "/")) {
    return { shouldRun: false, initialPhase: "skipped", reason: "non-home", isReplay: false };
  }
  if (input.reducedMotion) {
    return { shouldRun: false, initialPhase: "skipped", reason: "reduced-motion", isReplay: false };
  }
  if (!input.canvasSupported) {
    return { shouldRun: false, initialPhase: "unsupported", reason: "no-canvas", isReplay: false };
  }

  const replay = isDevGenesisReplayQuery(input.search, input.isDevelopment);
  if (replay) {
    return { shouldRun: true, initialPhase: "dispersing", reason: "dev-replay", isReplay: true };
  }

  if (input.hash && input.hash.length > 1) {
    return { shouldRun: false, initialPhase: "skipped", reason: "anchor", isReplay: false };
  }
  if (input.scrollY > 6) {
    return { shouldRun: false, initialPhase: "skipped", reason: "restored-scroll", isReplay: false };
  }
  if (input.navigationType === "back_forward") {
    return { shouldRun: false, initialPhase: "skipped", reason: "bfcache", isReplay: false };
  }
  if (input.initialEntryPathname && input.initialEntryPathname !== (input.homePath ?? "/")) {
    return { shouldRun: false, initialPhase: "skipped", reason: "internal-navigation", isReplay: false };
  }
  if (input.spaCompleted) {
    return { shouldRun: false, initialPhase: "skipped", reason: "spa-already-completed", isReplay: false };
  }

  return { shouldRun: true, initialPhase: "dispersing", reason: "eligible", isReplay: false };
}

let spaCompletedInRuntime = false;

export function readGenesisSpaCompleted(): boolean {
  return spaCompletedInRuntime;
}

export function markGenesisSpaCompleted(): void {
  spaCompletedInRuntime = true;
}

export function clearGenesisSpaCompleted(): void {
  spaCompletedInRuntime = false;
}

/** Preloads and decodes all homepage `<img>` elements, awaits `window` `load` and institutional
 *  `Inter` fonts and first-viewport images, and settles layout frames.
 *  `startPreload()` is invoked ONLY once the initial particle convergence has finished (`message` phase)
 *  so image decoding and network bursts NEVER compete with 60/120fps particle fluidity during `0..2200ms`!
 */
export function createSystemReadinessMonitor(maxWaitMs = GENESIS_TIMING.maxAssetWaitMs): {
  startPreload: () => void;
  isReady: () => boolean;
  cancel: () => void;
} {
  let ready = false;
  let started = false;
  let cancelled = false;
  let ceilingTimer = 0;
  const cleanups = new Set<() => void>();
  const cleanup = () => {for (const dispose of cleanups) dispose();cleanups.clear();};

  if (typeof window === "undefined" || typeof document === "undefined") {
    ready = true;
    return { startPreload: () => {}, isReady: () => true, cancel: () => {} };
  }

  const markReady = () => {
    if (cancelled || ready) return;
    ready = true;
    window.clearTimeout(ceilingTimer);
    cleanup();
  };

  const waitSingleImage = (img: HTMLImageElement): Promise<void> =>
    new Promise<void>((resolve) => {
      const decodeAndFinish = () => {
        if (typeof img.decode === "function") {
          img.decode().then(() => resolve()).catch(() => resolve());
        } else {
          resolve();
        }
      };

      if (img.complete) {
        decodeAndFinish();
        return;
      }

      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        img.removeEventListener("load", done);
        img.removeEventListener("error", done);
        decodeAndFinish();
      };

      cleanups.add(() => {img.removeEventListener("load",done);img.removeEventListener("error",done);resolve();});
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    });

  const startPreload = () => {
    if (started || cancelled || ready) return;
    started = true;
    ceilingTimer = window.setTimeout(markReady, maxWaitMs);

    const waitDocumentComplete =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            const done = () => resolve();
            window.addEventListener("load", done, { once: true });
            cleanups.add(() => {window.removeEventListener("load",done);resolve();});
          });

    const waitFonts = document.fonts
      ? document.fonts.ready.then(() => undefined).catch(() => undefined)
      : Promise.resolve();

    void Promise.all([waitDocumentComplete, waitFonts])
      .then(async () => {
        if (cancelled) return;
        const images = Array.from(document.querySelectorAll<HTMLImageElement>("img")).filter(image => {
          const rect = image.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0;
        });
        if (images.length > 0) {
          await Promise.allSettled(images.map(waitSingleImage));
        }
        if (cancelled) return;
        await new Promise<void>((resolve) => {
          const frame = requestAnimationFrame(() => resolve());
          cleanups.add(() => {cancelAnimationFrame(frame);resolve();});
        });
        markReady();
      })
      .catch(() => {
        markReady();
      });
  };

  return {
    startPreload,
    isReady: () => ready,
    cancel: () => {
      cancelled = true;
      window.clearTimeout(ceilingTimer);
      cleanup();
    },
  };
}

/** Synchronous pre-paint script (~420 B) using `adoptedStyleSheets` (zero hydration mismatch!):
 *  - Because CSS already shows `.systema-genesis` and hides `.mineral-header` from byte 0 on
 *    eligible browsers, this script ONLY needs to:
 *    1) Immediately reveal Header + Hero when entry is an `#anchor`, restored scroll, or BFCache, and
 *    2) Register a 11.5s fail-safe timer so Header + Hero are guaranteed to unlock even if JS fails later.
 */
export function buildGenesisBootScript(isDevelopment: boolean, homePath = "/"): string {
  const devFlag = isDevelopment ? "true" : "false";
  const revealCss =
    ".systema-genesis{display:none!important;opacity:0!important;visibility:hidden!important}" +
    ".mineral-home>.mineral-header{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:translateX(-50%)!important}" +
    ".mineral-home .systema-art{opacity:1!important}";
  return `(function(){try{var d=document,w=window,l=w.location;var reveal=function(){if(typeof CSSStyleSheet!=="undefined"&&d.adoptedStyleSheets){var s=new CSSStyleSheet();s.replaceSync(${JSON.stringify(revealCss)});d.adoptedStyleSheets=d.adoptedStyleSheets.concat(s);w.__fluxoGenesisBypassSheet=s}else{d.documentElement.dataset.genesisDone="true"}};var q=${devFlag}&&/[?&](genesis=1|intro=replay)(&|$)/.test(l.search);if(!q){var c=d.createElement("canvas");if(!c||!c.getContext||!c.getContext("2d")||(l.hash&&l.hash.length>1)||w.scrollY>6){reveal();return}var n=w.performance&&w.performance.getEntriesByType?w.performance.getEntriesByType("navigation")[0]:null;if(n&&(n.type==="back_forward"||(n.name&&new URL(n.name,l.origin).pathname!==${JSON.stringify(homePath)}))){reveal();return}}w.setTimeout(function(){if(d.documentElement.dataset.genesisDone!=="true")d.documentElement.dataset.genesisDone="true"},11500)}catch(e){}})();`;
}
