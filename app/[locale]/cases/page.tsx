import { buildRouteMetadata } from "@/lib/seo/metadata";
import { buildRouteJsonLd } from "@/lib/seo/json-ld";
import JsonLd from "@/lib/seo/JsonLd";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import CasesHero from "@/components/cases/CasesHero";
import ProductCase from "@/components/cases/ProductCase";
import { getTestimonials } from "@/content/testimonials";
import Button from "@/components/ui/Button";
import SectionShell, { SectionHeader } from "@/components/sections/SectionShell";
import { getHomeCopy, getLocalizedStudies } from "@/content/localized";
import { getContactHref } from "@/lib/navigation";
import { getPageRoute } from "@/lib/seo/routes";
import { isLocale } from "@/i18n/locales";
import { setRequestLocale } from "next-intl/server";
import Footer from "@/components/layout/Footer";
import SystemaDivider from "@/components/ui/SystemaDivider";
import "@/styles/home-sections.css";
import "@/styles/cases.css";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return buildRouteMetadata(getPageRoute("cases", locale).path);
}

export default async function CasesPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  if (!isLocale(locale) || getPageRoute("cases", locale).status !== "published") notFound();
  setRequestLocale(locale);
  const stage = "published";
  const TestimonialSection = getTestimonials(stage).length ? (await import("@/components/home/TestimonialSection")).default : null;
  const homeSectionCopy = getHomeCopy(locale);
  const studies = getLocalizedStudies(locale);
  if (!studies.length) notFound();
  return <div className="cases-page"><a className="mineral-skip" href="#conteudo">{locale === "en" ? "Skip to content" : "Pular para o conteúdo"}</a><Header activePath={getPageRoute("cases", locale).path} locale={locale} /><main id="conteudo" tabIndex={-1}><JsonLd data={buildRouteJsonLd(getPageRoute("cases", locale).path)} /><CasesHero locale={locale} />{studies.map(study => <ProductCase key={study.id} study={study} locale={locale} />)}<div className="flow-sections"><SystemaDivider variant="mineral" surfaceAbove="light" />{TestimonialSection && <TestimonialSection stage={stage} locale={locale} />}<SectionShell id="conversa"><SectionHeader id="conversa" title={homeSectionCopy.contact.title} intro={homeSectionCopy.contact.text} /><Button href={getContactHref(locale)} tone="mineral" variant="glass" trailingArrow>{homeSectionCopy.caseCta}</Button></SectionShell></div></main><Footer surfaceAbove="obsidian" stage={stage} locale={locale} /></div>;
}
