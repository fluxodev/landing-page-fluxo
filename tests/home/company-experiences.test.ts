import assert from "node:assert/strict";
import { test } from "node:test";
import { companyExperiences, getCompanyExperiences, getImpactMetrics, impactMetrics, isAuthorized, canShowExperienceAsset, isConfirmedMetric, type CompanyExperience, type ImpactMetric } from "../../content/company-experiences";

test("four unique names, in cross order, are approved for homepage publication", () => {
  assert.deepEqual(getCompanyExperiences("published").map((item) => item.id), ["alfa-tabelas", "une", "korus", "zions-vision"]);
  assert.deepEqual(getCompanyExperiences("preview").map((item) => item.id), ["alfa-tabelas", "une", "korus", "zions-vision"]);
  assert.equal(new Set(companyExperiences.map((item) => item.id)).size, 4);
  assert.ok(companyExperiences.every((item) => !item.image && !item.link && !item.relationship));
  assert.equal(companyExperiences.filter(item=>item.logo).length,4);
  for(const item of companyExperiences) if(item.logo) { assert.equal(canShowExperienceAsset(item.logo,"preview"),true); assert.equal(canShowExperienceAsset(item.logo,"published"),true); }
});
test("public association requires approved editorial copy and evidenced consent", () => {
  const base: CompanyExperience = { id: "fixture", name: "Fixture", alt: "Fixture", segment: "Fixture", description: "Fixture", logo: {src: "/fixture.png", alt: "Fixture", width: 100, height: 50, authorization: {state: "authorized", evidence: "fixture consent"}}, status: "approved", authorization: { state: "authorized", evidence: "fixture consent" }, relationship: {kind: "professional-experience", label: "Experiência profissional", status: "approved"} };
  assert.equal(getCompanyExperiences("published", [base]).length, 1);
  assert.equal(getCompanyExperiences("published", [{ ...base, relationship: undefined, segment: undefined }]).length, 1);
  for (const item of [
    { ...base, status: "proposed" as const },
    { ...base, relationship: { ...base.relationship!, status: "pending" as const } },
    { ...base, authorization: { state: "authorized" as const, evidence: " " } },
    { ...base, authorization: { state: "pending" as const } },
    { ...base, logo: undefined }, { ...base, segment: " " }, { ...base, description: undefined },
    { ...base, logo: { ...base.logo!, reviewOnly: true } },
    { ...base, logo: { ...base.logo!, authorization: {state: "pending" as const} } },
  ]) assert.equal(getCompanyExperiences("published", [item]).length, 0);
  assert.equal(getCompanyExperiences("preview", [{...base, authorization: {state: "denied"}}]).length, 0);
  assert.equal(isAuthorized({state: "authorized", evidence: " "}), false);
});
test("no unconfirmed number is public; zero needs the same evidence as every value", () => {
  assert.equal(getImpactMetrics().length, 3);
  assert.equal(getImpactMetrics("preview").length, 3);
  assert.deepEqual(impactMetrics.map(item=>item.value),[2000000,1997,120]);
  assert.ok(impactMetrics.every(isConfirmedMetric));
  assert.ok(impactMetrics.every(item=>item.referencePeriod===undefined && item.scope===undefined));
  const base: ImpactMetric = {...impactMetrics[0], status: "approved", value: 0, source: "Fixture", referencePeriod: "Fixture", scope: "Fixture", approval: {state: "authorized", evidence: "Fixture"}};
  assert.equal(isConfirmedMetric(base), true);
  assert.equal(getImpactMetrics("published", [base]).length, 1);
  for (const item of [
    {...base, value: NaN}, {...base, value: Infinity}, {...base, value: -1}, {...base, value: undefined},
    {...base, source: " "},
    {...base, status: "proposed" as const}, {...base, approval: {state: "pending" as const}},
    {...base, approval: {state: "authorized" as const, evidence: " "}},
  ]) assert.equal(isConfirmedMetric(item), false);
});
