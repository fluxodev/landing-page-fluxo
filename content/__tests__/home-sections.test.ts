import assert from "node:assert/strict";
import { test } from "node:test";
import { acceleration, getHomeCases, getHomeReviews, homePartners, type HomeReview } from "../home-sections";
import { projects } from "../projects";
import { visibleSection } from "../selectors";
import type { Project } from "../types";

test("as seis soluções aprovadas aparecem em published", () => {
  assert.equal(visibleSection(acceleration)?.items.length, 6);
  assert.equal(visibleSection(acceleration, "preview")?.items.length, 6);
  assert.deepEqual(homePartners.map((item) => item.name), ["Korus", "UNE", "Zions Vision", "Alfa Tabelas"]);
});
test("case requer consentimento com evidência e título/resumo validados", () => {
  assert.deepEqual(getHomeCases(projects, "published").map((item) => item.id), ["alfa-tabelas"]);
  const base: Project = { id: "une", slug: "une", clientName: "UNE", status: "approved", authorization: { state: "authorized", evidence: "consentimento de teste" }, title: "Título de teste", summary: "Resumo de teste" };
  assert.deepEqual(getHomeCases([base]).map((item) => item.id), ["une"]);
  for (const invalid of [
    { ...base, authorization: { state: "pending" as const, pendingDecision: "aguarda cliente" } },
    { ...base, authorization: { state: "authorized" as const, evidence: " " } },
    { ...base, summary: undefined }, { ...base, status: "pending" as const },
  ]) assert.deepEqual(getHomeCases([invalid], "preview"), []);
});
test("review só entra com autoria autorizada e status visível", () => {
  assert.deepEqual(getHomeReviews("preview"), []);
  const base: HomeReview = { id: "test", quote: "Texto de fixture", author: "Pessoa de teste", role: "Função de teste", company: "Empresa de teste", status: "approved", authorization: { state: "authorized", evidence: "consentimento de teste" } };
  assert.equal(getHomeReviews("published", [base]).length, 1);
  assert.equal(getHomeReviews("published", [{ ...base, status: "proposed" }]).length, 0);
  assert.equal(getHomeReviews("preview", [{ ...base, status: "proposed" }]).length, 1);
  assert.equal(getHomeReviews("preview", [{ ...base, authorization: undefined }]).length, 0);
  assert.equal(getHomeReviews("preview", [{ ...base, authorization: { state: "authorized", evidence: " " } }]).length, 0);
});
