import { assembly, fragments as systemaFaces } from "../motion/systema-assembly";

/** Geometry of the FLUXO symbol grouped into four photo-sized pieces.
 *  Paths are not redrawn: they are read from the Systema faces measured on official raster 01
 *  (428 × 300), so masks, outline and Hero art share one coordinate space. An artistic SVG
 *  reconstruction, never the institutional vector master.
 */
export type LogoFragmentId = "wing" | "fold" | "arm" | "crossbar";
export interface Bounds { minX: number; minY: number; width: number; height: number }
export interface LogoFragment { id: LogoFragmentId; path: string; bounds: Bounds }

const QUADRATIC_STEPS = 32;

/** Bounds of an absolute path made of M/L/H/V/Q/Z commands (the subset used by Systema faces). */
export function pathBounds(path: string): Bounds {
  const tokens = path.match(/[MLHVQZ]|-?\d*\.?\d+/g) ?? [];
  const xs: number[] = []; const ys: number[] = [];
  let command = "M", cursor = { x: 0, y: 0 }, start = { x: 0, y: 0 };
  const point = (x: number, y: number) => { cursor = { x, y }; xs.push(x); ys.push(y); };
  for (let i = 0; i < tokens.length;) {
    if (/[A-Z]/.test(tokens[i])) command = tokens[i++];
    const n = (offset: number) => Number(tokens[i + offset]);
    if (command === "Z") { cursor = start; continue; }
    if (command === "H") { point(n(0), cursor.y); i += 1; continue; }
    if (command === "V") { point(cursor.x, n(0)); i += 1; continue; }
    if (command === "Q") {
      const from = cursor, c = { x: n(0), y: n(1) }, to = { x: n(2), y: n(3) };
      for (let s = 1; s <= QUADRATIC_STEPS; s++) {
        const t = s / QUADRATIC_STEPS, u = 1 - t;
        xs.push(u * u * from.x + 2 * u * t * c.x + t * t * to.x);
        ys.push(u * u * from.y + 2 * u * t * c.y + t * t * to.y);
      }
      cursor = to; i += 4; continue;
    }
    point(n(0), n(1)); i += 2;
    if (command === "M") { start = cursor; command = "L"; }
  }
  const minX = Math.min(...xs), minY = Math.min(...ys);
  return { minX, minY, width: Math.max(...xs) - minX, height: Math.max(...ys) - minY };
}

const face = (id: string) => {
  const found = systemaFaces.find(item => item.id === id);
  if (!found) throw new Error(`Unknown Systema face: ${id}`);
  return found.path;
};
const fragment = (id: LogoFragmentId, path: string): LogoFragment => ({ id, path, bounds: pathBounds(path) });

/** The dark spine and its adjacent ramp read as one wing of the symbol. */
export const logoFragments: readonly LogoFragment[] = [
  fragment("fold", face("fold")),
  fragment("arm", face("upper-arm")),
  fragment("wing", `${face("spine")} ${face("ramp")}`),
  fragment("crossbar", face("crossbar")),
];
export const logoViewBox = { width: assembly.width, height: assembly.height } as const;

/** Tight bounding box of the complete FLUXO Systema symbol across all official faces. */
export const logoSymbolBounds: Bounds = (() => {
  const minX = Math.min(...logoFragments.map(item => item.bounds.minX));
  const minY = Math.min(...logoFragments.map(item => item.bounds.minY));
  const maxX = Math.max(...logoFragments.map(item => item.bounds.minX + item.bounds.width));
  const maxY = Math.max(...logoFragments.map(item => item.bounds.minY + item.bounds.height));
  return { minX, minY, width: maxX - minX, height: maxY - minY };
})();

export const getLogoFragment = (id: LogoFragmentId) => {
  const found = logoFragments.find(item => item.id === id);
  if (!found) throw new Error(`Unknown logo fragment: ${id}`);
  return found;
};
