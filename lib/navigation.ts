import { DEFAULT_LOCALE, type Locale } from "../i18n/locales";
import { getPageRoute, routeRegistry, type PageId } from "./seo/routes";
import { getUiMessages } from "../content/localization";

export function getPageHref(id: PageId, locale: Locale = DEFAULT_LOCALE) {
  return getPageRoute(id, locale).path;
}
export function getContactHref(locale: Locale = DEFAULT_LOCALE, serviceId?: string) {
  const allowed = ["custom-software", "integration-automation", "digital-products", "systems-modernization", "institutional-sites", "landing-pages"];
  const query = serviceId && allowed.includes(serviceId) ? `?service=${serviceId}` : "";
  return `${getPageHref("home", locale)}${query}#${locale === DEFAULT_LOCALE ? "contato" : "contact"}`;
}
export const CONTACT_ROUTE = getContactHref();

/** Public links require publication; development can review the PT services draft. */
export function getPrimaryNavigation(environment?: string, locale: Locale = DEFAULT_LOCALE) {
  const messages = getUiMessages(locale).navigation;
  return routeRegistry.filter(route => route.locale === locale && (route.status === "published" || (environment === "development" && route.status === "existing")))
    .map(route => ({ label: messages[route.id], href: route.id === "home" ? `${route.path}#${locale === DEFAULT_LOCALE ? "inicio" : "home"}` : route.path }));
}
export const primaryNavigation = getPrimaryNavigation(process.env.NODE_ENV);

/** Future selector: retain logical page, allow only known hashes; never carry a form query. */
export function getLanguageTarget(id: PageId, targetLocale: Locale, fragment?: string): string | undefined {
  const target = getPageRoute(id, targetLocale);
  if (target.status !== "published") return undefined;
  const hashes: Record<string, Record<Locale, string>> = {
    contato: { "pt-BR": "contato", en: "contact" }, contact: { "pt-BR": "contato", en: "contact" },
    inicio: { "pt-BR": "inicio", en: "home" }, home: { "pt-BR": "inicio", en: "home" },
  };
  const hash = fragment && hashes[fragment.replace(/^#/, "")]?.[targetLocale];
  return target.path + (id === "home" && hash ? `#${hash}` : "");
}

/** Only anchors that exist in both approved compositions may cross languages. */
export function getLanguageTargets(id: PageId, targetLocale: Locale) {
  const result: Record<string, string> = {};
  const base = getLanguageTarget(id, targetLocale);
  if (!base) return undefined;
  result[""] = base;
  const common = id === "home" ? ["solucoes", "parceiros", "cases", "processo", "faq", "conversa"]
    : id === "services" ? ["servicos", "engenharia-de-software", "presenca-digital", "software-sob-medida", "integracoes-e-automacao", "produtos-digitais", "modernizacao-de-sistemas", "sites-institucionais", "landing-pages", "consultoria", "faq-servicos", "conversa"]
    : ["alfa-tabelas", "korus", "une", "conversa"];
  for (const hash of common) result[`#${hash}`] = `${base}#${hash}`;
  for (const hash of ["contato", "contact", "inicio", "home"]) {
    const destination = getLanguageTarget(id, targetLocale, hash);
    if (destination) result[`#${hash}`] = destination;
  }
  return result;
}
