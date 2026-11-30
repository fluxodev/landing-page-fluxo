import type { AboutSection, Reviewable } from "./types";

/** Página Sobre (docs/CONTENT-STRATEGY.md §4.1). */
export const aboutPage = {
  status: "proposed",
  headline: "Tecnologia construída com método, clareza e visão de continuidade.",
} as const satisfies Reviewable & { headline: string };

export const aboutSections: AboutSection[] = [
  {
    id: "who-we-are",
    status: "proposed",
    title: "Quem somos",
    body: [
      "A FLUXO é uma software house focada em desenvolvimento de software sob medida, integrações e evolução de produtos digitais. Trabalhamos para transformar demandas operacionais e estratégicas em sistemas claros, confiáveis e sustentáveis no longo prazo.",
    ],
  },
  {
    id: "engineering-view",
    status: "proposed",
    title: "Como enxergamos engenharia de software",
    items: [
      {
        id: "clarity-before-code",
        status: "proposed",
        title: "Clareza antes do código",
        text: "Bons sistemas começam por perguntas bem feitas sobre o processo e sobre quem vai usar a ferramenta todos os dias.",
      },
      {
        id: "technical-sobriety",
        status: "proposed",
        title: "Sobriedade técnica",
        text: "Arquitetura limpa, sem complexidade artificial que encareça a manutenção futura.",
      },
      {
        id: "continuous-evolution",
        status: "proposed",
        title: "Evolução contínua",
        text: "Um sistema bem projetado acompanha o amadurecimento da empresa sem precisar ser refeito a cada mudança.",
      },
    ],
  },
  {
    id: "leadership",
    status: "conditional",
    title: "Liderança",
    pendingDecision:
      "Confirmar se a página apresentará nome, cargo e resumo profissional dos responsáveis e fornecer os textos verificados. Não publicar bios genéricas.",
  },
  {
    id: "location",
    status: "conditional",
    title: "Localização e atuação",
    pendingDecision:
      "Confirmar a base institucional (ex.: Campinas — SP), se há endereço publicável e a abrangência de atendimento.",
  },
];
