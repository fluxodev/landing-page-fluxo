import type { Metadata } from "next";
import { headers } from "next/headers";
import { inter } from "@/styles/fonts";
import NotFoundPage from "@/components/layout/NotFoundPage";
import "./globals.css";
import "../styles/design-tokens.css";
import "../styles/mineral.css";

// Required for a locale-dependent root layout; same 404 UI, without a commercial route.
export async function generateMetadata(): Promise<Metadata> {
  const locale = (await headers()).get("x-fluxo-locale");
  return {title: {absolute: locale === "en" ? "Page not found | FLUXO" : "Página não encontrada | FLUXO"}, robots: {index: false, follow: false}};
}
export default async function GlobalNotFound() {
  const locale = (await headers()).get("x-fluxo-locale") === "en" ? "en" : "pt-BR";
  return <html lang={locale} className={inter.variable}><body className="antialiased"><NotFoundPage locale={locale} /></body></html>;
}
