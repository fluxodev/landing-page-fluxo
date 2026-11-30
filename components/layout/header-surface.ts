export type HeaderSurface = "dark" | "light";

/**
 * Classifies a computed CSS color string into "light" or "dark", or returns null
 * when transparent (< 0.45 alpha) so callers can continue inspecting ancestors.
 */
export function classifySurfaceColor(cssColor: string): HeaderSurface | null {
  const value = cssColor.trim().toLowerCase();
  if (!value || value === "transparent") return null;

  const rgbMatch = value.match(/^rgba?\(\s*([\d.]+)(?:\s*,\s*|\s+)([\d.]+)(?:\s*,\s*|\s+)([\d.]+)(?:\s*(?:,|\/)\s*([\d.%]+))?\s*\)$/);
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    const alphaRaw = rgbMatch[4];
    const alpha = alphaRaw === undefined ? 1 : alphaRaw.endsWith("%") ? Number(alphaRaw.slice(0, -1)) / 100 : Number(alphaRaw);
    if (!Number.isFinite(alpha) || alpha < 0.45) return null;
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return luminance > 0.48 ? "light" : "dark";
  }

  const oklchMatch = value.match(/^okl(?:ch|ab)\(\s*([\d.%]+)\s+[\d.]+\s+[\d.]+(?:\s*\/\s*([\d.%]+))?\s*\)$/);
  if (oklchMatch) {
    const lRaw = oklchMatch[1];
    const lightness = lRaw.endsWith("%") ? Number(lRaw.slice(0, -1)) / 100 : Number(lRaw);
    const alphaRaw = oklchMatch[2];
    const alpha = alphaRaw === undefined ? 1 : alphaRaw.endsWith("%") ? Number(alphaRaw.slice(0, -1)) / 100 : Number(alphaRaw);
    if (!Number.isFinite(alpha) || alpha < 0.45) return null;
    return lightness > 0.62 ? "light" : "dark";
  }

  const srgbMatch = value.match(/^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.%]+))?\s*\)$/);
  if (srgbMatch) {
    const r = Number(srgbMatch[1]);
    const g = Number(srgbMatch[2]);
    const b = Number(srgbMatch[3]);
    const alphaRaw = srgbMatch[4];
    const alpha = alphaRaw === undefined ? 1 : alphaRaw.endsWith("%") ? Number(alphaRaw.slice(0, -1)) / 100 : Number(alphaRaw);
    if (!Number.isFinite(alpha) || alpha < 0.45) return null;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.48 ? "light" : "dark";
  }

  return null;
}
