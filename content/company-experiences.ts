import { homePartners } from "./home-sections";
import { isVisible } from "./selectors";
import type { PublicationStage, Reviewable } from "./types";

export type ExperienceAuthorization = { state: "pending" | "authorized" | "denied"; evidence?: string };
export interface ExperienceAsset {
  src: string; alt: string; width: number; height: number;
  authorization: ExperienceAuthorization;
  reviewOnly?: boolean;
  surface?: "light" | "dark" | "blue" | "black";
}
export interface CompanyExperience extends Reviewable {
  id: string; name: string; alt: string;
  logo?: ExperienceAsset;
  image?: ExperienceAsset;
  segment?: string;
  relationship?: { kind: "client" | "project" | "startup" | "professional-experience"; label: string; status: Reviewable["status"] };
  description?: string;
  link?: { href: string; label: string; authorization: ExperienceAuthorization };
  authorization: ExperienceAuthorization;
}

const approvedCompanyAuthorization: ExperienceAuthorization = {
  state: "authorized",
  evidence: "Aprovação do responsável da FLUXO para exibição das empresas e marcas na homepage em 02/12/2026.",
};
const companyLogos: Record<string, ExperienceAsset> = {
  une: {src: "/companies/une/Logo.jpg", alt: "UNE", width: 257, height: 257, reviewOnly: false, surface: "black", authorization: approvedCompanyAuthorization},
  "alfa-tabelas": {src: "/companies/alfa-tabelas/logo.png", alt: "Alfa Tabelas", width: 500, height: 500, reviewOnly: false, surface: "blue", authorization: approvedCompanyAuthorization},
  korus: {src: "/companies/korus/logo.svg", alt: "Korus", width: 1500, height: 1500, reviewOnly: false, surface: "dark", authorization: approvedCompanyAuthorization},
  "zions-vision": {src: "/companies/zions-vision/logo.webp", alt: "Zions Vision", width: 554, height: 250, reviewOnly: false, surface: "dark", authorization: approvedCompanyAuthorization},
};
const companyDescriptions: Record<string, string> = {
  "zions-vision":
    "Empresa especializada em inteligência artificial para cidades inteligentes e grandes operações de segurança, transformando câmeras em ferramentas de monitoramento inteligente e proteção ativa.",

  korus:
    "Sistema de gestão empresarial (ERP) voltado a lojas de celulares, acessórios e assistências técnicas, centralizando a gestão de produtos, estoques, custos e preços para proporcionar maior controle operacional e financeiro.",

  une:
    "Plataforma de tecnologia para o setor de eventos, que transforma dados em informações estratégicas para auxiliar produtoras e casas de shows na tomada de decisões.",

  "alfa-tabelas":
    "Plataforma imobiliária que centraliza informações sobre imóveis de alto padrão na Baixada Santista, conectando investidores e imobiliárias da região.",
};
/** Owner-approved company showcase for the homepage orbit and anchored panels. */
export const companyExperiences: readonly CompanyExperience[] = ["alfa-tabelas", "une", "korus", "zions-vision"].map((id) => {
  const { name } = homePartners.find((item) => item.id === id)!;
  return { id, name, alt: name, description: companyDescriptions[id], logo: companyLogos[id], status: "approved", authorization: approvedCompanyAuthorization };
});
export function canShowExperienceAsset(asset: ExperienceAsset, stage: PublicationStage) {
  return (isAuthorized(asset.authorization) && !asset.reviewOnly) || (stage === "preview" && (isAuthorized(asset.authorization) || (asset.reviewOnly === true && asset.authorization.state === "pending")));
}
export function isAuthorized(authorization: ExperienceAuthorization) {
  return authorization.state === "authorized" && Boolean(authorization.evidence?.trim());
}
export function getCompanyExperiences(stage: PublicationStage = "published", items = companyExperiences) {
  return items.filter((item) => isVisible(item.status, stage) && item.authorization.state !== "denied" &&
    (stage === "preview" || (isAuthorized(item.authorization) &&
      (!item.relationship || item.relationship.status === "approved") &&
      (item.segment === undefined || Boolean(item.segment.trim())) &&
      Boolean(item.description?.trim()) && item.logo && !item.logo.reviewOnly && isAuthorized(item.logo.authorization) &&
      Boolean(item.logo.src.trim() && item.logo.alt.trim()) && item.logo.width > 0 && item.logo.height > 0)));
}

export interface ImpactMetric extends Reviewable {
  id: string; value?: number; prefix?: string; suffix?: string; unit: string;
  title: string; description: string; referencePeriod?: string; source?: string; scope?: string;
  approval: ExperienceAuthorization;
  variant: "obsidian" | "deep" | "white";
}
const impactConfirmation = {
  status: "approved" as const,
  source: "Responsável da FLUXO — confirmação direta no chat em 29/11/2026",
  approval: {state: "authorized" as const, evidence: "Responsável confirmou +1997 usuários ativos, +2 milhões de dados consultados e +120 melhorias em 29/11/2026. Período e escopo detalhado não informados."},
};
/** Owner-confirmed totals. A confirmation date is not a reporting period. */
export const impactMetrics: readonly ImpactMetric[] = [
  {...impactConfirmation, id: "queries", value: 2000000, prefix: "+", title: "Dados consultados", description: "Informação que apoia o dia a dia.", unit: "consultas", variant: "deep"},
  {...impactConfirmation, id: "active-users", value: 1997, prefix: "+", title: "Usuários ativos", description: "Pessoas que utilizam as soluções.", unit: "usuários", variant: "obsidian"},
  {...impactConfirmation, id: "improvements", value: 120, prefix: "+", title: "Melhorias entregues", description: "Evolução contínua em cada entrega.", unit: "melhorias", variant: "white"},
];
export function isConfirmedMetric(item: ImpactMetric) {
  return item.status === "approved" && isAuthorized(item.approval) && typeof item.value === "number" &&
    Number.isFinite(item.value) && item.value >= 0 && Boolean(item.source?.trim());
}
export function getImpactMetrics(stage: PublicationStage = "published", items = impactMetrics) {
  return items.filter((item) => item.approval.state !== "denied" && isVisible(item.status, stage) && (isConfirmedMetric(item) || stage === "preview"));
}
export const experienceCopy = {
  label: "Empresas e experiências", guideEyebrow: "CADA CONEXÃO, UM CONTEXTO", guideTitle: "Diferentes negócios. Novas possibilidades.",
  guideText: "Explore as conexões ao redor da FLUXO.", instruction: "Passe o cursor, use o teclado ou toque para explorar.",
  previous: "Conexão anterior", next: "Próxima conexão", pause: "Pausar rotação", play: "Reproduzir rotação", close: "Fechar informações",
  paused: "Rotação pausada", playing: "Rotação automática", reduced: "Movimento reduzido", position: "Conexão em destaque",
  segment: "Segmento", relationship: "Relação com a FLUXO", pending: "A confirmar", pendingDescription: "Informações desta experiência aguardam validação editorial.",
  preview: "Nomes em revisão. Marcas, imagens e relações institucionais aguardam validação e autorização.",
  impactEyebrow: "EVOLUÇÃO EM PERSPECTIVA", impactTitle: "O impacto de cada movimento.", metricPending: "Em validação", metricNote: "Valores, períodos e fontes serão apresentados após confirmação.",
} as const;
