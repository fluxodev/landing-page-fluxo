/**
 * Pure spherical orthographic projection and TopoJSON arc decoder for GlobeWireframe.
 * Zero external runtime dependencies; precomputes 3D unit-sphere coordinates once
 * so per-frame updates require only 4 trig calls total and zero DOM node recreation.
 */

export type GlobeRotation = readonly [lonDeg: number, latDeg: number];

export interface WorldAtlasGeometry {
  readonly type?: string;
  readonly id?: string | number;
  readonly properties?: Record<string, unknown>;
  readonly arcs?: unknown;
  readonly geometries?: readonly WorldAtlasGeometry[];
}

export interface WorldAtlasTopology {
  readonly type: "Topology";
  readonly transform?: {
    readonly scale: readonly [number, number];
    readonly translate: readonly [number, number];
  };
  readonly arcs: readonly (readonly (readonly [number, number])[])[];
  readonly objects: {
    readonly countries?: WorldAtlasGeometry;
    readonly land?: WorldAtlasGeometry;
  };
}

export interface DecodedGlobeGeometry {
  readonly countryArcs: readonly Float32Array[];
  readonly highlightArcs: readonly Float32Array[];
  readonly graticuleArcs: readonly Float32Array[];
}

export const DEFAULT_GLOBE_VIEWBOX = 500;
export const DEFAULT_GLOBE_SCALE_FACTOR = 0.9;
/** Centers the Americas and Brazil in the visible upper dome of the sphere. */
export const DEFAULT_GLOBE_ROTATION: GlobeRotation = [56, 22];

const DEG_TO_RAD = Math.PI / 180;
const MAX_FRAME_DELTA_MS = 100;

/**
 * Static geographic orthographic wireframe projected at DEFAULT_GLOBE_ROTATION ([56, 22])
 * in a 500x500 viewBox (derived from Natural Earth 1:110m). Ensures SSR, no-JS, and
 * offline/fetch-error states render authentic Americas + Brazil contours instead of a box.
 */
export const STATIC_GLOBE_FALLBACK = {
  countries:
    "M465 315L465 316L460 327L456 336L451 342M451 342L450 344L444 351L436 356L429 350L434 340L438 327M438 327L439 324L442 314L446 304L448 292L449 282M449 282L449 279L454 269L457 260L458 248L458 241M457 232L455 227L454 218L455 211M452 196L451 196L444 186L441 184M429 181L428 181L418 179L417 178M401 157L399 154L395 147M388 130L387 128L385 119L382 114M382 113L381 111L384 101L389 92L398 89L398 89M398 89L399 89L408 93L412 96M412 96L413 96L420 104L424 109M424 109L426 111L432 119L438 126L437 125M408 90L408 90L401 83L396 79M392 77L394 78L385 80M385 80L384 80L377 74L372 68M372 68L371 67L380 69L382 71M382 71L382 70L374 63L370 60M199 31L197 31L186 34L177 37L187 37L197 37L206 32L215 28L224 28L233 27L242 31L251 32L240 36L230 36L218 38L227 38L238 40L227 45L219 44M219 44L220 44L210 47L201 52L193 57L186 66L176 70L168 76L168 87L159 81L148 83L140 88L130 89L121 95L117 102M117 102L115 105L111 114L117 122L127 118L132 110L142 106L137 117L136 116M136 116L136 117L132 125M135 125L135 125L144 122L151 124M151 124L150 124L148 133L147 137M151 141L152 142L161 139L169 141M169 141L171 141L176 133L187 129L192 128M192 128L192 129L201 128L211 130L223 129L232 136L235 136M267 151L268 151L274 160L279 171L293 173L306 179L318 183L325 189L331 199L322 212L316 219L314 229L310 239L305 248L300 256L291 257L280 262L276 271L268 285L261 294L259 296M259 296L257 298L246 298L242 296M242 296L242 299L248 306L240 315L231 316L224 323L224 333L219 341L224 350L218 358L220 365M220 365L218 365L209 368L202 360L200 351L199 338L198 329L198 320L198 305L199 293L198 284L199 275L199 259L199 250L197 238M197 238L193 236L178 228L171 217L163 204L155 197L158 186M158 186L159 183L157 174L163 167M163 167L162 166L169 158L168 148L167 146M167 146L166 145L156 148L149 146M149 146L147 145L140 139L141 138M141 138L140 137L136 133M121 132L119 129L109 132L98 131L89 127L90 117L86 108L83 117L82 107L84 103M84 103L85 102L90 92L95 86M158 98L161 98L171 98L180 101L172 106L164 101L154 102L158 98M449 354L450 354L455 343L456 340M233 462L224 458L215 457L206 458L198 453L191 447L196 439L205 438L211 430L220 429L229 429L237 424L233 415L235 406L243 401L237 409L242 418L245 427L238 433L236 442L246 444L255 444L265 444L271 437L280 436L289 434L299 430L308 431L317 433L325 439L332 445L335 454L326 457L316 462L307 463L299 469L290 471L285 472",
  highlight:
    "M244 282L247 282L255 287L258 294L259 296M255 265L257 264L255 271L249 277L244 282M255 265L256 262L252 256L248 250L243 245L242 243M242 243L243 242L244 235L242 228L234 228L234 221L228 217L218 214L214 208L207 206L198 209M198 209L196 210L188 207L183 201L184 194L189 186L196 184M196 184L198 174L196 166L204 161L208 163M208 163L210 164L218 161L217 153L226 151L232 147M232 147L234 147L234 156L240 161L247 159L248 159M248 159L250 159L256 157M256 157L257 158L264 157L267 151M267 151L268 151L272 159L272 166L279 167L287 170L295 175L306 179L318 183L325 189L330 196L329 205L322 212L316 219L314 229L312 237L309 244L304 252L296 256L288 258L280 262L276 269L274 277L268 285L262 290L259 296",
} as const;

