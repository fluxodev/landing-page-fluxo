import { test } from "node:test";
import assert from "node:assert/strict";
import { classifySurfaceColor } from "../../components/layout/header-surface";

test("official FLUXO palette backgrounds classify accurately for adaptive header brand", () => {
  // Obsidian (#0B141B) and Deep Mineral (#174F58) -> dark surface (white FLUXO wordmark)
  assert.equal(classifySurfaceColor("rgb(11, 20, 27)"), "dark");
  assert.equal(classifySurfaceColor("rgb(23, 79, 88)"), "dark");
  assert.equal(classifySurfaceColor("rgb(11 20 27 / 0.85)"), "dark");

  // Mineral White (#F1F5F2) and Paper (#FFFFFF) -> light surface (dark FLUXO wordmark)
  assert.equal(classifySurfaceColor("rgb(241, 245, 242)"), "light");
  assert.equal(classifySurfaceColor("rgb(255, 255, 255)"), "light");
  assert.equal(classifySurfaceColor("oklch(0.985 0 0)"), "light");
  assert.equal(classifySurfaceColor("color(srgb 0.945 0.96 0.949)"), "light");
});

test("transparent and low-alpha layers defer to underlying section surface", () => {
  assert.equal(classifySurfaceColor("transparent"), null);
  assert.equal(classifySurfaceColor("rgba(0, 0, 0, 0)"), null);
  assert.equal(classifySurfaceColor("rgb(255 255 255 / 0.2)"), null);
  assert.equal(classifySurfaceColor("oklch(0.98 0 0 / 0.1)"), null);
});
