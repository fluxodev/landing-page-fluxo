import { DEFAULT_LOCALE, type Locale } from "../i18n/locales";
import type { Reviewable } from "./types";
import { isVisible } from "./selectors";
import { getServices } from "./selectors";

interface ServicesPageCopy extends Reviewable {
  title: string; intro: string; location: string; homeHeading: string; homeIntro: string;
  axes: {engineering: {title: string; intro: string}; "digital-presence": {title: string; intro: string}};
  labels: {audience: string; problems: string; applications: string; delivery: string; sections: string; serviceCta: string; casesCta: string};
  contracting: {title: string; intro: string; steps: {title: string; text: string}[]; conditions: string};
  faq: {title: string; portraitAlt: string};
  closing: {title: string; text: string; cta: string};
}

/** Page copy, not a second service/URL catalog. Both versions were approved in Lote 03. */
export const servicesPageCopy: Record<Locale, ServicesPageCopy> = {
  "pt-BR": {
    status: "approved",
    homeHeading: "Software e presença digital.",
    homeIntro: "Da operação à presença online, tecnologia para o próximo passo do negócio.",
    title: "Software sob medida e presença digital para o seu negócio.",
    intro: "Desenvolvemos sistemas, integrações, aplicativos, sites e landing pages a partir das necessidades da sua empresa. Engenharia de software e presença digital recebem a mesma atenção: entender o objetivo, definir prioridades e construir com clareza.",
    location: "Somos uma software house com base em Campinas e atendimento a empresas de todo o Brasil. Reuniões locais podem ser combinadas sob agendamento.",
    axes: {
      engineering: {title: "Engenharia de software", intro: "Para organizar a operação, conectar ferramentas e construir ou evoluir produtos digitais."},
      "digital-presence": {title: "Presença digital", intro: "Para apresentar sua empresa, comunicar serviços e criar caminhos de contato em sites e landing pages."},
    },
    labels: {audience: "Para quem faz sentido", problems: "Problemas que podemos trabalhar", applications: "Possibilidades de aplicação", delivery: "O que pode compor o trabalho", sections: "Explore os serviços", serviceCta: "Conversar sobre esta solução", casesCta: "Conheça projetos e experiências"},
    contracting: {
      title: "Consultoria e contratação com escopo claro.",
      intro: "Você pode começar por uma conversa sobre o problema, sem uma especificação técnica pronta. A consultoria tecnológica pode ajudar a avaliar alternativas e organizar os próximos passos.",
      steps: [
        {title: "Entendimento", text: "Conversamos sobre o objetivo, o público, os processos e as ferramentas envolvidas."},
        {title: "Proposta", text: "Definimos escopo, entregas, responsabilidades, dependências e estimativas para o projeto."},
        {title: "Contratação", text: "Conforme a demanda, o trabalho pode ser por escopo fechado, horas, recorrência ou consultoria pontual. Manutenção e evolução são combinadas na proposta."},
      ],
      conditions: "Investimento e prazo dependem do escopo. Entrega e direitos de uso do código, licenças de terceiros, infraestrutura, suporte e eventuais níveis de serviço são definidos em contrato. Não há inclusão automática de hospedagem ou suporte contínuo.",
    },
    faq: {title: "Dúvidas sobre serviços e contratação.", portraitAlt: "Profissional da FLUXO trabalhando em uma solução digital"},
    closing: {title: "Qual próximo passo faz sentido para sua empresa?", text: "Conte o que deseja organizar, construir ou melhorar. A conversa inicial nos ajuda a avaliar o contexto e as possibilidades do projeto.", cta: "Converse com a FLUXO"},
  },
  en: {
    status: "approved",
    homeHeading: "Software and digital presence.",
    homeIntro: "From daily operations to digital presence, technology for your business’s next step.",
    title: "Custom software and digital presence for your business.",
    intro: "We develop business systems, integrations, apps, websites and landing pages around your company’s needs. Software engineering and digital presence receive the same attention: understanding the objective, setting priorities and building with clarity.",
    location: "We are a software development company based in Campinas, working with businesses across Brazil. Local meetings can be arranged by appointment.",
    axes: {
      engineering: {title: "Software engineering", intro: "Organize operations, connect tools and build or evolve digital products."},
      "digital-presence": {title: "Digital presence", intro: "Present your company, explain your services and create contact paths through websites and landing pages."},
    },
    labels: {audience: "Who it is for", problems: "Problems we can work on", applications: "Possible applications", delivery: "What the work may include", sections: "Explore our services", serviceCta: "Discuss this solution", casesCta: "Explore projects and experience"},
    contracting: {
      title: "Technology consulting and clearly scoped work.",
      intro: "You can start with a conversation about the problem, without a complete technical specification. Technology consulting can help assess alternatives and define the next steps.",
      steps: [
        {title: "Understanding", text: "We discuss the objective, audience, processes and tools involved."},
        {title: "Proposal", text: "We define scope, deliverables, responsibilities, dependencies and project estimates."},
        {title: "Agreement", text: "Depending on the need, work can be arranged as a defined-scope project, hourly work, an ongoing engagement or a one-off consulting assignment. Maintenance and further development are agreed in the proposal."},
      ],
      conditions: "Investment and timelines depend on scope. Source code delivery and usage rights, third-party licenses, infrastructure, support and any service levels are defined in the contract. Hosting and ongoing support are not automatically included.",
    },
    faq: {title: "Questions about services and working with us.", portraitAlt: "A FLUXO professional working on a digital solution"},
    closing: {title: "What is the right next step for your business?", text: "Tell us what you want to organize, build or improve. An initial conversation helps us assess the context and the project’s possibilities.", cta: "Talk to FLUXO"},
  },
};

export function getServicesPageCopy(locale: Locale, stage: "published" | "preview") {
  const copy = servicesPageCopy[locale];
  return isVisible(copy.status, stage) ? copy : undefined;
}

/** Six approved cards derived from the single service catalog. */
export function getHomeOfferProposal(stage: "published" | "preview", locale: Locale = DEFAULT_LOCALE) {
  const copy = getServicesPageCopy(locale, stage);
  if (!copy) return undefined;
  return {id: "acceleration", status: "approved" as const, title: copy.homeHeading, intro: copy.homeIntro,
    items: getServices(stage, locale).map(service => ({id: service.id, status: "approved" as const, title: service.homeTitle!, text: service.homeSummary!, category: service.axis!}))};
}
