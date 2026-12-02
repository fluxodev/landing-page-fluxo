/** FLX-HOME-00 | SystemaParticleTargets — Subdivides the official Systema SVG faces
 * from `systema-assembly.ts` into architectural microfragments mapped to the exact
 * viewport coordinates of the Hero's initial separated pose (`progress = 0`).
 *
 * Single source of truth: consumes `fragments`, `systemaMaterials`, `createAssemblyLayout`,
 * `fragmentPose`, and `poseMatrix` directly — zero duplicated SVG paths or gradients.
 */

import { pathBounds } from "../brand/logo-fragments";
import {
  assembly,
  assemblyDistance,
  assemblyProgress,
  createAssemblyLayout,
  fragmentPose,
  fragments,
  poseMatrix,
  systemaMaterials,
  type AffineMatrix2D,
  type AssemblyLayout,
  type Fragment,
  type Point,
  type Pose,
  type SystemaMaterialSpec,
  type SystemaRGB,
} from "./systema-assembly";

export interface SystemaTargetCell {
  readonly fragmentIndex: number;
  readonly fragmentId: string;
  /** Art-space center & cell dimensions in the 428 × 300 coordinate frame. */
  readonly artX: number;
  readonly artY: number;
  readonly cellW: number;
  readonly cellH: number;
  /** Viewport coordinates (CSS px) matching MineralScene at the target scroll progress. */
  readonly x: number;
  readonly y: number;
  readonly rgb: SystemaRGB;
  readonly alpha: number;
}

export interface SystemaFragmentRenderSpec {
  readonly fragment: Fragment;
  readonly pose: Pose;
  readonly matrix: AffineMatrix2D;
  readonly material: SystemaMaterialSpec;
  readonly averageAlpha: number;
}

export interface SystemaTargetSet {
  readonly layout: AssemblyLayout;
  readonly stageOffsetX: number;
  readonly stageOffsetY: number;
  readonly progress: number;
  readonly cells: readonly SystemaTargetCell[];
  readonly planes: readonly SystemaFragmentRenderSpec[];
}

const CURVE_SUBDIVISIONS = 14;

/** Parses the M/L/H/V/Q/Z subset used by Systema faces into a closed polygon in 428 × 300 space. */
export function flattenSystemaPath(path: string, curveSteps = CURVE_SUBDIVISIONS): readonly Point[] {
  const tokens = path.match(/[MLHVQZ]|-?\d*\.?\d+/g) ?? [];
  const points: Point[] = [];
  let command = "M";
  let cursor: Point = { x: 0, y: 0 };
  let start: Point = { x: 0, y: 0 };

  const push = (x: number, y: number) => {
    cursor = { x, y };
    points.push(cursor);
  };

  for (let i = 0; i < tokens.length; ) {
    if (/[A-Z]/.test(tokens[i])) command = tokens[i++];
    const n = (offset: number) => Number(tokens[i + offset]);
    if (command === "Z") {
      cursor = start;
      continue;
    }
    if (command === "H") {
      push(n(0), cursor.y);
      i += 1;
      continue;
    }
    if (command === "V") {
      push(cursor.x, n(0));
      i += 1;
      continue;
    }
    if (command === "Q") {
      const from = cursor;
      const ctrl = { x: n(0), y: n(1) };
      const to = { x: n(2), y: n(3) };
      for (let s = 1; s <= curveSteps; s++) {
        const t = s / curveSteps;
        const u = 1 - t;
        points.push({
          x: u * u * from.x + 2 * u * t * ctrl.x + t * t * to.x,
          y: u * u * from.y + 2 * u * t * ctrl.y + t * t * to.y,
        });
      }
      cursor = to;
      i += 4;
      continue;
    }
    push(n(0), n(1));
    i += 2;
    if (command === "M") {
      start = cursor;
      command = "L";
    }
  }
  return points;
}

/** Ray-casting point-in-polygon check in 428 × 300 art-space. */
export function pointInPolygon(x: number, y: number, polygon: readonly Point[]): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].x;
    const yi = polygon[i].y;
    const xj = polygon[j].x;
    const yj = polygon[j].y;
    const intersects = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

