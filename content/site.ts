import type {
  Cta,
  ContentSection,
  ContentBlock,
  MethodologyStep,
  Reviewable,
} from "./types";

export interface Hero extends Reviewable {
  /** Ausente por decisão aprovada: não há eyebrow acima do H1. */
  eyebrow?: never;
  headline: string;
  description: string;
  ctaId: string;
}

/** Hero aprovado (docs/CONTENT-STRATEGY.md §2). */
export const hero: Hero = {
  status: "approved",
  headline: "Software sob medida. Negócios em evolução.",
  description:
    "Desenvolvimento de software sob medida para transformar processos e acompanhar a evolução do seu negócio.",
  ctaId: "talk-to-fluxo",
};

/** Assinatura verbal institucional: uso único no fechamento/rodapé. */
export const signature = {
  status: "approved",
  text: "Ideias em movimento. Negócios em evolução.",
} as const satisfies Reviewable & { text: string };

/** Abertura cinematográfica institucional Systema Genesis (FLX-HOME-00). */
export const systemaGenesis = {
  status: "approved",
  message: "Tudo começa com uma ideia.",
  skipLabel: "Acessar o site",
  skipAriaLabel: "Pular abertura e ir diretamente para o conteúdo",
} as const satisfies Reviewable & {
  message: string;
  skipLabel: string;
  skipAriaLabel: string;
};

export const ctas: Cta[] = [
  {
    id: "talk-to-fluxo",
    label: "Converse com a FLUXO",
    target: "contact",
    status: "approved",
  },
  {
    id: "see-services",
    label: "Conheça os serviços",
    target: "services",
    status: "proposed",
  },
  {
    id: "see-methodology",
    label: "Veja como trabalhamos",
    target: "methodology",
    status: "proposed",
  },
  {
    id: "direct-email",
    label: "Escrever por e-mail",
    target: "contact",
    status: "conditional",
    pendingDecision:
      "Confirmar o endereço de e-mail comercial definitivo e o domínio remetente no Resend.",
  },
];

/** Apresentação institucional (docs/CONTENT-STRATEGY.md §3.1). */
export const presentation = {
  status: "proposed",
  title: "Engenharia de software próxima da operação real.",
  paragraphs: [
    "A FLUXO é uma software house dedicada a projetar, construir e evoluir sistemas digitais sob demanda. Atuamos ao lado de empresas que precisam organizar operações complexas, conectar informações dispersas ou tirar novos produtos digitais do papel com base técnica sólida.",
    "Em vez de adaptar a sua rotina a ferramentas rígidas, desenhamos o software a partir das regras, prioridades e fluxos reais do seu negócio.",
  ],
} as const satisfies Reviewable & { title: string; paragraphs: string[] };

/** Proposta de valor: pontos curtos derivados da apresentação e dos diferenciais. */
export const valueProposition: ContentSection = {
  id: "value-proposition",
  status: "proposed",
  title: "O software acompanha o seu processo, não o contrário.",
  items: [
    {
      id: "rules-first",
      status: "proposed",
      title: "Regras do seu negócio em primeiro lugar",
      text: "O sistema nasce das regras, prioridades e fluxos reais da operação.",
    },
    {
      id: "connected-information",
      status: "proposed",
      title: "Informação conectada",
      text: "Dados que estavam espalhados passam a conversar entre si, com menos redigitação.",
    },
    {
      id: "built-to-evolve",
      status: "proposed",
      title: "Preparado para evoluir",
      text: "Uma base técnica organizada que recebe novas funcionalidades conforme a empresa amadurece.",
    },
  ],
};

/** Problemas empresariais (docs/CONTENT-STRATEGY.md §3.2). */
export const businessProblems: ContentSection = {
  id: "business-problems",
  status: "proposed",
  title: "Sinais de que a operação cresceu além das ferramentas atuais.",
  intro:
    "Muitas empresas convivem diariamente com retrabalho silencioso porque seus processos evoluíram mais rápido do que os sistemas que os sustentam.",
  items: [
    {
      id: "fragmented-operation",
      status: "proposed",
      title: "Operação fragmentada em planilhas e mensagens",
      text: "Informações críticas espalhadas entre arquivos paralelos, e-mails e conversas dificultam saber o estado real de pedidos, prazos e aprovações.",
    },
    {
      id: "disconnected-systems",
      status: "proposed",
      title: "Sistemas que não conversam entre si",
      text: "A equipe precisa digitar os mesmos dados em mais de uma plataforma, aumentando erros manuais e atrasando entregas.",
    },
    {
      id: "off-the-shelf-limits",
      status: "proposed",
      title: "Limites de softwares de prateleira",
      text: "Ferramentas prontas atendem o básico, mas travam regras comerciais específicas, cálculos próprios ou fluxos particulares da sua empresa.",
    },
    {
      id: "hard-to-maintain-legacy",
      status: "proposed",
      title: "Sistemas antigos difíceis de manter",
      text: "Plataformas internas criadas há anos, que ninguém consegue atualizar com segurança e que impedem o lançamento de melhorias.",
    },
  ],
};

