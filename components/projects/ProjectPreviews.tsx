import Image from "next/image";
import { ArrowUpRight, Box, CalendarDays, Compass, Layers3, MapPin, Search, ShoppingBag } from "lucide-react";
import GlassPill, { type GlassPillVariant } from "@/components/ui/GlassPill";
import type { ProjectShowcase } from "@/content/types";

/** Local conceptual interfaces: no remote systems, metrics, customer data or live APIs. */
export function UnePreview() {
  return <div className="une-demo demo-window">
    <header className="demo-window__bar"><strong><Image src="/companies/une/Logo.jpg" width={21} height={21} alt="" /> UNE</strong><span className="une-demo__explore"><Search size={12} aria-hidden="true" /> Explorar</span></header>
    <div className="une-demo__map" role="img" aria-label="Mapa demonstrativo escuro com pontos de experiências, baseado na referência da UNE">
      <svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="500" height="300" fill="var(--une-ground)" />
        <g fill="var(--une-block)" stroke="var(--une-road)" strokeWidth="6"><rect x="-30" y="-20" width="170" height="125" rx="18" /><rect x="160" y="-20" width="170" height="125" rx="18" /><rect x="350" y="-20" width="170" height="125" rx="18" /><rect x="-30" y="125" width="170" height="190" rx="18" /><rect x="160" y="125" width="170" height="190" rx="18" /><rect x="350" y="125" width="170" height="190" rx="18" /></g>
        <path d="M150 115 235 235 340 115Z" fill="var(--une-neon)" opacity=".1" />
        <circle cx="245" cy="190" r="28" fill="var(--une-neon)" opacity=".08" />
      </svg>
      <span className="une-demo__map-label"><i /> MAPA DE EXPERIÊNCIAS</span>
      <span className="une-demo__pin une-demo__pin--one"><CalendarDays size={19} aria-hidden="true" /></span><span className="une-demo__pin une-demo__pin--two"><Compass size={19} aria-hidden="true" /></span>
      <span className="une-demo__you">Você</span>
      <span className="une-demo__venue-label">Casa Aurora <span>✓</span></span>
    </div>
    <div className="une-demo__venue"><div className="une-demo__venue-heading"><span className="une-demo__venue-art" aria-hidden="true"><i /><i /><i /></span><div><h4>Casa Aurora <span>✓</span></h4><p><MapPin size={10} aria-hidden="true" /> Explore este lugar</p><small>Aberto agora</small></div><ArrowUpRight size={16} aria-hidden="true" /></div>
      <div className="une-demo__tags"><span>Bar</span><span>Casa de Show</span><span>Rooftop</span></div>
      <div className="une-demo__agenda"><span><CalendarDays size={12} aria-hidden="true" /> Sexta Neon</span><b>Agenda</b></div><div className="une-demo__agenda"><span><CalendarDays size={12} aria-hidden="true" /> Jazz no Terraço</span><b>Descobrir</b></div>
    </div>
    <footer className="demo-window__footer">Eventos, horários e cardápios · demonstração</footer>
  </div>;
}

export function KorusPreview() {
  return <div className="korus-demo demo-window">
    <header className="demo-window__bar"><strong><span className="korus-demo__brand-chip"><Image src="/companies/korus/logo.svg" width={14} height={14} alt="" unoptimized /></span>Korus<span> / workspace</span></strong><span className="korus-demo__connected"><i /> TUDO CONECTADO</span></header>
    <div className="korus-demo__layout"><aside aria-label="Módulos ilustrativos"><span className="korus-demo__sidebar-mark"><Image src="/companies/korus/logo.svg" width={18} height={18} alt="" unoptimized /></span><span className="korus-demo__nav-active"><Layers3 size={11} /> Visão geral</span><span><Box size={11} /> Produtos</span><span><Layers3 size={11} /> Estoque</span><span><ShoppingBag size={11} /> Vendas</span><span>Caixa</span><span>Serviços</span></aside>
      <div className="korus-demo__main"><small>CONTEXTO OPERACIONAL / FILIAL SELECIONADA</small><h4>Visão da operação.</h4>
        <div className="korus-demo__modules"><div><span>CATÁLOGO</span><strong><i /> Produtos</strong></div><div><span>OPERAÇÃO</span><strong><i /> Caixa</strong></div><div><span>SERVIÇOS</span><strong><i /> OS</strong></div></div>
        <div className="korus-demo__flows"><strong>Fluxos em acompanhamento</strong>{[["iPhone 13 · 128 GB", "CATÁLOGO / UNIDADE IDENTIFICADA", "EM ESTOQUE"], ["Venda de acessórios", "VENDAS / CAIXA SELECIONADO", "CONCLUÍDA"], ["OS: Troca de tela", "ASSISTÊNCIA / ORÇAMENTO", "AGUARDANDO"]].map(([name,context,status],index)=><div key={name}><span className="korus-demo__row-index">{String(index+1).padStart(2,"0")}</span><div><b>{name}</b><small>{context}</small></div><span className={`korus-demo__status korus-demo__status--${index}`}>{status}</span></div>)}</div>
      </div>
    </div>
    <footer className="demo-window__footer">ERP para lojas de celulares · dados ilustrativos</footer>
  </div>;
}

/** Register a new React demonstration here; content never imports React. */
const previews: Record<string, () => React.ReactNode> = { une: UnePreview, korus: KorusPreview };
const previewPillVariants: Record<string, GlassPillVariant> = { une: "dark", korus: "light" };

export function ProjectPreview({ presentation, name }: { presentation: ProjectShowcase; name: string }) {
  const Preview = previews[presentation.demo];
  const pillVariant = previewPillVariants[presentation.demo] ?? "light";
  return <div className="project-preview" data-preview={presentation.demo}>
    <div className="project-preview__aura" aria-hidden="true" />
    <div className="project-preview__interface">
      {presentation.desktopImage ? <picture>{presentation.mobileImage && <source media="(max-width: 700px)" srcSet={presentation.mobileImage} />}<img src={presentation.desktopImage} alt={`Interface de ${name}`} loading="lazy" /></picture> : Preview ? <Preview /> : <p className="project-preview__missing">Demonstração em preparação.</p>}
    </div>
    {presentation.features.slice(0, 3).map((feature, index) => (
      <GlassPill
        key={feature}
        variant={pillVariant}
        className={`project-float project-float--${index + 1}`}
        icon={index === 0 ? <MapPin size={14} /> : index === 1 ? <Layers3 size={14} /> : <Box size={14} />}
      >
        {feature}
      </GlassPill>
    ))}
  </div>;
}

export function ProjectLogo({
  logo,
  brandId,
  size = "card",
  decorative = false,
}: {
  logo: NonNullable<ProjectShowcase["logo"]>;
  brandId?: string;
  size?: "tab" | "card";
  decorative?: boolean;
}) {
  const isSvg = logo.src.endsWith(".svg");
  const dimension = size === "tab" ? 22 : 34;
  return (
    <span className={`project-brand project-brand--${size}`} data-brand={brandId}>
      <Image
        src={logo.src}
        width={dimension}
        height={dimension}
        alt={decorative ? "" : logo.alt}
        unoptimized={isSvg}
        className="project-logo"
      />
    </span>
  );
}
