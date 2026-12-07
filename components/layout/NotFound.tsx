import Button from "@/components/ui/Button";
import { getContentTranslation } from "@/content/localization";
import { getPageHref } from "@/lib/navigation";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";

export default function NotFound({locale = DEFAULT_LOCALE}: {locale?: Locale}) {
  const copy = getContentTranslation(locale)?.notFound;
  return <div className="mineral-not-found">
    <p className="mineral-not-found__code">404</p>
    <h1>{copy ? copy.title : "Página não encontrada."}</h1>
    <p>{copy ? copy.description : "A página pode ter sido movida ou o endereço pode estar incorreto."}</p>
    <Button href={getPageHref("home", locale)} tone="mineral" variant="arrow">{copy ? copy.homeCta : "Ir para o início"}</Button>
  </div>;
}
