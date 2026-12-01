import { test } from "node:test";
import assert from "node:assert/strict";
import { systemaGenesis } from "../../content/site";
import {
  GENESIS_TIMING,
  MINERAL_FLOW_RGB,
  MINERAL_LIGHT_PALETTE,
  alphaConservedCanvasAlpha,
  buildGenesisBootScript,
  evaluateGenesisEligibility,
  interpolateGenesisSurfaceRgb,
  resolveGenesisTimeline,
  resolveParticleBudget,
} from "../../components/motion/genesis-config";
import {
  applyPoseToPoint,
  createAssemblyLayout,
  fragmentPose,
  fragments,
  poseMatrix,
  systemaMaterials,
} from "../../components/motion/systema-assembly";
import {
  buildSystemaParticleTargets,
  flattenSystemaPath,
  pointInPolygon,
  sampleSystemaMaterial,
} from "../../components/motion/systema-particle-targets";

test("institutional Genesis copy is centralized in content/site.ts without hardcoding", () => {
  assert.equal(systemaGenesis.status, "approved");
  assert.equal(systemaGenesis.message, "Tudo começa com uma ideia.");
});

test("Genesis timeline holds message until system readiness unlocks and NEVER reveals Header before Hero phase", () => {
  assert.ok(GENESIS_TIMING.minMessageHoldMs >= 2000, "phrase must hold comfortably (>= 2s)");

  // 1) While system images/assets are still loading (`dissolveStartedAtMs = null`), stays cleanly on `message` with Header hidden!
  for (const ms of [2500, 3500, 5000, 7200]) {
    const waiting = resolveGenesisTimeline(ms, null);
    assert.equal(waiting.phase, "message");
    assert.equal(waiting.headerVisible, false, `Header must remain hidden at ${ms}ms while waiting on phrase`);
    assert.equal(waiting.backdropOpacity, 1);
  }

  // 2) Once readiness + minMessageHoldMs unlock at e.g. 4800ms, progresses cleanly through post-gate stages:
  const unlockAt = GENESIS_TIMING.gatheringEndMs + GENESIS_TIMING.minMessageHoldMs;
  const snapshots = [
    resolveGenesisTimeline(0, unlockAt),
    resolveGenesisTimeline(1200, unlockAt),
    resolveGenesisTimeline(3200, unlockAt),
    resolveGenesisTimeline(unlockAt + 300, unlockAt),
    resolveGenesisTimeline(unlockAt + 1000, unlockAt),
    resolveGenesisTimeline(unlockAt + 1600, unlockAt),
    resolveGenesisTimeline(unlockAt + 2000, unlockAt),
  ];

  assert.deepEqual(
    snapshots.map((s) => s.phase),
    [
      "dispersing",
      "gatheringText",
      "message",
      "dissolvingText",
      "assemblingFragments",
      "revealingHero",
      "complete",
    ],
  );

  // Header is strictly hidden during dispersing, gatheringText, message, dissolvingText, and early assemblingFragments!
  assert.equal(snapshots[0].headerVisible, false);
  assert.equal(snapshots[1].headerVisible, false);
  assert.equal(snapshots[2].headerVisible, false);
  assert.equal(snapshots[3].headerVisible, false);
  assert.equal(snapshots[4].headerVisible, false);
  // Header becomes visible ONLY during revealingHero / complete!
  assert.equal(snapshots[5].headerVisible, true);
  assert.equal(snapshots[6].headerVisible, true);

  // Invalid timestamps settle safely to complete.
  assert.equal(resolveGenesisTimeline(NaN).phase, "complete");
  assert.equal(resolveGenesisTimeline(Infinity).phase, "complete");
});

test("surface tonal transition migrates smoothly from Mineral White (#F1F5F2) to Obsidian (#0B141B)", () => {
  assert.deepEqual(interpolateGenesisSurfaceRgb(0), MINERAL_FLOW_RGB.white);
  assert.deepEqual(interpolateGenesisSurfaceRgb(1), MINERAL_FLOW_RGB.obsidian);
  const mid = interpolateGenesisSurfaceRgb(0.5);
  assert.ok(mid[1] > mid[0] && mid[2] > mid[0], `expected mineral tint at midpoint, got ${mid.join(",")}`);
  const allowed = new Set(Object.values(MINERAL_FLOW_RGB).map((c) => c.join(",")));
  for (const blob of MINERAL_LIGHT_PALETTE.blobs) {
    assert.ok(allowed.has(blob.rgb.join(",")), `unexpected blob color ${blob.rgb.join(",")}`);
  }
  for (const tint of MINERAL_LIGHT_PALETTE.particleTints) {
    assert.ok(allowed.has(tint.join(",")), `unexpected tint color ${tint.join(",")}`);
  }
});

test("alpha-conserving Canvas-to-SVG handoff preserves translucent and opaque plane luminance", () => {
  for (const faceAlpha of [0.58, 0.75, 0.85, 0.93]) {
    for (const u of [0, 0.2, 0.5, 0.8, 1]) {
      const aCanvas = alphaConservedCanvasAlpha(faceAlpha, u);
      const aSvg = u * faceAlpha;
      const composite = aCanvas + aSvg * (1 - aCanvas);
      assert.ok(
        Math.abs(composite - faceAlpha) < 1e-6,
        `translucent alpha mismatch at alpha=${faceAlpha}, u=${u}: got ${composite}`,
      );
    }
  }
});

