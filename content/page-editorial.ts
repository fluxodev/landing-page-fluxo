import type { PageId } from "../lib/seo/routes";
import type { Locale } from "../i18n/locales";
import { servicesPageCopy } from "./services-page";

/** Approved editorial fields, integrated with the single route registry in Lote 03. */
export const pageEditorialProposals: Record<PageId, Record<Locale, {status: "approved"; title: string; description: string; h1: string}>> = {
  contact: {
    "pt-BR": {status: "approved", title: "Contato | FLUXO", description: "Conte sobre seu projeto. Queremos conhecer o seu desafio.", h1: "Onde quer que você esteja, estamos prontos para ajudar."},
    en: {status: "approved", title: "Contact | FLUXO", description: "Tell us about your project. We want to understand your challenge.", h1: "Wherever you are, we are ready to help."},
  },
  home: {
    "pt-BR": {status: "approved", title: "Software house em Campinas | FLUXO", description: "Software sob medida, integrações, aplicativos, sites profissionais e landing pages. FLUXO: software house em Campinas com atendimento a empresas de todo o Brasil.", h1: "Software sob medida. Negócios em evolução."},
    en: {status: "approved", title: "Software Development Company in Brazil | FLUXO", description: "FLUXO develops custom software, integrations, mobile apps, professional websites and landing pages. Based in Campinas, working with businesses operating in Brazil.", h1: "Custom software. Evolving businesses."},
  },
  services: {
    "pt-BR": {status: "approved", title: "Software sob medida e criação de sites | FLUXO", description: "Conheça os serviços da FLUXO: sistemas personalizados, integrações, automação, aplicativos, manutenção, sites institucionais e landing pages. Orçamento conforme escopo.", h1: servicesPageCopy["pt-BR"].title},
    en: {status: "approved", title: "Custom Software and Website Development | FLUXO", description: "Explore custom business systems, API integration, automation, mobile apps, maintenance, websites and landing pages from FLUXO in Brazil. Proposals are scoped to your needs.", h1: servicesPageCopy.en.title},
  },
  cases: {
    "pt-BR": {status: "approved", title: "Cases e Projetos de Software | FLUXO", description: "Conheça projetos e experiências digitais apresentados pela FLUXO, com contexto, desafios e soluções descritos para cada trabalho.", h1: "Solucionamos dores e criamos oportunidades reais."},
    en: {status: "approved", title: "Software Projects and Case Studies | FLUXO", description: "Explore digital projects and experience presented by FLUXO, with context, challenges and the solutions described for each initiative.", h1: "We address challenges and create real opportunities."},
  },
};

/** Home revisions approved by field in Lote 03. */
export const homeEditorialProposal = {
  status: "approved" as const,
  heroDescription: {
    "pt-BR": "Desenvolvemos sistemas personalizados, automações e sites profissionais para transformar processos e acompanhar a evolução do seu negócio.",
    en: "We develop custom business systems, automation solutions and professional websites to transform processes and support your business as it evolves.",
  },
  footerSubtitle: {
    "pt-BR": "Software e presença digital com base em Campinas e atendimento a empresas de todo o Brasil.",
    en: "Software and digital presence, based in Campinas and working with businesses across Brazil.",
  },
};
