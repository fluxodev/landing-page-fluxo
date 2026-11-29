import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildDefaultMetadata,
  buildPageMetadata,
  buildRobots,
  buildRouteMetadata,
  buildSitemapEntries,
  NOINDEX_ROBOTS,
} from "../metadata";
import { routeRegistry, type RouteDefinition } from "../routes";

const plain = (value: unknown) => JSON.parse(JSON.stringify(value));

describe("buildDefaultMetadata", () => {
  it("define metadataBase, template com a marca oficial e não usa keywords", () => {
    const meta = plain(buildDefaultMetadata());
    assert.equal(meta.metadataBase, "https://sejafluxo.com/");
    assert.equal(meta.title.template, "%s | FLUXO");
    assert.equal(meta.openGraph.siteName, "FLUXO");
    assert.equal(meta.openGraph.locale, "pt_BR");
    assert.equal(meta.keywords, undefined);
  });

  it("não referencia a imagem OG legada enquanto não houver ativo aprovado", () => {
    const meta = plain(buildDefaultMetadata());
    assert.equal(meta.openGraph.images, undefined);
    assert.equal(meta.twitter.card, "summary");
  });
});

describe("buildPageMetadata", () => {
  it("gera title absoluto, canonical absoluto normalizado e OG/Twitter coerentes", () => {
    const meta = plain(
      buildPageMetadata({ path: "/servicos/?utm=1", title: "Serviços | FLUXO", description: "Desc." }),
    );
    assert.deepEqual(meta.title, { absolute: "Serviços | FLUXO" });
    assert.equal(meta.alternates.canonical, "https://sejafluxo.com/servicos");
    assert.equal(meta.openGraph.url, "https://sejafluxo.com/servicos");
    assert.equal(meta.openGraph.title, "Serviços | FLUXO");
    assert.equal(meta.openGraph.siteName, "FLUXO");
    assert.equal(meta.openGraph.type, "website");
    assert.equal(meta.twitter.title, "Serviços | FLUXO");
    assert.deepEqual(meta.robots, { index: true, follow: true });
  });

  it("converte imagem relativa em absoluta e usa summary_large_image", () => {
    const meta = plain(
      buildPageMetadata({
        path: "/",
        title: "FLUXO",
        description: "Desc.",
        image: { url: "/og/home.png", width: 1200, height: 630, alt: "FLUXO" },
      }),
    );
    assert.equal(meta.openGraph.images[0].url, "https://sejafluxo.com/og/home.png");
    assert.equal(meta.twitter.card, "summary_large_image");
    assert.equal(meta.twitter.images[0].url, "https://sejafluxo.com/og/home.png");
  });

  it("aplica noindex quando index=false", () => {
    const meta = buildPageMetadata({ path: "/x", title: "X | FLUXO", description: "d", index: false });
    assert.deepEqual(meta.robots, NOINDEX_ROBOTS);
  });

  it("rejeita canonical para outro domínio", () => {
    assert.throws(() => buildPageMetadata({ path: "https://evil.example/", title: "t", description: "d" }));
  });
});

describe("buildRouteMetadata", () => {
  it("usa title/description do registro e canonical da rota", () => {
    const meta = plain(buildRouteMetadata("/servicos/software-sob-medida"));
    assert.equal(meta.title.absolute, "Desenvolvimento de Software Sob Medida para Empresas | FLUXO");
    assert.equal(meta.alternates.canonical, "https://sejafluxo.com/servicos/software-sob-medida");
  });

  it("aplica noindex a toda rota não publicada (estado atual: todas)", () => {
    for (const route of routeRegistry) {
      assert.deepEqual(buildRouteMetadata(route.path).robots, NOINDEX_ROBOTS, route.path);
    }
  });

  it("raiz usa canonical com barra final", () => {
    assert.equal(plain(buildRouteMetadata("/")).alternates.canonical, "https://sejafluxo.com/");
  });
});

describe("buildSitemapEntries", () => {
  it("não inclui nenhuma rota enquanto nenhuma estiver publicada", () => {
    assert.deepEqual(buildSitemapEntries(), []);
  });

  it("inclui apenas rotas publicadas, com lastModified editorial quando informado", () => {
    const fixture: RouteDefinition[] = [
      { ...routeRegistry[0], status: "published", lastModified: "2026-12-01" },
      { ...routeRegistry[1], status: "planned" },
      { ...routeRegistry[7], status: "conditional" },
      { ...routeRegistry[10], status: "existing" },
      { ...routeRegistry[11], status: "published" },
    ];
    assert.deepEqual(buildSitemapEntries(fixture), [
      { url: "https://sejafluxo.com/", lastModified: "2026-12-01" },
      { url: "https://sejafluxo.com/privacidade" },
    ]);
  });
});

describe("buildRobots", () => {
  it("permite rastreamento, bloqueia rotas técnicas e declara o sitemap absoluto", () => {
    assert.deepEqual(buildRobots(), {
      rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/prototype/"] },
      sitemap: "https://sejafluxo.com/sitemap.xml",
    });
  });
});
