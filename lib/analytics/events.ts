import type { Locale } from "../../i18n/locales";
import type { PageId } from "../seo/routes";
import { SERVICE_IDS } from "../../content/types";

export const ANALYTICS_EVENTS = ["page_view", "cta_click", "service_click", "case_view", "form_start", "form_submit", "generate_lead", "whatsapp_click", "email_click", "language_change"] as const;
export type AnalyticsEvent = typeof ANALYTICS_EVENTS[number];
export interface AnalyticsPage {id: PageId; locale: Locale; path: string}
export interface AnalyticsConfig {
  measurementId?: string; enabled: boolean; privacyApproved: boolean; manualEventsConfirmed: boolean;
  pages: readonly AnalyticsPage[]; caseIds: readonly string[];
}
export type EventDetails = {serviceId?: string; caseId?: string; position?: "hero" | "header" | "footer" | "service" | "contact" | "content"; targetLocale?: Locale};
export type EventPayload = Record<string, string>;
export function isAnalyticsConfigured(config: AnalyticsConfig) {
  return Boolean(config.enabled && config.privacyApproved && config.manualEventsConfirmed && /^G-[A-Z0-9]+$/.test(config.measurementId ?? ""));
}
/** Explicit allowlist: never spread event objects, form fields, arbitrary URLs or DOM text. */
export function buildEventPayload(config: AnalyticsConfig, pathname: string, details: EventDetails = {}): EventPayload | undefined {
  const page = config.pages.find(page => page.path === pathname);
  if (!page) return undefined;
  const payload: EventPayload = {page_id: page.id, locale: page.locale, page_location: `https://sejafluxo.com${page.path}`, page_referrer: ""};
  const services: readonly string[] = SERVICE_IDS;
  if (details.serviceId && services.includes(details.serviceId)) payload.service_id = details.serviceId;
  if (details.caseId && config.caseIds.includes(details.caseId)) payload.case_id = details.caseId;
  if (details.position && ["hero", "header", "footer", "service", "contact", "content"].includes(details.position)) payload.cta_position = details.position;
  if (details.targetLocale === "en" || details.targetLocale === "pt-BR") payload.target_locale = details.targetLocale;
  return payload;
}
export function createAnalyticsClient(config: AnalyticsConfig, sink: (name: AnalyticsEvent, payload: EventPayload) => void) {
  let consent = false;
  let lastPage: string | undefined;
  const cases = new Set<string>();
  return {
    consent(granted: boolean) {consent = granted; if (!granted) {lastPage = undefined; cases.clear();}},
    event(name: AnalyticsEvent, pathname: string, details: EventDetails = {}) {
      if (!consent || !isAnalyticsConfigured(config) || !ANALYTICS_EVENTS.includes(name)) return false;
      const payload = buildEventPayload(config, pathname, details);
      if (!payload) return false;
      if (name === "page_view") {
        if (lastPage === pathname) return false;
        lastPage = pathname;
      }
      if (name === "case_view") {
        if (!payload.case_id) return false;
        const key = `${pathname}:${payload.case_id}`;
        if (cases.has(key)) return false;
        cases.add(key);
      }
      sink(name, payload);
      return true;
    },
  };
}
/** Components can report only non-personal IDs. No events are queued before consent. */
export function emitAnalyticsEvent(name: AnalyticsEvent, details: EventDetails = {}) {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("fluxo:analytics-event", {detail: {name, details}}));
}
/** Reserved integration point for the future approved consent UI (SEO-004). */
export function updateAnalyticsConsent(granted: boolean) {
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("fluxo:analytics-consent", {detail: {granted}}));
}
