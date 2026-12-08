import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import Image from "next/image";
import { Clock3, Boxes, Workflow, MessageSquareText, CalendarDays, TrendingUp } from "lucide-react";
import { BrowserFrame } from "@/components/ui/browser-frame";
import MetricCard from "@/components/ui/MetricCard";
import GlassPill from "@/components/ui/GlassPill";
import ScrollHighlight from "@/components/ui/ScrollHighlight";
import { AlfaTabelasPreview } from "@/components/projects/ProjectPreviews";
import type { CaseStudy } from "@/content/cases-stage01";

const icons = {time: Clock3, stock: Boxes, productivity: Workflow, service: MessageSquareText, calendar: CalendarDays, growth: TrendingUp};

/** Shared server composition: all products share the same window, sticky media, and motion. */
export default function ProductCase({ study, locale = DEFAULT_LOCALE }: { study: CaseStudy; locale?: Locale }) {
  return <section data-case-id={study.id} id={study.id} className="case-section" aria-labelledby={`${study.id}-title`}>
    <BrowserFrame variant="case" label={`Case ${study.name}`} tabs={<span className="case-browser-tab"><Image src={study.logo} alt="" width={20} height={20} unoptimized /> {study.name}</span>}>
      <div className="case-content"><div className="case-story">
        <p className="cases-eyebrow case-category">{study.category}</p>
        <h2 id={`${study.id}-title`}>{study.name}</h2>
        <p className="case-headline">{study.headline}</p>
        {study.intro && <p className="case-intro">{study.intro}</p>}
        <div className="case-narrative">{study.narrative.map(block => <div className="case-narrative__block" key={block.title}>
          <h3>{block.title}</h3>
          {block.paragraphs.map((p, index) => <p key={index}>{p.before}{p.highlight && <ScrollHighlight>{p.highlight}</ScrollHighlight>}{p.after}</p>)}
          {block.items && <ul className="case-narrative__list">{block.items.map(item => <li key={item}>{item}</li>)}</ul>}
        </div>)}</div>
      </div><div className="case-product"><figure className="case-product__sticky">
        <div className="case-product__surface">
          <div className="case-product__label"><span>{study.productLabel}</span><span aria-hidden="true">↗</span></div>
          {study.image
            ? <Image {...study.image} alt={study.image.alt} unoptimized className="case-dashboard" />
            : study.demo === "alfa-tabelas" && <div className="case-dashboard case-dashboard--demo"><AlfaTabelasPreview locale={locale} /></div>}
          <div className="case-product__foot"><GlassPill variant="light">{study.productCaption}</GlassPill></div>
        </div>
        <p className="case-product__statement">{study.statement[0]}<br /><span>{study.statement[1]}</span></p>
      </figure></div></div>
      {study.benefitsLabel && <p className="case-benefits__label">{study.benefitsLabel}</p>}
      <div className="case-benefits" aria-label={study.benefitsLabel ? `${study.benefitsLabel} — ${study.name}` : `${locale === "en" ? "Impact indicators" : "Indicadores de impacto"} — ${study.name}`}>{study.benefits.map(benefit => {const Icon = icons[benefit.icon]; return <MetricCard key={benefit.id} benefit={{...benefit, icon: <Icon size={24} strokeWidth={1.4} />}} />;})}</div>
    </BrowserFrame>
  </section>;
}
