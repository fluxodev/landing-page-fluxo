import { isVisible, type PublicationStage } from "@/content";
import {
  getTestimonials,
  testimonialSectionCopy,
  type TestimonialItem,
} from "@/content/testimonials";
import SectionShell, { SectionHeader } from "@/components/sections/SectionShell";
import TestimonialCarousel from "./TestimonialCarousel";
import "@/styles/testimonials.css";

export interface TestimonialSectionProps {
  id?: string;
  stage?: PublicationStage;
  items?: readonly TestimonialItem[];
}

/**
 * Seção "QUEM CAMINHA COM A GENTE" (Server Component).
 * Mantém fundo Obsidian contínuo a partir do CTA e delega apenas a navegação
 * interativa para a ilha client `TestimonialCarousel`.
 */
export default function TestimonialSection({
  id = testimonialSectionCopy.id,
  stage = "published",
  items,
}: TestimonialSectionProps) {
  if (!isVisible(testimonialSectionCopy.status, stage)) return null;
  const visibleTestimonials = items ? getTestimonials(stage, items) : getTestimonials(stage);
  if (visibleTestimonials.length === 0) return null;

  return (
    <SectionShell id={id} tone="dark" className="flow-testimonials">
      <SectionHeader
        id={id}
        eyebrow={testimonialSectionCopy.eyebrow}
        title={testimonialSectionCopy.title}
        intro={testimonialSectionCopy.intro}
      />
      <TestimonialCarousel items={visibleTestimonials} labels={testimonialSectionCopy.controls} />
    </SectionShell>
  );
}
