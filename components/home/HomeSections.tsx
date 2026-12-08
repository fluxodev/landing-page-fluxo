import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getHomeCopy, getMethodology, getLocalizedCompanies, getLocalizedMetrics } from "@/content/localized";
import { getHomeOfferProposal } from "@/content/services-page";
import { ctas, finalCta, isVisible, visibleSection, type PublicationStage } from "@/content";
import { getHomeFaq, conversationWhatsApp, whatsappUrl } from "@/content/home-sections";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import SystemaDivider from "@/components/ui/SystemaDivider";
import ServicesSection from "@/components/sections/ServicesSection";
import SectionShell, { SectionHeader } from "@/components/sections/SectionShell";
import CompanyCloud from "@/components/sections/CompanyCloud";
import ImpactMetrics from "@/components/sections/ImpactMetrics";
import ProjectShowcaseSection from "@/components/projects/ProjectShowcaseSection";
import { getShowcaseProjects } from "@/content/projects";
import ProcessSection from "@/components/sections/ProcessSection";
import FaqSection from "@/components/sections/FaqSection";
import ConversationCtaSection from "@/components/sections/ConversationCtaSection";
import ContactSection from "@/components/sections/ContactSection";
import { getTestimonials } from "@/content/testimonials";
import "@/styles/home-sections.css";
import "@/styles/mineral-orbit.css";

export interface HomeSectionsProps { stage?: PublicationStage; locale?: Locale }
/** Server composition. Preview placeholders describe editorial slots, never case facts. */
export default async function HomeSections({ stage = "published", locale = DEFAULT_LOCALE }: HomeSectionsProps) {
  const TestimonialSection = getTestimonials(stage).length ? (await import("./TestimonialSection")).default : null;
  const copy = getHomeCopy(locale);
  const solutions = getHomeOfferProposal(stage, locale);
  const companies = getLocalizedCompanies(locale);
  const process = visibleSection(getMethodology(locale), stage);
  const faq = getHomeFaq(stage, locale);
  const hasProjects = getShowcaseProjects(stage).length > 0;
  const primaryCta = ctas.find((item) => item.id === finalCta.primaryCtaId && isVisible(item.status, stage));
  return <div className="flow-sections">
    <SystemaDivider surfaceBelow="paper" />
    {isVisible(copy.partners.status, stage) && <SectionShell id="parceiros" tone="light" className="flow-partners">
      <SectionHeader id="parceiros" {...copy.partners} />
      <div className={`flow-partners__composition${companies.length ? "" : " flow-partners__composition--metrics-only"}`}>
        {companies.length > 0 && <div className="flow-companies-wheel">
          <CompanyCloud items={companies} stage={stage} locale={locale} />
        </div>}
        <ImpactMetrics items={getLocalizedMetrics(locale)} locale={locale} />
      </div>
    </SectionShell>}
    <SystemaDivider variant="mineral" surfaceAbove="paper" surfaceBelow="obsidian" />
    {solutions && solutions.items.length > 0 && <ServicesSection content={solutions} locale={locale} />}
    {hasProjects && <SystemaDivider surfaceBelow="mineral" />}
    {hasProjects && <ProjectShowcaseSection stage={stage} locale={locale} />}
    {hasProjects && <SystemaDivider surfaceAbove="mineral" surfaceBelow="obsidian" />}
    {isVisible(finalCta.status, stage) && primaryCta && <ConversationCtaSection id="conversa" title={copy.contact.title} text={copy.contact.text}>
      <Button href={whatsappUrl({phone: conversationWhatsApp.phone})} external icon={<WhatsAppIcon />} tone="mineral" variant="arrow" className="flow-conversation__cta">
        {copy.contact.cta}<span className="flow-conversation__hint"> ({copy.contact.ctaHint})</span>
      </Button>
    </ConversationCtaSection>}
    {TestimonialSection && <TestimonialSection stage={stage} locale={locale} />}
    {process && process.items.length > 0 && (
      <ProcessSection
        id="processo"
        title={copy.roadmap.title}
        intro={copy.roadmap.intro}
        items={process.items}
      />
    )}
    <FaqSection id="faq" items={faq} copy={copy.faq} />
    <ContactSection id={locale === "en" ? "contact" : "contato"} stage={stage} locale={locale} />
  </div>;
}
