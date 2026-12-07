import { buildRouteMetadata } from "@/lib/seo/metadata";
import { buildRouteJsonLd } from "@/lib/seo/json-ld";
import JsonLd from "@/lib/seo/JsonLd";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { isLocale } from "@/i18n/locales";
import { getPageRoute } from "@/lib/seo/routes";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HomeExperience from "@/components/home/HomeExperience";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return buildRouteMetadata(getPageRoute("home", locale).path);
}

export default async function Home({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  if (!isLocale(locale) || getPageRoute("home", locale).status !== "published") notFound();
  setRequestLocale(locale);
  return <div className="mineral-home"><a className="mineral-skip" href="#conteudo">{locale === "en" ? "Skip to content" : "Pular para o conteúdo"}</a><Header placement="overlay" locale={locale} /><main id="conteudo" tabIndex={-1}><JsonLd data={buildRouteJsonLd(getPageRoute("home", locale).path)} /><HomeExperience locale={locale} /></main><Footer variant="home" locale={locale} /></div>;
}
