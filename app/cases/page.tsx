import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import CasesHero from "@/components/cases/CasesHero";
import ProductCase from "@/components/cases/ProductCase";
import TestimonialSection from "@/components/home/TestimonialSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/layout/Footer";
import SystemaDivider from "@/components/ui/SystemaDivider";
import { caseStudies, getCases } from "@/content/cases-stage01";
import "@/styles/home-sections.css";
import "@/styles/cases.css";

export const metadata: Metadata = {
  title: "Cases e experiências digitais",
  description: "Empresas que conectam pessoas, simplificam operações e transformam necessidades de negócio em novas oportunidades.",
  alternates: { canonical: "https://sejafluxo.com/cases" },
  robots: { index: true, follow: true },
};

export default function CasesPage() {
  const projects = getCases(process.env.NODE_ENV === "development" ? "preview" : "published");
  if (!projects.some(project => project.id === "korus")) notFound();
  const studies = caseStudies.filter(study => projects.some(project => project.id === study.id));
  const stage = process.env.NODE_ENV === "development" ? "preview" : "published";
  return <div className="cases-page"><a className="mineral-skip" href="#conteudo">Pular para o conteúdo</a><Header activePath="/cases" /><main id="conteudo" tabIndex={-1}><CasesHero />{studies.map(study => <ProductCase key={study.id} study={study} />)}<div className="flow-sections"><SystemaDivider variant="mineral" surfaceAbove="light" /><TestimonialSection stage={stage} /><ContactSection id="contato" stage={stage} /></div></main><Footer surfaceAbove="obsidian" stage={stage} /></div>;
}
