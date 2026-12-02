import { test } from "node:test";
import assert from "node:assert/strict";
import { caseStudies, getCases, korusCase, uneCase } from "../../content/cases-stage01";
import { formatCounter } from "../../components/motion/counter-format";
import { projects } from "../../content/projects";
import { getPrimaryNavigation } from "../../lib/navigation";

test("approved cases are public and linked in every environment", () => {
  for (const stage of ["published", "preview"] as const) assert.deepEqual(getCases(stage).map(p=>p.id).sort(), ["korus", "une"]);
  assert.ok(getPrimaryNavigation("development").some(link=>link.href === "/cases"));
  assert.ok(getPrimaryNavigation("production").some(link=>link.href === "/cases"));
  for (const project of projects.filter(p=>["une","korus"].includes(p.id))) {
    assert.equal(project.authorization.state, "authorized");
    assert.equal(project.showcase?.reviewOnly, false);
    assert.equal(project.status, "approved");
  }
});

test("approved benefits carry no unverified numeric impact", () => {
  assert.equal(korusCase.benefits.length, 4);
  assert.ok(korusCase.benefits.every(b=>!/[\d%]/.test(b.title+b.description)));
});

test("counter supports reverse progress, decimal precision and bounded endpoints", () => {
  assert.deepEqual([0,.5,1,.5,0].map(p=>formatCounter(60,p)), ["0","30","60","30","0"]);
  assert.equal(formatCounter(12.5,.5,2), "6,25");
  assert.equal(formatCounter(-40,.5), "-20");
  assert.equal(formatCounter(60,2), "60");
  assert.equal(formatCounter(60,-1), "0");
});

test("case composition shares ordered data with unique content and metric identifiers", () => {
  assert.deepEqual(caseStudies.map(study=>study.id), ["korus", "une"]);
  const ids = caseStudies.flatMap(study=>[study.id,...study.benefits.map(benefit=>benefit.id)]);
  assert.equal(new Set(ids).size, ids.length);
  for (const study of caseStudies) {
    assert.equal(study.benefits.length,4);
    assert.ok(study.image.width>0 && study.image.height>0);
    assert.ok(study.image.src.startsWith("/cases/") && study.image.src.endsWith(".webp"));
  }
});

test("UNE percentages retain the supplied hypothetical scenario rather than measured impact", () => {
  assert.equal(uneCase.benefitsLabel,"CENÁRIO DE REFERÊNCIA");
  const scenario = [[25,10],[40,20],[2000,2400],[500,100]];
  const changes = scenario.map(([before,after])=>Math.round((after-before)/before*100));
  assert.deepEqual(changes,[-60,-50,20,-80]);
  assert.deepEqual(uneCase.benefits.map(benefit=>benefit.value),changes.map(Math.abs));
  assert.deepEqual(uneCase.benefits.map(benefit=>benefit.prefix),["−","−","+","−"]);
});
