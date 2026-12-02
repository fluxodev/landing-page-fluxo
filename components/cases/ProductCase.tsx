import Image from "next/image";
import { Clock3, Boxes, Workflow, MessageSquareText } from "lucide-react";
import { BrowserFrame } from "@/components/ui/browser-frame";
import MetricCard from "@/components/ui/MetricCard";
import GlassPill from "@/components/ui/GlassPill";
import ScrollHighlight from "@/components/ui/ScrollHighlight";
import type { CaseStudy } from "@/content/cases-stage01";

const icons = {time: Clock3, stock: Boxes, productivity: Workflow, service: MessageSquareText};

/** Shared server composition: both products use the original Korus window and motion. */
export default function ProductCase({ study }: { study: CaseStudy }) {
  return <section id={study.id} className="case-section" aria-labelledby={`${study.id}-title`}>
    <BrowserFrame variant="case" label={`Case ${study.name}`} tabs={<span className="case-browser-tab"><Image src={study.logo} alt="" width={20} height={20} unoptimized /> {study.name}</span>}>
      <div className="case-content"><div className="case-story">
        <p className="cases-eyebrow case-category">{study.category}</p>
        <h2 id={`${study.id}-title`}>{study.name}</h2>
        <p className="case-headline">{study.headline}</p>
        <div className="case-narrative">{study.narrative.map(block => <div className="case-narrative__block" key={block.title}>
          <h3>{block.title}</h3>
          {block.paragraphs.map((p, index) => <p key={index}>{p.before}{p.highlight && <ScrollHighlight>{p.highlight}</ScrollHighlight>}{p.after}</p>)}
        </div>)}</div>
      </div><div className="case-product"><figure className="case-product__sticky">
        <div className="case-product__surface">
          <div className="case-product__label"><span>{study.productLabel}</span><span aria-hidden="true">↗</span></div>
          <Image {...study.image} alt={study.image.alt} unoptimized className="case-dashboard" />
          <div className="case-product__foot"><GlassPill variant="light">{study.productCaption}</GlassPill></div>
        </div>
        <p className="case-product__statement">{study.statement[0]}<br /><span>{study.statement[1]}</span></p>
      </figure></div></div>
      <p className="case-benefits__label">{study.benefitsLabel}</p>
      <div className="case-benefits" aria-label={`${study.benefitsLabel} — ${study.name}`}>{study.benefits.map(benefit => {const Icon = icons[benefit.icon]; return <MetricCard key={benefit.id} benefit={{...benefit, icon: <Icon size={24} strokeWidth={1.4} />}} />;})}</div>
    </BrowserFrame>
  </section>;
}
