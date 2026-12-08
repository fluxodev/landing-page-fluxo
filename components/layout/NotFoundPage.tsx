import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import NotFound from "@/components/layout/NotFound";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";

export default function NotFoundPage({locale = DEFAULT_LOCALE}: {locale?: Locale}) {
  return <div className="mineral-home"><Header locale={locale} /><main id="conteudo"><NotFound locale={locale} /></main><Footer locale={locale} stage="published" /></div>;
}
