import { test } from "node:test";
import assert from "node:assert/strict";
import { getCasesPreview, korusCase } from "../../content/cases-stage01";
import { formatCounter } from "../../components/motion/counter-format";
import { projects } from "../../content/projects";
import { getPrimaryNavigation } from "../../lib/navigation";

test("Cases preview stays closed in production, test and unspecified environments", () => {
  for (const environment of ["production", "test", undefined]) assert.deepEqual(getCasesPreview(environment), []);
  assert.ok(getPrimaryNavigation("development").some(link=>link.href === "/cases"));
  assert.ok(!getPrimaryNavigation("production").some(link=>link.href === "/cases"));
  assert.deepEqual(getCasesPreview("development").map(p=>p.id), ["une", "korus"]);
  for (const project of projects.filter(p=>["une","korus"].includes(p.id))) {
    assert.equal(project.authorization.state, "pending");
    assert.equal(project.showcase?.reviewOnly, true);
    assert.equal(project.status, "proposed");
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