export function lonLatToUnitSphere(lonDeg: number, latDeg: number): [number, number, number] {
  const lon = lonDeg * DEG_TO_RAD;
  const lat = latDeg * DEG_TO_RAD;
  const cosLat = Math.cos(lat);
  return [cosLat * Math.cos(lon), cosLat * Math.sin(lon), Math.sin(lat)];
}

function collectArcIndices(arcsValue: unknown, target: Set<number>): void {
  if (!Array.isArray(arcsValue)) return;
  for (const entry of arcsValue) {
    if (typeof entry === "number" && Number.isInteger(entry)) {
      target.add(entry < 0 ? ~entry : entry);
    } else if (Array.isArray(entry)) {
      collectArcIndices(entry, target);
    }
  }
}

export function createGraticuleArcs3D(stepLon = 20, stepLat = 20): Float32Array[] {
  const arcs: Float32Array[] = [];

  for (let lon = -180; lon < 180; lon += stepLon) {
    const samples = 33;
    const coords = new Float32Array(samples * 3);
    for (let i = 0; i < samples; i++) {
      const lat = -80 + (160 * i) / (samples - 1);
      const [x, y, z] = lonLatToUnitSphere(lon, lat);
      coords[i * 3] = x;
      coords[i * 3 + 1] = y;
      coords[i * 3 + 2] = z;
    }
    arcs.push(coords);
  }

  for (let lat = -60; lat <= 60; lat += stepLat) {
    const samples = 73;
    const coords = new Float32Array(samples * 3);
    for (let i = 0; i < samples; i++) {
      const lon = -180 + (360 * i) / (samples - 1);
      const [x, y, z] = lonLatToUnitSphere(lon, lat);
      coords[i * 3] = x;
      coords[i * 3 + 1] = y;
      coords[i * 3 + 2] = z;
    }
    arcs.push(coords);
  }

  return arcs;
}

