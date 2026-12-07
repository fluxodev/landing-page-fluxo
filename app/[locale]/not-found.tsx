import { getLocale } from "next-intl/server";
import { isLocale } from "@/i18n/locales";
import NotFoundPage from "@/components/layout/NotFoundPage";
export default async function LocaleNotFound() {
  const locale = await getLocale();
  return <NotFoundPage locale={isLocale(locale) ? locale : "pt-BR"} />;
}
