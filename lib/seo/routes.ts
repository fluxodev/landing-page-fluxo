import { normalizePath } from "./url";

/**
 * Registro tipado de rotas institucionais da FLUXO 2.0.
 *
 * Status (nenhuma rota é publicada por estar cadastrada aqui):
 * - "planned":     planejada; não existe arquivo de rota em app/.
 * - "conditional": planejada e bloqueada por condição externa (ex.: autorização de cliente).
 * - "existing":    existe em app/, mas ainda não foi aprovada como publicação definitiva.
 * - "published":   publicada em produção com conteúdo definitivo aprovado — única
 *                  situação que habilita indexação, sitemap, breadcrumbs JSON-LD e links internos.
 *
 * Promover uma rota para "published" é decisão humana registrada no mesmo commit
 * em que a página definitiva entra em produção. Fonte dos títulos/descrições:
 * docs/SEO-AEO-STRATEGY.md §2 (sugestões sujeitas à revisão editorial).
 */

export type RouteStatus = "planned" | "conditional" | "existing" | "published";

export type PageSchemaType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export type RouteServiceInfo = {
  /** Nome exibido do serviço (CONTENT-STRATEGY.md §3.3–3.6). */
  readonly name: string;
  /** Categoria do serviço para Schema.org `serviceType`. */
  readonly serviceType: string;
};

export type RouteDefinition = {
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

export const routeRegistry = [
  {
    path: "/",
    status: "existing",
    label: "Início",
    title: "FLUXO | Desenvolvimento de Software Sob Medida e Sistemas",
    description:
      "Desenvolvimento de software sob medida, integrações e produtos digitais para transformar processos e acompanhar a evolução do seu negócio. Converse com a FLUXO.",
    schemaType: "WebPage",
    publicationCriteria: [
      "Promoção da homepage Mineral Glass (direção B) com budgets respeitados",
      "Canais de contato validados",
      "Revisão humana dos textos abaixo da dobra",
    ],
  },
  {
    path: "/sobre",
    status: "planned",
    label: "Sobre",
    title: "Sobre a FLUXO | Software House de Engenharia Sob Medida",
    description:
      "Conheça a visão de engenharia, os princípios técnicos e a forma de atuação da FLUXO no desenvolvimento e evolução de sistemas digitais sob demanda.",
    parent: "/",
    schemaType: "AboutPage",
    publicationCriteria: [
      "Conteúdo definitivo aprovado (sem UnderConstruction)",
      "Confirmação humana sobre liderança e localização",
      "Redirect /about-us → /sobre ativado no mesmo commit",
    ],
  },
  {
    path: "/servicos",
    status: "planned",
    label: "Serviços",
    title: "Serviços de Engenharia e Software Sob Demanda | FLUXO",
    description:
      "Sistemas sob medida, integrações via API, produtos digitais e modernização de sistemas legados planejados para o contexto real da sua empresa.",
    parent: "/",
    schemaType: "CollectionPage",
    publicationCriteria: [
      "Conteúdo completo aprovado",
      "Redirect /services → /servicos ativado no mesmo commit",
    ],
  },
  {
    path: "/servicos/software-sob-medida",
    status: "planned",
    label: "Software sob medida",
    title: "Desenvolvimento de Software Sob Medida para Empresas | FLUXO",
    description:
      "Projetamos e desenvolvemos sistemas web, portais e ferramentas internas aderentes às regras de negócio, permissões e fluxos da sua operação.",
    parent: "/servicos",
    schemaType: "WebPage",
    service: {
      name: "Desenvolvimento de software sob medida",
      serviceType: "Desenvolvimento de software sob medida",
    },
    publicationCriteria: ["Conteúdo próprio aprofundado e revisado", "Entregáveis técnicos confirmados"],
  },
  {
    path: "/servicos/integracoes-e-automacao",
    status: "planned",
    label: "Integrações e automação",
    title: "Integrações de Sistemas, APIs e Automação | FLUXO",
    description:
      "Conectamos ERPs, CRMs, meios de pagamento, bancos de dados e APIs externas para eliminar retrabalho manual e sincronizar dados com segurança.",
    parent: "/servicos",
    schemaType: "WebPage",
    service: {
      name: "Integrações e automação de processos",
      serviceType: "Integração de sistemas e automação de processos",
    },
    publicationCriteria: ["Conteúdo técnico aprovado", "Cenários de integração validados pela equipe"],
  },
  {
    path: "/servicos/produtos-digitais",
    status: "planned",
    label: "Produtos digitais",
    title: "Desenvolvimento de Produtos Digitais, Web e Mobile | FLUXO",
    description:
      "Da definição do escopo essencial ao produto em produção: construímos plataformas SaaS, aplicações web e mobile preparadas para evoluir.",
    parent: "/servicos",
    schemaType: "WebPage",
    service: {
      name: "Desenvolvimento de produtos digitais",
      serviceType: "Desenvolvimento de produtos digitais",
    },
    publicationCriteria: ["Conteúdo autoral revisado", "Escopo mobile nativo vs web confirmado"],
  },
  {
    path: "/servicos/modernizacao-de-sistemas",
    status: "planned",
    label: "Modernização de sistemas",
    title: "Modernização e Evolução de Sistemas Legados | FLUXO",
    description:
      "Reestruturação gradual de sistemas legados, melhoria de performance, novas APIs e atualização de interface sem paralisar a operação da empresa.",
    parent: "/servicos",
    schemaType: "WebPage",
    service: {
      name: "Modernização e evolução de sistemas",
      serviceType: "Modernização de sistemas legados",
    },
    publicationCriteria: ["Texto técnico aprovado", "Abordagens de migração validadas pela equipe"],
  },
  {
    path: "/projetos",
    status: "conditional",
    label: "Projetos",
    title: "Projetos e Estudos de Caso de Software | FLUXO",
    description:
      "Conheça projetos e soluções de software sob medida desenvolvidos pela FLUXO, com contexto real de negócio, decisões de arquitetura e entregas.",
    parent: "/",
    schemaType: "CollectionPage",
    publicationCriteria: ["BLOQUEIO: ao menos 1 estudo de caso real formalmente autorizado pelo cliente"],
  },
  {
    path: "/projetos/alfa-tabelas",
    status: "conditional",
    label: "Alfa Tabelas",
    title: "Case Alfa Tabelas | Software Sob Medida na Prática | FLUXO",
    description:
      "Veja como a FLUXO estruturou e desenvolveu uma solução sob medida para o contexto operacional da Alfa Tabelas.",
    parent: "/projetos",
    schemaType: "WebPage",
    publicationCriteria: [
      "BLOQUEIO ESTRITO: autorização expressa da Alfa Tabelas",
      "Aprovação humana integral de texto e imagens",
    ],
  },
  {
    path: "/como-trabalhamos",
    status: "planned",
    label: "Como trabalhamos",
    title: "Como Trabalhamos | Processo de Engenharia de Software | FLUXO",
    description:
      "Entenda como a FLUXO conduz projetos de software sob medida: diagnóstico, definição de escopo, ciclos de validação, entrega segura e evolução.",
    parent: "/",
    schemaType: "WebPage",
    publicationCriteria: ["Narrativa de processo aprovada e alinhada ao fluxo comercial real"],
  },
  {
    path: "/contato",
    status: "planned",
    label: "Contato",
    title: "Contato | Converse sobre seu Projeto de Software | FLUXO",
    description:
      "Fale com a FLUXO sobre desenvolvimento de software sob medida, integrações ou evolução de sistemas. Compartilhe seu contexto e agende uma conversa.",
    parent: "/",
    schemaType: "ContactPage",
    publicationCriteria: [
      "Formulário com entrega Resend validada (ou fallback íntegro)",
      "Canais de contato definitivos confirmados",
      "Redirect /quote → /contato e links internos atualizados no mesmo commit",
    ],
  },
  {
    path: "/privacidade",
    status: "planned",
    label: "Privacidade",
    title: "Política de Privacidade | FLUXO",
    description:
      "Saiba como a FLUXO coleta, utiliza e protege dados pessoais enviados pelo site institucional e canais de contato, em conformidade com a LGPD.",
    parent: "/",
    schemaType: "WebPage",
    publicationCriteria: [
      "Razão social, CNPJ e aprovação jurídica humana",
      "Publicada antes ou junto do formulário de contato",
    ],
  },
] as const satisfies readonly RouteDefinition[];

export type RoutePath = (typeof routeRegistry)[number]["path"];

export type LegacyRedirect = {
  readonly source: string;
  readonly destination: RoutePath;
  readonly permanent: true;
  /** Ativação explícita. Só pode ser `true` quando o destino estiver "published". */
  readonly enabled: boolean;
};

/** Plano de redirecionamentos (SEO-AEO-STRATEGY.md §3.5). Nenhum ativo nesta etapa. */
export const legacyRedirects = [
  { source: "/about-us", destination: "/sobre", permanent: true, enabled: false },
  { source: "/services", destination: "/servicos", permanent: true, enabled: false },
  { source: "/quote", destination: "/contato", permanent: true, enabled: false },
] as const satisfies readonly LegacyRedirect[];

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
    .map(({ source, destination, permanent }) => ({ source, destination, permanent }));
}