/** Exact analytical evaluation of an SVG userSpaceOnUse linearGradient in 428 × 300 space. */
export function sampleSystemaMaterial(
  material: SystemaMaterialSpec,
  ax: number,
  ay: number,
): { rgb: SystemaRGB; alpha: number } {
  const dx = material.x2 - material.x1;
  const dy = material.y2 - material.y1;
  const lenSq = dx * dx + dy * dy || 1;
  const rawT = ((ax - material.x1) * dx + (ay - material.y1) * dy) / lenSq;
  const t = rawT < 0 ? 0 : rawT > 1 ? 1 : rawT;
  const [s0, s1] = material.stops;
  return {
    rgb: [
      Math.round(s0.rgb[0] + (s1.rgb[0] - s0.rgb[0]) * t),
      Math.round(s0.rgb[1] + (s1.rgb[1] - s0.rgb[1]) * t),
      Math.round(s0.rgb[2] + (s1.rgb[2] - s0.rgb[2]) * t),
    ],
    alpha: s0.opacity + (s1.opacity - s0.opacity) * t,
  };
}

interface CachedFaceGeometry {
  readonly fragment: Fragment;
  readonly polygon: readonly Point[];
  readonly bounds: ReturnType<typeof pathBounds>;
  readonly approxArea: number;
}

let cachedFaces: readonly CachedFaceGeometry[] | null = null;
let cachedTotalArea = 0;

function getCachedFaceGeometries(): { faces: readonly CachedFaceGeometry[]; totalArea: number } {
  if (cachedFaces) return { faces: cachedFaces, totalArea: cachedTotalArea };
  let totalArea = 0;
  const faces = fragments.map((fragment) => {
    const polygon = flattenSystemaPath(fragment.path);
    const bounds = pathBounds(fragment.path);
    // Shoelace polygon area in 428 × 300 art-space for exact cell density sizing.
    let area2 = 0;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      area2 += polygon[j].x * polygon[i].y - polygon[i].x * polygon[j].y;
    }
    const approxArea = Math.max(1, Math.abs(area2) * 0.5);
    totalArea += approxArea;
    return { fragment, polygon, bounds, approxArea };
  });
  cachedFaces = faces;
  cachedTotalArea = totalArea;
  return { faces, totalArea };
}

let lastCacheKey = "";
let lastTargetSet: SystemaTargetSet | null = null;

export interface BuildSystemaTargetsInput {
  readonly layout: AssemblyLayout;
  readonly stageOffsetX?: number;
  readonly stageOffsetY?: number;
  readonly progress?: number;
  readonly targetCount: number;
}

export function buildSystemaParticleTargets({
  layout,
  stageOffsetX = 0,
  stageOffsetY = 0,
  progress = 0,
  targetCount,
}: BuildSystemaTargetsInput): SystemaTargetSet {
  const effectiveProgress = layout.fits ? progress : 1;
  const key = [
    Math.round(layout.width),
    Math.round(layout.height),
    Math.round(layout.contentTop),
    Math.round(layout.contentBottom),
    Math.round(layout.headerBottom),
    Math.round(stageOffsetX),
    Math.round(stageOffsetY),
    effectiveProgress.toFixed(3),
    targetCount,
  ].join(":");

  if (lastTargetSet && lastCacheKey === key) return lastTargetSet;

  const { faces, totalArea } = getCachedFaceGeometries();
  const desired = Math.max(200, targetCount);
  // Choose art-space step so sum of interior grid cells matches `desired`.
  const cellStep = Math.max(2.6, Math.min(9.5, Math.sqrt(totalArea / desired)));
  const cells: SystemaTargetCell[] = [];
  const planes: SystemaFragmentRenderSpec[] = [];

  faces.forEach(({ fragment, polygon, bounds }, fragmentIndex) => {
    const pose = fragmentPose(fragment, effectiveProgress, layout);
    const matrix = poseMatrix(pose, fragment.pivot);
    const material = systemaMaterials[fragment.material];
    const averageAlpha = (material.stops[0].opacity + material.stops[1].opacity) * 0.5;
    planes.push({ fragment, pose, matrix, material, averageAlpha });

    const startX = bounds.minX + cellStep * 0.5;
    const endX = bounds.minX + bounds.width;
    const startY = bounds.minY + cellStep * 0.5;
    const endY = bounds.minY + bounds.height;

    let faceCellCount = 0;
    for (let ay = startY; ay <= endY; ay += cellStep) {
      for (let ax = startX; ax <= endX; ax += cellStep) {
        if (!pointInPolygon(ax, ay, polygon)) continue;
        const sample = sampleSystemaMaterial(material, ax, ay);
        const sx = stageOffsetX + matrix.m11 * ax + matrix.m21 * ay + matrix.dx;
        const sy = stageOffsetY + matrix.m12 * ax + matrix.m22 * ay + matrix.dy;
        cells.push({
          fragmentIndex,
          fragmentId: fragment.id,
          artX: ax,
          artY: ay,
          cellW: cellStep,
          cellH: cellStep,
          x: sx,
          y: sy,
          rgb: sample.rgb,
          alpha: sample.alpha,
        });
        faceCellCount++;
      }
    }

    // Guarantee every Systema face has at least its pivot represented even on extreme micro-budgets.
    if (faceCellCount === 0) {
      const sample = sampleSystemaMaterial(material, fragment.pivot.x, fragment.pivot.y);
      cells.push({
        fragmentIndex,
        fragmentId: fragment.id,
        artX: fragment.pivot.x,
        artY: fragment.pivot.y,
        cellW: cellStep,
        cellH: cellStep,
        x: stageOffsetX + pose.x,
        y: stageOffsetY + pose.y,
        rgb: sample.rgb,
        alpha: sample.alpha,
      });
    }
  });

  const result: SystemaTargetSet = {
    layout,
    stageOffsetX,
    stageOffsetY,
    progress: effectiveProgress,
    cells,
    planes,
  };
  lastCacheKey = key;
  lastTargetSet = result;
  return result;
}

