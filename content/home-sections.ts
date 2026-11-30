import type { ContentBlock, ContentSection, Project, Reviewable, PublicationStage } from "./types";
import { isVisible, visibleItems } from "./selectors";

/** Brief supplied by the owner, 28/11/2026. Names only; no case claims or logo rights. */
export const homePartners = [
  { id: "korus", name: "Korus" },
  { id: "une", name: "UNE" },
  { id: "zions-vision", name: "Zions Vision" },
  { id: "alfa-tabelas", name: "Alfa Tabelas" },
] as const;
export const homeCaseIds: readonly string[] = ["alfa-tabelas", "une", "korus"];

export const acceleration: ContentSection<ContentBlock & { category: string }> = {
  id: "acceleration", status: "proposed", title: "Como aceleramos o seu negócio.",
  intro: "Tecnologia que acompanha a evolução da sua operação.",
  items: [
    { id: "apps", status: "proposed", category: "01 / EXPERIÊNCIA", title: "Aplicativos e plataformas", text: "Transformar ideias em experiências digitais e produtos preparados para evoluir." },
    { id: "erp", status: "proposed", category: "02 / OPERAÇÃO", title: "ERP sob medida", text: "Centralizar informações, processos e operações em uma solução adaptada ao negócio." },
    { id: "ai", status: "proposed", category: "03 / INTELIGÊNCIA", title: "Soluções com inteligência artificial", text: "Aplicar inteligência artificial a necessidades reais da operação empresarial." },
    { id: "integrations", status: "proposed", category: "04 / CONEXÃO", title: "Integrações e automação", text: "Conectar ferramentas, reduzir tarefas manuais e organizar fluxos de informação." },
    { id: "modernization", status: "proposed", category: "05 / EVOLUÇÃO", title: "Modernização de sistemas", text: "Evoluir softwares existentes considerando arquitetura, segurança e manutenção." },
    { id: "products", status: "proposed", category: "06 / PRODUTO", title: "Produtos digitais", text: "Desenvolver plataformas, MVPs e soluções digitais alinhadas aos objetivos do negócio." },
  ],
};

export interface HomeReview extends Reviewable {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  photo?: { src: string; alt: string; width: number; height: number };
  /** Evidence of consent and validated attribution, required for display. */
  authorization?: { state: "authorized"; evidence: string };
}
/** Do not migrate legacy anonymous/unverified testimonials. */
export const homeReviews: HomeReview[] = [];
export function getHomeReviews(stage: PublicationStage = "published", items: readonly HomeReview[] = homeReviews) {
  return visibleItems(items, stage).filter((item) => item.authorization?.state === "authorized" && item.authorization.evidence.trim());
}
export function getHomeCases(items: readonly Project[], stage: PublicationStage = "published") {
  return homeCaseIds.flatMap((id) => items.filter((item) => item.id === id && item.authorization.state === "authorized" && item.authorization.evidence.trim() && isVisible(item.status, stage) && item.title && item.summary));
}

/** Interface copy and proposed section headings; not SEO configuration. */
export const homeSectionCopy = {
  partners: { status: "proposed", eyebrow: "EMPRESAS E EXPERIÊNCIAS", title: "Conexões que geram evolução.", intro: "Tecnologia aplicada a diferentes negócios e desafios." },
  cases: { eyebrow: "DA POSSIBILIDADE À PRÁTICA", title: "Soluções que mudaram de patamar.", intro: "Contextos diferentes. Tecnologia construída em torno de cada negócio." },
  reviews: { eyebrow: "QUEM CAMINHA COM A GENTE", title: "Evolução também se constrói em parceria." },
  roadmap: { eyebrow: "UM CAMINHO COMPARTILHADO", title: "Código é só uma parte do trabalho.", intro: "Construímos com propósito para crescer com robustez." },
  faq: { eyebrow: "ANTES DO PRÓXIMO PASSO", title: "Perguntas que abrem caminhos." },
  contact: { eyebrow: "O PRÓXIMO MOVIMENTO", title: "Uma conversa de 30 minutos pode destravar a operação do seu negócio.", text: "Vamos entender o que limita sua operação hoje e explorar o próximo passo, juntos.", cta: "Converse com um especialista", ctaHint: "abre o WhatsApp em nova aba" },
  carousel: { previous: "Item anterior", next: "Próximo item", position: "Posição no carrossel" },
  solutionCta: "Conversar sobre esta solução",
  caseFields: [["context", "Contexto"], ["challenge", "Desafio"], ["solution", "Solução construída"], ["value", "Valor percebido"]] as const,
  caseCta: "Conversar sobre um desafio parecido",
  preview: { label: "Prévia editorial — conteúdo em revisão", caseNote: "Empresas apresentadas de forma resumida. Detalhes serão trabalhados posteriormente.", reviewsNote: "O carrossel está preparado para receber depoimentos com autoria e autorização validadas.", partnersNote: "Empresas indicadas pelo responsável da FLUXO. Logotipos oficiais serão incorporados quando os arquivos forem fornecidos." },
} as const;

/** WhatsApp channel of the "Converse com um especialista" CTA: (19) 92003-6598. */
export const conversationWhatsApp = { phone: "5519920036598", message: "Olá! Quero conversar com um especialista da FLUXO." } as const;
export function whatsappUrl({ phone, message }: { phone: string; message?: string }) {
  return `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export const homeFooter = {
  navigationLabel: "Navegação do rodapé",
  homeLabel: "FLUXO — início",
  links: [
    { href: "/#inicio", label: "Início" },
    { href: "/#solucoes", label: "Soluções" },
    { href: "/#processo", label: "Como trabalhamos" },
    { href: "/#faq", label: "FAQ" },
  ],
  contactLabel: "Contato",
  statement: { status: "proposed", text: "Seu próximo movimento começa aqui." },
  copyright: "FLUXO",
} as const;

export const contactCopy = {
  eyebrow: "VAMOS CONSTRUIR O PRÓXIMO PASSO", title: "O que precisa evoluir no seu negócio?",
  intro: "Conte onde você está e aonde quer chegar. A conversa começa pelo seu contexto.",
  required: "Campos com * são obrigatórios.", legend: "Dados para contato e descrição do desafio",
  fields: { name: "Seu nome", email: "E-mail", company: "Empresa", phone: "Telefone", service: "Como podemos ajudar?", message: "Conte seu desafio" },
  servicePrompt: "Selecione uma opção (opcional)", messageHint: "Entre 10 e 4.000 caracteres. Não inclua senhas ou informações sigilosas.",
  dataUse: "Usaremos os dados informados para responder à sua solicitação de contato.",
  submit: "Enviar mensagem", sending: "Enviando mensagem…", alternative: "Prefere outro canal?",
} as const;
