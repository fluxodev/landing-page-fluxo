import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { alfaTabelasCase, caseStudies, getCases, korusCase, uneCase } from "../../content/cases-stage01";
import { homeSectionCopy } from "../../content/home-sections";
import { formatCounter } from "../../components/motion/counter-format";
import { projects } from "../../content/projects";
import { getPrimaryNavigation } from "../../lib/navigation";
import sitemap from "../../app/sitemap";

test("approved cases (Korus, UNE and Alfa Tabelas) are public and linked without /quote route or sitemap entry", () => {
  assert.equal(existsSync("app/quote/page.tsx"), false);
  for (const stage of ["published", "preview"] as const) {
    assert.deepEqual(getCases(stage).map(p => p.id).sort(), ["alfa-tabelas", "korus", "une"]);
  }
  assert.ok(getPrimaryNavigation("development").some(link => link.href === "/cases"));
  assert.ok(getPrimaryNavigation("production").some(link => link.href === "/cases"));
  assert.equal(homeSectionCopy.cases.cta, "Explorar mais cases");
  const urls = sitemap().map(entry => entry.url);
  assert.ok(urls.includes("https://sejafluxo.com/cases"));
  assert.ok(!urls.some(url => url.endsWith("/quote")));
  for (const project of projects.filter(p => ["alfa-tabelas", "une", "korus"].includes(p.id))) {
    assert.equal(project.authorization.state, "authorized");
    assert.equal(project.showcase?.reviewOnly, false);
    assert.equal(project.status, "approved");
  }
});

test("cases omit METAS DE REFERÊNCIA and CENÁRIO DE REFERÊNCIA and have unambiguous metric titles", () => {
  const serialized = JSON.stringify(caseStudies);
  assert.doesNotMatch(serialized, /METAS DE REFERÊNCIA|CENÁRIO DE REFERÊNCIA/i);
  for (const study of caseStudies) {
    assert.equal(study.benefitsLabel, undefined);
    assert.equal(study.benefits.length, 4);
    assert.ok(study.benefits.every(b => !/[\d%]/.test(b.title + b.description)));
    assert.ok(study.benefits.every(b => !(b.prefix === "−" && /agilidade|controle/i.test(b.title))));
  }
});

test("counter supports reverse progress, pt-BR thousands, decimal precision and bounded endpoints", () => {
  assert.deepEqual([0, .5, 1, .5, 0].map(p => formatCounter(60, p)), ["0", "30", "60", "30", "0"]);
  assert.equal(formatCounter(1440, 1), "1.440");
  assert.equal(formatCounter(12.5, .5, 2), "6,25");
  assert.equal(formatCounter(-40, .5), "-20");
  assert.equal(formatCounter(60, 2), "60");
  assert.equal(formatCounter(60, -1), "0");
});

test("case composition shares ordered data with unique content and metric identifiers", () => {
  assert.deepEqual(caseStudies.map(study => study.id), ["alfa-tabelas", "korus", "une"]);
  const ids = caseStudies.flatMap(study => [study.id, ...study.benefits.map(benefit => benefit.id)]);
  assert.equal(new Set(ids).size, ids.length);
  for (const study of [korusCase, uneCase]) {
    assert.ok(study.image && study.image.width > 0 && study.image.height > 0);
    assert.ok(study.image.src.startsWith("/cases/") && study.image.src.endsWith(".webp"));
  }
  assert.equal(alfaTabelasCase.demo, "alfa-tabelas");
  assert.deepEqual(
    alfaTabelasCase.narrative.map(n => n.title),
    ["O contexto", "O desafio", "A solução", "O resultado"],
  );
});

test("case metric values match approved figures across Korus, UNE and Alfa Tabelas", () => {
  assert.deepEqual(korusCase.benefits.map(b => `${b.prefix}${b.value}${b.suffix}`), ["60%", "40%", "35%", "50%"]);
  assert.deepEqual(uneCase.benefits.map(b => `${b.prefix}${b.value}${b.suffix}`), ["60%", "50%", "20%", "80%"]);
  assert.deepEqual(alfaTabelasCase.benefits.map(b => `${b.prefix}${b.value}${b.suffix}`), ["80%", "5x", "120h", "1440h"]);
});
