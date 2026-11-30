import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { logoFragments, getLogoFragment, pathBounds, logoViewBox } from "../../components/brand/logo-fragments";
import { conversationCtaPhotos } from "../../components/sections/conversation-cta-media";
import { fragments as systemaFaces } from "../../components/motion/systema-assembly";
import { homeSectionCopy } from "../../content/home-sections";

test("pathBounds handles lines, implicit lineto, H/V and quadratic curves", () => {
  assert.deepEqual(pathBounds("M10 20H50V60L10 60Z"), { minX: 10, minY: 20, width: 40, height: 40 });
  assert.deepEqual(pathBounds("M0 0 10 0 10 10Z"), { minX: 0, minY: 0, width: 10, height: 10 });
  const curve = pathBounds("M0 0Q5 -10 10 0");
  assert.ok(curve.minY < -4.9 && curve.minY > -5.1 && curve.height > 4.9 && curve.height < 5.1);
});
test("exactly four fragments cover every Systema face and stay inside the 428 × 300 art space", () => {
  assert.equal(logoFragments.length, 4);
  assert.deepEqual(logoFragments.map(item => item.id).sort(), ["arm", "crossbar", "fold", "wing"]);
  const usedFaces = new Set(["fold", "upper-arm", "spine", "ramp", "crossbar"]);
  assert.deepEqual(new Set(systemaFaces.map(face => face.id)), usedFaces);
  for (const { bounds } of logoFragments) {
    assert.ok(bounds.minX >= 0 && bounds.minY >= 0 && bounds.width > 0 && bounds.height > 0);
    assert.ok(bounds.minX + bounds.width <= logoViewBox.width && bounds.minY + bounds.height <= logoViewBox.height);
  }
  assert.throws(() => getLogoFragment("missing" as never));
});
test("fragment paths are the Systema face paths, not redrawn copies", () => {
  const find = (id: string) => systemaFaces.find(face => face.id === id)!.path;
  assert.equal(getLogoFragment("fold").path, find("fold"));
  assert.equal(getLogoFragment("arm").path, find("upper-arm"));
  assert.equal(getLogoFragment("crossbar").path, find("crossbar"));
  assert.equal(getLogoFragment("wing").path, `${find("spine")} ${find("ramp")}`);
});
test("each fragment receives one distinct, existing and optimised photo", () => {
  assert.deepEqual(conversationCtaPhotos.map(photo => photo.fragment).sort(), ["arm", "crossbar", "fold", "wing"]);
  assert.equal(new Set(conversationCtaPhotos.map(photo => photo.src)).size, 4);
  for (const photo of conversationCtaPhotos) {
    const file = new URL(`../../public${photo.src}`, import.meta.url);
    assert.ok(existsSync(file), `${photo.src} must exist`);
    assert.ok(statSync(file).size < 150 * 1024, `${photo.src} must stay below 150 KiB`);
    assert.match(photo.objectPosition, /^\d+% \d+%$/);
  }
});
test("mandatory CTA copy is preserved verbatim", () => {
  assert.equal(homeSectionCopy.contact.title, "Uma conversa de 30 minutos pode destravar a operação do seu negócio.");
  assert.equal(homeSectionCopy.contact.text, "Vamos entender o que limita sua operação hoje e explorar o próximo passo, juntos.");
  assert.equal(homeSectionCopy.contact.cta, "Converse com um especialista");
});
test("WhatsApp CTA targets (19) 92003-6598 with an encoded prefilled message", async () => {
  const { conversationWhatsApp, whatsappUrl } = await import("../../content/home-sections");
  assert.equal(conversationWhatsApp.phone, "5519920036598");
  const url = new URL(whatsappUrl(conversationWhatsApp));
  assert.equal(url.origin + url.pathname, "https://wa.me/5519920036598");
  assert.equal(url.searchParams.get("text"), "Olá! Quero conversar com um especialista da FLUXO.");
  assert.equal(whatsappUrl({ phone: "5519920036598" }), "https://wa.me/5519920036598");
});
