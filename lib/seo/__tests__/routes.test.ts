import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  findRoute,
  getActiveRedirects,
  getBreadcrumbTrail,
  getPublishedRoutes,
  getRoute,
  isRoutePublished,
  legacyRedirects,
  routeRegistry,
  validateRouteRegistry,
  type RouteDefinition,
} from "../routes";

const PLANNED_PATHS = [
  "/",
  "/sobre",
  "/servicos",
  "/servicos/software-sob-medida",
  "/servicos/integracoes-e-automacao",
  "/servicos/produtos-digitais",
  "/servicos/modernizacao-de-sistemas",
  "/projetos",
  "/projetos/alfa-tabelas",
  "/como-trabalhamos",
  "/contato",
  "/privacidade",
];

describe("routeRegistry", () => {
  it("cadastra exatamente as 12 rotas planejadas", () => {
    assert.deepEqual(
      routeRegistry.map((r) => r.path),
      PLANNED_PATHS,
    );
  });

  it("é íntegro (sem duplicatas, parents válidos, títulos com a marca)", () => {
    assert.deepEqual(validateRouteRegistry(), []);
  });

  it("nenhuma rota é considerada publicada apenas por estar cadastrada", () => {
    assert.equal(getPublishedRoutes().length, 0);
    for (const path of PLANNED_PATHS) assert.equal(isRoutePublished(path), false, path);
  });

  it("mantém /projetos e /projetos/alfa-tabelas bloqueadas (conditional)", () => {
    assert.equal(getRoute("/projetos").status, "conditional");
    assert.equal(getRoute("/projetos/alfa-tabelas").status, "conditional");
  });

  it("findRoute normaliza o caminho e ignora rotas não cadastradas", () => {
    assert.equal(findRoute("/servicos/")?.path, "/servicos");
    assert.equal(findRoute("/contato?utm=1")?.path, "/contato");
    assert.equal(findRoute("/about-us"), undefined);
  });
});

describe("getBreadcrumbTrail", () => {
  it("gera a trilha a partir da raiz", () => {
    assert.deepEqual(getBreadcrumbTrail("/servicos/produtos-digitais"), [
      { name: "Início", path: "/" },
      { name: "Serviços", path: "/servicos" },
      { name: "Produtos digitais", path: "/servicos/produtos-digitais" },
    ]);
    assert.deepEqual(getBreadcrumbTrail("/"), [{ name: "Início", path: "/" }]);
    assert.deepEqual(getBreadcrumbTrail("/inexistente"), []);
  });
});

describe("legacyRedirects", () => {
  it("planeja os três redirects permanentes, todos desativados", () => {
    assert.deepEqual(
      legacyRedirects.map(({ source, destination, permanent, enabled }) => ({ source, destination, permanent, enabled })),
      [
        { source: "/about-us", destination: "/sobre", permanent: true, enabled: false },
        { source: "/services", destination: "/servicos", permanent: true, enabled: false },
        { source: "/quote", destination: "/contato", permanent: true, enabled: false },
      ],
    );
    assert.deepEqual(getActiveRedirects(), []);
  });
});

describe("validateRouteRegistry (cenários inválidos)", () => {
  const base: RouteDefinition = {
    path: "/",
    status: "published",
    label: "Início",
    title: "FLUXO",
    description: "Descrição",
    schemaType: "WebPage",
    publicationCriteria: [],
  };

  it("detecta caminho não normalizado, parent ausente e marca ausente", () => {
    const errors = validateRouteRegistry(
      [base, { ...base, path: "/sobre/", parent: "/x", title: "Sobre" }],
      [],
    );
    assert.ok(errors.some((e) => e.includes("não normalizado")));
    assert.ok(errors.some((e) => e.includes("Parent inexistente")));
    assert.ok(errors.some((e) => e.includes("marca oficial")));
  });

  it("impede rota publicada sob parent não publicado e lastModified em rota não publicada", () => {
    const errors = validateRouteRegistry(
      [
        { ...base, status: "planned", lastModified: "2026-11-28" },
        { ...base, path: "/sobre", parent: "/" },
      ],
      [],
    );
    assert.ok(errors.some((e) => e.includes("lastModified definido em rota não publicada")));
    assert.ok(errors.some((e) => e.includes("parent não publicado")));
  });

  it("impede redirect habilitado para destino não publicado", () => {
    const errors = validateRouteRegistry(
      [base, { ...base, path: "/sobre", parent: "/", status: "planned" }],
      [{ source: "/about-us", destination: "/sobre", permanent: true, enabled: true }],
    );
    assert.ok(errors.some((e) => e.includes("destino não publicado")));
  });
});