export function decodeWorldAtlasTopology(
  topology: WorldAtlasTopology,
  highlightCountryId?: string | null,
): DecodedGlobeGeometry {
  if (!topology || topology.type !== "Topology" || !Array.isArray(topology.arcs)) {
    throw new Error("Invalid TopoJSON topology.");
  }

  const sx = topology.transform?.scale[0] ?? 1;
  const sy = topology.transform?.scale[1] ?? 1;
  const tx = topology.transform?.translate[0] ?? 0;
  const ty = topology.transform?.translate[1] ?? 0;
  const isQuantized = Boolean(topology.transform);

  const decodedArcs: Float32Array[] = topology.arcs.map((rawArc) => {
    let qx = 0;
    let qy = 0;
    const out = new Float32Array(rawArc.length * 3);
    for (let i = 0; i < rawArc.length; i++) {
      const pt = rawArc[i];
      let lonDeg: number;
      let latDeg: number;
      if (isQuantized) {
        qx += pt[0];
        qy += pt[1];
        lonDeg = qx * sx + tx;
        latDeg = qy * sy + ty;
      } else {
        lonDeg = pt[0];
        latDeg = pt[1];
      }
      const lon = lonDeg * DEG_TO_RAD;
      const lat = latDeg * DEG_TO_RAD;
      const cosLat = Math.cos(lat);
      out[i * 3] = cosLat * Math.cos(lon);
      out[i * 3 + 1] = cosLat * Math.sin(lon);
      out[i * 3 + 2] = Math.sin(lat);
    }
    return out;
  });

  const countriesObj = topology.objects?.countries;
  const geometries = countriesObj?.geometries ?? [];

  let countryArcs: Float32Array[];
  if (geometries.length > 0) {
    const usedIndices = new Set<number>();
    for (const geom of geometries) {
      collectArcIndices(geom.arcs, usedIndices);
    }
    countryArcs = Array.from(usedIndices)
      .filter((idx) => idx >= 0 && idx < decodedArcs.length)
      .map((idx) => decodedArcs[idx]);
  } else {
    countryArcs = decodedArcs;
  }

  const highlightArcs: Float32Array[] = [];
  if (highlightCountryId) {
    const targetId = String(highlightCountryId);
    const highlightIndices = new Set<number>();
    for (const geom of geometries) {
      if (geom.id !== undefined && String(geom.id) === targetId) {
        collectArcIndices(geom.arcs, highlightIndices);
      }
    }
    for (const idx of highlightIndices) {
      if (idx >= 0 && idx < decodedArcs.length) {
        highlightArcs.push(decodedArcs[idx]);
      }
    }
  }

  return {
    countryArcs,
    highlightArcs,
    graticuleArcs: createGraticuleArcs3D(),
  };
}

export function getGlobeSphereMetrics(viewportSize = DEFAULT_GLOBE_VIEWBOX, scale = 1) {
  const cx = viewportSize / 2;
  const cy = viewportSize / 2;
  const radius = (viewportSize / 2) * scale * DEFAULT_GLOBE_SCALE_FACTOR;
  return { cx, cy, radius };
}

export function projectOrthographicPoint(
  lonDeg: number,
  latDeg: number,
  rotation: GlobeRotation,
  viewportSize = DEFAULT_GLOBE_VIEWBOX,
  scale = 1,
): { x: number; y: number; visible: boolean; depth: number } {
  const [X, Y, Z] = lonLatToUnitSphere(lonDeg, latDeg);
  const dLon = rotation[0] * DEG_TO_RAD;
  const dLat = rotation[1] * DEG_TO_RAD;
  const cLon = Math.cos(dLon);
  const sLon = Math.sin(dLon);
  const cLat = Math.cos(dLat);
  const sLat = Math.sin(dLat);

  const x0 = X * cLon - Y * sLon;
  const y0 = Y * cLon + X * sLon;
  const x1 = x0 * cLat - Z * sLat;
  const y1 = y0;
  const z1 = Z * cLat + x0 * sLat;

  const { cx, cy, radius } = getGlobeSphereMetrics(viewportSize, scale);
  return {
    x: cx + radius * y1,
    y: cy - radius * z1,
    visible: x1 >= 0,
    depth: x1,
  };
}

function formatCoord(value: number): number {
  return Math.round(value * 10) / 10;
}

/**
 * Projects 3D unit-sphere arcs onto an orthographic SVG path with exact horizon
 * clipping along the hemisphere limb (depth = 0).
 */
