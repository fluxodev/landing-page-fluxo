import assert from "node:assert/strict";
import { test } from "node:test";
import {
  computeGlassFoldBufferSize,
  extractCssVarName,
  FLUXO_GLASS_FOLD_DEFAULTS,
  parseShaderColor,
  stepShaderTime,
} from "../../components/motion/glass-fold-config";
import {
  conversationWhatsApp,
  footerSocialChannels,
  getFooterLegalLinks,
  getFooterNavigation,
  getFooterSocialChannels,
  homeFooter,
  whatsappUrl,
  type FooterSocialChannel,
} from "../../content/home-sections";
import { signature } from "../../content/site";

test("GlassFold defaults match official FLUXO Mineral Flow palette and parse colours safely", () => {
  assert.equal(FLUXO_GLASS_FOLD_DEFAULTS.color1, "#174F58"); // Deep Mineral
  assert.equal(FLUXO_GLASS_FOLD_DEFAULTS.color2, "#0B141B"); // Obsidian
  assert.equal(FLUXO_GLASS_FOLD_DEFAULTS.color3, "#66E2C5"); // Flow Mint

  const deep = parseShaderColor("#174F58");
  assert.deepEqual(
    deep.map((c) => Math.round(c * 255)),
    [23, 79, 88],
  );

  const mintRgb = parseShaderColor("rgb(102 226 197)");
  assert.deepEqual(
    mintRgb.map((c) => Math.round(c * 255)),
    [102, 226, 197],
  );

  const shortHex = parseShaderColor("#0f8");
  assert.deepEqual(
    shortHex.map((c) => Math.round(c * 255)),
    [0, 255, 136],
  );

  const fallback = parseShaderColor("not-a-color", [0.1, 0.2, 0.3]);
  assert.deepEqual(fallback, [0.1, 0.2, 0.3]);

  assert.equal(extractCssVarName("var(--fluxo-deep)"), "--fluxo-deep");
  assert.equal(extractCssVarName("var(--fluxo-mint, #66E2C5)"), "--fluxo-mint");
  assert.equal(extractCssVarName("#174F58"), null);
});

test("computeGlassFoldBufferSize enforces adaptive DPR and pixel caps across tiers", () => {
  const desktop = computeGlassFoldBufferSize({
    cssWidth: 1440,
    cssHeight: 760,
    devicePixelRatio: 2,
    hardwareConcurrency: 8,
    deviceMemory: 8,
  });
  assert.equal(desktop.tier, "desktop");
  assert.ok(desktop.effectiveDpr <= 1.5);
  assert.ok(desktop.width * desktop.height <= 1_860_000);

  const ultraWide = computeGlassFoldBufferSize({
    cssWidth: 2560,
    cssHeight: 900,
    devicePixelRatio: 2,
    hardwareConcurrency: 12,
    deviceMemory: 16,
  });
  assert.ok(ultraWide.width * ultraWide.height <= 1_860_000, "Ultra-wide must cap total pixels");
  assert.ok(
    Math.abs(ultraWide.width / ultraWide.height - 2560 / 900) < 0.02,
    "Aspect ratio must be preserved",
  );

  const tablet = computeGlassFoldBufferSize({
    cssWidth: 768,
    cssHeight: 740,
    devicePixelRatio: 2,
    hardwareConcurrency: 8,
    deviceMemory: 8,
  });
  assert.equal(tablet.tier, "tablet");
  assert.ok(tablet.effectiveDpr <= 1.35);

  const mobile = computeGlassFoldBufferSize({
    cssWidth: 390,
    cssHeight: 780,
    devicePixelRatio: 3,
    hardwareConcurrency: 8,
    deviceMemory: 8,
  });
  assert.equal(mobile.tier, "mobile");
  assert.ok(mobile.effectiveDpr <= 1.25);
  assert.ok(mobile.width * mobile.height <= 725_000);

  const lowEnd = computeGlassFoldBufferSize({
    cssWidth: 1280,
    cssHeight: 760,
    devicePixelRatio: 2,
    hardwareConcurrency: 4,
    deviceMemory: 4,
  });
  assert.equal(lowEnd.tier, "low");
  assert.ok(lowEnd.effectiveDpr <= 1.0);
});

