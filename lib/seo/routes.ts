import { pageEditorialProposals } from "../../content/page-editorial";
import { normalizePath } from "./url";
import { DEFAULT_LOCALE, type Locale } from "../../i18n/locales";

/** The only commercial route registry. Draft versions never become public links automatically. */
export type PageId = "home" | "services" | "cases" | "contact";

export type RouteStatus = "planned" | "conditional" | "existing" | "published";

export type PageSchemaType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export type RouteServiceInfo = {
  /** Nome exibido do serviço (CONTENT-STRATEGY.md §3.3–3.6). */
  readonly name: string;
  /** Categoria do serviço para Schema.org `serviceType`. */
  readonly serviceType: string;
};

export type RouteDefinition = {
  readonly id: PageId;
  readonly locale: Locale;
  readonly internalPath: string;
  readonly path: string;
  readonly status: RouteStatus;
  /** Rótulo curto para breadcrumbs e navegação. */
  readonly label: string;
  /** Title completo (usado como `title.absolute`, independente do template do layout). */
  readonly title: string;
  readonly description: string;
  readonly parent?: string;
  readonly schemaType: PageSchemaType;
  readonly service?: RouteServiceInfo;
  /** Data ISO (AAAA-MM-DD) da última revisão editorial real. Nunca usar `new Date()`. */
  readonly lastModified?: string;
  /** Critérios objetivos que precisam ser cumpridos antes de "published". */
  readonly publicationCriteria: readonly string[];
};

/** Content/layout/slugs approved in Lote 03. Published means locally available, not deployed. */
export const routeRegistry: readonly RouteDefinition[] = [...(["pt-BR", "en"] as const).flatMap(locale =>
  (["home", "services", "cases"] as const).map(id => ({
    id, locale,
    internalPath: id === "home" ? "/" : id === "services" ? "/servicos" : "/cases",
    path: id === "home" ? locale === "en" ? "/en" : "/" : `${locale === "en" ? "/en" : ""}/${id === "services" ? locale === "en" ? "services" : "servicos" : "cases"}`,
    status: "published" as const,
    label: id === "home" ? locale === "en" ? "Home" : "Início" : id === "services" ? locale === "en" ? "Services" : "Serviços" : "Cases",
    title: pageEditorialProposals[id][locale].title,
    description: pageEditorialProposals[id][locale].description,
    schemaType: id === "cases" ? "CollectionPage" as const : "WebPage" as const,
    ...(id !== "home" ? {parent: locale === "en" ? "/en" : "/"} : {}),
    publicationCriteria: [],
  })),
), ...(["pt-BR", "en"] as const).map(locale => ({
  id: "contact" as const,
  locale,
  internalPath: "/contato",
  path: locale === "en" ? "/en/contact" : "/contato",
  status: "published" as const,
  label: locale === "en" ? "Contact" : "Contato",
  title: pageEditorialProposals.contact[locale].title,
  description: pageEditorialProposals.contact[locale].description,
  schemaType: "ContactPage" as const,
  parent: locale === "en" ? "/en" : "/",
  publicationCriteria: [],
}))];

export type RoutePath = (typeof routeRegistry)[number]["path"];
export type LegacyRedirect = {
  readonly source: string;
  readonly destination: string;
  readonly fragment?: string;
  readonly permanent: true;
  readonly enabled: boolean;
};

/** Founder-approved migrations, only active while their completed destinations are published. */
export const legacyRedirects: readonly LegacyRedirect[] = [
  { source: "/services", destination: "/servicos", permanent: true, enabled: true },
  { source: "/quote", destination: "/", fragment: "contato", permanent: true, enabled: true },
];

export function getPageRoute(id: PageId, locale: Locale = DEFAULT_LOCALE): RouteDefinition {
  return routeRegistry.find(route => route.id === id && route.locale === locale)!;
}

/** Derived next-intl pathnames; no second URL catalog. */
export function getLocalizedPathnames(): Record<string, Record<Locale, string>> {
  return Object.fromEntries(routeRegistry.filter(route => route.locale === DEFAULT_LOCALE).map(route => [
    route.internalPath,
    Object.fromEntries(routeRegistry.filter(version => version.id === route.id).map(version => [
      version.locale, version.locale === DEFAULT_LOCALE ? version.path : version.path.slice(`/${version.locale}`.length) || "/",
    ])),
  ])) as Record<string, Record<Locale, string>>;
}

const routesByPath: ReadonlyMap<string, RouteDefinition> = new Map(
  (routeRegistry as readonly RouteDefinition[]).map((route) => [route.path, route]),
);

export function getAllRoutes(): readonly RouteDefinition[] {
  return routeRegistry;
}

