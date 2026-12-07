"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isAnalyticsConfigured, type AnalyticsConfig, type AnalyticsEvent, type EventDetails } from "@/lib/analytics/events";

import {createAnalyticsTransport, type AnalyticsWindow} from "@/lib/analytics/transport";
import {readPrivacyPreference, subscribePrivacyPreference} from "@/lib/privacy/consent";
/** Basic consent: no Google script, requests, cookies or queue until every gate is satisfied. */
export default function Analytics({config, serviceAnchors}: {config: AnalyticsConfig; serviceAnchors: Record<string, string>}) {
  const pathname = usePathname();
  useEffect(() => {
    if (!isAnalyticsConfigured(config)) return;
    const host = window as unknown as AnalyticsWindow;
    const client = createAnalyticsTransport(config,host,document);
    const path = () => window.location.pathname.replace(/\/$/, "") || "/";
    function applyConsent(next:boolean) {client.consent(next);if(next)client.event("page_view",path());}
    function grant(event: Event) {applyConsent((event as CustomEvent<{granted:boolean}>).detail?.granted===true);}
    function report(event: Event) {
      const detail = (event as CustomEvent<{name: AnalyticsEvent; details: EventDetails}>).detail;
      if (detail) client.event(detail.name, path(), detail.details);
    }
    function click(event: MouseEvent) {
      const link = (event.target as Element)?.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const position = link.closest("header") ? "header" : link.closest("footer") ? "footer" : link.closest(".mineral-hero") ? "hero" : "content";
      if (link.dataset.languageTarget) {
        if (link.dataset.languageTarget !== config.pages.find(page => page.path === path())?.locale) client.event("language_change", path(), {targetLocale: link.dataset.languageTarget as "en" | "pt-BR", position});
        return;
      }
      const url = new URL(link.href, window.location.origin);
      if (url.hostname === "wa.me") client.event("whatsapp_click", path(), {position});
      if (url.protocol === "mailto:") client.event("email_click", path(), {position});
      const serviceId = link.closest<HTMLElement>("[data-service-id]")?.dataset.serviceId ?? serviceAnchors[url.hash];
      if (serviceId) client.event("service_click", path(), {serviceId, position: "service"});
      if (link.matches(".mineral-button, .flux-button")) client.event("cta_click", path(), {serviceId, position});
    }
    const onPage = () => {client.event("page_view", path());};
    const unsubscribe=subscribePrivacyPreference(()=>applyConsent(readPrivacyPreference()==="granted"));
    applyConsent(readPrivacyPreference()==="granted");
    window.addEventListener("fluxo:analytics-consent", grant);
    window.addEventListener("fluxo:analytics-event", report);
    window.addEventListener("fluxo:analytics-navigation", onPage);
    document.addEventListener("click", click);
    const timers = new Map<Element, ReturnType<typeof setTimeout>>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const pending = timers.get(entry.target);
        if (pending) {clearTimeout(pending); timers.delete(entry.target);}
        if (entry.isIntersecting && entry.intersectionRatio >= .5) {
          const caseId = entry.target.closest<HTMLElement>("[data-case-id]")?.dataset.caseId;
          const observedPath = path();
          if (caseId) timers.set(entry.target, setTimeout(() => {
            if (entry.target.isConnected && path() === observedPath) client.event("case_view", observedPath, {caseId});
            timers.delete(entry.target);
          }, 750));
        }
      }
    }, {threshold: .5});
    const observed = new WeakSet<Element>();
    const observe = () => document.querySelectorAll<HTMLElement>("[data-case-id] h2, [data-case-id] h3").forEach(node => {
      if (!observed.has(node)) {observer.observe(node); observed.add(node);}
    });
    observe();
    const mutations = new MutationObserver(observe); mutations.observe(document.body, {childList: true, subtree: true});
    return () => {
      client.dispose(); unsubscribe();
      window.removeEventListener("fluxo:analytics-consent", grant); window.removeEventListener("fluxo:analytics-event", report);
      window.removeEventListener("fluxo:analytics-navigation", onPage); document.removeEventListener("click", click);
      observer.disconnect(); mutations.disconnect(); timers.forEach(clearTimeout);
    };
  }, [config, serviceAnchors]);
  useEffect(() => {window.dispatchEvent(new Event("fluxo:analytics-navigation"));}, [pathname]);
  return null;
}