test("stepShaderTime resumes without temporal jumps after offscreen or hidden-tab pauses", () => {
  // First resumed frame (lastMs = null) keeps exact elapsed phase
  const resumed = stepShaderTime(4.2, null, 50_000, 0.3);
  assert.equal(resumed.elapsed, 4.2);
  assert.equal(resumed.lastMs, 50_000);

  // Normal 16.67ms frame advances smoothly
  const next = stepShaderTime(resumed.elapsed, resumed.lastMs, 50_016.67, 0.3);
  assert.ok(Math.abs(next.elapsed - (4.2 + 0.01667 * 0.3)) < 1e-5);

  // Long stall clamps frame delta to <= 65ms so pattern never teleports
  const stalled = stepShaderTime(4.2, 1_000, 15_000, 0.3);
  assert.ok(stalled.elapsed - 4.2 <= 0.065 * 0.3 + 1e-6);
});

test("homeFooter derives headline from institutional signature and contains no em-dashes", () => {
  assert.equal(`${homeFooter.headlineLead} ${homeFooter.headlineAccent}`, signature.text);
  assert.equal(homeFooter.headlineLead, "Ideias em movimento.");
  assert.equal(homeFooter.headlineAccent, "Negócios em evolução.");
  assert.equal(
    homeFooter.subtitle,
    "Software e presença digital com base em Campinas e atendimento a empresas de todo o Brasil.",
  );
  assert.doesNotMatch(JSON.stringify(homeFooter), /[—–]/, "homeFooter must not contain em-dashes");
});

test("footer navigation and legal links avoid broken anchors in both preview and published", () => {
  const previewHome = getFooterNavigation({ stage: "preview", variant: "home" });
  assert.deepEqual(
    previewHome.map((l) => l.href),
    ["/#inicio", "/servicos", "/cases", "/#solucoes", "/#processo", "/#faq", "/#contato"],
  );

  const publishedHome = getFooterNavigation({ stage: "published", variant: "home" });
  assert.deepEqual(
    publishedHome.map((l) => l.href),
    ["/#inicio", "/servicos", "/cases", "/#solucoes", "/#processo", "/#faq", "/#contato"],
  );

  const defaultRoute = getFooterNavigation({ stage: "published", variant: "default" });
  assert.deepEqual(
    defaultRoute.map((l) => l.href),
    ["/", "/servicos", "/cases", "/#contato"],
  );

  for (const link of [...previewHome, ...publishedHome, ...defaultRoute, ...getFooterLegalLinks()]) {
    assert.notEqual(link.href, "#");
    assert.ok(link.href.startsWith("/"));
  }

  // Privacy route is planned (not yet published), so legal links must not expose a 404 link
  assert.ok(!getFooterLegalLinks().some((l) => l.href === "/privacidade"));
});

test("footer social channels show the confirmed Instagram profile in preview and published", () => {
  assert.deepEqual(
    footerSocialChannels.map((c) => c.id),
    ["instagram", "email"],
  );

  // Both stages show the owner-confirmed Instagram profile.
  const previewActive = getFooterSocialChannels("preview");
  assert.equal(previewActive.length, 1);
  assert.equal(previewActive[0].id, "instagram");
  assert.equal(previewActive[0].href, "https://www.instagram.com/sejafluxo/");
  assert.doesNotMatch(JSON.stringify(previewActive), /noreply/i);

  const publishedActive = getFooterSocialChannels("published");
  assert.deepEqual(publishedActive.map((channel) => channel.id), ["instagram"]);

  // Primary CTA continues to use centralized WhatsApp configuration
  assert.equal(
    whatsappUrl(conversationWhatsApp),
    "https://wa.me/5519920036598?text=Ol%C3%A1!%20Quero%20conversar%20com%20um%20especialista%20da%20FLUXO.",
  );

  // Data-driven readiness check when Instagram and commercial email are confirmed
  const confirmedFixture: FooterSocialChannel[] = [
    {
      id: "instagram",
      status: "approved",
      label: "Instagram",
      accessibleLabel: "Instagram da FLUXO",
      href: "https://www.instagram.com/exemplo",
      external: true,
    },
    {
      id: "email",
      status: "approved",
      label: "E-mail",
      accessibleLabel: "Enviar um e-mail para a FLUXO",
      href: "mailto:contato@exemplo.invalid",
    },
  ];
  assert.deepEqual(
    getFooterSocialChannels("published", confirmedFixture).map((c) => c.id),
    ["instagram", "email"],
  );
});
