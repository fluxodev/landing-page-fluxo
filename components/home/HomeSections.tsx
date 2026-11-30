import { ctas, finalCta, getFaq, isVisible, methodology, visibleSection, type PublicationStage } from "@/content";
import { acceleration, homeSectionCopy as copy, contactCopy, conversationWhatsApp, whatsappUrl } from "@/content/home-sections";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import ServicesSection from "@/components/sections/ServicesSection";
import SectionShell, { SectionHeader } from "@/components/sections/SectionShell";
import CompanyCloud from "@/components/sections/CompanyCloud";
import ImpactMetrics from "@/components/sections/ImpactMetrics";
import { getCompanyExperiences, getImpactMetrics } from "@/content/company-experiences";
import ProjectShowcaseSection from "@/components/projects/ProjectShowcaseSection";
import ProcessTimeline from "@/components/sections/ProcessTimeline";
import FaqAccordion from "@/components/sections/FaqAccordion";
import ConversationCtaSection from "@/components/sections/ConversationCtaSection";
import ContactForm from "@/components/contact/ContactForm";
import TestimonialSection from "./TestimonialSection";
import "@/styles/home-sections.css";
import "@/styles/mineral-orbit.css";

export interface HomeSectionsProps { stage?: PublicationStage }
/** Server composition. Preview placeholders describe editorial slots, never case facts. */
export default function HomeSections({ stage = "published" }: HomeSectionsProps) {
  const solutions = visibleSection(acceleration, stage);
  const process = visibleSection(methodology, stage);
  const faq = getFaq(stage, { ids: ["faq-when-custom", "faq-how-to-hire", "faq-how-development-works", "faq-timeline", "faq-existing-systems", "faq-integrations"] });
  const primaryCta = ctas.find((item) => item.id === finalCta.primaryCtaId && isVisible(item.status, stage));
  return <div className="flow-sections">
    {isVisible(copy.partners.status, stage) && <SectionShell id="parceiros" tone="light" className="flow-partners">
      <SectionHeader id="parceiros" {...copy.partners} />
      <div className="flow-partners__composition">
        <div className="flow-companies-wheel">
          <CompanyCloud items={getCompanyExperiences(stage)} stage={stage} />
        </div>
        <ImpactMetrics items={getImpactMetrics(stage)} />
      </div>
    </SectionShell>}
    {solutions && solutions.items.length > 0 && <ServicesSection content={solutions} />}
    <ProjectShowcaseSection stage={stage} />
    {isVisible(finalCta.status, stage) && primaryCta && <ConversationCtaSection id="conversa" title={copy.contact.title} text={copy.contact.text}>
      <Button href={whatsappUrl(conversationWhatsApp)} external icon={<WhatsAppIcon />} tone="mineral" variant="arrow" className="flow-conversation__cta">
        {copy.contact.cta}<span className="flow-conversation__hint"> ({copy.contact.ctaHint})</span>
      </Button>
    </ConversationCtaSection>}
    <TestimonialSection stage={stage} />
    {process && process.items.length > 0 && <SectionShell id="processo" tone="light" className="flow-roadmap">
      <SectionHeader id="processo" eyebrow={copy.roadmap.eyebrow} title={copy.roadmap.title} intro={copy.roadmap.intro} />
      <ProcessTimeline items={process.items} />
    </SectionShell>}
    {faq.length > 0 && <SectionShell id="faq" className="flow-faq-section">
      <SectionHeader id="faq" {...copy.faq} />
      <FaqAccordion items={faq} />
    </SectionShell>}
    <SectionShell id="contato" className="flow-contact-form">
      <SectionHeader id="contato" {...contactCopy} />
      <ContactForm />
    </SectionShell>
  </div>;
}
