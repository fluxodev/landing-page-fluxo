import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import CasesHero from "@/components/cases/CasesHero";
import KorusCase from "@/components/cases/KorusCase";
import { getCasesPreview } from "@/content/cases-stage01";
import "@/styles/cases.css";

export const metadata: Metadata = {
  title: "Cases e experiências digitais",
  description: "Projetos que conectam pessoas, simplificam operações e transformam necessidades de negócio em novas oportunidades.",
  alternates: { canonical: "https://sejafluxo.com/cases" },
  robots: { index: false, follow: false },
};

export default function CasesPage() {
  const projects = getCasesPreview(process.env.NODE_ENV);
  if (!projects.some(project => project.id === "korus")) notFound();
  return <div className="cases-page" data-header-surface="light"><a className="mineral-skip" href="#conteudo">Pular para o conteúdo</a><Header activePath="/cases" /><main id="conteudo" tabIndex={-1}><CasesHero /><KorusCase /></main></div>;
}