/** Busca tolerante (normaliza o caminho). Retorna `undefined` se não cadastrado. */
export function findRoute(path: string): RouteDefinition | undefined {
  return routesByPath.get(normalizePath(path));
}

/** Busca estrita por caminho tipado. */
export function getRoute(path: RoutePath): RouteDefinition {
  const route = routesByPath.get(path);
  if (!route) throw new Error(`Rota não cadastrada: ${path}`);
  return route;
}

export function isRoutePublished(path: string): boolean {
  return findRoute(path)?.status === "published";
}

/** Rotas aptas a indexação/sitemap/links internos: exclusivamente "published". */
export function getPublishedRoutes(routes: readonly RouteDefinition[] = routeRegistry): readonly RouteDefinition[] {
  return routes.filter((route) => route.status === "published");
}

export function getChildRoutes(path: string): readonly RouteDefinition[] {
  const parent = normalizePath(path);
  return routeRegistry.filter((route: RouteDefinition) => route.parent === parent);
}

export type BreadcrumbItem = { readonly name: string; readonly path: string };

/** Trilha da raiz até a rota (inclusive). Retorna [] para rotas não cadastradas. */
export function getBreadcrumbTrail(path: string): readonly BreadcrumbItem[] {
  const trail: BreadcrumbItem[] = [];
  const visited = new Set<string>();
  let current = findRoute(path);
  while (current && !visited.has(current.path)) {
    visited.add(current.path);
    trail.unshift({ name: current.label, path: current.path });
    current = current.parent ? routesByPath.get(current.parent) : undefined;
  }
  return trail;
}

/**
 * Redirects prontos para `next.config.ts > redirects()`.
 * Retorna somente os explicitamente habilitados cujo destino esteja publicado.
 */
export function getActiveRedirects(): { source: string; destination: string; permanent: boolean }[] {
  return legacyRedirects
    .filter((r: LegacyRedirect) => r.enabled && isRoutePublished(r.destination))
    .map(({ source, destination, fragment, permanent }) => ({ source, destination: destination + (fragment ? `#${fragment}` : ""), permanent }));
}

/** Validação de integridade do registro. Retorna lista de erros (vazia = válido). */
export function validateRouteRegistry(
  routes: readonly RouteDefinition[] = routeRegistry,
  redirects: readonly LegacyRedirect[] = legacyRedirects,
): string[] {
  const errors: string[] = [];
  const byPath = new Map<string, RouteDefinition>();

  const versions = new Set<string>();
  for (const route of routes) {
    const version = `${route.id}:${route.locale}`;
    if (versions.has(version)) errors.push(`Versão duplicada: ${version}`);
    versions.add(version);
    if (byPath.has(route.path)) errors.push(`Rota duplicada: ${route.path}`);
    byPath.set(route.path, route);
    try {
      if (normalizePath(route.path) !== route.path) errors.push(`Caminho não normalizado: ${route.path}`);
    } catch {
      errors.push(`Caminho inválido: ${route.path}`);
    }
    if (route.status === "published" && !route.title.toUpperCase().includes("FLUXO")) errors.push(`Title sem a marca oficial: ${route.path}`);
    if (route.status === "published" && !route.description.trim()) errors.push(`Description vazia: ${route.path}`);
    if (route.lastModified && !/^\d{4}-\d{2}-\d{2}$/.test(route.lastModified)) {
      errors.push(`lastModified inválido em ${route.path}`);
    }
    if (route.lastModified && route.status !== "published") {
      errors.push(`lastModified definido em rota não publicada: ${route.path}`);
    }
  }

  for (const route of routes) {
    if (route.id === "home") {
      if (route.parent) errors.push("A raiz não pode ter parent");
      continue;
    }
    if (!route.parent) {
      errors.push(`Rota sem parent: ${route.path}`);
      continue;
    }
    const parent = byPath.get(route.parent);
    if (!parent) errors.push(`Parent inexistente para ${route.path}: ${route.parent}`);
    else if (route.status === "published" && parent.status !== "published") {
      errors.push(`Rota publicada com parent não publicado: ${route.path}`);
    }
  }

  for (const redirect of redirects) {
    const destination = byPath.get(redirect.destination);
    if (!destination) errors.push(`Redirect para rota inexistente: ${redirect.source}`);
    if (redirect.fragment && !/^[a-z][a-z0-9-]*$/.test(redirect.fragment)) errors.push(`Fragmento inválido: ${redirect.source}`);
    if (byPath.has(redirect.source)) errors.push(`Origem de redirect cadastrada como rota: ${redirect.source}`);
    if (redirect.enabled && destination?.status !== "published") {
      errors.push(`Redirect habilitado com destino não publicado: ${redirect.source}`);
    }
  }

  return errors;
}
