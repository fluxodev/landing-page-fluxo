import type { ContentBlock, ContentSection, FaqItem, Project, Reviewable, PublicationStage } from "./types";
import { services } from "./services";
import { methodology, signature } from "./site";
import { getFaq, isVisible, visibleItems } from "./selectors";
import { CONTACT_ROUTE, primaryNavigation } from "../lib/navigation";
import { isRoutePublished } from "../lib/seo/routes";

/** Brief supplied by the owner, 28/11/2026. Names only; no case claims or logo rights. */
export const homePartners = [
  { id: "korus", name: "Korus" },
  { id: "une", name: "UNE" },
  { id: "zions-vision", name: "Zions Vision" },
  { id: "alfa-tabelas", name: "Alfa Tabelas" },
] as const;
export const homeCaseIds: readonly string[] = ["alfa-tabelas", "une", "korus"];
export const homeFaqIds = [
  "faq-what-fluxo-does",
  "faq-ai-agents",
  "faq-custom-erp",
  "faq-apps-platforms",
  "faq-timeline",
  "faq-budget",
  "faq-existing-systems",
  "faq-how-development-works",
  "faq-maintenance",
] as const;

export function getHomeFaq(stage: PublicationStage = "published"): FaqItem[] {
  const visible = getFaq(stage, { ids: homeFaqIds });
  return homeFaqIds.flatMap((id) => visible.filter((item) => item.id === id));
}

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
}

/**
 * Derives form solution options from the institutional content layer (services + acceleration),
 * mapped to values accepted by POST /api/contact without auto-publishing pending capabilities.
 */
export function getContactSolutions(stage: PublicationStage = "published"): ContactSolutionOption[] {
  const approvedBySlug = new Map(
    services.filter((item) => item.offering === "approved").map((item) => [item.slug, item]),
  );
  const previewAcceleration = new Map(
    visibleItems(acceleration.items, stage).map((item) => [item.id, item]),
  );

  const options: ContactSolutionOption[] = [];

  if (approvedBySlug.has("software-sob-medida")) {
    options.push({
      value: "software-sob-medida",
      label: "Desenvolvimento de software sob medida",
    });
  }

  if (previewAcceleration.has("erp")) {
    options.push({
      value: "ERP sob medida",
      label: "ERP sob medida",
    });
  }

  if (previewAcceleration.has("apps")) {
    options.push({
      value: "Aplicativos e plataformas digitais",
      label: "Aplicativos e plataformas digitais",
    });
  } else if (approvedBySlug.has("produtos-digitais")) {
    options.push({
      value: "produtos-digitais",
      label: "Desenvolvimento de produtos digitais",
    });
  }

  if (approvedBySlug.has("integracoes-e-automacao")) {
    options.push({
      value: "integracoes-e-automacao",
      label: "Integrações e automação",
    });
  }

  if (previewAcceleration.has("ai")) {
    options.push({
      value: "Inteligência artificial e agentes de IA",
      label: "Inteligência artificial e agentes de IA",
    });
  }

  if (approvedBySlug.has("modernizacao-de-sistemas")) {
    options.push({
      value: "modernizacao-de-sistemas",
      label: "Modernização de sistemas",
    });
  }

  options.push({
    value: "outro",
    label: "Ainda não sei qual solução preciso",
  });

  return options;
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
  stage = "published",
  variant = "default",
}: {
  stage?: PublicationStage;
  variant?: "default" | "home";
} = {}): FooterNavLink[] {
  const links: FooterNavLink[] = primaryNavigation.map((item) => ({
    href: variant === "home" ? item.href : "/",
    label: item.label,
  }));

  if (isRoutePublished("/sobre")) {
    links.push({ href: "/sobre", label: "Sobre" });
  }

  if (isRoutePublished("/servicos")) {
    links.push({ href: "/servicos", label: "Soluções" });
  } else if (variant === "home" && isVisible(acceleration.status, stage)) {
    links.push({ href: "/#solucoes", label: "Soluções" });
  }

  if (isRoutePublished("/projetos")) {
    links.push({ href: "/projetos", label: "Projetos" });
  } else if (variant === "home" && stage === "preview") {
    links.push({ href: "/#cases", label: "Projetos" });
  }

  if (isRoutePublished("/como-trabalhamos")) {
    links.push({ href: "/como-trabalhamos", label: "Como trabalhamos" });
  } else if (variant === "home" && isVisible(methodology.status, stage)) {
    links.push({ href: "/#processo", label: "Como trabalhamos" });
  }

  if (variant === "home" && getHomeFaq(stage).length > 0) {
    links.push({ href: "/#faq", label: "FAQ" });
  }

  const contactHref = isRoutePublished("/contato") ? "/contato" : CONTACT_ROUTE;
  if (!links.some((link) => link.href === contactHref)) {
    links.push({ href: contactHref, label: "Contato" });
  }

  return links;
}

export function getFooterLegalLinks(): FooterNavLink[] {
  const links: FooterNavLink[] = [];
  if (isRoutePublished("/privacidade")) {
    links.push({ href: "/privacidade", label: "Política de privacidade" });
  }
  const contactHref = isRoutePublished("/contato") ? "/contato" : CONTACT_ROUTE;
  links.push({ href: contactHref, label: "Contato" });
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
  subtitle: "Tecnologia com propósito para o próximo passo do seu negócio.",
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
  eyebrow: "VAMOS CONVERSAR",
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
