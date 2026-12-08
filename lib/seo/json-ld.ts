import { getServices } from "../../content/selectors";
import { DEFAULT_LOCALE, type Locale } from "../../i18n/locales";
import { siteConfig } from "./config";
import {
  getBreadcrumbTrail,
  getRoute,
  type PageSchemaType,
  type RouteDefinition,
  type RoutePath,
} from "./routes";
import { absoluteUrl } from "./url";

/**
 * Helpers de dados estruturados (JSON-LD / Schema.org).
 *
 * Princípios:
 * - Identificadores estáveis baseados no domínio preferencial (`@id`).
 * - A organização é declarada uma única vez e referenciada por `@id`.
 * - Somente campos confirmados em `siteConfig`; nada de endereço, CNPJ,
 *   avaliações, clientes, depoimentos ou certificações.
 * - Tipos deliberadamente ausentes: LocalBusiness/ProfessionalService (sem
 *   endereço institucional confirmado), Review/AggregateRating, HowTo
 *   (rich result descontinuado), SearchAction (não há busca interna).
 */

export type JsonLdPrimitive = string | number | boolean | null;
export type JsonLdValue = JsonLdPrimitive | JsonLdNode | JsonLdReference | readonly JsonLdValue[] | undefined;
export type JsonLdReference = { readonly "@id": string };
export type JsonLdNode = {
  readonly "@type": string;
  readonly "@id"?: string;
  readonly [key: string]: JsonLdValue;
};
export type JsonLdGraph = {
  readonly "@context": "https://schema.org";
  readonly "@graph": readonly JsonLdNode[];
};

export const ORGANIZATION_ID = `${absoluteUrl("/")}#organization`;
export const WEBSITE_ID = `${absoluteUrl("/")}#website`;

export const jsonLdIds = {
  organization: ORGANIZATION_ID,
  website: WEBSITE_ID,
  webPage: (path: string) => `${absoluteUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${absoluteUrl(path)}#breadcrumb`,
  service: (path: string) => `${absoluteUrl(path)}#service`,
  faq: (path: string) => `${absoluteUrl(path)}#faq`,
  itemList: (path: string) => `${absoluteUrl(path)}#itemlist`,
} as const;

const ref = (id: string): JsonLdReference => ({ "@id": id });

function assertHttpsUrl(value: string, field: string): string {
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error(`${field} deve usar HTTPS: ${value}`);
  return url.toString();
}

/** Organization: entidade central. Campos opcionais só aparecem quando confirmados em siteConfig. */
export function buildOrganizationSchema(): JsonLdNode {
  const { contactPoint } = siteConfig;
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    slogan: siteConfig.slogan,
    areaServed: siteConfig.areaServed,
    logo: siteConfig.logo ? absoluteUrl(siteConfig.logo) : undefined,
    sameAs: siteConfig.sameAs.length ? siteConfig.sameAs.map((u) => assertHttpsUrl(u, "sameAs")) : undefined,
    contactPoint: contactPoint
      ? {
          "@type": "ContactPoint",
          contactType: contactPoint.contactType,
          email: contactPoint.email,
          telephone: contactPoint.telephone,
          availableLanguage: contactPoint.availableLanguage,
        }
      : undefined,
  };
}

export function buildWebSiteSchema(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: ["pt-BR", "en"],
    publisher: ref(ORGANIZATION_ID),
  };
}

export type WebPageSchemaInput = {
  path: string;
  name: string;
  description: string;
  type?: PageSchemaType;
  /** Inclui referência ao BreadcrumbList da mesma página. */
  breadcrumb?: boolean;
  mainEntity?: JsonLdReference | JsonLdNode;
  locale?: Locale;
};

/** WebPage e subtipos (AboutPage, ContactPage, CollectionPage). */
export function buildWebPageSchema(input: WebPageSchemaInput): JsonLdNode {
  const type = input.type ?? "WebPage";
  return {
    "@type": type,
    "@id": jsonLdIds.webPage(input.path),
    url: absoluteUrl(input.path),
    name: input.name,
    description: input.description,
    inLanguage: input.locale ?? DEFAULT_LOCALE,
    isPartOf: ref(WEBSITE_ID),
    publisher: ref(ORGANIZATION_ID),
    about: type === "AboutPage" ? ref(ORGANIZATION_ID) : undefined,
    breadcrumb: input.breadcrumb ? ref(jsonLdIds.breadcrumb(input.path)) : undefined,
    mainEntity: input.mainEntity,
  };
}

export type ServiceSchemaInput = {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  id?: string;
  locale?: Locale;
};

