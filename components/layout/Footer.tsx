import PrivacyButton from "@/components/privacy/PrivacyButton";
import {privacyCopy} from "@/content/privacy";
import { getFooterCopy, getHomeCopy } from "@/content/localized";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getPageHref } from "@/lib/navigation";
import Link from "next/link";
import { Mail } from "lucide-react";
import clsx from "clsx";
import BrandLogo from "@/components/brand/BrandLogo";
import Button from "@/components/ui/Button";
import GlassIconLink from "@/components/ui/GlassIconLink";
import InstagramIcon from "@/components/ui/InstagramIcon";
import SystemaDivider from "@/components/ui/SystemaDivider";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { isVisible, signature, type PublicationStage } from "@/content";
import {
  conversationWhatsApp,
  getFooterLegalLinks,
  getFooterNavigation,
  getFooterSocialChannels,
  whatsappUrl,
  type FooterSocialChannelId,
} from "@/content/home-sections";
import FooterBackdropStage from "./FooterBackdropStage";
import MineralGlassFloor from "./MineralGlassFloor";
import "@/styles/mineral-footer.css";

export interface FooterProps {
  locale?: Locale;
  variant?: "default" | "home";
  /** Surface tone of the section immediately above the footer (`obsidian` on `/`, `light` on legacy inner pages). */
  surfaceAbove?: "obsidian" | "light";
  stage?: PublicationStage;
}

function renderSocialIcon(id: FooterSocialChannelId) {
  switch (id) {
    case "instagram":
      return <InstagramIcon size={20} />;
    case "whatsapp":
      return <WhatsAppIcon size={20} />;
    case "email":
      return <Mail size={19} strokeWidth={1.8} />;
  }
}

/**
 * Shared institutional Mineral Glass Footer (Server Component).
 * Integrates five layers into one cohesive Systema composition:
 * 1. SystemaDivider (authorial folded-glass upper transition)
 * 2. GlassFold WebGL background + SSR static folded-glass fallback
 * 3. Official dark-surface BrandLogo + coherent horizontal navigation
 * 4. Centered institutional signature, subtitle, glass social links & primary WhatsApp glass CTA
 * 5. Discreet legal/copyright information
 */
export default function Footer({
  locale = DEFAULT_LOCALE,
  variant = "default",
  surfaceAbove,
  stage,
}: FooterProps) {
  const homeFooter = getFooterCopy(locale);
  const homeSectionCopy = getHomeCopy(locale);
  const effectiveStage: PublicationStage =
    stage ?? (process.env.NODE_ENV === "development" ? "preview" : "published");
  const resolvedSurfaceAbove = surfaceAbove ?? (variant === "home" ? "obsidian" : "light");

  const navigationLinks = getFooterNavigation({ stage: effectiveStage, variant, locale });
  const socialChannels = getFooterSocialChannels(effectiveStage);
  const legalLinks = getFooterLegalLinks();
  const primaryWhatsAppHref = whatsappUrl({phone: conversationWhatsApp.phone});
  const homePath = getPageHref("home", locale);
  const homeHref = variant === "home" ? `${homePath}#${locale === DEFAULT_LOCALE ? "inicio" : "home"}` : homePath;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={clsx("mineral-footer", variant === "home" && "mineral-footer--home")}
      data-header-surface="dark"
    >
      {/* Layer 2: Animated GlassFold shader + SSR static fallback + contrast veil */}
      <FooterBackdropStage />

      {/* Layer 1: Authorial Systema geometric transition from preceding section */}
      <SystemaDivider surfaceAbove={resolvedSurfaceAbove} />

      <div className="mineral-footer__shell">
        <div className="mineral-footer__inner">
          {/* Layer 3: Official horizontal signature (dark surface) + navigation */}
          <div className="mineral-footer__top">
            <Link
              href={homeHref}
              aria-label={homeFooter.homeLabel}
              className="mineral-footer__brand"
            >
              <BrandLogo surface="dark" />
            </Link>

            <nav aria-label={homeFooter.navigationLabel} className="mineral-footer__nav">
              {navigationLinks.map((link) => (
                <Link prefetch={false} key={link.href} href={link.href} className="mineral-footer__nav-link">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Layer 4: Expressive centered institutional statement, glass channels & primary CTA */}
          <div className="mineral-footer__center">
            {isVisible(signature.status, effectiveStage) && (
              <h2 className="mineral-footer__headline">
                <span className="mineral-footer__headline-line">{homeFooter.headlineLead}</span>
                {homeFooter.headlineAccent && (
                  <span className="mineral-footer__headline-line mineral-footer__headline-accent">
                    {homeFooter.headlineAccent}
                  </span>
                )}
              </h2>
            )}

            <p className="mineral-footer__subtitle">{homeFooter.subtitle}</p>

            {socialChannels.length > 0 && (
              <ul className="mineral-footer__socials" aria-label={homeFooter.socialLabel}>
                {socialChannels.map((channel) => (
                  <li key={channel.id} className="mineral-footer__social-item">
                    <GlassIconLink
                      href={channel.href}
                      label={locale === "en" && channel.id === "instagram" ? "FLUXO on Instagram, @sejafluxo" : channel.accessibleLabel}
                      external={channel.external}
                      icon={renderSocialIcon(channel.id)}
                    />
                  </li>
                ))}
              </ul>
            )}

            <div className="mineral-footer__cta-wrap">
              <Button
                href={primaryWhatsAppHref}
                external
                tone="mineral"
                variant="glass"
                trailingArrow
                className="mineral-footer__cta"
              >
                {homeSectionCopy.contact.cta}
                <span className="mineral-footer__sr-only">
                  {" "}
                  ({homeSectionCopy.contact.ctaHint})
                </span>
              </Button>
            </div>
          </div>

          {/* Layer 5: Final institutional information */}
          <PrivacyButton label={privacyCopy[locale].trigger} />
          <MineralGlassFloor
            year={currentYear}
            brandName={homeFooter.copyrightBrand}
            rightsText={homeFooter.copyrightRights}
            legalNavigationLabel={homeFooter.legalNavigationLabel}
            links={legalLinks}
          />
        </div>
      </div>
    </footer>
  );
}
