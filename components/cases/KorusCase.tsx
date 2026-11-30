import Image from "next/image";
import { Clock3, Boxes, Workflow, MessageSquareText } from "lucide-react";
import { BrowserFrame } from "@/components/ui/browser-frame";
import MetricCard from "@/components/ui/MetricCard";
import GlassPill from "@/components/ui/GlassPill";
import ScrollHighlight from "@/components/ui/ScrollHighlight";
import { korusCase } from "@/content/cases-stage01";

const icons = {time: Clock3, stock: Boxes, productivity: Workflow, service: MessageSquareText};

export default function KorusCase() {
  return <section id="korus" className="case-section" aria-labelledby="korus-title">
    <div className="case-section__intro"><span>01 / PROJETO EM FOCO</span><span>Da complexidade à clareza.</span></div>
    <BrowserFrame variant="case" label="Case Korus" tabs={<span className="case-browser-tab"><Image src="/companies/korus/logo.svg" alt="" width={20} height={20} unoptimized /> Korus</span>}>
      <div className="case-content"><div className="case-story"><p className="cases-eyebrow case-category">{korusCase.category}</p><h2 id="korus-title">{korusCase.name}</h2><p className="case-headline">{korusCase.headline}</p>
        <div className="case-narrative">{korusCase.narrative.map(block => <div className="case-narrative__block" key={block.title}><h3>{block.title}</h3>{block.paragraphs.map((p, index) => <p key={index}>{p.before}{"highlight" in p && <ScrollHighlight>{p.highlight}</ScrollHighlight>}{"after" in p && p.after}</p>)}</div>)}</div>
      </div><div className="case-product"><figure className="case-product__sticky"><div className="case-product__surface"><div className="case-product__label"><span>O KORUS POR DENTRO</span><span aria-hidden="true">↗</span></div><Image src="/cases/preview-image" alt="Interface real do Korus: visão geral com produtos ativos e gráficos de criação de produtos e movimentações de estoque. Recorte sem identificação de usuários ou contas." width={800} height={333} unoptimized className="case-dashboard" /><div className="case-product__foot"><GlassPill variant="light">Uma visão mais clara da operação.</GlassPill></div></div><p className="case-product__statement">Informação conectada.<br /><span>Gestão com mais perspectiva.</span></p></figure></div></div>
      <p className="case-benefits__label">METAS DE REFERÊNCIA</p><div className="case-benefits" aria-label="Metas de referência da solução">{korusCase.benefits.map(benefit => {const Icon = icons[benefit.icon as keyof typeof icons]; return <MetricCard key={benefit.id} benefit={{...benefit, icon: <Icon size={24} strokeWidth={1.4} />}} />;})}</div>
    </BrowserFrame>
  </section>;
}
