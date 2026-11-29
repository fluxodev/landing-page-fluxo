import type { ShowcaseProject } from "@/content/projects";
import { ArrowUpRight } from "lucide-react";
import { ProjectLogo } from "./ProjectPreviews";

export default function ProjectDescription({ project }: { project: ShowcaseProject }) {
  const data = project.showcase;
  return <div className="project-description">
    <p className="project-description__category">{data.category}</p>
    <div className="project-description__name">{data.logo && <ProjectLogo logo={data.logo} />}<h3>{project.clientName}</h3></div>
    <p className="project-description__headline">{data.headline}</p>
    <p className="project-description__text">{data.description}</p>
    <div className="project-description__solution"><span aria-hidden="true"><ArrowUpRight size={20} /></span><div><strong>{data.solutionTitle ?? "Tecnologia em contexto."}</strong><p>{data.solution}</p></div></div>
    {data.cta && <a className="project-description__cta" href={data.cta.href}>{data.cta.label}<ArrowUpRight size={16} aria-hidden="true" /></a>}
    <details className="project-description__details"><summary>Sobre esta demonstração</summary><p>{data.challenge}</p><p>{data.participation}</p><p>Interface conceitual para revisão. Funcionalidades e vínculo institucional pendentes de validação.</p></details>
  </div>;
}
