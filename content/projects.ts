import type { Project, ProjectShowcase, PublicationStage } from "./types";

/**
 * Registro das empresas e cases apresentados no site.
 */
export const projects: Project[] = [
  {
    id: "alfa-tabelas",
    slug: "alfa-tabelas",
    clientName: "Alfa Tabelas",
    status: "approved",
    authorization: {
      state: "authorized",
      evidence: "Aprovação do responsável da FLUXO para publicação do case em 02/12/2026.",
    },
    title: "Tecnologia que simplifica o mercado imobiliário.",
    summary:
      "Inteligência artificial, automação documental e gestão centralizada para simplificar a rotina de imobiliárias e corretores.",
    showcase: {
      solutionTitle: "Documentos em dados estruturados.",
      category: "MERCADO IMOBILIÁRIO · IA & AUTOMAÇÃO",
      headline: "Tecnologia que simplifica o mercado imobiliário.",
      description:
        "Inteligência artificial, automação documental e gestão centralizada para simplificar a rotina de imobiliárias e corretores.",
      challenge:
        "Reduzir processos manuais e facilitar o cadastro e a consulta de imóveis com segurança.",
      solution:
        "Processamento de PDFs com IA, extração automática de tabelas e acervo centralizado.",
      participation: "Evolução tecnológica da plataforma pela FLUXO.",
      relationship: "client",
      features: [
        "Processamento de PDFs com IA",
        "Gestão centralizada de imóveis",
        "Automação documental",
      ],
      technologies: [],
      logo: { src: "/companies/alfa-tabelas/logo.png", alt: "Alfa Tabelas" },
      demo: "alfa-tabelas",
      reviewOnly: false,
    },
  },
  {
    id: "une", slug: "une", clientName: "UNE", status: "approved",
    authorization: { state: "authorized", evidence: "Aprovação do responsável da FLUXO para publicação do case em 01/12/2026." },
    showcase: {
      solutionTitle: "Pessoas. Lugares. Possibilidades.",
      category: "ENTRETENIMENTO & EXPERIÊNCIAS", headline: "O próximo encontro começa com uma descoberta.",
      description: "Eventos, horários e cardápios de cada casa reunidos em um mapa. Uma experiência digital para descobrir o que está acontecendo perto de você.",
      challenge: "Explorar formas de tornar a descoberta de experiências mais contextual e próxima.",
      solution: "Descoberta de lugares, agenda de eventos e cardápios em uma experiência integrada.",
      participation: "Autoria e participação institucional em validação.", relationship: "unconfirmed",
      features: ["Descoberta de eventos", "Mapa de experiências", "Agenda e cardápios"], technologies: [],
      logo: { src: "/companies/une/Logo.jpg", alt: "UNE" }, demo: "une", reviewOnly: false,
    },
  },
  {
    id: "korus", slug: "korus", clientName: "Korus", status: "approved",
    authorization: { state: "authorized", evidence: "Aprovação do responsável da FLUXO para publicação do case em 01/12/2026." },
    showcase: {
      solutionTitle: "Gestão que faz conexões.",
      category: "ERP PARA LOJAS DE CELULARES", headline: "Cada parte da operação. Uma visão em comum.",
      description: "Um ERP especializado em lojas de celulares, acessórios e assistência técnica. Produtos, estoque, vendas, caixa e serviços em uma visão da operação.",
      challenge: "Explorar uma visão centralizada de informações que atravessam diferentes áreas do negócio.",
      solution: "Catálogo, caixa e ordens de serviço conectados em um único ambiente.",
      participation: "Autoria e participação institucional em validação.", relationship: "unconfirmed",
      features: ["Produtos e estoque", "Vendas e caixa", "Ordens de serviço"], technologies: [],
      logo: { src: "/companies/korus/logo.svg", alt: "Korus" }, demo: "korus", reviewOnly: false,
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
