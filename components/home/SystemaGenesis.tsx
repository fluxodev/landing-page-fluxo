"use client";

/** FLX-HOME-00 | SystemaGenesis — Cinematic homepage opening loading screen.
 *
 * Narrative: Dispersão → Organização → Ideia → Transformação → Estrutura → Conexão.
 * Starts particle motion smoothly on an idle post-hydration frame, defers heavy background
 * image decoding until the phrase is formed (`message` phase) so initial convergence runs
 * at locked 60/120fps, holds "Tudo começa com uma ideia." until all homepage images and
 * fonts are ready, and unveils Header + Hero together at the end.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  GENESIS_TIMING,
  MINERAL_LIGHT_PALETTE,
  clearGenesisSpaCompleted,
  createSystemReadinessMonitor,
  evaluateGenesisEligibility,
  interpolateGenesisSurfaceRgb,
  markGenesisSpaCompleted,
  readGenesisSpaCompleted,
  type GenesisPhase,
} from "@/components/motion/genesis-config";
import { createGenesisParticleEngine } from "@/components/motion/particle-engine";
import { measureHeroSystemaTargets } from "@/components/motion/systema-particle-targets";
import "@/styles/systema-genesis.css";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

declare global {
  interface Window {
    __fluxoReplayGenesis?: () => void;
    __fluxoGenesisBypassSheet?: CSSStyleSheet;
  }
}

export interface SystemaGenesisProps {
  readonly message: string;
  readonly homePath?: string;
}

function clearBypassStyleSheet() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const sheet = window.__fluxoGenesisBypassSheet;
  if (sheet && document.adoptedStyleSheets) {
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((item) => item !== sheet);
    delete window.__fluxoGenesisBypassSheet;
  }
}

function markRootGenesisDone() {
  if (typeof document === "undefined") return;
  clearBypassStyleSheet();
  const root = document.documentElement;
  root.dataset.genesisDone = "true";
  delete root.dataset.genesisStage;
  delete root.dataset.genesisHeader;
  root.style.removeProperty("--genesis-svg-opacity");
}

function resetRootGenesisForRun() {
  if (typeof document === "undefined") return;
  clearBypassStyleSheet();
  const root = document.documentElement;
  delete root.dataset.genesisDone;
  delete root.dataset.genesisHeader;
  root.dataset.genesisStage = "intro";
  root.style.removeProperty("--genesis-svg-opacity");
}

function detectCanvas2DSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe && probe.getContext && probe.getContext("2d"));
  } catch {
    return false;
  }
}

function readNavigationMeta(): { navigationType?: string; initialEntryPathname?: string } {
  if (typeof performance === "undefined" || !performance.getEntriesByType) return {};
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  if (!nav) return {};
  let initialEntryPathname: string | undefined;
  if (nav.name) {
    try {
      initialEntryPathname = new URL(nav.name, window.location.origin).pathname;
    } catch {
      initialEntryPathname = undefined;
    }
  }
  return { navigationType: nav.type, initialEntryPathname };
}

export default function SystemaGenesis({ message, homePath = "/" }: SystemaGenesisProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [mountedStage, setMountedStage] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);

  // Development-only replay hook (`window.__fluxoReplayGenesis()` or `Alt+Shift+G`).
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const triggerReplay = () => {
      clearGenesisSpaCompleted();
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      resetRootGenesisForRun();
      setMountedStage(true);
      setReplayNonce((n) => n + 1);
    };
    window.__fluxoReplayGenesis = triggerReplay;

    const onDevShortcut = (event: KeyboardEvent) => {
      if (!event.altKey || !event.shiftKey || event.code !== "KeyG") return;
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) {
        return;
      }
      event.preventDefault();
      triggerReplay();
    };
    window.addEventListener("keydown", onDevShortcut);
    return () => {
      window.removeEventListener("keydown", onDevShortcut);
      delete window.__fluxoReplayGenesis;
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const isDev = process.env.NODE_ENV === "development";
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const { navigationType, initialEntryPathname } = readNavigationMeta();
    const forcedDevReplay = replayNonce > 0;

    const eligibility = forcedDevReplay
      ? evaluateGenesisEligibility({
          pathname: window.location.pathname,
          homePath,
          search: "?genesis=1",
          hash: "",
          scrollY: window.scrollY,
          reducedMotion: reducedMq.matches,
          canvasSupported: detectCanvas2DSupport(),
          spaCompleted: false,
          isDevelopment: true,
        })
      : evaluateGenesisEligibility({
          pathname: window.location.pathname,
          homePath,
          search: window.location.search,
          hash: window.location.hash,
          scrollY: window.scrollY,
          reducedMotion: reducedMq.matches,
          canvasSupported: detectCanvas2DSupport(),
          spaCompleted: readGenesisSpaCompleted(),
          navigationType,
          initialEntryPathname,
          isDevelopment: isDev,
        });

    if (!eligibility.shouldRun) {
      markRootGenesisDone();
      queueMicrotask(() => setMountedStage(false));
      return;
    }

    const overlay = overlayRef.current;
    const backdrop = backdropRef.current;
    const glow = glowRef.current;
    const canvas = canvasRef.current;
    if (!overlay || !backdrop || !glow || !canvas) {
      markRootGenesisDone();
      queueMicrotask(() => setMountedStage(false));
      return;
    }

    markGenesisSpaCompleted();
    if (isDev && eligibility.isReplay && window.location.search) {
      const url = new URL(window.location.href);
      url.searchParams.delete("genesis");
      url.searchParams.delete("intro");
      window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
    }

    resetRootGenesisForRun();
    const root = document.documentElement;
    overlay.dataset.active = "true";
    overlay.dataset.dismissing = "false";
    overlay.dataset.dark = "false";
    overlay.dataset.phase = "dispersing";

    const readiness = createSystemReadinessMonitor(GENESIS_TIMING.maxAssetWaitMs);

    let finished = false;
    let safetyTimer = 0;
    let dismissTimer = 0;
    let bootRaf = 0;
    let engine: ReturnType<typeof createGenesisParticleEngine> = null;
    const mountedAt = performance.now();
    const initialW = window.innerWidth;
    const initialH = window.innerHeight;

    const finish = (finalPhase: GenesisPhase, immediate: boolean) => {
      if (finished) return;
      finished = true;
      window.cancelAnimationFrame(bootRaf);
      window.clearTimeout(safetyTimer);
      readiness.cancel();
      engine?.destroy();
      cleanupListeners();
      overlay.dataset.phase = finalPhase;

      markRootGenesisDone();

      if (immediate) {
        setMountedStage(false);
      } else {
        overlay.dataset.dismissing = "true";
        dismissTimer = window.setTimeout(() => {
          setMountedStage(false);
        }, GENESIS_TIMING.interruptFadeMs);
      }
    };

    const interrupt = () => finish("interrupted", false);

    // Wait for local Inter font (<=90ms race) + post-hydration animation frame BEFORE building
    // the particle engine so `t = 0` starts on a completely idle main thread at 60/120fps!
    const fontGate =
      typeof document !== "undefined" && document.fonts && document.fonts.status !== "loaded"
        ? Promise.race([
            document.fonts.ready.catch(() => undefined),
            new Promise<void>((resolve) => window.setTimeout(resolve, 90)),
          ])
        : Promise.resolve();

    void fontGate.then(() => {
      if (finished) return;
      bootRaf = window.requestAnimationFrame(() => {
        if (finished) return;
        engine = createGenesisParticleEngine(
          canvas,
          message,
          MINERAL_LIGHT_PALETTE,
          measureHeroSystemaTargets,
          {
            isSystemReady: () => readiness.isReady(),
            onPhaseChange(nextPhase) {
              if (finished) return;
              overlay.dataset.phase = nextPhase;
              // Start preloading/decoding remaining homepage images ONLY once the phrase has converged,
              // keeping 0..2400ms 100% free of background image decode contention!
              if (nextPhase === "message") {
                readiness.startPreload();
              }
            },
            onFrame(snap) {
              if (finished) return;
              const rgb = interpolateGenesisSurfaceRgb(snap.surfaceDarkness);
              backdrop.style.backgroundColor = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${snap.backdropOpacity.toFixed(3)})`;
              glow.style.opacity = ((1 - snap.surfaceDarkness) * snap.backdropOpacity).toFixed(3);
              overlay.dataset.dark = snap.surfaceDarkness > 0.5 ? "true" : "false";

              // Reveal Header ONLY during final Hero unveiling — never before or during the phrase.
              if (snap.headerVisible && root.dataset.genesisHeader !== "visible") {
                root.dataset.genesisHeader = "visible";
              }

              if (snap.svgHandoff > 0) {
                if (root.dataset.genesisStage !== "handoff") root.dataset.genesisStage = "handoff";
                root.style.setProperty("--genesis-svg-opacity", snap.svgHandoff.toFixed(3));
              }
            },
            onComplete() {
              finish("complete", true);
            },
            onError() {
              finish("unsupported", true);
            },
          },
        );

        if (!engine) {
          finish("unsupported", true);
          return;
        }
        if (document.hidden) {
          engine.setPaused(true);
        }
      });
    });

    safetyTimer = window.setTimeout(() => {
      finish("complete", false);
    }, GENESIS_TIMING.safetyTimeoutMs);

    const onScrollOrGesture = () => {
      if (window.scrollY > 28 && performance.now() - mountedAt > 450) {
        interrupt();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "Escape") {
        interrupt();
      }
    };
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || overlay.contains(target)) return;
      if (target.classList.contains("mineral-skip")) {
        interrupt();
      }
    };
    const onVisibility = () => {
      engine?.setPaused(document.hidden);
    };
    const onReducedChange = () => {
      if (reducedMq.matches) finish("skipped", true);
    };
    const onNavigation = () => {
      finish("interrupted", true);
    };
    const onResize = () => {
      const dw = Math.abs(window.innerWidth - initialW);
      const dh = Math.abs(window.innerHeight - initialH);
      if (dw >= 64 || dh >= 200) {
        finish("interrupted", false);
      }
    };

    window.addEventListener("scroll", onScrollOrGesture, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    window.addEventListener("hashchange", onNavigation);
    window.addEventListener("popstate", onNavigation);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("visibilitychange", onVisibility);
    reducedMq.addEventListener("change", onReducedChange);

    function cleanupListeners() {
      window.removeEventListener("scroll", onScrollOrGesture);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onNavigation);
      window.removeEventListener("popstate", onNavigation);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMq.removeEventListener("change", onReducedChange);
    }

    return () => {
      finished = true;
      window.cancelAnimationFrame(bootRaf);
      window.clearTimeout(safetyTimer);
      window.clearTimeout(dismissTimer);
      readiness.cancel();
      cleanupListeners();
      engine?.destroy();
      markRootGenesisDone();
    };
  }, [message, replayNonce, homePath]);

  return (
    <>
      <p className="systema-genesis-sr">{message}</p>
      {mountedStage && (
        <div ref={overlayRef} className="systema-genesis" data-phase="idle">
          <div ref={backdropRef} className="systema-genesis__backdrop" aria-hidden="true">
            <div ref={glowRef} className="systema-genesis__glow">
              <div className="systema-genesis__blob systema-genesis__blob--0" />
              <div className="systema-genesis__blob systema-genesis__blob--1" />
              <div className="systema-genesis__blob systema-genesis__blob--2" />
              <div className="systema-genesis__blob systema-genesis__blob--3" />
            </div>
          </div>

          <canvas ref={canvasRef} className="systema-genesis__canvas" aria-hidden="true" />
        </div>
      )}
    </>
  );
}
