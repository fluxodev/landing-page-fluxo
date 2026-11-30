import type { Project, ProjectShowcase, PublicationStage } from "./types";

/**
 * Registro de projetos e cases. Ter um registro aqui NÃO torna o projeto
 * visível: `getPublicProjects()` exige autorização formal registrada.
 * Não preencher título, resumo, funcionalidades ou resultados sem validação.
 */
export const projects: Project[] = [
  {
    id: "alfa-tabelas",
    slug: "alfa-tabelas",
    clientName: "Alfa Tabelas",
    status: "pending",
    authorization: {
      state: "pending",
      pendingDecision:
        "Obter autorização formal do cliente e validar escopo real entregue, problema resolvido, autoria e o que pode ser tornado público (telas, resultados).",
    },
    pendingDecision:
      "Nenhum dado do projeto foi validado. Preencher somente após autorização e revisão humana.",
  },
  {
    id: "une", slug: "une", clientName: "UNE", status: "proposed",
    authorization: { state: "pending", pendingDecision: "Validar interface, funcionalidades, autoria, vínculo institucional e consentimento de publicação." },
    showcase: {
      solutionTitle: "Pessoas. Lugares. Possibilidades.",
      category: "ENTRETENIMENTO & EXPERIÊNCIAS", headline: "O próximo encontro começa com uma descoberta.",
      description: "Eventos, horários e cardápios de cada casa reunidos em um mapa. Uma experiência digital para descobrir o que está acontecendo perto de você.",
      challenge: "Explorar formas de tornar a descoberta de experiências mais contextual e próxima.",
      solution: "Descoberta de lugares, agenda de eventos e cardápios, conforme a referência visual fornecida.",
      participation: "Autoria e participação institucional em validação.", relationship: "unconfirmed",
      features: ["Descoberta de eventos", "Mapa de experiências", "Agenda e cardápios"], technologies: [],
      logo: { src: "/companies/une/Logo.jpg", alt: "UNE" }, demo: "une", reviewOnly: true,
    },
  },
  {
    id: "korus", slug: "korus", clientName: "Korus", status: "proposed",
    authorization: { state: "pending", pendingDecision: "Validar escopo entregue, interfaces, autoria, relação com a FLUXO e autorização de publicação." },
    showcase: {
      solutionTitle: "Gestão que faz conexões.",
      category: "ERP PARA LOJAS DE CELULARES", headline: "Cada parte da operação. Uma visão em comum.",
      description: "Um ERP especializado em lojas de celulares, acessórios e assistência técnica. Produtos, estoque, vendas, caixa e serviços em uma visão da operação.",
      challenge: "Explorar uma visão centralizada de informações que atravessam diferentes áreas do negócio.",
      solution: "Catálogo, caixa e ordens de serviço conectados, conforme a referência visual fornecida.",
      participation: "Autoria e participação institucional em validação.", relationship: "unconfirmed",
      features: ["Produtos e estoque", "Vendas e caixa", "Ordens de serviço"], technologies: [],
      logo: { src: "/companies/korus/logo.svg", alt: "Korus" }, demo: "korus", reviewOnly: true,
    },
  },
];

export type ShowcaseProject = Project & { showcase: ProjectShowcase };
/** The local review collection is explicit; public visibility requires BOTH gates. */
export function getShowcaseProjects(stage: PublicationStage = "published", items: readonly Project[] = projects): ShowcaseProject[] {
  return items.filter((item): item is ShowcaseProject => {
    if (!item.showcase || !["approved", "proposed"].includes(item.status) || item.authorization.state === "denied") return false;
    if (stage === "preview" && item.showcase.reviewOnly) return true;
    return item.status === "approved" && !item.showcase.reviewOnly && item.authorization.state === "authorized" && Boolean(item.authorization.evidence.trim());
  });
}
