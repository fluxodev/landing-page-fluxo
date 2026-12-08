import {privacyCopy} from "@/content/privacy";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getContactCopy, getLocalizedContactSolutions, getContactFormMessages } from "@/content/localized";
import type { PublicationStage } from "@/content";
import {
  conversationWhatsApp,
  getContactChannels,
  whatsappUrl,
} from "@/content/home-sections";
import ContactChannels from "@/components/contact/ContactChannels";
import ContactForm from "@/components/contact/ContactForm";
import GlobeWireframe from "@/components/ui/GlobeWireframe";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionShell from "./SectionShell";
import "@/styles/contact-section.css";

export interface ContactSectionProps {
  id?: string;
  stage?: PublicationStage;
  locale?: Locale;
  headingAs?: "h1" | "h2";
}

/**
 * Server-rendered Contact With Globe section (#contato):
 * - Centered header with Flow Mint highlight
 * - Desktop/Tablet (~45% / ~55%): Left contact channels + animated orthographic globe; Right Mineral Glass form
 * - Mobile: Headline -> Contact channels -> Form -> Globe below form so conversion is never delayed
 */
export default function ContactSection({
  id = "contato",
  locale = DEFAULT_LOCALE,
  stage = "published",
  headingAs: Heading = "h2",
}: ContactSectionProps) {
  const copy = getContactCopy(locale);
  const channels = getContactChannels(stage);
  const solutions = getLocalizedContactSolutions(locale);
  const directWhatsApp = whatsappUrl({ phone: conversationWhatsApp.phone });

  return (
    <SectionShell id={id} tone="dark" className="flow-contact-globe">
      <header className="flow-contact-globe__header">
        <Heading id={`${id}-title`} className="flow-contact-globe__title">
          {copy.titleLead} <em>{copy.titleAccent}</em>
        </Heading>
        <p className="flow-contact-globe__intro">{copy.intro}</p>
      </header>

      <div className="flow-contact-globe__grid">
        <div className="flow-contact-globe__info">
          <div className="flow-contact-globe__lead">
            <h3>{copy.leftTitle}</h3>
            <p>{copy.leftDescription}</p>
          </div>
          <ContactChannels items={channels} />
        </div>

        <div className="flow-contact-globe__form-col">
          <SpotlightCard variant="form" className="flow-contact-globe__surface">
            <ContactForm privacyLabel={privacyCopy[locale].trigger} messages={getContactFormMessages(locale)} locale={locale} copy={copy} solutions={solutions} whatsappHref={directWhatsApp} />
          </SpotlightCard>
        </div>

        <div className="flow-contact-globe__stage">
          <GlobeWireframe
            className="flow-contact-globe__globe"
            variant="wireframesolid"
            autoRotate
            rotationSpeed={4.2}
            strokeWidth={0.65}
            initialRotation={[56, 22]}
          />
          <div className="flow-contact-globe__fade" aria-hidden="true" />
        </div>
      </div>
    </SectionShell>
  );
}
