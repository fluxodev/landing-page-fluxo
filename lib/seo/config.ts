/**
 * Configuração institucional central de SEO/AEO/GEO da FLUXO.
 *
 * Regra de integridade: somente fatos confirmados entram aqui. Campos ainda
 * dependentes de decisão humana (logo vetorial oficial, perfis sociais,
 * canais de contato definitivos, razão social, CNPJ, endereço) permanecem
 * vazios e são omitidos automaticamente dos metadados e do JSON-LD.
 * Ver docs/SEO-IMPLEMENTATION.md §7 e docs/AGENT-HANDOFF.md §7.2.
 */

export type OpenGraphImage = {
  /** Caminho relativo ao domínio (ex.: "/og/fluxo-1200x630.png") ou URL absoluta do mesmo domínio. */
  url: string;
  width: number;
  height: number;
  alt: string;
};

export type ContactPointConfig = {
  contactType: string;
  email?: string;
  telephone?: string;
  availableLanguage?: readonly string[];
};

export type SiteConfig = {
  /** Grafia oficial da marca (manual v1). */
  readonly name: string;
  /** Domínio preferencial proposto (HTTPS, sem barra final). */
  readonly url: string;
  readonly locale: string;
  readonly language: string;
  /** Definição de categoria da entidade (SEO-AEO-STRATEGY.md §4.2). */
  readonly description: string;
  /** Título padrão da homepage / fallback global. */
  readonly defaultTitle: string;
  readonly defaultDescription: string;
  /** Assinatura institucional oficial. */
  readonly slogan: string;
  /** Área de atendimento declarada (SEO-AEO-STRATEGY.md §1.1). */
  readonly areaServed: string;
  /** Imagens sociais institucionais geradas a partir do kit oficial Mineral Flow. */
  readonly defaultOgImage?: OpenGraphImage;
  readonly defaultTwitterImage?: OpenGraphImage;
  /** Logo institucional para JSON-LD. Indefinido até promoção do ativo oficial para public/. */
  readonly logo?: string;
  /** Perfis oficiais verificados (LinkedIn, GitHub...). Vazio até confirmação humana. */
  readonly sameAs: readonly string[];
  /** Canal de contato confirmado. Indefinido até validação do canal comercial definitivo. */
  readonly contactPoint?: ContactPointConfig;
};

export const siteConfig: SiteConfig = {
  name: "FLUXO",
  url: "https://sejafluxo.com",
  locale: "pt_BR",
  language: "pt-BR",
  description:
    "Software house independente com base em Campinas, São Paulo, especializada em software sob medida, sistemas personalizados, integrações, automações, aplicativos e sites profissionais, com atendimento a empresas de todo o Brasil.",
  defaultTitle: "FLUXO | Desenvolvimento de Software Sob Medida e Sistemas",
  defaultDescription:
    "Desenvolvimento de software sob medida para transformar processos e acompanhar a evolução do seu negócio.",
  slogan: "Ideias em movimento. Negócios em evolução.",
  areaServed: "BR",
  defaultOgImage: {url: "/og.png", width: 1200, height: 630, alt: "FLUXO — Systema"},
  defaultTwitterImage: {url: "/twitter-card.png", width: 1200, height: 630, alt: "FLUXO — Systema"},
  logo: "/brand/02-Logo-horizontal-colorida.png",
  sameAs: ["https://www.instagram.com/sejafluxo/"],
  contactPoint: undefined,
};
