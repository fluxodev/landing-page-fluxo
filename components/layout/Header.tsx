import { findRoute } from "@/lib/seo/routes";
import { LOCALES } from "@/i18n/locales";
import LanguageSwitcher from "./LanguageSwitcher";
import Link from "next/link";
import BrandLogo from "@/components/brand/BrandLogo";
import Button from "@/components/ui/Button";
import {getContactHref, getPrimaryNavigation, getPageHref, getLanguageTargets} from "@/lib/navigation";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getUiMessages } from "@/content/localization";
import HeaderSurfaceObserver from "./HeaderSurfaceObserver";
import MobileNavigation from "./MobileNavigation";

/** Shared persistent Header: fixed overlay on homepage, sticky flow on inner routes. */
export default function Header({placement = "flow", activePath, locale = DEFAULT_LOCALE}: {placement?: "flow" | "overlay"; activePath?: string; locale?: Locale}) {
  const primaryNavigation = getPrimaryNavigation(process.env.NODE_ENV, locale);
  const copy = getUiMessages(locale).navigation;
  const pageId = (activePath && findRoute(activePath)?.id) || "home";
  const targets = LOCALES.flatMap(targetLocale => {
    const links = getLanguageTargets(pageId, targetLocale);
    return links ? [{locale: targetLocale, links}] : [];
  });
  const initialSurface = placement === "overlay" ? "dark" : "light";
  return <header className={`mineral-header mineral-header--${placement}`} data-surface={initialSurface} data-scrolled="false">
    <HeaderSurfaceObserver />
    <Link prefetch={false} className="mineral-logo-link" href={getPageHref("home", locale)} aria-label={copy.brandHome}><BrandLogo surface={initialSurface} adaptive priority/></Link>
    <div className="mineral-header-links">
      <nav className="mineral-desktop-navigation" aria-label={copy.main}>
        {primaryNavigation.map(item => <Link prefetch={false} key={item.href} href={item.href} aria-current={activePath === item.href ? "page" : undefined}>{item.label}</Link>)}
      </nav>
      <Button href={getContactHref(locale)} variant="arrow" tone="mineral">{copy.contact}</Button>
      {targets.length > 1 && <LanguageSwitcher locale={locale} targets={targets} />}
      <MobileNavigation activePath={activePath} links={primaryNavigation} contactHref={getContactHref(locale)} copy={copy}/>
    </div>
  </header>;
}
