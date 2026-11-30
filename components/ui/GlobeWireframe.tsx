"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useMotionActivity } from "@/components/motion/useMotionActivity";
import {
  DEFAULT_GLOBE_ROTATION,
  DEFAULT_GLOBE_VIEWBOX,
  STATIC_GLOBE_FALLBACK,
  applyPointerDragRotation,
  decodeWorldAtlasTopology,
  getGlobeSphereMetrics,
  projectArcsToSvgPath,
  stepGlobeRotation,
  type DecodedGlobeGeometry,
  type GlobeRotation,
  type WorldAtlasTopology,
} from "@/components/motion/globe-projection";
import "@/styles/globe-wireframe.css";

export type GlobeVariant = "wireframe" | "wireframesolid";

export interface GlobeWireframeProps {
  className?: string;
  strokeColor?: string;
  strokeWidth?: number;
  graticuleOpacity?: number;
  initialRotation?: GlobeRotation;
  autoRotate?: boolean;
  /** Angular rotation speed in degrees per second (independent of display refresh rate). */
  rotationSpeed?: number;
  enableInteraction?: boolean;
  variant?: GlobeVariant;
  scale?: number;
  /** ISO 3166-1 numeric country ID subtly accented in Flow Mint ("076" = Brazil). Pass null to disable. */
  highlightCountryId?: string | null;
  dataUrl?: string;
}

const DEFAULT_DATA_URL = "/data/geography/countries-110m.json";
const geometryCache = new Map<string, Promise<DecodedGlobeGeometry>>();

function loadCachedGlobeGeometry(
  dataUrl: string,
  highlightCountryId?: string | null,
): Promise<DecodedGlobeGeometry> {
  const cacheKey = `${dataUrl}::${highlightCountryId ?? ""}`;
  const existing = geometryCache.get(cacheKey);
  if (existing) return existing;

  const promise = fetch(dataUrl, { cache: "force-cache" })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json() as Promise<WorldAtlasTopology>;
    })
    .then((topology) => decodeWorldAtlasTopology(topology, highlightCountryId))
    .catch((err) => {
      geometryCache.delete(cacheKey);
      throw err;
    });

  geometryCache.set(cacheKey, promise);
  return promise;
}

/**
 * Reusable orthographic wireframe globe adapted from ScrollX UI / Ahdeetai to FLUXO Mineral Glass.
 * - Zero setState per animation frame: updates persistent SVG <path> attributes directly.
 * - Refresh-rate independent delta-time rotation, suspended outside viewport, hidden tab, or reduced motion.
 * - Preserves vertical page scrolling via touch-action: pan-y.
 * - Renders an authentic geographic fallback immediately during SSR, without JS, or on fetch failure.
 */
