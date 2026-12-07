import type { ContentBlock, ContentSection, FaqItem, Project, Reviewable, PublicationStage, ServiceId } from "./types";
import { getHomeOfferProposal } from "./services-page";
import { faqPlacements } from "./faq";
import { methodology, signature } from "./site";
import { getFaq, getServices, isVisible, visibleItems } from "./selectors";
import { getContactHref, getPrimaryNavigation, getPageHref } from "../lib/navigation";
import { DEFAULT_LOCALE, type Locale } from "../i18n/locales";
import { getUiMessages } from "./localization";
import { isRoutePublished } from "../lib/seo/routes";

/** Brief supplied by the owner, 28/11/2026. Names only; no case claims or logo rights. */
export const homePartners = [
  { id: "korus", name: "Korus" },
  { id: "une", name: "UNE" },
  { id: "zions-vision", name: "Zions Vision" },
  { id: "alfa-tabelas", name: "Alfa Tabelas" },
] as const;
export const homeCaseIds: readonly string[] = ["alfa-tabelas", "une", "korus"];
export const homeFaqIds = faqPlacements.home;

export function getHomeFaq(stage: PublicationStage = "published", locale: Locale = DEFAULT_LOCALE): FaqItem[] {
  const visible = getFaq(stage, { ids: homeFaqIds }, locale);
  return homeFaqIds.flatMap(id => visible.filter(item => item.id === id));
}

/** Canonical service IDs and approved card copy; geometry stays in ServicesSection. */
export const acceleration: ContentSection<ContentBlock & { category: string }> = getHomeOfferProposal("published")!;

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
  partners: { status: "approved", title: "Conexões que geram evolução.", intro: "Tecnologia aplicada a diferentes negócios e desafios." },
  cases: { title: "Soluções que mudaram de patamar.", intro: "Contextos diferentes. Tecnologia construída em torno de cada negócio.", cta: "Explorar mais cases" },
  reviews: { title: "Evolução também se constrói em parceria." },
  roadmap: { title: "Código é só uma parte do trabalho.", intro: "Construímos com propósito para crescer com robustez." },
  faq: {
    title: "Perguntas frequentes.",
    titleLead: "Perguntas",
    titleAccent: "frequentes.",
    portraitAlt: "Especialista da FLUXO trabalhando no desenvolvimento de soluções digitais sob medida",
  },
  contact: { eyebrow: "O PRÓXIMO MOVIMENTO", title: "Uma conversa de 30 minutos pode destravar a operação do seu negócio.", text: "Vamos entender o que limita sua operação hoje e explorar o próximo passo, juntos.", cta: "Converse com um especialista", ctaHint: "abre o WhatsApp em nova aba" },
  carousel: { previous: "Item anterior", next: "Próximo item", position: "Posição no carrossel" },
  solutionCta: "Conversar sobre esta solução",
  caseFields: [["context", "Contexto"], ["challenge", "Desafio"], ["solution", "Solução construída"], ["value", "Valor percebido"]] as const,
  caseCta: "Conversar sobre um desafio parecido",
  preview: { label: "Prévia editorial — conteúdo em revisão", caseNote: "Empresas apresentadas de forma resumida. Detalhes serão trabalhados posteriormente.", reviewsNote: "O carrossel está preparado para receber depoimentos com autoria e autorização validadas.", partnersNote: "Empresas indicadas pelo responsável da FLUXO. Logotipos oficiais serão incorporados quando os arquivos forem fornecidos." },
} as const;

