"use client";
import type { Locale } from "@/i18n/locales";
import "@/styles/language-switcher.css";

/** The server supplies only published equivalents. Unknown hashes and every query are dropped. */
export default function LanguageSwitcher({locale, targets}: {locale: Locale; targets: {locale: Locale; links: Record<string, string>}[]}) {
  return <nav className="mineral-language" aria-label={locale === "en" ? "Language" : "Idioma"}>
    {targets.map(target => <a key={target.locale} href={target.links[""]} lang={target.locale}
      hrefLang={target.locale} aria-label={target.locale === "en" ? "English" : "Português"}
      aria-current={locale === target.locale ? "page" : undefined} data-language-target={target.locale}
      onClick={event => {event.currentTarget.href = target.links[window.location.hash] ?? target.links[""];}}>
      {target.locale === "en" ? "EN" : "PT"}
    </a>)}
  </nav>;
}
