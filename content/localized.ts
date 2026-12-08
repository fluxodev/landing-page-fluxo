import { ptContactMessages, type ContactFormMessages } from "../lib/contact/messages";
import { type Locale } from "../i18n/locales";
import { getContentTranslation } from "./localization";
import { hero, methodology, systemaGenesis } from "./site";
import { homeSectionCopy, homeFooter, contactCopy, getContactSolutions } from "./home-sections";
import { homeEditorialProposal } from "./page-editorial";
import { getCompanyExperiences, getImpactMetrics, experienceCopy } from "./company-experiences";
import { caseStudies, casesHero, getCases, type CaseStudy } from "./cases-stage01";
import { getShowcaseProjects } from "./projects";
import { getTestimonials, testimonialSectionCopy } from "./testimonials";
import type { PublicationStage } from "./types";

export function getTestimonialCopy(locale: Locale) {
  const translation = getContentTranslation(locale)?.testimonials;
  return translation ? {...testimonialSectionCopy, title: translation.title, intro: translation.intro, controls: translation.controls} : testimonialSectionCopy;
}

export function getLocalizedTestimonials(locale: Locale, stage: PublicationStage = "published") {
  const translations = getContentTranslation(locale)?.testimonials.items;
  return getTestimonials(stage).map(item => {
    if (!translations) return item;
    const text = translations[item.id as keyof typeof translations];
    if (!text) {
      if (item.isPlaceholder) return item;
      throw new Error(`Missing testimonial translation: ${item.id}`);
    }
    return {...item, quote: text.quote, role: text.role,
      author: "author" in text ? text.author : item.author,
      photo: item.photo && "photoAlt" in text ? {...item.photo, alt: text.photoAlt} : item.photo};
  });
}

/** Text projection over canonical facts. No JSX, alternate catalog or EN→PT fallback. */
export function getHeroCopy(locale: Locale) {
  const translation = getContentTranslation(locale);
  return translation ? {...hero, ...translation.institutional.hero} : hero;
}
export function getGenesisMessage(locale: Locale) {
  return getContentTranslation(locale)?.institutional.genesis ?? systemaGenesis.message;
}
export function getHomeCopy(locale: Locale) {
  const translation = getContentTranslation(locale)?.home;
  if (!translation) return homeSectionCopy;
  return {...homeSectionCopy, ...translation, partners: {...homeSectionCopy.partners, ...translation.partners},
    caseFields: homeSectionCopy.caseFields.map(([id]) => [id, translation.caseFields[id]] as const)};
}
export function getFooterCopy(locale: Locale) {
  const translation = getContentTranslation(locale)?.footer;
  return {...homeFooter, ...(translation ?? {}), subtitle: homeEditorialProposal.footerSubtitle[locale]};
}
export function getMethodology(locale: Locale) {
  const translation = getContentTranslation(locale)?.institutional.methodology;
  return translation ? {...methodology, ...translation,
    items: methodology.items.map(item => {
      const text = translation.items[item.id as keyof typeof translation.items];
      if (!text?.title || !text.text) throw new Error(`Missing methodology translation: ${item.id}`);
      return {...item, ...text};
    })} : methodology;
}
export function getExperienceCopy(locale: Locale) {
  return {...experienceCopy, ...(getContentTranslation(locale)?.experience ?? {}), carouselRole: locale === "en" ? "carousel" : "carrossel"};
}
export function getLocalizedCompanies(locale: Locale) {
  const descriptions = getContentTranslation(locale)?.experience.companyDescriptions;
  return getCompanyExperiences("published").map(item => ({...item,
    description: descriptions ? descriptions[item.id as keyof typeof descriptions] : item.description}));
}
export function getLocalizedMetrics(locale: Locale) {
  const translations = getContentTranslation(locale)?.experience.metrics;
  return getImpactMetrics("published").map(item => ({...item,
    ...(translations ? {title: translations[item.id as keyof typeof translations].title,
      description: translations[item.id as keyof typeof translations].description} : {})}));
}
export function getCasesHeroCopy(locale: Locale) {
  return {...casesHero, ...(getContentTranslation(locale)?.cases.hero ?? {})};
}
export function getLocalizedStudies(locale: Locale) {
  const projects = getCases("published");
  const translations = getContentTranslation(locale)?.cases.items;
  return caseStudies.filter(study => projects.some(project => project.id === study.id)).map((study): CaseStudy => {
    if (!translations) return study;
    const text = translations[study.id as keyof typeof translations];
    const metrics: Record<string, {title: string; description: string}> = text.metrics;
    return {...study, category: text.category, headline: text.headline,
      productLabel: text.productLabel, productCaption: text.productCaption, statement: [text.statement[0], text.statement[1]] as [string, string],
      narrative: text.narrative,
      image: study.image ? {...study.image, alt: "imageAlt" in text ? text.imageAlt : study.name} : undefined,
      benefits: study.benefits.map(benefit => {
        const text = metrics[benefit.id];
        if (!text?.title || !text.description) throw new Error(`Missing metric translation: ${benefit.id}`);
        return {...benefit, ...text};
      })};
  });
}
export function getLocalizedProjects(locale: Locale) {
  const translations = getContentTranslation(locale)?.projects;
  return getShowcaseProjects("published").map(project => {
    if (!translations) return project;
    const text = translations[project.id as keyof typeof translations];
    return {...project, showcase: {...project.showcase, category: text.category, headline: text.headline,
      description: text.description, solutionTitle: text.solutionTitle, solution: text.solution,
      features: text.features, cta: project.showcase.cta ? {...project.showcase.cta, label: "Discuss this project"} : undefined}};
  });
}
export function getContactCopy(locale: Locale) {
  const translation = getContentTranslation(locale)?.contact;
  return translation ? {...contactCopy, ...translation} : contactCopy;
}
export function getLocalizedContactSolutions(locale: Locale) {
  const translations = getContentTranslation(locale)?.contact.currentOptions;
  return getContactSolutions().map(item => ({...item,
    label: translations ? translations[item.id as keyof typeof translations] : item.label}));
}

export function getContactFormMessages(locale: Locale): ContactFormMessages {
  const text = getContentTranslation(locale)?.contact;
  return text ? {success: text.successMessage, generic: text.errorGeneric, validation: text.errors.validation,
    rateLimit: text.errors.rateLimit, fields: text.validation} : ptContactMessages;
}