test("opening loader eligibility runs on full home load/reload and skips internal SPA navigation, anchors, BFCache, and reduced-motion", () => {
  const base = {
    pathname: "/",
    search: "",
    hash: "",
    scrollY: 0,
    reducedMotion: false,
    canvasSupported: true,
    spaCompleted: false,
    navigationType: "navigate",
    initialEntryPathname: "/",
    isDevelopment: false,
  };

  // Runs on initial load and full reload of `/`
  assert.equal(evaluateGenesisEligibility(base).shouldRun, true);
  assert.equal(evaluateGenesisEligibility({ ...base, navigationType: "reload" }).shouldRun, true);

  // Skips on internal SPA navigation (`/cases` -> `/`), anchor, scroll restore, BFCache, reduced motion, no canvas
  assert.equal(evaluateGenesisEligibility({ ...base, spaCompleted: true }).shouldRun, false);
  assert.equal(evaluateGenesisEligibility({ ...base, spaCompleted: true }).reason, "spa-already-completed");
  assert.equal(evaluateGenesisEligibility({ ...base, hash: "#contato" }).shouldRun, false);
  assert.equal(evaluateGenesisEligibility({ ...base, scrollY: 120 }).shouldRun, false);
  assert.equal(evaluateGenesisEligibility({ ...base, navigationType: "back_forward" }).shouldRun, false);
  assert.equal(evaluateGenesisEligibility({ ...base, initialEntryPathname: "/cases" }).shouldRun, false);
  assert.equal(evaluateGenesisEligibility({ ...base, pathname: "/cases" }).shouldRun, false);
  assert.equal(evaluateGenesisEligibility({ ...base, reducedMotion: true }).shouldRun, false);
  assert.equal(evaluateGenesisEligibility({ ...base, canvasSupported: false }).initialPhase, "unsupported");

  // Dev replay works in development and respects prefers-reduced-motion.
  assert.equal(
    evaluateGenesisEligibility({ ...base, spaCompleted: true, search: "?genesis=1", isDevelopment: true }).shouldRun,
    true,
  );
  assert.equal(
    evaluateGenesisEligibility({
      ...base,
      spaCompleted: true,
      search: "?genesis=1",
      isDevelopment: true,
      reducedMotion: true,
    }).shouldRun,
    false,
  );

  const bootScript = buildGenesisBootScript(true);
  assert.ok(bootScript.includes("adoptedStyleSheets"));
  assert.ok(bootScript.includes("11500"));
});

test("SystemaParticleTargets shares single source of truth with Hero separated poses (progress = 0)", () => {
  for (const [w, h] of [
    [320, 740],
    [390, 844],
    [768, 1024],
    [1280, 800],
    [1440, 900],
    [1920, 1080],
  ] as const) {
    const budget = resolveParticleBudget(w);
    const layout = createAssemblyLayout(w, h, 145, h * 0.6, w <= 600 ? 84 : 114);
    const targetSet = buildSystemaParticleTargets({
      layout,
      stageOffsetX: 0,
      stageOffsetY: 0,
      progress: 0,
      targetCount: budget.targetCount,
    });

    assert.equal(targetSet.progress, 0);
    assert.equal(targetSet.planes.length, 5);
    assert.ok(targetSet.cells.length > 200);

    for (let idx = 0; idx < fragments.length; idx++) {
      const face = fragments[idx];
      const faceCells = targetSet.cells.filter((c) => c.fragmentIndex === idx);
      assert.ok(faceCells.length > 0, `${face.id} must have subdivided microfragments at ${w}x${h}`);

      const separatedPose = fragmentPose(face, 0, layout);
      const unitedPose = fragmentPose(face, 1, layout);
      assert.notDeepEqual(separatedPose, unitedPose);

      const sampleCell = faceCells[0];
      const expected = applyPoseToPoint(sampleCell.artX, sampleCell.artY, separatedPose, face.pivot);
      assert.ok(Math.abs(sampleCell.x - expected.x) < 1e-9);
      assert.ok(Math.abs(sampleCell.y - expected.y) < 1e-9);

      const poly = flattenSystemaPath(face.path);
      assert.ok(pointInPolygon(sampleCell.artX, sampleCell.artY, poly));

      const mat = sampleSystemaMaterial(systemaMaterials[face.material], sampleCell.artX, sampleCell.artY);
      assert.ok(mat.rgb.every((ch) => ch >= 0 && ch <= 255));
      assert.ok(mat.alpha > 0 && mat.alpha <= 1);

      const m = poseMatrix(separatedPose, face.pivot);
      assert.ok(Math.abs(m.m11 * face.pivot.x + m.m21 * face.pivot.y + m.dx - separatedPose.x) < 1e-9);
      assert.ok(Math.abs(m.m12 * face.pivot.x + m.m22 * face.pivot.y + m.dy - separatedPose.y) < 1e-9);
    }
  }
});
