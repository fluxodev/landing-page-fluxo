import { faqItems } from "./faq";
import { projects } from "./projects";
import { services } from "./services";
import type {
  ContentSection,
  ContentStatus,
  FaqCategory,
  FaqItem,
  Project,
  PublicationStage,
  QuestionAnswer,
  Reviewable,
  Service,
  ServiceId,
} from "./types";

/** Regra central: só `approved` é publicado; `proposed` só em preview. */
export function isVisible(status: ContentStatus, stage: PublicationStage = "published"): boolean {
  return status === "approved" || (stage === "preview" && status === "proposed");
}

export function visibleItems<T extends Reviewable>(
  items: readonly T[],
  stage: PublicationStage = "published",
): T[] {
  return items.filter((item) => isVisible(item.status, stage));
}

/** Retorna a seção com itens filtrados, ou `null` se a própria seção não for visível. */
export function visibleSection<T extends Reviewable>(
  section: ContentSection<T>,
  stage: PublicationStage = "published",
): ContentSection<T> | null {
  if (!isVisible(section.status, stage)) return null;
  return { ...section, items: visibleItems(section.items, stage) };
}

export function getServices(stage: PublicationStage = "published"): Service[] {
  return services
    .filter((s) => s.offering === "approved" && isVisible(s.status, stage))
    .map((s) => ({
      ...s,
      problems: visibleItems(s.problems, stage),
      applications: visibleItems(s.applications, stage),
      deliverables: visibleItems(s.deliverables, stage),
      faqIds: s.faqIds.filter((id) => {
        const faq = faqItems.find((f) => f.id === id);
        return faq !== undefined && isVisible(faq.status, stage);
      }),
    }));
}

export function getService(
  idOrSlug: ServiceId | string,
  stage: PublicationStage = "published",
): Service | undefined {
  return getServices(stage).find((s) => s.id === idOrSlug || s.slug === idOrSlug);
}

export function getFaq(
  stage: PublicationStage = "published",
  filter: { category?: FaqCategory; ids?: readonly string[] } = {},
): FaqItem[] {
  return visibleItems(faqItems, stage).filter(
    (f) =>
      (!filter.category || f.category === filter.category) &&
      (!filter.ids || filter.ids.includes(f.id)),
  );
}

/** FAQ de um serviço, na ordem declarada em `service.faqIds`, apenas itens visíveis. */
export function getServiceFaq(
  idOrSlug: ServiceId | string,
  stage: PublicationStage = "published",
): FaqItem[] {
  const service = getService(idOrSlug, stage);
  if (!service) return [];
  const visible = getFaq(stage, { ids: service.faqIds });
  return service.faqIds.flatMap((id) => visible.filter((f) => f.id === id));
}

/**
 * Forma neutra para quem precisa de pares pergunta/resposta (ex.: dados
 * estruturados), sem depender de schema.org nem desta camada de apresentação.
 * Passe exatamente a lista que a página renderiza.
 */
export function toQuestionAnswers(items: readonly FaqItem[]): QuestionAnswer[] {
  return items.map(({ id, question, answer }) => ({ id, question, answer }));
}

/** Projetos públicos: exige autorização formal E status visível no estágio. */
export function getPublicProjects(stage: PublicationStage = "published"): Project[] {
  return projects.filter((p) => p.authorization.state === "authorized" && isVisible(p.status, stage));
}

export function getPublicProject(
  slug: string,
  stage: PublicationStage = "published",
): Project | undefined {
  return getPublicProjects(stage).find((p) => p.slug === slug);
}

/** Auditoria: tudo que ainda não é publicável (para revisão humana). */
export function getPendingReview(): { kind: string; id: string; status: ContentStatus; decision?: string }[] {
  const out: { kind: string; id: string; status: ContentStatus; decision?: string }[] = [];
  const push = (kind: string, id: string, r: Reviewable) => {
    if (r.status !== "approved") out.push({ kind, id, status: r.status, decision: r.pendingDecision });
  };
  for (const s of services) {
    push("service", s.id, s);
    [...s.problems, ...s.applications, ...s.deliverables].forEach((l) => push("service-item", l.id, l));
  }
  faqItems.forEach((f) => push("faq", f.id, f));
  projects.forEach((p) => push("project", p.id, p));
  return out;
}
