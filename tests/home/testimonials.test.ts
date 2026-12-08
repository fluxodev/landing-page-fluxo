import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { getLocalizedTestimonials, getTestimonialCopy } from "../../content/localized";
import {
  testimonials,
  getTestimonials,
  isPublishedTestimonial,
  type TestimonialItem,
} from "../../content/testimonials";
import { logoFragments } from "../../components/brand/logo-fragments";
import {
  resolveTestimonialPose,
  TESTIMONIAL_AUTOPLAY_SECONDS,
  testimonialPoseAt,
  wrapTestimonialIndex,
} from "../../components/home/testimonial-carousel-state";

test("preview preserves 3 structured testimonials and Matheus's original 1000x1500 portrait", () => {
  const previewItems = getTestimonials("preview");
  assert.equal(previewItems.length, 3);

  const matheus = previewItems[0];
  assert.equal(matheus.author, "Matheus Pereira da Silva");
  assert.ok(matheus.photo, "Matheus testimonial must include a photo");
  assert.equal(matheus.photo.src, "/home/testimonial/matheus-silva.png");
  assert.equal(matheus.photo.width, 1000);
  assert.equal(matheus.photo.height, 1500);

  const assetFile = new URL(`../../public${matheus.photo.src}`, import.meta.url);
  assert.ok(existsSync(assetFile), "Matheus portrait file must exist in public/home/testimonial");

  const validFragments = new Set(logoFragments.map((item) => item.id));
  for (const item of testimonials) {
    if (item.fragment) {
      assert.ok(validFragments.has(item.fragment), `Invalid fragment id: ${item.fragment}`);
    }
    if (item.photo) {
      assert.equal(item.photo.width / item.photo.height, 1000 / 1500);
    }
  }
});

test("only the two founder-approved testimonials publish, with the partner kept anonymous", () => {
  const published = getTestimonials("published");
  assert.deepEqual(published.map(item => item.id), ["matheus-silva", "amigo-parceiro-placeholder"]);
  assert.equal(published[0].role, "Fundador da FLUXO");
  assert.equal(published[0].photo?.alt, "Matheus Pereira da Silva, fundador da FLUXO");
  assert.equal(published[1].author, "Parceiro convidado");
  assert.equal(published[1].role, "Empresa no ramo imobiliário");
  assert.equal(published[1].photo, undefined);
  for (const item of published) {
    assert.equal(item.isPlaceholder, false);
    assert.equal(item.status, "approved");
    assert.equal(item.authorization.state, "authorized");
    if (item.authorization.state === "authorized") assert.match(item.authorization.evidence, /fundador.*07\/12\/2026/);
  }
  assert.equal(testimonials[2].isPlaceholder, true);
  assert.equal(testimonials[2].status, "proposed");
  assert.equal(testimonials[2].authorization.state, "pending");
});

test("placeholder, proposed, pending and undocumented testimonials never leak into published stage", () => {

  const approvedReal: TestimonialItem = {
    id: "real-client",
    status: "approved",
    isPlaceholder: false,
    quote: "Parceria consistente e acompanhamento real na evolução do sistema.",
    author: "Cliente Validado",
    role: "Diretoria · Empresa Parceira",
    photo: {
      src: "/home/testimonial/matheus-silva.png",
      alt: "Cliente Validado",
      width: 1000,
      height: 1500,
    },
    fragment: "arm",
    authorization: { state: "authorized", evidence: "Autorização formal arquivada" },
  };

  assert.equal(isPublishedTestimonial(approvedReal), true);
  assert.deepEqual(getTestimonials("published", [approvedReal]).map((i) => i.id), ["real-client"]);
  assert.deepEqual(
    getTestimonials("published", [{ ...approvedReal, isPlaceholder: true }]),
    [],
  );
  assert.deepEqual(
    getTestimonials("published", [{ ...approvedReal, authorization: { state: "pending" } }]),
    [],
  );
  assert.deepEqual(getTestimonials("published", [{ ...approvedReal, status: "proposed" }]), []);
  assert.deepEqual(getTestimonials("published", [{ ...approvedReal, authorization: {state: "authorized", evidence: " "} }]), []);
  assert.deepEqual(
    getTestimonials("preview", [{ ...approvedReal, authorization: { state: "denied" } }]),
    [],
  );
});

test("PT/EN share approved identities, photos and publication gates with translated copy and controls", () => {
  const pt = getLocalizedTestimonials("pt-BR");
  const en = getLocalizedTestimonials("en");
  assert.deepEqual(en.map(item => item.id), pt.map(item => item.id));
  assert.equal(en.length, 2);
  assert.equal(en[0].author, "Matheus Pereira da Silva");
  assert.equal(en[0].role, "Founder of FLUXO");
  assert.equal(en[0].photo?.src, pt[0].photo?.src);
  assert.equal(en[0].photo?.alt, "Matheus Pereira da Silva, founder of FLUXO");
  assert.equal(en[1].author, "Guest partner");
  assert.equal(en[1].role, "Real estate company");
  assert.deepEqual(en.map(item => item.authorization), pt.map(item => item.authorization));
  assert.deepEqual(en.map(item => [item.fragment, item.glowTone]), pt.map(item => [item.fragment, item.glowTone]));
  for (let index = 0; index < pt.length; index++) assert.notEqual(en[index].quote, pt[index].quote);
  assert.match(en[0].quote, /same side of the table/);
  assert.match(en[1].quote, /technical delivery/);
  assert.doesNotMatch(JSON.stringify(en), /Luiza|Alfa Tabelas|Cliente parceiro/);
  assert.equal(getTestimonialCopy("pt-BR").controls.next, "Próximo depoimento");
  assert.equal(getTestimonialCopy("en").controls.next, "Next testimonial");
  assert.equal(getTestimonialCopy("en").controls.carouselRole, "carousel");
  assert.equal(getTestimonialCopy("en").controls.current, "Testimonial");
  assert.equal(getTestimonialCopy("en").controls.of, "of");
});

test("carousel pose resolver scales cleanly from 1 to N testimonials", () => {
  assert.equal(resolveTestimonialPose(0, 0, 1), "static");

  assert.deepEqual(
    [0, 1].map((i) => resolveTestimonialPose(i, 0, 2)),
    ["active", "next"],
  );

  // 3 items: active center + left prev + right next
  assert.deepEqual(
    [0, 1, 2].map((i) => resolveTestimonialPose(i, 0, 3)),
    ["active", "next", "prev"],
  );
  assert.deepEqual(
    [0, 1, 2].map((i) => resolveTestimonialPose(i, 1, 3)),
    ["prev", "active", "next"],
  );

  // 5 items: future scalability keeps active + 2 wings + 2 hidden in depth
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((i) => resolveTestimonialPose(i, 2, 5)),
    ["hidden", "prev", "active", "next", "hidden"],
  );

  assert.equal(wrapTestimonialIndex(-1, 3), 2);
  assert.equal(wrapTestimonialIndex(3, 3), 0);
  assert.equal(TESTIMONIAL_AUTOPLAY_SECONDS, 15);

  // WarpCarousel horizontal stage geometry: flat center + symmetric lateral wings
  assert.deepEqual(testimonialPoseAt(0), [0, 0, 0]);
  const rightWing = testimonialPoseAt(1);
  const leftWing = testimonialPoseAt(-1);
  assert.equal(leftWing[0], -rightWing[0]);
  assert.equal(leftWing[1], rightWing[1]);
  assert.equal(leftWing[2], -rightWing[2]);
  assert.ok(rightWing[0] > 400 && rightWing[1] > 200 && rightWing[2] > 0.5);
});