/** Centralized commercial WhatsApp channel: (19) 92003-6598. */
export const conversationWhatsApp = {
  phone: "5519920036598",
  display: "(19) 92003-6598",
  message: "Olá! Quero conversar com um especialista da FLUXO.",
} as const;
export function whatsappUrl({ phone, message }: { phone: string; message?: string }) {
  return `https://wa.me/${phone}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export interface ContactChannel extends Reviewable {
  readonly id: "whatsapp" | "email";
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly external?: boolean;
}

/**
 * Commercial channels for #contato. Commercial email remains conditional until
 * the definitive inbox is confirmed; Resend noreply is never exposed here.
 */
export const contactChannels: readonly ContactChannel[] = [
  {
    id: "whatsapp",
    status: "approved",
    label: "WhatsApp",
    value: conversationWhatsApp.display,
    href: whatsappUrl({ phone: conversationWhatsApp.phone }),
    external: true,
  },
  {
    id: "email",
    status: "conditional",
    pendingDecision:
      "Confirmar o endereço de e-mail comercial definitivo antes de exibir na seção de contato.",
    label: "E-mail",
    value: "",
    href: "",
  },
];

export function getContactChannels(stage: PublicationStage = "published"): ContactChannel[] {
  return visibleItems(contactChannels, stage).filter((item) => Boolean(item.href && item.value));
}

export interface ContactSolutionOption {
  readonly value: string;
  readonly label: string;
  readonly id?: string;
}

/**
 * Derives form solution options from the institutional content layer (services + acceleration),
 * mapped to values accepted by POST /api/contact without auto-publishing pending capabilities.
 */
export function getContactSolutions(stage: PublicationStage = "published"): ContactSolutionOption[] {
  if (stage !== "published" && stage !== "preview") return [];
  const available = new Set(getServices(stage).map(service => service.id));
  const items = [
    {id: "custom-software", group: "custom-software", value: "software-sob-medida", label: "Desenvolvimento de software sob medida"},
    {id: "erp", group: "custom-software", value: "ERP sob medida", label: "ERP sob medida"},
    {id: "integration-automation", group: "integration-automation", value: "integracoes-e-automacao", label: "Integrações e automação"},
    {id: "ai", group: "integration-automation", value: "Inteligência artificial e agentes de IA", label: "Inteligência artificial e agentes de IA"},
    {id: "apps", group: "digital-products", value: "Aplicativos e plataformas digitais", label: "Aplicativos e plataformas digitais"},
    {id: "systems-modernization", group: "systems-modernization", value: "modernizacao-de-sistemas", label: "Manutenção e evolução de software"},
    {id: "institutional-sites", group: "institutional-sites", value: "institutional-sites", label: "Criação de sites institucionais"},
    {id: "landing-pages", group: "landing-pages", value: "landing-pages", label: "Criação de landing pages"},
    {id: "other", group: undefined, value: "outro", label: "Ainda não sei qual solução preciso"},
  ];
  return items.filter(item => !item.group || available.has(item.group as ServiceId)).map(({id, value, label}) => ({id, value, label}));
}

export type FooterSocialChannelId = "instagram" | "whatsapp" | "email";

export interface FooterSocialChannel extends Reviewable {
  readonly id: FooterSocialChannelId;
  readonly label: string;
  readonly accessibleLabel: string;
  readonly href: string;
  readonly external?: boolean;
}

/**
 * Institutional social & direct icon channels for the Mineral Glass Footer.
 * WhatsApp is presented directly via the primary glass CTA ("Converse com um especialista"),
 * so the circular icon row features the owner-confirmed Instagram profile and
 * E-mail (conditional until the commercial inbox is confirmed).
 */
export const footerSocialChannels: readonly FooterSocialChannel[] = [
  {
    id: "instagram",
    status: "approved",
    label: "Instagram",
    accessibleLabel: "Instagram da FLUXO, @sejafluxo",
    href: "https://www.instagram.com/sejafluxo/",
    external: true,
  },
  {
    id: "email",
    status: "conditional",
    pendingDecision:
      "Confirmar o endereço de e-mail comercial definitivo da FLUXO antes de ativar o ícone no rodapé.",
    label: "E-mail",
    accessibleLabel: "Enviar um e-mail para a FLUXO",
    href: "",
  },
];

export function getFooterSocialChannels(
  stage: PublicationStage = "published",
  items: readonly FooterSocialChannel[] = footerSocialChannels,
): FooterSocialChannel[] {
  return visibleItems(items, stage).filter((item) => Boolean(item.href.trim()));
}

export interface FooterNavLink {
  readonly href: string;
  readonly label: string;
}

/**
 * Derives Footer navigation from the shared Header navigation (`primaryNavigation` + `CONTACT_ROUTE`),
 * adding homepage section anchors or published routes only when they actually exist for the target stage.
 */
export function getFooterNavigation({
  stage = "published", variant = "default", locale = DEFAULT_LOCALE,
}: { stage?: PublicationStage; variant?: "default" | "home"; locale?: Locale } = {}): FooterNavLink[] {
  const home = getPageHref("home", locale);
  const links = getPrimaryNavigation(undefined, locale).map(item => ({
    ...item, href: variant !== "home" && item.href.startsWith(`${home}#`) ? home : item.href,
  }));
  if (variant === "home") {
    if (isVisible(acceleration.status, stage)) links.push({href: `${home}#solucoes`, label: locale === "en" ? "Solutions" : "Soluções"});
    if (isVisible(methodology.status, stage)) links.push({href: `${home}#processo`, label: locale === "en" ? "How we work" : "Como trabalhamos"});
    if (getHomeFaq(stage, locale).length) links.push({href: `${home}#faq`, label: "FAQ"});
  }
  if (links.length) links.push({ href: getContactHref(locale), label: getUiMessages(locale).navigation.contact });
  return links;
}