/**
 * Experiência aplicada. Depende de projetos autorizados (content/projects.ts):
 * a seção só deve ser renderizada quando `getPublicProjects()` não for vazio.
 */
export const appliedExperience: ContentSection = {
  id: "applied-experience",
  status: "conditional",
  pendingDecision:
    "Nenhum projeto está autorizado para publicação. Definir quais projetos podem ser exibidos e com quais informações.",
  title: "Experiência aplicada",
  items: [],
};

/** Metodologia (docs/CONTENT-STRATEGY.md §3.7). A ordem do array é a ordem das etapas. */
export const methodology: ContentSection<MethodologyStep> = {
  id: "methodology",
  status: "approved",
  title: "Processo claro, do diagnóstico à evolução em uso.",
  intro:
    "Você acompanha as decisões técnicas e valida entregas concretas ao longo do projeto, sem caixas-pretas.",
  items: [
    {
      id: "immersion-discovery",
      status: "approved",
      icon: "Search",
      title: "Imersão e descoberta",
      text: "Antes de escrever a primeira linha de código, buscamos compreender seu negócio, seus processos e os desafios que precisam ser resolvidos. A tecnologia começa pelo entendimento do problema.",
    },
    {
      id: "strategy-design",
      status: "approved",
      icon: "PenTool",
      title: "Estratégia e design",
      text: "Transformamos necessidades em um plano de execução, definindo prioridades, arquitetura, funcionalidades e experiências alinhadas aos objetivos do negócio.",
    },
    {
      id: "development",
      status: "approved",
      icon: "Code2",
      title: "Desenvolvimento",
      text: "Construímos soluções com propósito, qualidade de engenharia e transparência, permitindo que você acompanhe a evolução do seu projeto ao longo do desenvolvimento.",
    },
    {
      id: "validation-deployment",
      status: "approved",
      icon: "Rocket",
      title: "Validação e implantação",
      text: "Validamos funcionalidades, segurança, desempenho e experiência de uso, preparando a solução para sua implantação e operação.",
    },
    {
      id: "continuous-evolution",
      status: "approved",
      icon: "TrendingUp",
      title: "Evolução contínua",
      text: "O lançamento não precisa ser o fim da jornada. Planejamos a evolução da tecnologia para acompanhar novas necessidades, oportunidades e o crescimento do negócio.",
    },
  ],
};

/** Diferenciais (docs/CONTENT-STRATEGY.md §3.8). */
export const differentiators: ContentSection = {
  id: "differentiators",
  status: "proposed",
  title: "Decisões de engenharia pensadas para durar.",
  items: [
    {
      id: "technology-serves-problem",
      status: "proposed",
      title: "Tecnologia subordinada ao problema",
      text: "Escolhemos stack, banco de dados e infraestrutura pelo que faz sentido para o contexto e a manutenção do cliente, não por modismo.",
    },
    {
      id: "readable-documented-code",
      status: "proposed",
      title: "Código legível e documentado",
      text: "Arquitetura modular que facilita futuras evoluções e evita dependências obscuras.",
    },
    {
      id: "performance-accessibility-security",
      status: "proposed",
      title: "Performance, acessibilidade e segurança desde a base",
      text: "Atenção a tempo de carregamento, responsividade, boas práticas de autenticação, controle de permissões e proteção de dados conforme a LGPD.",
    },
    {
      id: "direct-communication",
      status: "proposed",
      title: "Comunicação direta com quem constrói",
      text: "Alinhamento transparente sobre escopo, escolhas técnicas, riscos e próximos passos.",
    },
  ] satisfies ContentBlock[],
};

/** CTA final da homepage (docs/CONTENT-STRATEGY.md §3.10). */
export const finalCta = {
  status: "approved",
  title: "Tem um processo para destravar ou um produto para construir?",
  text: "Conte o cenário atual da sua empresa. A primeira conversa serve para entender o desafio técnico e avaliar o caminho mais adequado.",
  primaryCtaId: "talk-to-fluxo",
  secondaryCtaId: "direct-email",
} as const satisfies Reviewable & {
  title: string;
  text: string;
  primaryCtaId: string;
  secondaryCtaId: string;
};
