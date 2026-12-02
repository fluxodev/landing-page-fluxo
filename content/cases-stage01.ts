import { getShowcaseProjects } from "./projects";
import type { PublicationStage } from "./types";

export interface CaseStudy {
  id: string;
  category: string;
  name: string;
  headline: string;
  intro?: string;
  logo: string;
  image?: { src: string; alt: string; width: number; height: number };
  demo?: "alfa-tabelas" | "korus" | "une";
  productLabel: string;
  productCaption: string;
  statement: [string, string];
  narrative: {
    title: string;
    paragraphs: { before: string; highlight?: string; after?: string }[];
    items?: readonly string[];
  }[];
  benefitsLabel?: string;
  benefits: {
    id: string;
    title: string;
    description: string;
    icon: "time" | "stock" | "productivity" | "service" | "calendar" | "growth";
    featured?: boolean;
    value: number;
    prefix: string;
    suffix: string;
  }[];
}

export function getCases(stage: PublicationStage = "published") {
  return getShowcaseProjects(stage);
}

export const casesHero = {
  eyebrow: "NOSSOS CASES",
  description: "Desenvolvemos soluções digitais para desafios reais. Conheça empresas que conectam pessoas, simplificam operações e transformam necessidades de negócio em novas oportunidades.",
};

/** Approved copy. Publication permissions remain in content/projects.ts. */
export const korusCase: CaseStudy = {
  id: "korus",
  logo: "/companies/korus/logo.svg",
  image: {src: "/cases/korus-dashboard.webp", alt: "Visão geral do Korus com produtos ativos e gráficos de criação de produtos e movimentações de estoque.", width: 800, height: 333},
  productLabel: "O KORUS POR DENTRO", productCaption: "Uma visão mais clara da operação.",
  statement: ["Informação conectada.", "Gestão com mais perspectiva."],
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
    { id: "case-time", title: "Menos tempo operacional", description: "Em rotinas administrativas e controles manuais da loja.", icon: "time", featured: true, value: 60, prefix: "", suffix: "%" },
    { id: "case-stock", title: "Menos divergências no estoque", description: "Mais precisão no registro de entradas, saídas e movimentações.", icon: "stock", value: 40, prefix: "", suffix: "%" },
    { id: "case-productivity", title: "Mais produtividade na rotina", description: "Com produtos, vendas, caixa e ordens de serviço integrados.", icon: "productivity", value: 35, prefix: "", suffix: "%" },
    { id: "case-service", title: "Menos tempo no atendimento", description: "Mais agilidade nas consultas de produtos, preços e serviços.", icon: "service", value: 50, prefix: "", suffix: "%" },
  ],
};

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
  benefits: [
    {id: "une-access", title: "Menos tempo no credenciamento", description: "Validação rápida de ingressos e listas com leitura por QR Code.", icon: "time", featured: true, value: 60, prefix: "", suffix: "%"},
    {id: "une-admin", title: "Menos tempo administrativo", description: "Eventos, equipes, cortesias e financeiro em uma única plataforma.", icon: "productivity", value: 50, prefix: "", suffix: "%"},
    {id: "une-sales", title: "Mais volume de vendas", description: "Jornada comercial fluida desde a descoberta até o pagamento.", icon: "service", value: 20, prefix: "", suffix: "%"},
    {id: "une-checks", title: "Menos conferências manuais", description: "Registro automatizado de vendas, acessos e divisão de recebíveis.", icon: "stock", value: 80, prefix: "", suffix: "%"},
  ],
};

export const alfaTabelasCase: CaseStudy = {
  id: "alfa-tabelas",
  category: "MERCADO IMOBILIÁRIO · INTELIGÊNCIA ARTIFICIAL · AUTOMAÇÃO",
  name: "Alfa Tabelas",
  headline: "Tecnologia que simplifica o mercado imobiliário.",
  logo: "/companies/alfa-tabelas/logo.png",
  demo: "alfa-tabelas",
  productLabel: "O ALFA TABELAS POR DENTRO",
  productCaption: "Documentos transformados em informações estruturadas.",
  statement: ["Menos burocracia. Mais produtividade.", "Mais oportunidades."],
  narrative: [
    {
      title: "O contexto",
      paragraphs: [
        {
          before: "Imobiliárias e corretores lidam diariamente com grandes volumes de tabelas, documentos e imagens espalhados na rotina comercial.",
        },
        {
          before: "O Alfa Tabelas centraliza essa operação para tornar o acesso aos imóveis ",
          highlight: "mais simples, inteligente e eficiente",
          after: ".",
        },
      ],
    },
    {
      title: "O desafio",
      paragraphs: [
        {
          before: "Reduzir processos manuais, ",
          highlight: "facilitar o cadastro e a consulta de imóveis",
          after: " e sustentar uma operação em evolução com segurança e confiabilidade.",
        },
      ],
    },
    {
      title: "A solução",
      paragraphs: [
        {
          before: "Evoluímos a plataforma reunindo processamento de PDFs com IA, ",
          highlight: "extração automatizada de dados",
          after: " e gestão centralizada de imóveis, imobiliárias, corretores, permissões e pagamentos em nuvem.",
        },
      ],
    },
    {
      title: "O resultado",
      paragraphs: [
        {
          before: "Menos atividades manuais e informações estruturadas para que os profissionais foquem no que importa: ",
          highlight: "atender clientes, negociar e fechar negócios",
          after: ".",
        },
      ],
    },
  ],
  benefits: [
    { id: "alfa-time", title: "Menos tempo operacional", description: "No cadastro de imóveis por meio da automação.", icon: "time", featured: true, value: 80, prefix: "", suffix: "%" },
    { id: "alfa-productivity", title: "Mais produtividade", description: "Na capacidade de processamento e cadastro de imóveis.", icon: "productivity", value: 5, prefix: "", suffix: "x" },
    { id: "alfa-monthly", title: "Economia mensal", description: "Em atividades manuais e repetitivas.", icon: "calendar", value: 120, prefix: "", suffix: "h" },
    { id: "alfa-annual", title: "Economia anual", description: "De trabalho operacional.", icon: "growth", value: 1440, prefix: "", suffix: "h" },
  ],
};

export const caseStudies: readonly CaseStudy[] = [alfaTabelasCase, korusCase, uneCase];