export function getFooterLegalLinks(): FooterNavLink[] {
  const links: FooterNavLink[] = [];
  if (isRoutePublished("/privacidade")) {
    links.push({ href: "/privacidade", label: "Política de privacidade" });
  }
  return links;
}

const [signatureLead = signature.text, signatureAccent = ""] = signature.text.split(". ");

export const homeFooter = {
  navigationLabel: "Navegação institucional do rodapé",
  socialLabel: "Canais diretos da FLUXO",
  legalNavigationLabel: "Links finais do rodapé",
  homeLabel: "FLUXO, voltar ao início",
  headlineLead: signatureAccent ? `${signatureLead}.` : signature.text,
  headlineAccent: signatureAccent,
  subtitle: "Software e presença digital com base em Campinas e atendimento a empresas de todo o Brasil.",
  links: [
    { href: "/#inicio", label: "Início" },
    { href: "/#solucoes", label: "Soluções" },
    { href: "/#cases", label: "Projetos" },
    { href: "/#processo", label: "Como trabalhamos" },
    { href: "/#faq", label: "FAQ" },
  ],
  contactLabel: "Contato",
  statement: { status: "proposed", text: "Seu próximo movimento começa aqui." },
  copyrightBrand: "FLUXO",
  copyrightRights: "Todos os direitos reservados.",
} as const;

export const contactCopy = {
  title: "Onde quer que você esteja, estamos prontos para ajudar.",
  titleLead: "Onde quer que você esteja,",
  titleAccent: "estamos prontos para ajudar.",
  intro:
    "Conte sobre seu negócio, seus desafios e o que deseja construir. Vamos encontrar o próximo passo juntos.",
  leftTitle: "Vamos conectar ideias?",
  leftDescription:
    "A distância não precisa ser uma barreira para transformar seu negócio. A tecnologia nos conecta e boas conversas nos aproximam.",
  formTitle: "Conte sobre seu projeto.",
  formDescription: "Queremos conhecer o seu desafio.",
  legend: "Dados para contato e descrição do projeto",
  fields: {
    name: "Nome completo",
    company: "Empresa",
    email: "E-mail",
    phone: "WhatsApp",
    service: "Solução de interesse",
    message: "Como podemos ajudar?",
  },
  placeholders: {
    name: "Seu nome",
    company: "Nome da empresa",
    email: "Seu melhor e-mail",
    phone: "(00) 00000-0000",
    service: "Selecione uma solução",
    message: "Conte um pouco sobre seu negócio e o que deseja construir.",
  },
  noScript: "Ative o JavaScript para enviar o formulário ou fale conosco pelo WhatsApp.",
  servicePrompt: "Selecione uma solução",
  dataUse: "Utilizaremos seus dados para entrar em contato sobre sua solicitação.",
  submit: "Enviar minha mensagem",
  sending: "Enviando sua mensagem...",
  successMessage:
    "Recebemos sua mensagem! Em breve, entraremos em contato para conversar sobre seu projeto.",
  errorGeneric:
    "Não conseguimos enviar sua mensagem agora. Tente novamente ou fale conosco pelo WhatsApp.",
  errorWhatsappLabel: "Falar pelo WhatsApp",
} as const;
