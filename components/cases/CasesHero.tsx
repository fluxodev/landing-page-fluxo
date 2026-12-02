import Image from "next/image";
import GlassPill from "@/components/ui/GlassPill";
import { casesHero } from "@/content/cases-stage01";
import BrandMotion from "./BrandMotion";

export default function CasesHero() {
  return <section className="cases-hero" aria-labelledby="cases-title">
    <BrandMotion>
      <svg className="cases-ecosystem__geometry" viewBox="0 0 500 420" fill="none" aria-hidden="true"><path d="M46 325V145L195 58l244 133v139L294 414 46 273V145m0 128 149-87 244 144M195 58v128l99 57v171M195 186l244 5" /></svg>
      <div className="cases-brand cases-brand--korus"><Image src="/companies/korus/logo.svg" alt="Korus" width={120} height={120} priority unoptimized /><span className="cases-brand__name">Korus</span><span className="cases-brand__caption">Clareza para a operação.</span></div>
      <div className="cases-brand cases-brand--alfa"><Image src="/companies/alfa-tabelas/logo.png" alt="Alfa Tabelas" width={96} height={96} priority /><span className="cases-brand__caption">Inteligência imobiliária.</span></div>
      <div className="cases-brand cases-brand--une"><Image src="/companies/une/Logo.jpg" alt="UNE" width={100} height={100} priority /><span className="cases-brand__caption">Pessoas e possibilidades.</span></div>
      <div className="cases-ecosystem__label"><GlassPill variant="light">Ideias que ganham forma.</GlassPill></div>
    </BrandMotion>
    <div className="cases-hero__copy"><p className="cases-eyebrow">{casesHero.eyebrow}</p><h1 id="cases-title">Solucionamos dores<br />e criamos<br /><span>oportunidades reais.</span></h1><p className="cases-hero__description">{casesHero.description}</p></div>
  </section>;
}
