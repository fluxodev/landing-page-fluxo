import { isVisible, type PublicationStage } from "@/content";
import { testimonialSectionCopy } from "@/content/testimonials";
import { getLocalizedTestimonials, getTestimonialCopy } from "@/content/localized";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import SectionShell, { SectionHeader } from "@/components/sections/SectionShell";
import TestimonialCarousel from "./TestimonialCarousel";
import "@/styles/testimonials.css";

export interface TestimonialSectionProps {
  id?: string;
  stage?: PublicationStage;
  locale?: Locale;
}

/**
 * Seção "QUEM CAMINHA COM A GENTE" (Server Component).
 * Mantém fundo Obsidian contínuo a partir do CTA e delega apenas a navegação
 * interativa para a ilha client `TestimonialCarousel`.
 */
export default function TestimonialSection({
  id = testimonialSectionCopy.id,
  stage = "published",
  locale = DEFAULT_LOCALE,
}: TestimonialSectionProps) {
  const copy = getTestimonialCopy(locale);
  if (!isVisible(copy.status, stage)) return null;
  const visibleTestimonials = getLocalizedTestimonials(locale, stage);
  if (visibleTestimonials.length === 0) return null;

  return (
    <SectionShell id={id} tone="dark" className="flow-testimonials">
      <SectionHeader
        id={id}
        title={copy.title}
        intro={copy.intro}
      />
      <TestimonialCarousel items={visibleTestimonials} labels={copy.controls} />
    </SectionShell>
  );
}
