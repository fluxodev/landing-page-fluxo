import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getContactHref } from "@/lib/navigation";
import type { ShowcaseProject } from "@/content/projects";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import SkewGlassCard from "@/components/ui/SkewGlassCard";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ProjectLogo } from "./ProjectPreviews";

export default function ProjectDescription({ project, locale = DEFAULT_LOCALE }: { project: ShowcaseProject; locale?: Locale }) {
  const data = project.showcase;
  const skewVariant = project.id === "korus" ? "mint" : project.id === "alfa-tabelas" ? "mist" : "mineral";
  return (
    <SkewGlassCard variant={skewVariant} size="compact" active className="project-description-shell">
      <div className="project-description">
        <p className="flow-eyebrow project-description__category">{data.category}</p>
        <div className="project-description__name">
          {data.logo && <ProjectLogo logo={data.logo} brandId={project.id} size="card" />}
          <h3>{project.clientName}</h3>
        </div>
        <p className="project-description__headline">{data.headline}</p>
        <p className="project-description__text">{data.description}</p>
        <SpotlightCard variant="deep" size="compact" className="project-description__solution">
          <div className="project-description__solution-body">
            <span className="project-description__solution-icon" aria-hidden="true"><ArrowUpRight size={18} /></span>
            <div><strong>{data.solutionTitle ?? (locale === "en" ? "Technology in context." : "Tecnologia em contexto.")}</strong><p>{data.solution}</p></div>
          </div>
        </SpotlightCard>
        {data.cta && <Button href={getContactHref(locale)} tone="mineral" variant="arrow">{data.cta.label}</Button>}
      </div>
    </SkewGlassCard>
  );
}
