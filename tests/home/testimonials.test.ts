import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import {
  testimonials,
  testimonialSectionCopy,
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

test("initial preview has 3 structured testimonials starting with Matheus on 1000x1500 portrait", () => {
  const previewItems = getTestimonials("preview");
  assert.equal(previewItems.length, 3);
  assert.equal(testimonialSectionCopy.eyebrow, "QUEM CAMINHA COM A GENTE");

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

test("mock and placeholder testimonials never leak into published stage", () => {
  assert.deepEqual(getTestimonials("published"), []);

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
  assert.deepEqual(
    getTestimonials("preview", [{ ...approvedReal, authorization: { state: "denied" } }]),
    [],
  );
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
