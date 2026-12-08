import { getPageHref } from "@/lib/navigation";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getGenesisMessage } from "@/content/localized";
import { isVisible, systemaGenesis } from "@/content";
import HeroSection from "@/components/layout/HeroSection";
import { buildGenesisBootScript } from "@/components/motion/genesis-config";
import "@/styles/systema-genesis.css";
import HomeSections from "./HomeSections";
import SystemaGenesis from "./SystemaGenesis";

/** Server-composed homepage experience:
 *  - `HeroSection` and `HomeSections` render immediately in SSR HTML (never gated on client effects).
 *  - `styles/systema-genesis.css` hides `<Header>` and shows the Mineral White opening surface
 *    from byte 0 of CSS so `<Header>` never flashes before "Tudo começa com uma ideia.".
 *  - `SystemaGenesis` smoothly weaves the phrase, holds until all system fonts and homepage
 *    images finish loading, dissolves into the 5 separated Systema planes, and unveils Header + Hero.
 */
export default function HomeExperience({locale = DEFAULT_LOCALE}: {locale?: Locale}) {
  const isDev = process.env.NODE_ENV === "development";
  const stage = "published";
  const showGenesis = isVisible(systemaGenesis.status, stage);

  return (
    <>
      {showGenesis && (
        <>
          <script
            dangerouslySetInnerHTML={{ __html: buildGenesisBootScript(isDev, getPageHref("home", locale)) }}
          />
          <noscript>
            <style>{`.systema-genesis{display:none!important}.mineral-home>.mineral-header{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:translateX(-50%)!important}.mineral-home .systema-art{opacity:1!important}`}</style>
          </noscript>
        </>
      )}
      <HeroSection locale={locale} />
      {showGenesis && <SystemaGenesis homePath={getPageHref("home", locale)} message={getGenesisMessage(locale)} />}
      <HomeSections stage={stage} locale={locale} />
    </>
  );
}
