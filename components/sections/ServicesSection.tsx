import type { ContentBlock, ContentSection } from "@/content/types";
import { getHomeCopy } from "@/content/localized";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getContactHref } from "@/lib/navigation";
import HorizontalScrollSection from "@/components/ui/HorizontalScrollSection";
import { SectionHeader } from "./SectionShell";
import ServiceCard from "./ServiceCard";
import "@/styles/services-section.css";

export interface ServicesSectionProps { content: ContentSection<ContentBlock & { category: string }>; locale?: Locale }

/** Server presentation. Editorial filtering remains the composition's responsibility. */
export default function ServicesSection({ content, locale = DEFAULT_LOCALE }: ServicesSectionProps) {
  return <HorizontalScrollSection id="solucoes" label={content.title} className="services-section"
    heading={<SectionHeader id="solucoes" title={content.title} intro={content.intro} />}>
    {content.items.map((item, index) => <ServiceCard key={item.id} id={item.id} title={item.title} description={item.text}
      variant={index % 3 === 0 ? "mineral" : index % 3 === 1 ? "mint" : "mist"} cta={{ reloadDocument: true, href: getContactHref(locale, item.id), label: getHomeCopy(locale).solutionCta }} />)}
  </HorizontalScrollSection>;
}
