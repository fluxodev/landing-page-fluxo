import { getShowcaseProjects } from "@/content/projects";
import { homeSectionCopy } from "@/content/home-sections";
import type { PublicationStage } from "@/content/types";
import { SectionHeader } from "@/components/sections/SectionShell";
import Button from "@/components/ui/Button";
import ScrollProjectShowcase from "./ScrollProjectShowcase";
import ProjectDescription from "./ProjectDescription";
import { ProjectPreview } from "./ProjectPreviews";
import "@/styles/project-showcase.css";

/** Server-side editorial gate and content; only navigation/motion is a client island. */
export default function ProjectShowcaseSection({ stage = "published" }: { stage?: PublicationStage }) {
  const projects = getShowcaseProjects(stage);
  if (!projects.length) return null;
  return <ScrollProjectShowcase id="cases" heading={<SectionHeader id="cases" title="Soluções que mudaram de patamar." intro="Conheça a tecnologia por trás de diferentes experiências de negócio." />}
    items={projects.map(project => ({ id: project.id, name: project.clientName, logo: project.showcase.logo }))}
    panels={projects.map(project => <article className="project-presentation" key={project.id}><ProjectDescription project={project} /><ProjectPreview presentation={project.showcase} name={project.clientName} /></article>)}
    action={<Button href="/cases" tone="mineral" variant="glass" trailingArrow className="project-showcase__cta">{homeSectionCopy.cases.cta}</Button>} />;
}
