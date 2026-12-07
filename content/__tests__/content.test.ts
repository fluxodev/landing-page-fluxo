/**
 * Executar: node --import ./content/__tests__/register.mjs --test content/__tests__/content.test.ts
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  SERVICE_IDS,
  aboutSections,
  appliedExperience,
  businessProblems,
  ctas,
  differentiators,
  faqItems,
  finalCta,
  getFaq,
  getPendingReview,
  getPublicProject,
  getPublicProjects,
  getService,
  getServiceFaq,
  getServices,
  hero,
  methodology,
  projects,
  services,
  toQuestionAnswers,
  valueProposition,
  visibleSection,
} from "../index";
import type { ContentStatus, Reviewable } from "../index";

const STATUSES: ContentStatus[] = ["approved", "proposed", "pending", "conditional"];

function collectLines(): { id: string; r: Reviewable }[] {
  return services.flatMap((s) =>
    [...s.problems, ...s.applications, ...s.deliverables].map((l) => ({ id: l.id, r: l })),
  );
}

function unique(ids: string[]): boolean {
  return new Set(ids).size === ids.length;
}

test("hero aprovado preserva headline, descrição e CTA, sem eyebrow", () => {
  assert.equal(hero.status, "approved");
  assert.equal(hero.headline, "Software sob medida. Negócios em evolução.");
  assert.equal(
    hero.description,
    "Desenvolvemos sistemas personalizados, automações e sites profissionais para transformar processos e acompanhar a evolução do seu negócio.",
  );
  assert.equal(ctas.find((c) => c.id === hero.ctaId)?.label, "Converse com a FLUXO");
  assert.equal("eyebrow" in hero, false);
  assert.doesNotMatch(JSON.stringify(hero), /Software house independente/i);
  assert.match(JSON.stringify(getFaq("published")), /software house independente/i);
});

test("seis grupos com ids estáveis, preservando os quatro serviços e as lacunas editoriais", () => {
  assert.deepEqual(services.map((s) => s.id), [...SERVICE_IDS]);
  assert.equal(services.length, 6);
  assert.ok(unique(services.map((s) => s.slug)));
  assert.deepEqual(services.map((s) => s.slug), [
    "software-sob-medida",
    "integracoes-e-automacao",
    "produtos-digitais",
    "modernizacao-de-sistemas",
    "sites-institucionais",
    "landing-pages",
  ]);
  for (const s of services.slice(0, 4)) {
    assert.ok(s.name && s.summary && s.description.length > 0);
    assert.ok(s.problems.length && s.applications.length && s.deliverables.length && s.faqIds.length);
    assert.equal(s.cta.topic, s.id);
    assert.equal(s.offering, "approved");
  }
});

test("sites e landing pages foram aprovados seletivamente no Lote 03", () => {
  for (const service of services.slice(4)) {
    assert.equal(service.status, "approved");
    assert.ok(service.summary && service.description.length);
    assert.ok(getServices("preview").some(item => item.id === service.id));
    assert.ok(getServices("published").some(item => item.id === service.id));
  }
});

test("identificadores são únicos por coleção e globalmente nas linhas de serviço", () => {
  assert.ok(unique(faqItems.map((f) => f.id)));
  assert.ok(unique(projects.map((p) => p.id)));
  assert.ok(unique(projects.map((p) => p.slug)));
  assert.ok(unique(ctas.map((c) => c.id)));
  assert.ok(unique(collectLines().map((l) => l.id)));
  for (const section of [valueProposition, businessProblems, methodology, differentiators]) {
    assert.ok(unique(section.items.map((i) => i.id)), section.id);
  }
  assert.ok(unique(aboutSections.map((s) => s.id)));
});

test("referências são íntegras (FAQ, CTA, tópicos)", () => {
  const faqIds = new Set(faqItems.map((f) => f.id));
  const ctaIds = new Set(ctas.map((c) => c.id));
  for (const s of services) {
    for (const id of s.faqIds) assert.ok(faqIds.has(id), `${s.id} -> ${id}`);
    assert.ok(ctaIds.has(s.cta.ctaId));
  }
  assert.ok(ctaIds.has(hero.ctaId));
  assert.ok(ctaIds.has(finalCta.primaryCtaId));
  assert.ok(ctaIds.has(finalCta.secondaryCtaId));
  for (const p of projects) for (const id of p.serviceIds ?? []) assert.ok(SERVICE_IDS.includes(id));
});

test("status válidos e decisão humana obrigatória para pending/conditional", () => {
  const all: { id: string; r: Reviewable }[] = [
    ...collectLines(),
    ...services.map((s) => ({ id: s.id, r: s as Reviewable })),
    ...faqItems.map((f) => ({ id: f.id, r: f as Reviewable })),
    ...ctas.map((c) => ({ id: c.id, r: c as Reviewable })),
    ...aboutSections.map((s) => ({ id: s.id, r: s as Reviewable })),
    ...projects.map((p) => ({ id: p.id, r: p as Reviewable })),
    { id: appliedExperience.id, r: appliedExperience },
  ];
  for (const { id, r } of all) {
    assert.ok(STATUSES.includes(r.status), id);
    if (r.status === "pending" || r.status === "conditional") {
      assert.ok(r.pendingDecision && r.pendingDecision.length > 10, `${id} sem pendingDecision`);
    }
  }
});

test("published expõe apenas aprovado; preview adiciona propostas; pendentes nunca", () => {
  const published = getServices("published");
  assert.equal(published.length, 6, "os seis grupos têm aprovação expressa no Lote 03");

  const preview = getServices("preview");
  assert.equal(preview.length, 6);
  for (const s of preview) {
    for (const l of [...s.problems, ...s.applications, ...s.deliverables]) {
      assert.ok(l.status === "approved" || l.status === "proposed");
    }
  }
  const sc = getService("software-sob-medida", "preview");
  assert.ok(sc && !sc.deliverables.some((d) => d.id === "cs-del-docs-support"));
  const dp = getService("produtos-digitais", "preview");
  // Lote 02 explicitly confirms mobile and the already approved AI offering;
  // their new descriptions remain proposals, with publication gates intact.
  assert.ok(dp && dp.applications.some(item => item.id === "dp-app-mobile" && item.status === "approved"));
  assert.ok(preview.some(service => service.applications.some(item => item.id === "ia-app-ai" && item.status === "approved")));

  assert.equal(getFaq("published").length, faqItems.filter(item => item.status === "approved").length);
  const previewFaq = getFaq("preview");
  assert.ok(previewFaq.length > 0);
  assert.ok(previewFaq.some((f) => f.id === "faq-intellectual-property"));
  assert.equal(faqItems.find((f) => f.id === "faq-intellectual-property")?.status, "approved");
  for (const id of ["faq-ai-agents", "faq-custom-erp", "faq-apps-platforms", "faq-budget", "faq-maintenance"]) {
    const item = faqItems.find((f) => f.id === id);
    assert.equal(item?.status, "approved", `${id} foi aprovado para publicação`);
  }
  for (const item of faqItems) {
    assert.doesNotMatch(item.answer, /[—–]/, `${item.id} não deve conter travessões na resposta`);
  }
  assert.equal(new Set(faqItems.map((f) => f.question.trim().toLowerCase())).size, faqItems.length, "sem perguntas duplicadas");
});

test("FAQ cobre os assuntos exigidos e serviços resolvem faq apenas visíveis", () => {
  const cats = new Set(faqItems.map((f) => f.category));
  for (const c of [
    "contratacao",
    "desenvolvimento",
    "prazos",
    "orcamento",
    "manutencao",
    "sistemas-existentes",
    "integracoes",
    "propriedade-intelectual",
  ]) {
    assert.ok(cats.has(c as never), c);
  }
  const faq = getServiceFaq("modernizacao-de-sistemas", "preview");
  assert.ok(faq.length >= 2);
  assert.ok(faq.every((f) => f.status !== "pending"));
  const qa = toQuestionAnswers(faq);
  assert.deepEqual(Object.keys(qa[0]).sort(), ["answer", "id", "question"]);
});

test("conteúdo não inventa preços, SLA, prazos fixos ou métricas", () => {
  const text = JSON.stringify([services, faqItems, aboutSections, businessProblems, methodology, differentiators, finalCta]);
  assert.doesNotMatch(text, /R\$\s?\d/);
  assert.doesNotMatch(text, /\b\d+\s*(dias|semanas|meses)\b/i);
  assert.doesNotMatch(text, /\d+\s?%/);
  assert.doesNotMatch(text, /MVP em 30/i);
  assert.doesNotMatch(text, /garantia de \d/i);
});

test("seções da home: apresentação, problemas, metodologia, diferenciais e quantidades", () => {
  assert.equal(businessProblems.items.length, 4);
  assert.equal(methodology.items.length, 5);
  assert.deepEqual(
    methodology.items.map((item) => item.icon),
    ["Search", "PenTool", "Code2", "Rocket", "TrendingUp"],
  );
  assert.ok(methodology.items.every((item) => item.status === "approved"));
  assert.equal(differentiators.items.length, 4);
  assert.equal(visibleSection(businessProblems, "published"), null);
  assert.equal(visibleSection(businessProblems, "preview")?.items.length, 4);
  assert.equal(visibleSection(methodology, "published")?.items.length, 5);
  assert.equal(visibleSection(methodology, "preview")?.items.length, 5);
  assert.equal(visibleSection(appliedExperience, "preview"), null);
});

test("projetos aprovados (Alfa Tabelas, UNE e Korus) são públicos com autorização documentada", () => {
  const alfa = projects.find((p) => p.id === "alfa-tabelas");
  assert.ok(alfa);
  assert.equal(alfa.status, "approved");
  assert.equal(alfa.authorization.state, "authorized");
  assert.equal(alfa.title, "Tecnologia que simplifica o mercado imobiliário.");
  assert.ok(alfa.summary && alfa.summary.length > 20);
  for (const stage of ["published", "preview"] as const) {
    assert.deepEqual(
      getPublicProjects(stage).map((p) => p.id),
      ["alfa-tabelas", "une", "korus"],
    );
    assert.equal(getPublicProject("alfa-tabelas", stage)?.clientName, "Alfa Tabelas");
  }
  assert.doesNotMatch(
    JSON.stringify([getServices("preview"), getFaq("preview"), visibleSection(appliedExperience, "preview")]),
    /Alfa Tabelas/,
  );
});

test("projeto só é público com autorização registrada e status visível", async () => {
  // Valida a regra de exclusão sem alterar os dados reais.
  const { isVisible } = await import("../selectors");
  const candidates = [
    { authorization: { state: "pending" as const, pendingDecision: "x" }, status: "approved" as const },
    { authorization: { state: "denied" as const }, status: "approved" as const },
    { authorization: { state: "authorized" as const, evidence: "e" }, status: "pending" as const },
    { authorization: { state: "authorized" as const, evidence: "e" }, status: "approved" as const },
  ];
  const visible = candidates.filter((p) => p.authorization.state === "authorized" && isVisible(p.status));
  assert.equal(visible.length, 1);
  for (const p of projects) {
    if (p.authorization.state === "authorized") assert.ok(p.authorization.evidence.length > 0);
  }
});

test("auditoria lista pendências com decisão e omite itens já aprovados", () => {
  const pending = getPendingReview();
  assert.ok(!pending.some((p) => p.kind === "faq" && p.id === "faq-intellectual-property"));
  assert.ok(pending.some((p) => p.id === "cs-del-docs-support"));
  assert.ok(!pending.some((p) => p.id === "alfa-tabelas"));
  assert.ok(!pending.some((p) => p.id === "faq-budget"));
});

test("sobre: liderança e localização são condicionais e sem conteúdo inventado", () => {
  for (const id of ["leadership", "location"]) {
    const s = aboutSections.find((x) => x.id === id);
    assert.ok(s);
    assert.equal(s.status, "conditional");
    assert.equal(s.body, undefined);
    assert.equal(s.items, undefined);
  }
});
