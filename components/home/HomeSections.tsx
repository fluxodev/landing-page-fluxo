import { ctas, finalCta, isVisible, methodology, visibleSection, type PublicationStage } from "@/content";
import { acceleration, getHomeFaq, homeSectionCopy as copy, conversationWhatsApp, whatsappUrl } from "@/content/home-sections";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import SystemaDivider from "@/components/ui/SystemaDivider";
import ServicesSection from "@/components/sections/ServicesSection";
import SectionShell, { SectionHeader } from "@/components/sections/SectionShell";
import CompanyCloud from "@/components/sections/CompanyCloud";
import ImpactMetrics from "@/components/sections/ImpactMetrics";
import { getCompanyExperiences, getImpactMetrics } from "@/content/company-experiences";
import ProjectShowcaseSection from "@/components/projects/ProjectShowcaseSection";
import { getShowcaseProjects } from "@/content/projects";
import ProcessSection from "@/components/sections/ProcessSection";
import FaqSection from "@/components/sections/FaqSection";
import ConversationCtaSection from "@/components/sections/ConversationCtaSection";
import ContactSection from "@/components/sections/ContactSection";
import TestimonialSection from "./TestimonialSection";
import "@/styles/home-sections.css";
import "@/styles/mineral-orbit.css";

export interface HomeSectionsProps { stage?: PublicationStage }
/** Server composition. Preview placeholders describe editorial slots, never case facts. */
export default function HomeSections({ stage = "published" }: HomeSectionsProps) {
  const solutions = visibleSection(acceleration, stage);
  const companies = getCompanyExperiences(stage);
  const process = visibleSection(methodology, stage);
  const faq = getHomeFaq(stage);
  const hasProjects = getShowcaseProjects(stage).length > 0;
  const primaryCta = ctas.find((item) => item.id === finalCta.primaryCtaId && isVisible(item.status, stage));
  return <div className="flow-sections">
    <SystemaDivider surfaceBelow="paper" />
    {isVisible(copy.partners.status, stage) && <SectionShell id="parceiros" tone="light" className="flow-partners">
      <SectionHeader id="parceiros" {...copy.partners} />
      <div className={`flow-partners__composition${companies.length ? "" : " flow-partners__composition--metrics-only"}`}>
        {companies.length > 0 && <div className="flow-companies-wheel">
          <CompanyCloud items={companies} stage={stage} />
        </div>}
        <ImpactMetrics items={getImpactMetrics(stage)} />
      </div>
    </SectionShell>}
    <SystemaDivider variant="mineral" surfaceAbove="paper" surfaceBelow="obsidian" />
    {solutions && solutions.items.length > 0 && <ServicesSection content={solutions} />}
    {hasProjects && <SystemaDivider surfaceBelow="mineral" />}
    {hasProjects && <ProjectShowcaseSection stage={stage} />}
    {hasProjects && <SystemaDivider surfaceAbove="mineral" surfaceBelow="obsidian" />}
    {isVisible(finalCta.status, stage) && primaryCta && <ConversationCtaSection id="conversa" title={copy.contact.title} text={copy.contact.text}>
      <Button href={whatsappUrl(conversationWhatsApp)} external icon={<WhatsAppIcon />} tone="mineral" variant="arrow" className="flow-conversation__cta">
        {copy.contact.cta}<span className="flow-conversation__hint"> ({copy.contact.ctaHint})</span>
      </Button>
    </ConversationCtaSection>}
    <TestimonialSection stage={stage} />
    {process && process.items.length > 0 && (
      <ProcessSection
        id="processo"
        title={copy.roadmap.title}
        intro={copy.roadmap.intro}
        items={process.items}
      />
    )}
    <FaqSection id="faq" items={faq} copy={copy.faq} />
    <ContactSection id="contato" stage={stage} />
  </div>;
}
