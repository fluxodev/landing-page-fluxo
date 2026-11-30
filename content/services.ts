import type { Service, ServiceId } from "./types";

/**
 * Os quatro pilares comerciais. `offering: "approved"` confirma o pilar;
 * o texto de cada item tem seu próprio status. Capacidades ainda não
 * confirmadas aparecem com status `pending` e não são exibidas.
 * Fonte: docs/CONTENT-STRATEGY.md §3.3 a §3.6.
 */
export const services: Service[] = [
  {
    id: "custom-software",
    slug: "software-sob-medida",
    name: "Desenvolvimento de software sob medida",
    status: "proposed",
    offering: "approved",
    summary:
      "Sistemas web, painéis operacionais, portais de clientes e ferramentas internas desenhados em torno das regras e fluxos específicos da sua empresa.",
    description: [
      "Construímos sistemas sob medida para operações que exigem aderência exata às suas regras de negócio. Isso inclui portais B2B, plataformas internas de gestão operacional, fluxos de aprovação, painéis de acompanhamento e sistemas comerciais com cálculos ou permissões específicas.",
      "O projeto nasce do entendimento de quem usa o sistema no dia a dia — reduzindo etapas desnecessárias, centralizando dados confiáveis e preparando uma arquitetura que pode receber novas funcionalidades conforme a operação amadurece.",
    ],
    problems: [
      { id: "cs-problem-spreadsheets", status: "proposed", text: "Operação dividida entre planilhas, e-mails e conversas." },
      { id: "cs-problem-rules", status: "proposed", text: "Regras comerciais, cálculos ou permissões que ferramentas prontas não atendem." },
    ],
    applications: [
      { id: "cs-app-b2b-portals", status: "proposed", text: "Portais B2B e portais de clientes." },
      { id: "cs-app-internal", status: "proposed", text: "Plataformas internas de gestão operacional." },
      { id: "cs-app-approvals", status: "proposed", text: "Fluxos de aprovação e painéis de acompanhamento." },
      { id: "cs-app-commercial", status: "proposed", text: "Sistemas comerciais com cálculos ou permissões específicas." },
    ],
    deliverables: [
      { id: "cs-del-discovery", status: "proposed", text: "Levantamento de regras de negócio e fluxos críticos." },
      { id: "cs-del-architecture", status: "proposed", text: "Arquitetura de aplicação, banco de dados e controle de acesso." },
      { id: "cs-del-ui", status: "proposed", text: "Interface responsiva focada em clareza operacional." },
      {
        id: "cs-del-docs-support",
        status: "pending",
        text: "Documentação técnica e acompanhamento pós-implantação.",
        pendingDecision: "Definir o que está incluído e as condições de suporte (SLA) antes de publicar.",
      },
    ],
    faqIds: ["faq-custom-software-types", "faq-when-custom", "faq-timeline", "faq-budget"],
    cta: { ctaId: "talk-to-fluxo", topic: "custom-software" },
  },
  {
    id: "integration-automation",
    slug: "integracoes-e-automacao",
    name: "Integrações e automação de processos",
    status: "proposed",
    offering: "approved",
    summary:
      "Conexão segura entre ERPs, CRMs, meios de pagamento, bancos de dados e APIs externas para eliminar redigitação e dar fluidez à informação.",
    description: [
      "Nem todo desafio exige substituir os sistemas que sua empresa já utiliza. Muitas vezes, o ganho mais relevante está em fazer ferramentas isoladas funcionarem como um fluxo contínuo.",
      "Desenvolvemos APIs, conectores, rotinas automatizadas e camadas intermediárias que sincronizam cadastros, pedidos, status financeiros e notificações com rastreabilidade e tratamento adequado de falhas.",
    ],
    problems: [
      { id: "ia-problem-retyping", status: "proposed", text: "A mesma informação digitada em mais de uma plataforma." },
      { id: "ia-problem-isolated", status: "proposed", text: "Ferramentas isoladas que não formam um fluxo contínuo." },
    ],
    applications: [
      { id: "ia-app-sync", status: "proposed", text: "Sincronização de cadastros, pedidos, status financeiros e notificações." },
      { id: "ia-app-systems", status: "proposed", text: "Conexão entre ERPs, CRMs, meios de pagamento, bancos de dados e APIs externas." },
      {
        id: "ia-app-ai",
        status: "pending",
        text: "Automação assistida por IA, avaliada caso a caso.",
        pendingDecision: "Confirmar se a FLUXO oferece essa capacidade e como descrevê-la.",
      },
    ],
    deliverables: [
      { id: "ia-del-apis", status: "proposed", text: "APIs, conectores e rotinas automatizadas." },
      { id: "ia-del-traceability", status: "proposed", text: "Rastreabilidade e tratamento de falhas nas integrações." },
    ],
    faqIds: ["faq-integration-keep-systems", "faq-integrations", "faq-timeline", "faq-budget"],
    cta: { ctaId: "talk-to-fluxo", topic: "integration-automation" },
  },
  {
    id: "digital-products",
    slug: "produtos-digitais",
    name: "Desenvolvimento de produtos digitais",
    status: "proposed",
    offering: "approved",
    summary:
      "Concepção técnica, interface e engenharia para lançar novas plataformas e aplicações web com escopo bem priorizado.",
    description: [
      "Para empresas e fundadores que estão estruturando um novo produto digital, atuamos desde a definição do escopo essencial até a entrega da aplicação funcional em produção.",
      "Priorizamos as funcionalidades que validam o valor central do produto primeiro, evitando complexidade desnecessária na largada sem comprometer segurança, organização de código e capacidade de evolução nas versões seguintes.",
    ],
    problems: [
      { id: "dp-problem-scope", status: "proposed", text: "Ideia de produto sem escopo essencial definido." },
      { id: "dp-problem-complexity", status: "proposed", text: "Risco de começar com complexidade acima do necessário." },
    ],
    applications: [
      { id: "dp-app-saas", status: "proposed", text: "Plataformas SaaS." },
      { id: "dp-app-web", status: "proposed", text: "Aplicações web." },
      {
        id: "dp-app-mobile",
        status: "pending",
        text: "Aplicativos móveis.",
        pendingDecision: "Confirmar se aplicativos móveis fazem parte da oferta e em que formato.",
      },
    ],
    deliverables: [
      { id: "dp-del-scope", status: "proposed", text: "Definição do escopo essencial e priorização de funcionalidades." },
      { id: "dp-del-app", status: "proposed", text: "Aplicação funcional em produção." },
    ],
    faqIds: ["faq-digital-products-scope", "faq-timeline", "faq-budget", "faq-intellectual-property"],
    cta: { ctaId: "talk-to-fluxo", topic: "digital-products" },
  },
  {
    id: "systems-modernization",
    slug: "modernizacao-de-sistemas",
    name: "Modernização e evolução de sistemas",
    status: "proposed",
    offering: "approved",
    summary:
      "Reestruturação gradual de sistemas legados, melhoria de performance, atualização de interfaces e continuidade técnica sem paralisar a operação.",
    description: [
      "Substituir de uma só vez um sistema em uso costuma trazer riscos altos para o negócio. Trabalhamos na evolução planejada de aplicações existentes: diagnóstico de gargalos, reorganização de arquitetura, renovação da experiência de uso, criação de APIs sobre bases atuais e migração por etapas.",
      "O objetivo é devolver previsibilidade e velocidade de evolução ao software sem interromper o trabalho diário da sua equipe.",
    ],
    problems: [
      { id: "sm-problem-legacy", status: "proposed", text: "Sistema antigo que ninguém consegue atualizar com segurança." },
      { id: "sm-problem-risk", status: "proposed", text: "Receio de substituir um sistema em uso de uma só vez." },
    ],
    applications: [
      { id: "sm-app-legacy", status: "proposed", text: "Reestruturação gradual de sistemas legados." },
      { id: "sm-app-apis", status: "proposed", text: "Criação de APIs sobre bases atuais." },
      { id: "sm-app-ui", status: "proposed", text: "Atualização de interfaces e melhoria de performance." },
    ],
    deliverables: [
      { id: "sm-del-diagnosis", status: "proposed", text: "Diagnóstico de gargalos técnicos." },
      { id: "sm-del-architecture", status: "proposed", text: "Reorganização de arquitetura e plano de migração por etapas." },
      { id: "sm-del-ux", status: "proposed", text: "Renovação da experiência de uso." },
    ],
    faqIds: ["faq-modernization-gradual", "faq-existing-systems", "faq-timeline", "faq-maintenance"],
    cta: { ctaId: "talk-to-fluxo", topic: "systems-modernization" },
  },
];

export function findService(idOrSlug: ServiceId | string): Service | undefined {
  return services.find((s) => s.id === idOrSlug || s.slug === idOrSlug);
}
