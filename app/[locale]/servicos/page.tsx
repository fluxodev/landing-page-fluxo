import { buildRouteMetadata } from "@/lib/seo/metadata";
import { buildRouteJsonLd } from "@/lib/seo/json-ld";
import JsonLd from "@/lib/seo/JsonLd";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Fragment } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionShell, { SectionHeader } from "@/components/sections/SectionShell";
import Button from "@/components/ui/Button";
import FaqSection from "@/components/sections/FaqSection";
import ServiceIllustration from "@/components/services/ServiceIllustration";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SystemaDivider from "@/components/ui/SystemaDivider";
import { getServicesPageCopy } from "@/content/services-page";
import { getContactHref, getPageHref } from "@/lib/navigation";
import { getServices, getPageFaq } from "@/content/selectors";
import { isLocale } from "@/i18n/locales";
import { getPageRoute } from "@/lib/seo/routes";
import "@/styles/home-sections.css";
import "@/styles/services-section.css";
import "@/styles/services-page.css";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return buildRouteMetadata(getPageRoute("services", locale).path);
}

export default async function ServicesPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  if (!isLocale(locale) || getPageRoute("services", locale).status === "planned") notFound();
  setRequestLocale(locale);
  const stage = "published";
  const copy = getServicesPageCopy(locale, stage);
  const proposals = getServices(stage, locale);
  if (!copy || proposals.length !== 6) notFound();
  return <div className={copy ? "mineral-home services-page" : "mineral-home"}>
    <a className="mineral-skip" href="#conteudo">{locale === "en" ? "Skip to content" : "Pular para o conteúdo"}</a>
    <Header activePath={getPageRoute("services", locale).path} locale={locale} />
    <main id="conteudo" tabIndex={-1} className="flow-sections">
      <JsonLd data={buildRouteJsonLd(getPageRoute("services", locale).path)} />
      <SectionShell id="servicos" className="services-page__hero">
        <div className="services-page__hero-layout">
          <div>
            <SectionHeader id="servicos" eyebrow={locale === "en" ? "Services · FLUXO" : "Serviços · FLUXO"} title={copy.title} intro={copy.intro} as="h1" />
            <p className="services-page__location">{copy.location}</p>
          </div>
          <div className="services-page__axes" aria-label={copy.labels.sections}>
            {(["engineering", "digital-presence"] as const).map((axis,index) => <a key={axis} href={`#${axis === "engineering" ? "engenharia-de-software" : "presenca-digital"}`}>
              <span className="services-page__axis-label"><span>0{index+1}</span>{copy.axes[axis].title}<span aria-hidden="true">↗</span></span>
              <ServiceIllustration serviceId={axis === "engineering" ? "integration-automation" : "institutional-sites"} />
            </a>)}
          </div>
        </div>
        <nav className="services-page__nav" aria-label={copy.labels.sections}>
          {proposals.map((service,index) => <a key={service.id} href={`#${service.slug}`}><span aria-hidden="true">0{index+1}</span>{service.groupLabel}<span aria-hidden="true">↗</span></a>)}
        </nav>
      </SectionShell>
      {(["engineering", "digital-presence"] as const).map((axis, axisIndex) => {
        const isEngineering = axis === "engineering";
        const sectionId = isEngineering ? "engenharia-de-software" : "presenca-digital";
        return (
          <Fragment key={axis}>
            <SectionShell className={`services-page__axis services-page__axis--${axis}`} id={sectionId}>
              <SectionHeader id={sectionId} title={copy.axes[axis].title} intro={copy.axes[axis].intro} />
              <div className="services-page__groups">
                {proposals.filter(service => service.axis === axis).map((service,index) => <article key={service.id} id={service.slug} data-service-id={service.id} aria-labelledby={`${service.slug}-title`} className="services-page__service">
                  <SpotlightCard variant="form" className="services-page__surface">
                    <div className="services-page__service-top"><span aria-hidden="true">0{axisIndex === 0 ? index+1 : index+5}</span><span>{service.groupLabel}</span></div>
                    <ServiceIllustration serviceId={service.id} />
                    <div className="services-page__service-copy">
                      <SectionHeader id={service.slug} title={service.name} intro={service.summary} as="h3" />
                      <p className="services-page__audience"><strong>{copy.labels.audience}: </strong>{service.audience}</p>
                      <div className="services-page__applications"><h4>{copy.labels.applications}</h4><ul>{service.applications.map(line => <li key={line.id}>{line.text}</li>)}</ul></div>
                      <details className="services-page__details">
                        <summary>{copy.labels.delivery}<span aria-hidden="true">+</span></summary>
                        <div className="services-page__expanded">
                          {service.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                          <h4>{copy.labels.problems}</h4><ul>{service.problems.map(line => <li key={line.id}>{line.text}</li>)}</ul>
                          <h4>{copy.labels.delivery}</h4><ul>{service.deliverables.map(line => <li key={line.id}>{line.text}</li>)}</ul>
                        </div>
                      </details>
                      <Button reloadDocument href={getContactHref(locale, service.id)} tone="mineral" variant="arrow">{copy.labels.serviceCta}</Button>
                    </div>
                  </SpotlightCard>
                </article>)}
              </div>
            </SectionShell>
            <SystemaDivider
              surfaceAbove={isEngineering ? "obsidian" : "flow"}
              surfaceBelow={isEngineering ? "flow" : "obsidian"}
            />
          </Fragment>
        );
      })}
      <SectionShell id="consultoria" className="services-page__contracting"><SectionHeader id="consultoria" title={copy.contracting.title} intro={copy.contracting.intro} />
        <ol className="services-page__steps">{copy.contracting.steps.map(step => <li key={step.title}><span className="services-page__step-number" aria-hidden="true">0{copy.contracting.steps.indexOf(step)+1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
        <p>{copy.contracting.conditions}</p>
        <Button href={getPageHref("cases", locale)} tone="mineral" variant="arrow">{copy.labels.casesCta}</Button>
      </SectionShell>
      <FaqSection id="faq-servicos" items={getPageFaq("services", stage, locale)} copy={copy.faq} />
      <SectionShell id="conversa" className="services-page__closing"><SectionHeader id="conversa" title={copy.closing.title} intro={copy.closing.text} /><Button href={getContactHref(locale)} tone="mineral" variant="glass" trailingArrow>{copy.closing.cta}</Button></SectionShell>

    </main>
    <Footer surfaceAbove="obsidian" locale={locale} />
  </div>;
}
