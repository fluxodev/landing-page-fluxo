import { getShowcaseProjects } from "./projects";

export function getCasesPreview(environment: string | undefined) {
  return environment === "development" ? getShowcaseProjects("preview") : [];
}

export const casesHero = {
  eyebrow: "NOSSOS CASES",
  description: "Desenvolvemos soluções digitais para desafios reais. Conheça projetos que conectam pessoas, simplificam operações e transformam necessidades de negócio em novas oportunidades.",
};

/** Approved local-review copy. Publication permissions remain in content/projects.ts. */
export const korusCase = {
  category: "GESTÃO EMPRESARIAL · VAREJO · TRANSFORMAÇÃO DIGITAL",
  name: "Korus",
  headline: "Menos complexidade. Mais controle para crescer.",
  participation: "Projeto desenvolvido em equipe",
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
