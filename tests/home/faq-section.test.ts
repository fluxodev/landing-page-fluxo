import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getHomeFaq, homeFaqIds, homeSectionCopy } from "../../content/home-sections";
import { toQuestionAnswers } from "../../content/selectors";
import { buildFaqPageSchema } from "../../lib/seo/json-ld";
import { logoFragments, logoSymbolBounds, logoViewBox } from "../../components/brand/logo-fragments";
import { FAQ_FALLBACK_PORTRAIT_PATH, FAQ_PORTRAIT_PATH, resolveFaqPortrait } from "../../components/sections/faq-media";

test("homepage FAQ publishes all 9 approved items, ordered, dash-free and ready for lib/seo", () => {
  assert.equal(getHomeFaq("published").length, 9);
  const preview = getHomeFaq("preview");
  assert.equal(preview.length, 9);
  assert.deepEqual(preview.map((item) => item.id), [...homeFaqIds]);
  assert.equal(preview[0].question, "O que a FLUXO faz?");
  assert.equal(preview[1].question, "Vocês desenvolvem agentes de inteligência artificial?");
  assert.equal(preview[2].question, "Vocês desenvolvem sistemas ERP sob medida?");
  assert.equal(preview[3].question, "Vocês desenvolvem aplicativos e plataformas digitais?");
  assert.equal(preview[4].question, "Quanto tempo demora para desenvolver um software?");
  assert.equal(preview[5].question, "Quanto custa desenvolver um software sob medida?");
  assert.equal(preview[6].question, "Já tenho um sistema. A FLUXO pode me ajudar?");
  assert.equal(preview[7].question, "Como funciona o processo de desenvolvimento?");
  assert.equal(preview[8].question, "A FLUXO acompanha o software depois do lançamento?");
  for (const item of preview) {
    assert.doesNotMatch(item.answer, /[—–]/);
  }
  const qa = toQuestionAnswers(preview);
  const schema = buildFaqPageSchema("/", qa);
  assert.equal(schema["@type"], "FAQPage");
});

test("FAQ section title preserves institutional copy without decorative braces", () => {
  assert.equal(homeSectionCopy.faq.title, "Perguntas frequentes.");
  assert.equal(homeSectionCopy.faq.titleLead, "Perguntas");
  assert.equal(homeSectionCopy.faq.titleAccent, "frequentes.");
  assert.doesNotMatch(homeSectionCopy.faq.title, /[{}]/);
});

test("logoSymbolBounds encloses the complete Systema geometry without redrawing paths", () => {
  assert.ok(logoSymbolBounds.minX >= 0 && logoSymbolBounds.minY >= 0);
  assert.ok(logoSymbolBounds.width > 350 && logoSymbolBounds.height > 240);
  assert.ok(logoSymbolBounds.minX + logoSymbolBounds.width <= logoViewBox.width);
  assert.ok(logoSymbolBounds.minY + logoSymbolBounds.height <= logoViewBox.height);
  for (const fragment of logoFragments) {
    assert.ok(fragment.bounds.minX >= logoSymbolBounds.minX - 1e-9);
    assert.ok(fragment.bounds.minY >= logoSymbolBounds.minY - 1e-9);
    assert.ok(
      fragment.bounds.minX + fragment.bounds.width <= logoSymbolBounds.minX + logoSymbolBounds.width + 1e-9,
    );
    assert.ok(
      fragment.bounds.minY + fragment.bounds.height <= logoSymbolBounds.minY + logoSymbolBounds.height + 1e-9,
    );
  }
});

test("resolveFaqPortrait reserves public/images/faq/faq-portrait.webp and falls back safely", () => {
  const current = resolveFaqPortrait();
  const currentFile = new URL(`../../public${current.src}`, import.meta.url);
  assert.ok(existsSync(currentFile), `${current.src} must exist on disk`);
  assert.ok(statSync(currentFile).size < 150 * 1024, `${current.src} must stay lightweight`);

  const tempRoot = join(tmpdir(), `fluxo-faq-media-${Date.now()}`);
  try {
    mkdirSync(join(tempRoot, "public", "images", "faq"), { recursive: true });
    assert.equal(resolveFaqPortrait(tempRoot).src, FAQ_FALLBACK_PORTRAIT_PATH);
    assert.equal(resolveFaqPortrait(tempRoot).isFallback, true);

    writeFileSync(join(tempRoot, "public", "images", "faq", "faq-portrait.webp"), "placeholder");
    assert.equal(resolveFaqPortrait(tempRoot).src, FAQ_PORTRAIT_PATH);
    assert.equal(resolveFaqPortrait(tempRoot).isFallback, false);
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test("Accordion, BrandImageMask and FaqSection preserve semantic SSR, ARIA and zero JSON-LD duplication", () => {
  const accordionSource = readFileSync(new URL("../../components/ui/Accordion.tsx", import.meta.url), "utf8");
  const maskSource = readFileSync(new URL("../../components/ui/BrandImageMask.tsx", import.meta.url), "utf8");
  const sectionSource = readFileSync(new URL("../../components/sections/FaqSection.tsx", import.meta.url), "utf8");

  assert.match(accordionSource, /type="button"/);
  assert.match(accordionSource, /aria-expanded=\{isOpen\}/);
  assert.match(accordionSource, /aria-controls=\{panelId\}/);
  assert.match(accordionSource, /Plus/);
  assert.match(accordionSource, /Minus/);
  assert.doesNotMatch(accordionSource, /AnimatePresence/);

  assert.match(maskSource, /useId\(\)/);
  assert.match(maskSource, /logoFragments/);
  assert.match(maskSource, /logoSymbolBounds/);

  assert.doesNotMatch(sectionSource, /"use client"/);
  assert.doesNotMatch(sectionSource, /application\/ld\+json/);
});