export function projectArcsToSvgPath(
  arcs: readonly Float32Array[],
  rotation: GlobeRotation,
  viewportSize = DEFAULT_GLOBE_VIEWBOX,
  scale = 1,
): string {
  if (arcs.length === 0) return "";

  const { cx, cy, radius } = getGlobeSphereMetrics(viewportSize, scale);
  const dLon = rotation[0] * DEG_TO_RAD;
  const dLat = rotation[1] * DEG_TO_RAD;
  const cLon = Math.cos(dLon);
  const sLon = Math.sin(dLon);
  const cLat = Math.cos(dLat);
  const sLat = Math.sin(dLat);

  const commands: string[] = [];

  for (let a = 0; a < arcs.length; a++) {
    const pts = arcs[a];
    const len = pts.length;
    if (len < 6) continue;

    let penDown = false;
    let px = 0;
    let py = 0;
    let pz = 0;

    for (let i = 0; i < len; i += 3) {
      const X = pts[i];
      const Y = pts[i + 1];
      const Z = pts[i + 2];

      const x0 = X * cLon - Y * sLon;
      const y0 = Y * cLon + X * sLon;
      const x1 = x0 * cLat - Z * sLat;
      const y1 = y0;
      const z1 = Z * cLat + x0 * sLat;

      if (i > 0) {
        if (px >= 0 && x1 >= 0) {
          const sx1 = formatCoord(cx + radius * y1);
          const sy1 = formatCoord(cy - radius * z1);
          if (!penDown) {
            const sx0 = formatCoord(cx + radius * py);
            const sy0 = formatCoord(cy - radius * pz);
            commands.push(`M${sx0} ${sy0}L${sx1} ${sy1}`);
            penDown = true;
          } else {
            commands.push(`L${sx1} ${sy1}`);
          }
        } else if (px >= 0 && x1 < 0) {
          const t = px / (px - x1);
          let hy = py + t * (y1 - py);
          let hz = pz + t * (z1 - pz);
          const norm = Math.hypot(hy, hz) || 1;
          hy /= norm;
          hz /= norm;
          const hx = formatCoord(cx + radius * hy);
          const hzy = formatCoord(cy - radius * hz);
          if (!penDown) {
            const sx0 = formatCoord(cx + radius * py);
            const sy0 = formatCoord(cy - radius * pz);
            commands.push(`M${sx0} ${sy0}L${hx} ${hzy}`);
          } else {
            commands.push(`L${hx} ${hzy}`);
          }
          penDown = false;
        } else if (px < 0 && x1 >= 0) {
          const t = px / (px - x1);
          let hy = py + t * (y1 - py);
          let hz = pz + t * (z1 - pz);
          const norm = Math.hypot(hy, hz) || 1;
          hy /= norm;
          hz /= norm;
          const hx = formatCoord(cx + radius * hy);
          const hzy = formatCoord(cy - radius * hz);
          const sx1 = formatCoord(cx + radius * y1);
          const sy1 = formatCoord(cy - radius * z1);
          commands.push(`M${hx} ${hzy}L${sx1} ${sy1}`);
          penDown = true;
        }
      }

      px = x1;
      py = y1;
      pz = z1;
    }
  }

  return commands.join("");
}

export function normalizeLongitude(lonDeg: number): number {
  const wrapped = ((lonDeg + 180) % 360 + 360) % 360 - 180;
  return wrapped === -180 ? 180 : wrapped;
}

export function stepGlobeRotation(
  current: GlobeRotation,
  deltaMs: number,
  degreesPerSecond: number,
): GlobeRotation {
  if (!Number.isFinite(deltaMs) || deltaMs <= 0 || !Number.isFinite(degreesPerSecond)) {
    return current;
  }
  const clampedDeltaSeconds = Math.min(deltaMs, MAX_FRAME_DELTA_MS) / 1000;
  const nextLon = normalizeLongitude(current[0] + degreesPerSecond * clampedDeltaSeconds);
  return [nextLon, current[1]];
}

export function applyPointerDragRotation(
  current: GlobeRotation,
  dxPx: number,
  dyPx: number,
  sensitivity = 0.32,
): GlobeRotation {
  const nextLon = normalizeLongitude(current[0] + dxPx * sensitivity);
  const nextLat = Math.max(-72, Math.min(72, current[1] - dyPx * sensitivity));
  return [nextLon, nextLat];
}
