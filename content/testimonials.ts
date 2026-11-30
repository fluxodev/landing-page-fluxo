import { isVisible } from "./selectors";
import type { PublicationStage, Reviewable } from "./types";

export type TestimonialFragmentId = "wing" | "fold" | "arm" | "crossbar";

export type TestimonialAuthorization =
  | { state: "authorized"; evidence: string }
  | { state: "pending"; pendingDecision?: string }
  | { state: "denied"; reason?: string };

export type TestimonialGlowTone = "mint" | "teal" | "deep";

/**
 * Padrão oficial de retrato da seção de depoimentos: 1000 × 1500 (proporção 2:3).
 * Funciona tanto para fotos recortadas com fundo transparente (PNG/WebP) quanto
 * para retratos completos com fundo.
 */
export interface TestimonialPhoto {
  src: string;
  alt: string;
  /** Largura padrão recomendada: 1000 */
  width: number;
  /** Altura padrão recomendada: 1500 */
  height: number;
  /** Ajuste fino de enquadramento (ex.: "50% 14%" mantém o rosto valorizado no topo). */
  objectPosition?: string;
}

export interface TestimonialItem extends Reviewable {
  id: string;
  quote: string;
  author: string;
  /** Cargo, papel ou contexto exibido logo abaixo do nome. */
  role: string;
  /** Foto em proporção 1000 × 1500 (opcional enquanto o item for placeholder). */
  photo?: TestimonialPhoto;
  /** Fragmento oficial do símbolo Systema destacado no canto superior direito do card. */
  fragment?: TestimonialFragmentId;
  /** Tom da luz ambiente projetada no palco quando o depoimento está ativo. */
  glowTone?: TestimonialGlowTone;
  /**
   * Marca conteúdo mockado/placeholder durante o desenvolvimento.
   * Para publicar um depoimento real em produção (`published`):
   * 1. Substitua os textos/foto reais abaixo;
   * 2. Defina `isPlaceholder: false` (ou remova a flag);
   * 3. Altere `status` para `"approved"` e preencha `authorization: { state: "authorized", evidence: "..." }`.
   */
  isPlaceholder?: boolean;
  authorization: TestimonialAuthorization;
}

export const testimonialSectionCopy = {
  id: "reviews",
  status: "proposed" as const,
  eyebrow: "QUEM CAMINHA COM A GENTE",
  title: "Evolução também se constrói em parceria.",
  intro: "Mais do que entregar software, caminhamos ao lado de quem constrói, opera e evolui negócios reais.",
  controls: {
    regionLabel: "Depoimentos de parceiros e clientes da FLUXO",
    previous: "Depoimento anterior",
    next: "Próximo depoimento",
    goTo: "Ver depoimento",
    photoPlaceholderLabel: "Retrato 1000 × 1500",
  },
} as const;

/**
 * Lista de depoimentos da homepage.
 *
 * Para adicionar novos depoimentos no futuro:
 * 1. Salve a foto em `public/home/testimonial/<slug>.png` (ou `.webp`/`.jpg`) na proporção `1000x1500`;
 * 2. Adicione um novo objeto `TestimonialItem` ao array `testimonials` abaixo —
 *    o carrossel e a paginação (`01`, `02`, `03`...) se ajustam automaticamente.
 */
export const testimonials: readonly TestimonialItem[] = [
  {
    id: "matheus-silva",
    status: "proposed",
    // MOCK INICIAL — ajuste o texto final do depoimento do Matheus quando desejar
    isPlaceholder: true,
    quote:
      "A FLUXO nasceu porque tecnologia só faz sentido quando caminha junto com quem vive a operação. Nosso compromisso nunca foi apenas entregar código, mas sentar do mesmo lado da mesa, entender o negócio de verdade e construir soluções que evoluem em parceria real.",
    author: "Matheus Pereira da Silva",
    role: "Fundador · FLUXO",
    photo: {
      src: "/home/testimonial/matheus-silva.png",
      alt: "Matheus Pereira da Silva, Fundador da FLUXO",
      width: 1000,
      height: 1500,
      objectPosition: "50% 14%",
    },
    fragment: "arm",
    glowTone: "mint",
    authorization: {
      state: "pending",
      pendingDecision: "Validar redação final do depoimento autoral do fundador.",
    },
  },
  {
    id: "amigo-parceiro-placeholder",
    status: "proposed",
    // MOCK / PLACEHOLDER — substituir por nome, cargo, foto 1000x1500 e depoimento real do amigo/parceiro
    isPlaceholder: true,
    quote:
      "Trabalhar com a FLUXO trouxe uma confiança que vai muito além da entrega técnica. Existe escuta genuína, visão prática de negócio e uma execução próxima em cada decisão importante do projeto.",
    author: "Parceiro convidado",
    role: "Empreendedor · Parceiro de jornada",
    // Quando tiver a foto 1000x1500, descomente e aponte para public/home/testimonial/<arquivo>:
    // photo: {
    //   src: "/home/testimonial/nome-do-amigo.png",
    //   alt: "Nome completo, Cargo na Empresa",
    //   width: 1000,
    //   height: 1500,
    //   objectPosition: "50% 16%",
    // },
    fragment: "fold",
    glowTone: "teal",
    authorization: {
      state: "pending",
      pendingDecision: "Substituir placeholder pelo depoimento, atribuição, foto 1000x1500 e consentimento real.",
    },
  },
  {
    id: "terceira-pessoa-placeholder",
    status: "proposed",
    // MOCK / PLACEHOLDER — substituir por nome, cargo, foto 1000x1500 e depoimento real da terceira pessoa
    isPlaceholder: true,
    quote:
      "Desde o primeiro alinhamento tivemos clareza sobre cada etapa e acompanhamento constante na evolução do sistema. A proximidade do time transformou uma necessidade complexa em um resultado concreto para a nossa rotina.",
    author: "Cliente parceiro",
    role: "Gestão e Operações · Empresa parceira",
    // Quando tiver a foto 1000x1500, descomente e aponte para public/home/testimonial/<arquivo>:
    // photo: {
    //   src: "/home/testimonial/terceira-pessoa.png",
    //   alt: "Nome completo, Cargo na Empresa",
    //   width: 1000,
    //   height: 1500,
    //   objectPosition: "50% 16%",
    // },
    fragment: "crossbar",
    glowTone: "deep",
    authorization: {
      state: "pending",
      pendingDecision: "Substituir placeholder pelo depoimento, atribuição, foto 1000x1500 e consentimento real.",
    },
  },
];

export function isPublishedTestimonial(item: TestimonialItem): boolean {
  return (
    item.status === "approved" &&
    !item.isPlaceholder &&
    item.authorization.state === "authorized" &&
    Boolean(item.authorization.evidence.trim()) &&
    Boolean(item.quote.trim() && item.author.trim() && item.role.trim())
  );
}

/**
 * Em `preview` (desenvolvimento local), exibe todos os depoimentos `approved` ou `proposed`
 * (incluindo os mocks iniciais) para revisão visual e estrutural.
 * Em `published` (build de produção), exige validação editorial completa e consentimento registrado.
 */
export function getTestimonials(
  stage: PublicationStage = "published",
  items: readonly TestimonialItem[] = testimonials,
): TestimonialItem[] {
  return items.filter((item) => {
    if (item.authorization.state === "denied") return false;
    if (!isVisible(item.status, stage)) return false;
    return stage === "preview" || isPublishedTestimonial(item);
  });
}
