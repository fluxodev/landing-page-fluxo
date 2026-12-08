import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { siteConfig } from "../config";
import {
  buildBreadcrumbListSchema,
  buildFaqPageSchema,
  buildJsonLdGraph,
  buildOrganizationSchema,
  buildRouteJsonLd,
  buildServiceSchema,
  buildWebPageSchema,
  buildWebSiteSchema,
  ORGANIZATION_ID,
  serializeJsonLd,
  WEBSITE_ID,
} from "../json-ld";
import { routeRegistry } from "../routes";

const parse = (value: unknown) => JSON.parse(serializeJsonLd(value as never));

describe("identificadores", () => {
  it("são estáveis e baseados no domínio preferencial", () => {
    assert.equal(ORGANIZATION_ID, "https://sejafluxo.com/#organization");
    assert.equal(WEBSITE_ID, "https://sejafluxo.com/#website");
  });

  it("todas as rotas referenciam a mesma Organization e o mesmo WebSite", () => {
    for (const route of routeRegistry) {
      const graph = parse(buildRouteJsonLd(route.path))["@graph"];
      const ids = graph.map((n: { "@id": string }) => n["@id"]);
      assert.equal(new Set(ids).size, ids.length, `@id duplicado em ${route.path}`);
      const page = graph.find((n: { "@id": string }) => n["@id"].endsWith("#webpage"));
      assert.equal(page.isPartOf["@id"], WEBSITE_ID);
      assert.equal(page.publisher["@id"], ORGANIZATION_ID);
      assert.equal(page["@type"], route.schemaType);
      assert.equal(graph.filter((n: { "@type": string }) => n["@type"] === "Organization").length, 1);
    }
  });
});

describe("Organization / WebSite", () => {
  it("contém apenas campos confirmados e URLs absolutas", () => {
    const org = parse(buildOrganizationSchema());
    assert.deepEqual(Object.keys(org).sort(), ["@id", "@type", "areaServed", "description", "logo", "name", "sameAs", "slogan", "url"]);
    assert.equal(org.name, "FLUXO");
    assert.equal(org.url, "https://sejafluxo.com/");
    const site = parse(buildWebSiteSchema());
    assert.equal(site.publisher["@id"], ORGANIZATION_ID);
    assert.deepEqual(site.inLanguage, ["pt-BR", "en"]);
    assert.equal(site.potentialAction, undefined);
  });
});

describe("ausência de informações institucionais fictícias", () => {
  const FORBIDDEN_KEYS = [
    "address",
    "taxID",
    "vatID",
    "legalName",
    "aggregateRating",
    "review",
    "founder",
    "employee",
    "numberOfEmployees",
    "award",
    "hasCredential",
    "foundingDate",
    "telephone",
    "email",
    "geo",
    "openingHours",
  ];
  const FORBIDDEN_TYPES = ["LocalBusiness", "ProfessionalService", "Review", "AggregateRating", "HowTo", "Person"];

  it("nenhum grafo de rota contém campos ou tipos não confirmados", () => {
    for (const route of routeRegistry) {
      const serialized = JSON.stringify(buildRouteJsonLd(route.path));
      for (const key of FORBIDDEN_KEYS) assert.ok(!serialized.includes(`"${key}"`), `${key} em ${route.path}`);
      for (const type of FORBIDDEN_TYPES) {
        assert.ok(!serialized.includes(`"@type":"${type}"`), `${type} em ${route.path}`);
      }
    }
  });

  it("configuração institucional não traz dados pendentes de confirmação", () => {
    // Atualizar este teste somente quando os dados forem confirmados por humanos.
    assert.equal(siteConfig.logo, "/brand/02-Logo-horizontal-colorida.png");
    assert.equal(siteConfig.contactPoint, undefined);
    assert.equal(siteConfig.defaultOgImage?.url, "/og.png");
    assert.deepEqual(siteConfig.sameAs, ["https://www.instagram.com/sejafluxo/"]);
  });
});

