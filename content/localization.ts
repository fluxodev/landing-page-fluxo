import type { Locale } from "../i18n/locales";
import ptBR from "./messages/pt-BR.json" with { type: "json" };
import en from "./messages/en.json" with { type: "json" };
import type { PublicationStage, Reviewable } from "./types";

const uiMessages = { "pt-BR": ptBR, en } satisfies Record<Locale, typeof ptBR>;
export function getUiMessages(locale: Locale) {
  // Commercial drafts are never sent to the shared client provider.
  return {navigation: uiMessages[locale].navigation};
}

/** Text-only preliminary EN payload; canonical IDs/facts and publication stay elsewhere. */
export function getDraftContentTranslation(locale: Locale, stage: PublicationStage) {
  return locale === "en" && stage === "preview" && en.content.status === "approved" ? en.content : undefined;
}

/** Future typed translations extend the existing content model; never fallback EN→PT. */
export type LocalizedContent<T extends Reviewable> = Partial<Record<Locale, T>>;
export function getApprovedTranslation<T extends Reviewable>(content: LocalizedContent<T>, locale: Locale): T | undefined {
  const translation = content[locale];
  return translation?.status === "approved" ? translation : undefined;
}

/** Approved text payload for server-side composition. Missing EN must fail rather than fallback. */
export function getContentTranslation(locale: Locale) {
  if (locale !== "en") return undefined;
  if (en.content.status !== "approved") throw new Error("English content is not approved");
  return en.content;
}
