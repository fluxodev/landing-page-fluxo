import { getLocalizedProjects, getHomeCopy } from "@/content/localized";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getPageHref } from "@/lib/navigation";
import type { PublicationStage } from "@/content/types";
import { SectionHeader } from "@/components/sections/SectionShell";
import Button from "@/components/ui/Button";
import ScrollProjectShowcase from "./ScrollProjectShowcase";
import ProjectDescription from "./ProjectDescription";
import { ProjectPreview } from "./ProjectPreviews";
import "@/styles/project-showcase.css";

/** Server-side editorial gate and content; only navigation/motion is a client island. */
export default function ProjectShowcaseSection({ stage = "published", locale = DEFAULT_LOCALE }: { stage?: PublicationStage; locale?: Locale }) {
  const projects = stage ? getLocalizedProjects(locale) : [];
  const homeSectionCopy = getHomeCopy(locale);
  if (!projects.length) return null;
  return <ScrollProjectShowcase id="cases" locale={locale} heading={<SectionHeader id="cases" title={homeSectionCopy.cases.title} intro={locale === "en" ? "Discover the technology behind different business experiences." : "Conheça a tecnologia por trás de diferentes experiências de negócio."} />}
    items={projects.map(project => ({ id: project.id, name: project.clientName, logo: project.showcase.logo }))}
    panels={projects.map(project => <article data-case-id={project.id} className="project-presentation" key={project.id}><ProjectDescription project={project} locale={locale} /><ProjectPreview presentation={project.showcase} name={project.clientName} locale={locale} /></article>)}
    action={<Button href={getPageHref("cases", locale)} tone="mineral" variant="glass" trailingArrow className="project-showcase__cta">{homeSectionCopy.cases.cta}</Button>} />;
}