describe("WebPage / Service / BreadcrumbList", () => {
  it("AboutPage referencia a organização como assunto", () => {
    const page = parse(buildWebPageSchema({ path: "/sobre", name: "Sobre", description: "d", type: "AboutPage" }));
    assert.equal(page["@type"], "AboutPage");
    assert.equal(page.about["@id"], ORGANIZATION_ID);
    assert.equal(page.url, "https://sejafluxo.com/sobre");
  });

  it("Service aponta o provider para a Organization por @id", () => {
    const service = parse(
      buildServiceSchema({ path: "/servicos/produtos-digitais/", name: "N", serviceType: "T", description: "D" }),
    );
    assert.equal(service["@id"], "https://sejafluxo.com/servicos/produtos-digitais#service");
    assert.deepEqual(service.provider, { "@id": ORGANIZATION_ID });
    assert.equal(service.areaServed, "BR");
  });

  it("a página única de serviços não fabrica subpáginas nem Service principal genérico", () => {
    const graph = parse(buildRouteJsonLd("/servicos"))["@graph"];
    const page = graph.find((n: { "@id": string }) => n["@id"].endsWith("#webpage"));
    assert.deepEqual(page.mainEntity, {"@id": "https://sejafluxo.com/servicos#catalog"});
    assert.equal(graph.filter((n: { "@type": string }) => n["@type"] === "Service").length, 6);
  });

  it("CollectionPage não lista serviços não publicados", () => {
    const graph = parse(buildRouteJsonLd("/servicos"))["@graph"];
    assert.equal(graph.find((n: { "@type": string }) => n["@type"] === "ItemList"), undefined);
  });

  it("BreadcrumbList usa posições sequenciais e URLs absolutas; ausente na raiz", () => {
    const list = parse(buildBreadcrumbListSchema("/servicos"));
    assert.deepEqual(
      list.itemListElement.map((i: { position: number; item: string }) => [i.position, i.item]),
      [
        [1, "https://sejafluxo.com/"],
        [2, "https://sejafluxo.com/servicos"],
      ],
    );
    assert.equal(buildBreadcrumbListSchema("/"), undefined);
  });
});

describe("FAQPage", () => {
  it("gera Question/Answer a partir de itens visíveis", () => {
    const faq = parse(buildFaqPageSchema("/", [{ question: " Pergunta? ", answer: " Resposta. " }]));
    assert.equal(faq["@type"], "FAQPage");
    assert.deepEqual(faq.mainEntity[0], {
      "@type": "Question",
      name: "Pergunta?",
      acceptedAnswer: { "@type": "Answer", text: "Resposta." },
    });
  });

  it("rejeita listas vazias ou itens vazios", () => {
    assert.throws(() => buildFaqPageSchema("/", []));
    assert.throws(() => buildFaqPageSchema("/", [{ question: "", answer: "x" }]));
  });
});

describe("serializeJsonLd", () => {
  it("impede fechamento de </script> e injeção de HTML", () => {
    const malicious = "</script><script>alert(1)</script> & \u2028\u2029";
    const graph = buildJsonLdGraph([
      { "@type": "Thing", name: malicious },
      undefined,
      false,
      null,
    ]);
    const out = serializeJsonLd(graph);
    assert.ok(!out.includes("<"));
    assert.ok(!out.includes(">"));
    assert.ok(!out.includes("&"));
    assert.ok(!out.includes("\u2028") && !out.includes("\u2029"));
    assert.equal(JSON.parse(out)["@graph"][0].name, malicious);
    assert.equal(JSON.parse(out)["@graph"].length, 1);
  });

  it("omite campos indefinidos e produz JSON válido com @context schema.org", () => {
    const out = JSON.parse(serializeJsonLd(buildRouteJsonLd("/")));
    assert.equal(out["@context"], "https://schema.org");
    assert.match(serializeJsonLd(buildOrganizationSchema()), /02-Logo-horizontal-colorida/);
  });
});
