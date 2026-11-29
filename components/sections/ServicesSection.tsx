import type { ContentBlock, ContentSection } from "@/content/types";
import { homeSectionCopy } from "@/content/home-sections";
import { CONTACT_ROUTE } from "@/lib/navigation";
import HorizontalScrollSection from "@/components/ui/HorizontalScrollSection";
import { SectionHeader } from "./SectionShell";
import ServiceCard from "./ServiceCard";
import "@/styles/services-section.css";

export interface ServicesSectionProps { content: ContentSection<ContentBlock & { category: string }> }

/** Server presentation. Editorial filtering remains the composition's responsibility. */
export default function ServicesSection({ content }: ServicesSectionProps) {
  return <HorizontalScrollSection id="solucoes" label={content.title} className="services-section"
    heading={<SectionHeader id="solucoes" title={content.title} intro={content.intro} />}>
    {content.items.map((item, index) => <ServiceCard key={item.id} id={item.id} category={item.category} title={item.title} description={item.text}
      variant={index % 3 === 0 ? "mineral" : index % 3 === 1 ? "mint" : "mist"} cta={{ href: CONTACT_ROUTE, label: homeSectionCopy.solutionCta }} />)}
  </HorizontalScrollSection>;
}