/** Validação de integridade do registro. Retorna lista de erros (vazia = válido). */
export function validateRouteRegistry(
  routes: readonly RouteDefinition[] = routeRegistry,
  redirects: readonly LegacyRedirect[] = legacyRedirects,
): string[] {
  const errors: string[] = [];
  const byPath = new Map<string, RouteDefinition>();

  for (const route of routes) {
    if (byPath.has(route.path)) errors.push(`Rota duplicada: ${route.path}`);
    byPath.set(route.path, route);
    try {
      if (normalizePath(route.path) !== route.path) errors.push(`Caminho não normalizado: ${route.path}`);
    } catch {
      errors.push(`Caminho inválido: ${route.path}`);
    }
    if (!route.title.includes("FLUXO")) errors.push(`Title sem a marca oficial: ${route.path}`);
    if (!route.description.trim()) errors.push(`Description vazia: ${route.path}`);
    if (route.lastModified && !/^\d{4}-\d{2}-\d{2}$/.test(route.lastModified)) {
      errors.push(`lastModified inválido em ${route.path}`);
    }
    if (route.lastModified && route.status !== "published") {
      errors.push(`lastModified definido em rota não publicada: ${route.path}`);
    }
  }

  for (const route of routes) {
    if (route.path === "/") {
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
    if (byPath.has(redirect.source)) errors.push(`Origem de redirect cadastrada como rota: ${redirect.source}`);
    if (redirect.enabled && destination?.status !== "published") {
      errors.push(`Redirect habilitado com destino não publicado: ${redirect.source}`);
    }
  }

  return errors;
}
