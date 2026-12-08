import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  findRoute, getActiveRedirects, getBreadcrumbTrail, getPublishedRoutes, getRoute,
  isRoutePublished, legacyRedirects, routeRegistry, validateRouteRegistry, getPageRoute,
  getLocalizedPathnames, type RouteDefinition,
} from "../routes";

const PATHS = ["/", "/servicos", "/cases", "/en", "/en/services", "/en/cases", "/contato", "/en/contact"];
describe("routeRegistry", () => {
  it("contains four logical pages in two locales, with no commercial child routes", () => {
    assert.deepEqual(routeRegistry.map(route => route.path), PATHS);
    assert.equal(new Set(routeRegistry.map(route => route.id)).size, 4);
    assert.deepEqual(validateRouteRegistry(), []);
  });
  it("all eight local pages are published", () => {
    assert.deepEqual(getPublishedRoutes().map(route => route.path), PATHS);
    for (const path of ["/servicos", "/en", "/en/services", "/en/cases"]) assert.equal(isRoutePublished(path), true);
    assert.equal(getPageRoute("home", "en").status, "published");
    assert.equal(getRoute("/servicos").status, "published");
  });
  it("normalizes lookups without inventing routes", () => {
    assert.equal(findRoute("/servicos/?utm=1")?.path, "/servicos");
    for (const path of ["/about-us", "/quote", "/sobre", "/conteudos", "/services", "/servicos/software-sob-medida"]) assert.equal(findRoute(path), undefined);
  });
  it("derives localized pathnames from the existing route registry", () => {
    assert.deepEqual(getLocalizedPathnames(), {
      "/": {"pt-BR": "/", en: "/"},
      "/servicos": {"pt-BR": "/servicos", en: "/services"},
      "/cases": {"pt-BR": "/cases", en: "/cases"},
      "/contato": {"pt-BR": "/contato", en: "/contact"},
    });
  });
});
describe("breadcrumbs and migration", () => {
  it("uses the home for the same language, without PT ancestors for EN", () => {
    assert.deepEqual(getBreadcrumbTrail("/en/services"), [{name: "Home", path: "/en"}, {name: "Services", path: "/en/services"}]);
    assert.deepEqual(getBreadcrumbTrail("/en"), [{name: "Home", path: "/en"}]);
    assert.deepEqual(getBreadcrumbTrail("/inexistente"), []);
  });
  it("enables approved migrations and preserves the contact fragment separately", () => {
    assert.deepEqual(legacyRedirects, [
      {source: "/services", destination: "/servicos", permanent: true, enabled: true},
      {source: "/quote", destination: "/", fragment: "contato", permanent: true, enabled: true},
    ]);
    assert.deepEqual(getActiveRedirects(), [{source: "/services", destination: "/servicos", permanent: true}, {source: "/quote", destination: "/#contato", permanent: true}]);
  });
});
describe("route registry safety", () => {
  const base: RouteDefinition = {...routeRegistry[0]};
  it("detects non-normalized paths, missing parents, brand and descriptions", () => {
    const errors = validateRouteRegistry([base, {...base, id: "services", path: "/broken/", parent: "/missing", title: "Sem marca", description: ""}], []);
    for (const text of ["não normalizado", "Parent inexistente", "marca oficial", "Description vazia"]) assert.ok(errors.some(error => error.includes(text)));
  });
  it("prevents publication under an unpublished parent and artificial dates in drafts", () => {
    const errors = validateRouteRegistry([{...base, status: "planned", lastModified: "2026-12-02"}, {...routeRegistry[2]}], []);
    assert.ok(errors.some(error => error.includes("lastModified definido em rota não publicada")));
    assert.ok(errors.some(error => error.includes("parent não publicado")));
  });
  it("detects duplicate logical versions, paths, invalid redirects and fragments", () => {
    const errors = validateRouteRegistry([base, base], [{source: "/quote", destination: "/missing", fragment: "#bad?", permanent: true, enabled: true}]);
    for (const text of ["Versão duplicada", "Rota duplicada", "rota inexistente", "destino não publicado", "Fragmento inválido"]) assert.ok(errors.some(error => error.includes(text)));
  });
  it("prevents enabled redirects to incomplete destinations", () => {
    const incomplete = routeRegistry.map(route => route.id === "services" ? {...route, status: "existing" as const} : route);
    const errors = validateRouteRegistry(incomplete, [{source: "/services", destination: "/servicos", permanent: true, enabled: true}]);
    assert.ok(errors.some(error => error.includes("destino não publicado")));
  });
});
