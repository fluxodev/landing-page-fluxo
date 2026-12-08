import { getRequestConfig } from "next-intl/server";
import { DEFAULT_LOCALE, isLocale } from "./locales";
import { getUiMessages } from "../content/localization";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  // The locale layout rejects unknown segments. This fallback serves global 404s.
  const locale = requested && isLocale(requested) ? requested : DEFAULT_LOCALE;
  return { locale, messages: getUiMessages(locale) };
});
