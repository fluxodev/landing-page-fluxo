import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/sections/ContactSection";
import { isLocale } from "@/i18n/locales";
import JsonLd from "@/lib/seo/JsonLd";
import { buildRouteJsonLd } from "@/lib/seo/json-ld";
import { buildRouteMetadata } from "@/lib/seo/metadata";
import { getPageRoute } from "@/lib/seo/routes";
import "@/styles/home-sections.css";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return buildRouteMetadata(getPageRoute("contact", locale).path);
}

export default async function ContactPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  return <div className="mineral-home">
    <a className="mineral-skip" href="#conteudo">{locale === "en" ? "Skip to content" : "Pular para o conteúdo"}</a>
    <Header activePath={getPageRoute("contact", locale).path} locale={locale} />
    <main id="conteudo" tabIndex={-1} className="flow-sections">
      <JsonLd data={buildRouteJsonLd(getPageRoute("contact", locale).path)} />
      <ContactSection id={locale === "en" ? "contact" : "contato"} locale={locale} headingAs="h1" />
    </main>
    <Footer locale={locale} surfaceAbove="obsidian" />
  </div>;
}
