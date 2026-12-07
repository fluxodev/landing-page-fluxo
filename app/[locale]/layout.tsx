import {isAnalyticsConfigured} from "@/lib/analytics/events";
import PrivacyControls from "@/components/privacy/PrivacyControls";
import {privacyCopy, getPrivacyNotice} from "@/content/privacy";
import Analytics from "@/components/analytics/Analytics";
import { getPublishedRoutes } from "@/lib/seo/routes";
import { isPreviewEnvironment } from "@/lib/seo/environment";
import { getServices } from "@/content/selectors";
import { getCases } from "@/content/cases-stage01";
import { buildDefaultMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { isLocale, LOCALES } from "@/i18n/locales";
import { getUiMessages } from "@/content/localization";
import { inter } from "@/styles/fonts";
import "../globals.css";
import "../../styles/design-tokens.css";
import "../../styles/mineral.css";

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  return buildDefaultMetadata(locale);
}

export function generateStaticParams() { return LOCALES.map(locale => ({locale})); }
export const dynamicParams = false;

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{locale: string}> }) {
  const {locale} = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const analyticsConfig = {measurementId: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID, enabled: process.env.NODE_ENV === "production" && process.env.VERCEL_ENV === "production" && !isPreviewEnvironment(), privacyApproved: process.env.NEXT_PUBLIC_ANALYTICS_PRIVACY_APPROVED === "true", manualEventsConfirmed: process.env.NEXT_PUBLIC_GA4_MANUAL_EVENTS_CONFIRMED === "true", pages: getPublishedRoutes().map(({id, locale, path}) => ({id, locale, path})), caseIds: getCases("published").map(project => project.id)};
  return <html lang={locale} className={inter.variable}><body className="antialiased"><NextIntlClientProvider locale={locale} messages={getUiMessages(locale)}>{children}<PrivacyControls copy={privacyCopy[locale]} notice={getPrivacyNotice(locale)} configured={isAnalyticsConfigured(analyticsConfig)} /><Analytics config={analyticsConfig} serviceAnchors={Object.fromEntries(getServices("published").map(service => [`#${service.slug}`, service.id]))} /></NextIntlClientProvider></body></html>;
}
