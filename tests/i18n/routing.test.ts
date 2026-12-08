import assert from "node:assert/strict";
import {test} from "node:test";
import {isLocale, LOCALES} from "../../i18n/locales";
import {routing} from "../../i18n/routing";
import {getApprovedTranslation, getUiMessages, type LocalizedContent} from "../../content/localization";
import {getContactHref, getLanguageTarget, getPageHref, getPrimaryNavigation} from "../../lib/navigation";
import type {Reviewable} from "../../content/types";
import {existsSync, readFileSync} from "node:fs";

test("locale resolution configuration uses URLs exclusively and never emits automatic alternates", () => {
  assert.deepEqual(LOCALES, ["pt-BR", "en"]);
  assert.equal(isLocale("fr"), false);
  assert.equal(isLocale("pt"), false);
  assert.equal(routing.defaultLocale, "pt-BR");
  assert.equal(routing.localePrefix, "as-needed");
  assert.equal(routing.localeDetection, false);
  assert.equal(routing.localeCookie, false);
  assert.equal(routing.alternateLinks, false);
});
test("page and contact destinations retain locale and stable logical IDs", () => {
  assert.equal(getPageHref("services", "pt-BR"), "/servicos");
  assert.equal(getPageHref("services", "en"), "/en/services");
  assert.equal(getContactHref("pt-BR"), "/contato");
  assert.equal(getContactHref("en"), "/en/contact");
  assert.equal(getContactHref("pt-BR", "custom-software"), "/contato?service=custom-software");
  assert.equal(getLanguageTarget("contact", "en"), "/en/contact");
  assert.deepEqual(getPrimaryNavigation("production").map(link => link.href), ["/#inicio", "/servicos", "/cases"]);
  assert.ok(getPrimaryNavigation("development").some(link => link.href === "/servicos"));
  assert.deepEqual(getPrimaryNavigation("production", "en").map(item=>item.href), ["/en#home", "/en/services", "/en/cases"]);
});
test("approved language equivalents preserve pages and known hashes; unknown hashes are dropped", () => {
  assert.equal(getLanguageTarget("cases", "en"), "/en/cases");
  assert.equal(getLanguageTarget("home", "en", "contato"), "/en#contact");
  assert.equal(getLanguageTarget("home", "pt-BR", "contact"), "/#contato");
  assert.equal(getLanguageTarget("home", "pt-BR", "unknown?email=a@b.com"), "/");
});
test("UI messages have matching keys; commercial translations never fallback to PT", () => {
  assert.deepEqual(Object.keys(getUiMessages("en").navigation), Object.keys(getUiMessages("pt-BR").navigation));
  assert.equal(getUiMessages("en").navigation.contact, "Contact");
  const content: LocalizedContent<Reviewable & {text: string}> = {"pt-BR": {status: "approved" as const, text: "Texto aprovado"}, en: {status: "proposed" as const, text: "Draft"}};
  assert.equal(getApprovedTranslation(content, "en"), undefined);
  assert.equal(getApprovedTranslation(content, "pt-BR")?.text, "Texto aprovado");
});
test("commercial routes are shared and contact reuses header, contact section and footer", () => {
  assert.equal(existsSync("app/quote/page.tsx"), false);
  assert.equal(existsSync("app/about-us/page.tsx"), false);
  assert.equal(existsSync("app/services/page.tsx"), false);
  assert.doesNotMatch(readFileSync("app/[locale]/cases/page.tsx", "utf8"), /ContactSection|ContactForm/);
  assert.doesNotMatch(readFileSync("app/[locale]/servicos/page.tsx", "utf8"), /ContactSection|ContactForm/);
  const contactPage = readFileSync("app/[locale]/contato/page.tsx", "utf8");
  assert.match(contactPage, /<Header[\s\S]*<ContactSection[\s\S]*<Footer/);
  assert.doesNotMatch(contactPage, /<ContactForm/);
});