/** Measures the live Hero stage once (outside the animation loop) so Canvas targets
 * coincide sub-pixel-for-sub-pixel with `<MineralScene>`'s SVG coordinate system.
 */
export function measureHeroSystemaTargets(
  viewportWidth: number,
  viewportHeight: number,
  targetCount: number,
): SystemaTargetSet {
  const stageNode = typeof document !== "undefined" ? document.querySelector<HTMLElement>(".systema-stage") : null;
  const railNode = typeof document !== "undefined" ? document.querySelector<HTMLElement>(".systema-scroll") : null;

  if (!stageNode) {
    const fallbackLayout = createAssemblyLayout(
      viewportWidth,
      viewportHeight,
      viewportHeight * 0.28,
      viewportHeight * 0.62,
      viewportWidth <= 600 ? 84 : 114,
    );
    return buildSystemaParticleTargets({ layout: fallbackLayout, progress: 0, targetCount });
  }

  const box = stageNode.getBoundingClientRect();
  const width = box.width || viewportWidth;
  const height = box.height || viewportHeight;
  const heading = stageNode.querySelector("h1")?.getBoundingClientRect();
  const cta = stageNode.querySelector(".mineral-hero-copy > a")?.getBoundingClientRect();
  const header = document.querySelector(".mineral-header");
  const headerTopVar =
    parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--fluxo-header-top")) || 28;
  const headerBottom = (header?.getBoundingClientRect().height ?? 86) + headerTopVar;

  const contentTop = (heading?.top ?? height * 0.3) - box.top;
  const contentBottom = (cta?.bottom ?? height * 0.6) - box.top;
  const baseLayout = createAssemblyLayout(width, height, contentTop, contentBottom, headerBottom);
  const nativeSticky =
    typeof window !== "undefined" &&
    window.matchMedia("(scripting: enabled)").matches &&
    typeof CSS !== "undefined" &&
    CSS.supports("position", "sticky");
  const layout: AssemblyLayout = { ...baseLayout, fits: baseLayout.fits && nativeSticky };

  let progress = 0;
  if (railNode && typeof window !== "undefined") {
    const origin = railNode.getBoundingClientRect().top + window.scrollY;
    const distance = assemblyDistance(railNode.offsetHeight, stageNode.offsetHeight, window.innerHeight);
    progress = assemblyProgress(window.scrollY, origin, distance);
  }

  return buildSystemaParticleTargets({
    layout,
    stageOffsetX: box.left,
    stageOffsetY: box.top,
    progress,
    targetCount,
  });
}

export { assembly };
