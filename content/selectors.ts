import { faqItems, faqPlacements } from "./faq";
import { DEFAULT_LOCALE, type Locale } from "../i18n/locales";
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

export function getServices(stage: PublicationStage = "published", locale: Locale = DEFAULT_LOCALE): Service[] {
  return services
    .filter((s) => s.offering === "approved" && isVisible(s.status, stage))
    .flatMap((s): Service[] => {
      const translation = locale === DEFAULT_LOCALE ? undefined : s.translations?.[locale];
      if (locale !== DEFAULT_LOCALE && (!translation || !isVisible(translation.status, stage))) return [];
      if (translation && (!translation.description.length ||
        ![translation.name, translation.groupLabel, translation.summary, translation.audience,
          translation.homeTitle, translation.homeSummary, ...translation.description].every(text => text.trim()))) return [];
      const problems = visibleItems(s.problems, stage);
      const applications = visibleItems(s.applications, stage);
      const deliverables = visibleItems(s.deliverables, stage);
      if (translation && (["problems", "applications", "deliverables"] as const).some(field =>
        visibleItems(s[field], stage).some(line => !translation[field][line.id]?.trim()))) return [];
      const translateLines = (lines: typeof problems, field: "problems" | "applications" | "deliverables") =>
        lines.map(line => ({...line, text: translation ? translation[field][line.id] : line.text}));
      return [{
      ...s, translations: undefined,
      ...(translation ? {
        status: translation.status, name: translation.name, groupLabel: translation.groupLabel,
        summary: translation.summary, description: translation.description, audience: translation.audience,
        homeTitle: translation.homeTitle, homeSummary: translation.homeSummary,
      } : {}),
      problems: translateLines(problems, "problems"),
      applications: translateLines(applications, "applications"),
      deliverables: translateLines(deliverables, "deliverables"),
      faqIds: s.faqIds.filter((id) => {
        const faq = faqItems.find((f) => f.id === id);
        return faq !== undefined && isVisible(faq.status, stage);
      }),
      }];
    });
}

export function getService(
  idOrSlug: ServiceId | string,
  stage: PublicationStage = "published",
  locale: Locale = DEFAULT_LOCALE,
): Service | undefined {
  return getServices(stage, locale).find((s) => s.id === idOrSlug || s.slug === idOrSlug);
}

export function getFaq(
  stage: PublicationStage = "published",
  filter: { category?: FaqCategory; ids?: readonly string[]; edition?: "current" | "proposed" } = {},
  locale: Locale = DEFAULT_LOCALE,
): FaqItem[] {
  return visibleItems(faqItems, stage).flatMap((item): FaqItem[] => {
    const copy = stage === "preview" && filter.edition === "proposed" && item.proposedCopy && isVisible(item.proposedCopy.status, stage)
      ? item.proposedCopy : item;
    const translation = locale === DEFAULT_LOCALE ? undefined : copy.translations?.[locale];
    if (locale !== DEFAULT_LOCALE && (!translation || !isVisible(translation.status, stage) || !translation.question.trim() || !translation.answer.trim())) return [];
    return [{...item, status: translation?.status ?? copy.status,
      question: translation ? translation.question : copy.question,
      answer: translation ? translation.answer : copy.answer,
      proposedCopy: undefined, translations: undefined}];
  }).filter(
    (f) =>
      (!filter.category || f.category === filter.category) &&
      (!filter.ids || filter.ids.includes(f.id)),
  );
}

/** One founder-approved distribution per page; normal editorial and locale gates still apply. */
export function getPageFaq(page: keyof typeof faqPlacements, stage: PublicationStage, locale: Locale = DEFAULT_LOCALE): FaqItem[] {
  const items = getFaq(stage, {ids: faqPlacements[page], edition: "proposed"}, locale);
  return faqPlacements[page].flatMap(id => items.filter(item => item.id === id));
}

/** FAQ de um serviço, na ordem declarada em `service.faqIds`, apenas itens visíveis. */
export function getServiceFaq(
  idOrSlug: ServiceId | string,
  stage: PublicationStage = "published",
  locale: Locale = DEFAULT_LOCALE,
): FaqItem[] {
  const service = getService(idOrSlug, stage, locale);
  if (!service) return [];
  const visible = getFaq(stage, { ids: service.faqIds }, locale);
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
