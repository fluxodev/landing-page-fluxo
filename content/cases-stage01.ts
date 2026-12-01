import { getShowcaseProjects } from "./projects";
import type { PublicationStage } from "./types";

export interface CaseStudy {
  id: string;
  category: string;
  name: string;
  headline: string;
  logo: string;
  image: { src: string; alt: string; width: number; height: number };
  productLabel: string;
  productCaption: string;
  statement: [string, string];
  narrative: { title: string; paragraphs: {before: string; highlight?: string; after?: string}[] }[];
  benefitsLabel: string;
  benefits: {id: string; title: string; description: string; icon: "time" | "stock" | "productivity" | "service"; featured?: boolean; value: number; prefix: string; suffix: string}[];
}

export function getCases(stage: PublicationStage = "published") {
  return getShowcaseProjects(stage);
}

export const casesHero = {
  eyebrow: "NOSSOS CASES",
  description: "Desenvolvemos soluções digitais para desafios reais. Conheça empresas que conectam pessoas, simplificam operações e transformam necessidades de negócio em novas oportunidades.",
};

/** Approved local-review copy. Publication permissions remain in content/projects.ts. */
export const korusCase: CaseStudy = {
  id: "korus",
  logo: "/companies/korus/logo.svg",
  image: {src: "/cases/korus-dashboard.webp", alt: "Visão geral do Korus com produtos ativos e gráficos de criação de produtos e movimentações de estoque.", width: 800, height: 333},
  productLabel: "O KORUS POR DENTRO", productCaption: "Uma visão mais clara da operação.",
  statement: ["Informação conectada.", "Gestão com mais perspectiva."],
  benefitsLabel: "METAS DE REFERÊNCIA",
  category: "GESTÃO EMPRESARIAL · VAREJO · TRANSFORMAÇÃO DIGITAL",
  name: "Korus",
  headline: "Menos complexidade. Mais controle para crescer.",
  narrative: [
    { title: "O contexto", paragraphs: [
      { before: "Lojas de celulares, acessórios e assistências técnicas precisam administrar produtos, estoques, atendimentos e diferentes processos operacionais." },
      { before: "Quando essas informações estão espalhadas entre planilhas e controles manuais, ", highlight: "decisões simples se tornam complexas", after: " e o crescimento do negócio passa a exigir cada vez mais esforço." },
    ] },
    { title: "O desafio", paragraphs: [{ before: "Conectar diferentes áreas da operação sem tornar a gestão mais complicada, oferecendo aos gestores maior clareza sobre seus negócios e ", highlight: "reduzindo a dependência de processos manuais", after: "." }] },
    { title: "A solução", paragraphs: [{ before: "O Korus reúne produtos, estoques, movimentações e serviços em ", highlight: "um único ambiente digital", after: ", conectando pessoas e processos para proporcionar uma gestão mais organizada." }] },
    { title: "O resultado", paragraphs: [{ before: "Uma plataforma que estabelece as bases para uma operação integrada, rastreável e preparada para ", highlight: "acompanhar o crescimento do negócio", after: "." }] },
  ],
  benefits: [
    { id: "case-time", title: "Tempo operacional", description: "Menos dependência de controles manuais.", icon: "time", featured: true, value: 60, prefix: "−", suffix: "%" },
    { id: "case-stock", title: "Controle de estoque", description: "Menos divergências nos registros e movimentações.", icon: "stock", value: 40, prefix: "−", suffix: "%" },
    { id: "case-productivity", title: "Produtividade operacional", description: "Pessoas e processos no mesmo ambiente.", icon: "productivity", value: 35, prefix: "+", suffix: "%" },
    { id: "case-service", title: "Agilidade no atendimento", description: "Menos tempo em consultas e registros operacionais.", icon: "service", value: 50, prefix: "−", suffix: "%" },
  ],
};

/** Percentages describe the hypothetical scenario supplied by the owner, not measured results. */
export const uneCase: CaseStudy = {
  id: "une",
  category: "SAAS · ENTRETENIMENTO · GESTÃO OPERACIONAL · INTELIGÊNCIA DE NEGÓCIOS",
  name: "UNE",
  headline: "O sistema operacional do entretenimento.",
  logo: "/companies/une/Logo.jpg",
  image: {src: "/cases/une-dashboard.webp", alt: "Dashboard da UNE: visão geral de eventos, filtros por período e indicadores de receita, ingressos vendidos e compradores. A captura mostra uma operação sem compras no período.", width: 1280, height: 630},
  productLabel: "A UNE POR DENTRO", productCaption: "Toda a jornada. Uma única visão.",
  statement: ["Menos complexidade operacional.", "Mais controle. Melhores decisões."],
  narrative: [
    {title: "O contexto", paragraphs: [
      {before: "Produtoras de eventos e casas de show lidam com vendas, pagamentos, equipes e públicos em ferramentas diferentes."},
      {before: "A UNE conecta essa jornada, ", highlight: "centralizando a gestão do entretenimento", after: " em uma única plataforma para produtores, estabelecimentos e consumidores."},
    ]},
    {title: "O desafio", paragraphs: [
      {before: "Ir ", highlight: "além da comercialização de ingressos", after: ": integrar divulgação, vendas, controle de acesso e gestão financeira, atendendo diferentes estabelecimentos com uma experiência simples e segura."},
    ]},
    {title: "A solução", paragraphs: [
      {before: "A UNE reúne eventos, ingressos, pagamentos, divisão de recebíveis e acesso por QR Code em ", highlight: "um único ecossistema", after: ". Equipes, listas VIP, cortesias, cardápios digitais e descoberta de eventos completam a operação."},
    ]},
    {title: "O resultado", paragraphs: [
      {before: "Uma operação integrada, com informações comerciais e financeiras acessíveis para ", highlight: "decisões mais claras", after: ". Menos ferramentas desconectadas e mais controle sobre cada etapa do evento."},
    ]},
  ],
  benefitsLabel: "CENÁRIO DE REFERÊNCIA",
  benefits: [
    {id: "une-access", title: "Tempo de credenciamento", description: "Digitalização do controle de acesso.", icon: "time", featured: true, value: 60, prefix: "−", suffix: "%"},
    {id: "une-admin", title: "Tempo administrativo", description: "Centralização e automação de processos.", icon: "productivity", value: 50, prefix: "−", suffix: "%"},
    {id: "une-sales", title: "Volume de vendas", description: "Cenário de melhoria da jornada comercial.", icon: "service", value: 20, prefix: "+", suffix: "%"},
    {id: "une-checks", title: "Conferências manuais", description: "Automação do registro de pagamentos e ingressos.", icon: "stock", value: 80, prefix: "−", suffix: "%"},
  ],
};

export const caseStudies: readonly CaseStudy[] = [korusCase, uneCase];
