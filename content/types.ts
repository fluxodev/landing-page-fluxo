/**
 * Contratos da camada de conteúdo institucional da FLUXO 2.0.
 *
 * Esta camada é dados puros: não importa React, componentes, estilos nem
 * configuração de SEO. Qualquer consumidor (componentes, rotas, helpers de
 * dados estruturados) lê as coleções via `content/selectors.ts`.
 */

/**
 * Estado de validação editorial.
 * - approved:    aprovado pelo responsável da FLUXO; publicável.
 * - proposed:    proposta redigida, aguardando revisão humana; só aparece em preview.
 * - pending:     depende de decisão comercial/contratual/factual; nunca é exibido.
 * - conditional: depende de autorização externa ou de confirmação de dado; nunca é exibido.
 */
import type { Locale } from "../i18n/locales";

export type ContentStatus = "approved" | "proposed" | "pending" | "conditional";

/**
 * Estágio de consumo.
 * - published: somente `approved` (produção).
 * - preview:   `approved` + `proposed` (revisão interna/homologação).
 */
export type PublicationStage = "published" | "preview";

export interface Reviewable {
  status: ContentStatus;
  /** Decisão humana necessária para promover o item (obrigatória se pending/conditional). */
  pendingDecision?: string;
}

/** Linha simples de lista (problema atendido, aplicação, entregável). */
export interface ContentLine extends Reviewable {
  id: string;
  text: string;
}

/** Bloco com título e texto (dor, diferencial, etapa de metodologia). */
export interface ContentBlock extends Reviewable {
  id: string;
  title: string;
  text: string;
}

/** Ícones Lucide suportados pelas etapas de metodologia (dados puros, sem importar React). */
export type MethodologyIcon =
  | "Search"
  | "PenTool"
  | "Code2"
  | "Rocket"
  | "TrendingUp";

/** Etapa orientada a dados da jornada de desenvolvimento. */
export interface MethodologyStep extends ContentBlock {
  icon: MethodologyIcon;
}

/** Seção com título, introdução e blocos opcionais. */
export interface ContentSection<TItem extends Reviewable = ContentBlock> extends Reviewable {
  id: string;
  title: string;
  intro?: string;
  items: TItem[];
}

export const SERVICE_IDS = [
  "custom-software",
  "integration-automation",
  "digital-products",
  "systems-modernization",
  "institutional-sites",
  "landing-pages",
] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

/** Chamada para ação. `target` é lógico (não é URL); o roteamento pertence ao consumidor. */
export type CtaTarget = "contact" | "services" | "about" | "methodology";

export interface Cta extends Reviewable {
  id: string;
  label: string;
  target: CtaTarget;
}

export interface Service extends Reviewable {
  /** Identificador estável (nunca muda). */
  id: ServiceId;
  /** Presentation mapping; stable IDs point to approved home content, never copy it. */
  groupLabel?: string;
  homeItemIds?: readonly string[];
  axis?: "engineering" | "digital-presence";
  audience?: string;
  homeTitle?: string;
  homeSummary?: string;
  translations?: Partial<Record<Locale, ServiceTranslation>>;
  /** Identificador legado de serviço; grupo/âncora em /servicos, nunca página-filha. */
  slug: string;
  name: string;
  /** Oferta comercial: `approved` = pilar confirmado. O texto tem status próprio. */
  offering: "approved" | "pending";
  /** Descrição resumida (cards, home, listagens). */
  summary: string;
  /** Descrição detalhada em parágrafos (página do serviço). Complementa o resumo. */
  description: string[];
  problems: ContentLine[];
  applications: ContentLine[];
  /** Entregáveis sujeitos à validação; cada item tem status próprio. */
  deliverables: ContentLine[];
  /** Referências a `FaqItem.id`. */
  faqIds: string[];
  cta: { ctaId: string; topic: ServiceId };
}

/** Text only; IDs, offers, slugs and contractual gates belong to the canonical service. */
export interface ServiceTranslation extends Reviewable {
  name: string;
  groupLabel: string;
  summary: string;
  description: string[];
  audience: string;
  homeTitle: string;
  homeSummary: string;
  problems: Record<string, string>;
  applications: Record<string, string>;
  deliverables: Record<string, string>;
}

export type FaqCategory =
  | "geral"
  | "contratacao"
  | "desenvolvimento"
  | "prazos"
  | "orcamento"
  | "manutencao"
  | "sistemas-existentes"
  | "integracoes"
  | "propriedade-intelectual";

export interface FaqCopy extends Reviewable {
  question: string;
  answer: string;
  translations?: Partial<Record<Locale, Reviewable & {question: string; answer: string}>>;
}

export interface FaqItem extends FaqCopy {
  id: string;
  category: FaqCategory;
  /** A proposed revision never overwrites the currently approved copy. */
  proposedCopy?: FaqCopy;
}

/** Forma neutra de pergunta/resposta, sem acoplamento a componentes ou a schema.org. */
export interface QuestionAnswer {
  id: string;
  question: string;
  answer: string;
}

export type ProjectAuthorization =
  | { state: "authorized"; evidence: string }
  | { state: "pending"; pendingDecision: string }
  | { state: "denied"; reason?: string };

/**
 * Projeto/case. Campos descritivos são opcionais e só podem ser preenchidos com
 * fatos validados. Um registro nunca se torna público apenas por existir:
 * exige `authorization.state === "authorized"` E `status` compatível com o estágio.
 */
export interface Project extends Reviewable {
  id: string;
  slug: string;
  clientName: string;
  authorization: ProjectAuthorization;
  title?: string;
  summary?: string;
  sector?: string;
  serviceIds?: ServiceId[];
  challenge?: string;
  solution?: string;
  /** Presentation remains data-only; conceptual review is never publication consent. */
  showcase?: ProjectShowcase;
  /** Somente resultados verificáveis com fonte registrada. */
  results?: { text: string; source: string }[];
}

export interface AboutSection extends Reviewable {
  id: string;
  title: string;
  body?: string[];
  items?: ContentBlock[];
}

/** All claims here require editorial review independently of the visual prototype. */
export interface ProjectShowcase {
  category: string;
  headline: string;
  description: string;
  challenge: string;
  solution: string;
  solutionTitle?: string;
  participation: string;
  relationship: "unconfirmed" | "client" | "founder-project" | "professional-experience";
  features: string[];
  technologies: string[];
  logo?: { src: string; alt: string };
  desktopImage?: string;
  mobileImage?: string;
  demo: string;
  url?: string;
  cta?: { href: string; label: string };
  reviewOnly: boolean;
}
