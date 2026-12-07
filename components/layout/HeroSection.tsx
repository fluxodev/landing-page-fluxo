import {ctas, isVisible} from "@/content";
import Button from "@/components/ui/Button";
import HeroScrollScene from "@/components/motion/HeroScrollScene";
import {getContactHref} from "@/lib/navigation";
import { getHeroCopy } from "@/content/localized";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";

/** Approved content only, delivered in the initial HTML. */
export default function HeroSection({locale = DEFAULT_LOCALE}: {locale?: Locale}) {
  const hero = getHeroCopy(locale);
  if (!isVisible(hero.status, "published")) return null;
  const cta = ctas.find(item => item.id === hero.ctaId && isVisible(item.status, "published"));
  const split = hero.headline.indexOf(".") + 1;
  return <section id={locale === "en" ? "home" : "inicio"} className="mineral-hero mineral-hero--assembly" aria-labelledby="hero-title">
    <HeroScrollScene>
    <div className="mineral-hero-copy">
      <h1 id="hero-title">{hero.headline.slice(0, split)}<br/><em>{hero.headline.slice(split).trim()}</em></h1>
      <p>{hero.description}</p>
      {cta && <Button href={getContactHref(locale)} variant="arrow" tone="mineral">{locale === "en" ? "Talk to FLUXO" : cta.label}</Button>}
    </div>
    </HeroScrollScene>
  </section>;
}