export default function GlobeWireframe({
  className = "",
  strokeColor,
  strokeWidth = 0.65,
  graticuleOpacity = 0.1,
  initialRotation = DEFAULT_GLOBE_ROTATION,
  autoRotate = true,
  rotationSpeed = 4.2,
  enableInteraction = true,
  variant = "wireframesolid",
  scale = 1,
  highlightCountryId = "076",
  dataUrl = DEFAULT_DATA_URL,
}: GlobeWireframeProps) {
  const uid = useId().replace(/:/g, "");
  const containerRef = useRef<HTMLDivElement>(null);
  const graticulePathRef = useRef<SVGPathElement>(null);
  const countriesPathRef = useRef<SVGPathElement>(null);
  const highlightPathRef = useRef<SVGPathElement>(null);

  const geometryRef = useRef<DecodedGlobeGeometry | null>(null);
  const rotationRef = useRef<GlobeRotation>(initialRotation);
  const dragPointerIdRef = useRef<number | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);

  const [dragging, setDragging] = useState(false);
  const [dataReady, setDataReady] = useState(false);

  const { active } = useMotionActivity(containerRef);
  const renderGraticule = variant === "wireframe" && graticuleOpacity > 0;
  const sphereOutlineWidth = variant === "wireframesolid" ? 1.4 : 1.05;
  const { cx, cy, radius } = getGlobeSphereMetrics(DEFAULT_GLOBE_VIEWBOX, scale);

  const commitFrame = useCallback(
    (rot: GlobeRotation) => {
      const geometry = geometryRef.current;
      if (!geometry) return;

      if (countriesPathRef.current) {
        countriesPathRef.current.setAttribute(
          "d",
          projectArcsToSvgPath(geometry.countryArcs, rot, DEFAULT_GLOBE_VIEWBOX, scale),
        );
      }

      if (highlightPathRef.current) {
        highlightPathRef.current.setAttribute(
          "d",
          geometry.highlightArcs.length > 0
            ? projectArcsToSvgPath(geometry.highlightArcs, rot, DEFAULT_GLOBE_VIEWBOX, scale)
            : "",
        );
      }

      if (renderGraticule && graticulePathRef.current) {
        graticulePathRef.current.setAttribute(
          "d",
          projectArcsToSvgPath(geometry.graticuleArcs, rot, DEFAULT_GLOBE_VIEWBOX, scale),
        );
      }
    },
    [renderGraticule, scale],
  );

  useEffect(() => {
    if (!isDraggingRef.current) {
      rotationRef.current = initialRotation;
      commitFrame(initialRotation);
    }
  }, [initialRotation, commitFrame]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    let cancelled = false;
    let loaded = false;

    const triggerLoad = () => {
      if (loaded) return;
      loaded = true;
      loadCachedGlobeGeometry(dataUrl, highlightCountryId)
        .then((decoded) => {
          if (cancelled) return;
          geometryRef.current = decoded;
          commitFrame(rotationRef.current);
          setDataReady(true);
        })
        .catch(() => {
          // Keeps built-in geographic fallback silently without breaking the contact section
        });
    };

    if (typeof IntersectionObserver === "undefined") {
      triggerLoad();
      return () => {
        cancelled = true;
      };
    }

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          preloadObserver.disconnect();
          triggerLoad();
        }
      },
      { rootMargin: "600px 0px" },
    );

    preloadObserver.observe(node);

    return () => {
      cancelled = true;
      preloadObserver.disconnect();
    };
  }, [dataUrl, highlightCountryId, commitFrame]);

  useEffect(() => {
    if (!autoRotate || !active || dragging || !dataReady) {
      return;
    }

    let rafId = 0;
    let lastTimestamp: number | null = null;

    const tick = (now: number) => {
      if (lastTimestamp !== null) {
        const deltaMs = now - lastTimestamp;
        const nextRotation = stepGlobeRotation(rotationRef.current, deltaMs, rotationSpeed);
        rotationRef.current = nextRotation;
        commitFrame(nextRotation);
      }
      lastTimestamp = now;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [autoRotate, active, dragging, dataReady, rotationSpeed, commitFrame]);

  const handlePointerDown = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!enableInteraction || event.pointerType === "touch") return;
    if (event.button !== 0) return;

    dragPointerIdRef.current = event.pointerId;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };
    isDraggingRef.current = true;
    setDragging(true);

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic events without active pointer id
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!enableInteraction || !isDraggingRef.current || dragPointerIdRef.current !== event.pointerId) {
      return;
    }

    const dx = event.clientX - lastPointerRef.current.x;
    const dy = event.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: event.clientX, y: event.clientY };

    const rectWidth = event.currentTarget.getBoundingClientRect().width || DEFAULT_GLOBE_VIEWBOX;
    const sensitivity = (160 / rectWidth) * 0.85;
    const nextRotation = applyPointerDragRotation(rotationRef.current, dx, dy, sensitivity);
    rotationRef.current = nextRotation;
    commitFrame(nextRotation);
  };

  const finishPointerDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!isDraggingRef.current || dragPointerIdRef.current !== event.pointerId) return;
    isDraggingRef.current = false;
    dragPointerIdRef.current = null;
    setDragging(false);

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore synthetic events
    }
  };

  const crownGlowId = `globe-crown-${uid}`;
  const sphereDepthId = `globe-depth-${uid}`;
  const countryStrokeId = `globe-stroke-${uid}`;
  const limbStrokeId = `globe-limb-${uid}`;

  const resolvedCountryStroke = strokeColor ?? `url(#${countryStrokeId})`;

  return (
    <div
      ref={containerRef}
      className={`mineral-globe${enableInteraction ? " mineral-globe--interactive" : ""}${dragging ? " mineral-globe--dragging" : ""}${className ? ` ${className}` : ""}`}
      data-globe-ready={dataReady ? "true" : "fallback"}
      data-globe-animating={autoRotate && active && !dragging && dataReady ? "true" : "false"}
    >
      <svg
        viewBox={`0 0 ${DEFAULT_GLOBE_VIEWBOX} ${DEFAULT_GLOBE_VIEWBOX}`}
        className="mineral-globe__svg"
        aria-hidden="true"
        focusable="false"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
      >
        <defs>
          <radialGradient id={crownGlowId} cx="50%" cy="10%" r="58%">
            <stop offset="0%" stopColor="var(--fluxo-mint)" stopOpacity="0.16" />
            <stop offset="38%" stopColor="var(--fluxo-teal)" stopOpacity="0.07" />
            <stop offset="78%" stopColor="var(--fluxo-deep)" stopOpacity="0.02" />
            <stop offset="100%" stopColor="var(--fluxo-obsidian)" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={sphereDepthId} cx="50%" cy="22%" r="72%">
            <stop offset="0%" stopColor="var(--fluxo-deep)" stopOpacity="0.16" />
            <stop offset="55%" stopColor="var(--fluxo-obsidian)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--fluxo-obsidian)" stopOpacity="0.58" />
          </radialGradient>

          <linearGradient id={countryStrokeId} x1="0%" y1="4%" x2="0%" y2="86%">
            <stop offset="0%" stopColor="var(--fluxo-mint)" stopOpacity="0.86" />
            <stop offset="34%" stopColor="var(--fluxo-silver)" stopOpacity="0.72" />
            <stop offset="68%" stopColor="var(--fluxo-silver)" stopOpacity="0.38" />
            <stop offset="96%" stopColor="var(--fluxo-silver)" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient id={limbStrokeId} x1="0%" y1="2%" x2="0%" y2="78%">
            <stop offset="0%" stopColor="var(--fluxo-mint)" stopOpacity="0.92" />
            <stop offset="28%" stopColor="var(--fluxo-white)" stopOpacity="0.74" />
            <stop offset="62%" stopColor="var(--fluxo-silver)" stopOpacity="0.32" />
            <stop offset="92%" stopColor="var(--fluxo-deep)" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        <circle cx={cx} cy={cy} r={radius * 1.08} fill={`url(#${crownGlowId})`} />
        <circle cx={cx} cy={cy} r={radius} fill={`url(#${sphereDepthId})`} />

        {renderGraticule && (
          <path
            ref={graticulePathRef}
            d=""
            fill="none"
            stroke="var(--fluxo-silver)"
            strokeWidth={0.55}
            strokeOpacity={graticuleOpacity}
            vectorEffect="non-scaling-stroke"
          />
        )}

        <path
          ref={countriesPathRef}
          d={STATIC_GLOBE_FALLBACK.countries}
          fill="none"
          stroke={resolvedCountryStroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />

        {highlightCountryId && (
          <path
            ref={highlightPathRef}
            d={highlightCountryId === "076" ? STATIC_GLOBE_FALLBACK.highlight : ""}
            fill="var(--fluxo-mint)"
            fillOpacity={0.04}
            stroke="var(--fluxo-mint)"
            strokeOpacity={0.82}
            strokeWidth={strokeWidth * 1.18}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        )}

        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke={strokeColor ?? `url(#${limbStrokeId})`}
          strokeWidth={sphereOutlineWidth}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