/** Service com provider referenciando a Organization por `@id`. */
export function buildServiceSchema(input: ServiceSchemaInput): JsonLdNode {
  return {
    "@type": "Service",
    "@id": input.id ?? jsonLdIds.service(input.path),
    name: input.name,
    serviceType: input.serviceType,
    inLanguage: input.locale ?? DEFAULT_LOCALE,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: ref(ORGANIZATION_ID),
    areaServed: siteConfig.areaServed,
  };
}

/** BreadcrumbList a partir do registro de rotas. `undefined` para a raiz ou rotas não cadastradas. */
export function buildBreadcrumbListSchema(path: string): JsonLdNode | undefined {
  const trail = getBreadcrumbTrail(path);
  if (trail.length < 2) return undefined;
  return {
    "@type": "BreadcrumbList",
    "@id": jsonLdIds.breadcrumb(path),
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export type FaqItem = { readonly question: string; readonly answer: string };

/**
 * FAQPage. Usar SOMENTE quando 100% das perguntas e respostas estiverem visíveis
 * no HTML da página. Não gera nem garante rich results: o Google restringiu FAQ
 * rich results a sites governamentais/saúde em 2023 e, segundo comunicados
 * reportados em 2026, retirou o recurso; o valor aqui é apenas semântico.
 */
export function buildFaqPageSchema(path: string, items: readonly FaqItem[]): JsonLdNode {
  if (items.length === 0) throw new Error("FAQPage exige ao menos uma pergunta visível");
  for (const item of items) {
    if (!item.question.trim() || !item.answer.trim()) {
      throw new Error("Perguntas e respostas do FAQPage não podem ser vazias");
    }
  }
  return {
    "@type": "FAQPage",
    "@id": jsonLdIds.faq(path),
    url: absoluteUrl(path),
    inLanguage: siteConfig.language,
    isPartOf: ref(WEBSITE_ID),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: item.answer.trim() },
    })),
  };
}

/** ItemList de rotas (ex.: serviços publicados em /servicos). */
export function buildItemListSchema(path: string, routes: readonly RouteDefinition[]): JsonLdNode | undefined {
  if (routes.length === 0) return undefined;
  return {
    "@type": "ItemList",
    "@id": jsonLdIds.itemList(path),
    itemListElement: routes.map((route, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: route.service?.name ?? route.label,
      url: absoluteUrl(route.path),
    })),
  };
}

/** Remove valores `undefined`/`false`/`null` e envolve os nós em um único `@graph`. */
export function buildJsonLdGraph(nodes: readonly (JsonLdNode | undefined | null | false)[]): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter((node): node is JsonLdNode => Boolean(node)),
  };
}

/**
 * Grafo completo de uma rota cadastrada: Organization + WebSite + página
 * (+ BreadcrumbList, Service, ItemList de filhos publicados e FAQPage quando aplicável).
 */
export function buildRouteJsonLd(path: RoutePath, options: { faq?: readonly FaqItem[] } = {}): JsonLdGraph {
  const route = getRoute(path);
  // No BreadcrumbList without a matching visible breadcrumb; no case/client claims.
  const services = route.id === "services" && route.status === "published" ? getServices("published", route.locale) : [];
  const serviceNodes = services.map(service => buildServiceSchema({
    path: `${route.path}#${service.slug}`, id: `${absoluteUrl(route.path)}#${service.slug}`,
    name: service.name, description: service.summary, serviceType: service.groupLabel!, locale: route.locale,
  }));
  // absoluteUrl intentionally strips fragments for canonicals, so service URLs add only real anchors afterward.
  const offerings = serviceNodes.map((node, index) => ({...node, url: `${absoluteUrl(route.path)}#${services[index].slug}`}));
  const catalog: JsonLdNode | undefined = offerings.length ? {
    "@type": "OfferCatalog", "@id": `${absoluteUrl(route.path)}#catalog`,
    name: route.label, inLanguage: route.locale,
    itemListElement: offerings.map(service => ({"@type": "Offer", itemOffered: ref(service["@id"]!)})),
  } : undefined;
  return buildJsonLdGraph([
    buildOrganizationSchema(), buildWebSiteSchema(),
    buildWebPageSchema({path: route.path, name: route.title, description: route.description,
      type: route.schemaType, locale: route.locale, mainEntity: catalog ? ref(catalog["@id"]!) : undefined}),
    catalog, ...offerings,
    // FAQ rich results are not a justified target for this commercial site; visible semantic FAQs suffice.
    options.faq ? buildFaqPageSchema(route.path, options.faq) : undefined,
  ]);
}

/**
 * Serialização segura para `<script type="application/ld+json">`.
 * Escapa `<`, `>`, `&` e separadores U+2028/U+2029, impedindo o fechamento
 * prematuro da tag (`</script>`) e injeção de HTML via conteúdo dinâmico.
 */
export function serializeJsonLd(data: JsonLdGraph | JsonLdNode): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
