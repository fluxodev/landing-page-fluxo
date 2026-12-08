import { DEFAULT_LOCALE, type Locale } from "@/i18n/locales";
import { getProjectInterface } from "@/content/project-interface";
import Image from "next/image";
import { ArrowUpRight, Box, Building2, CalendarDays, Compass, FileSpreadsheet, Layers3, MapPin, Search, ShoppingBag, Sparkles, Users } from "lucide-react";
import GlassPill, { type GlassPillVariant } from "@/components/ui/GlassPill";
import type { ProjectShowcase } from "@/content/types";
import "@/styles/project-showcase.css";

/** Local conceptual interfaces: no remote systems, metrics, customer data or live APIs. */
export function UnePreview({locale = DEFAULT_LOCALE}: {locale?: Locale} = {}) {
  const ui = getProjectInterface(locale);
  const copy = ui['une'];
  return <div className="une-demo demo-window">
    <header className="demo-window__bar"><strong><Image src="/companies/une/Logo.jpg" width={21} height={21} alt="" /> UNE</strong><span className="une-demo__explore"><Search size={12} aria-hidden="true" /> {copy.explore}</span></header>
    <div className="une-demo__map" role="img" aria-label={copy.mapAlt}>
      <svg viewBox="0 0 500 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="500" height="300" fill="var(--une-ground)" />
        <g fill="var(--une-block)" stroke="var(--une-road)" strokeWidth="6"><rect x="-30" y="-20" width="170" height="125" rx="18" /><rect x="160" y="-20" width="170" height="125" rx="18" /><rect x="350" y="-20" width="170" height="125" rx="18" /><rect x="-30" y="125" width="170" height="190" rx="18" /><rect x="160" y="125" width="170" height="190" rx="18" /><rect x="350" y="125" width="170" height="190" rx="18" /></g>
        <path d="M150 115 235 235 340 115Z" fill="var(--une-neon)" opacity=".1" />
        <circle cx="245" cy="190" r="28" fill="var(--une-neon)" opacity=".08" />
      </svg>
      <span className="une-demo__map-label"><i /> {copy.mapLabel}</span>
      <span className="une-demo__pin une-demo__pin--one"><CalendarDays size={19} aria-hidden="true" /></span><span className="une-demo__pin une-demo__pin--two"><Compass size={19} aria-hidden="true" /></span>
      <span className="une-demo__you">{copy.you}</span>
      <span className="une-demo__venue-label">Casa Aurora <span>✓</span></span>
    </div>
    <div className="une-demo__venue"><div className="une-demo__venue-heading"><span className="une-demo__venue-art" aria-hidden="true"><i /><i /><i /></span><div><h4>Casa Aurora <span>✓</span></h4><p><MapPin size={10} aria-hidden="true" /> {copy.venueDescription}</p><small>{copy.open}</small></div><ArrowUpRight size={16} aria-hidden="true" /></div>
      <div className="une-demo__tags"><span>{copy.tags[0]}</span><span>{copy.tags[1]}</span><span>{copy.tags[2]}</span></div>
      <div className="une-demo__agenda"><span><CalendarDays size={12} aria-hidden="true" /> {copy.events[0]}</span><b>{copy.agenda}</b></div><div className="une-demo__agenda"><span><CalendarDays size={12} aria-hidden="true" /> {copy.events[1]}</span><b>{copy.discover}</b></div>
    </div>
    <footer className="demo-window__footer">{copy.footer}</footer>
  </div>;
}

export function KorusPreview({locale = DEFAULT_LOCALE}: {locale?: Locale} = {}) {
  const ui = getProjectInterface(locale);
  const copy = ui['korus'];
  return <div className="korus-demo demo-window">
    <header className="demo-window__bar"><strong><span className="korus-demo__brand-chip"><Image src="/companies/korus/logo.svg" width={14} height={14} alt="" unoptimized /></span>Korus<span> / workspace</span></strong><span className="korus-demo__connected"><i /> {copy.connected}</span></header>
    <div className="korus-demo__layout"><aside aria-label={ui.shared.modules}><span className="korus-demo__sidebar-mark"><Image src="/companies/korus/logo.svg" width={18} height={18} alt="" unoptimized /></span><span className="korus-demo__nav-active"><Layers3 size={11} /> {copy.overview}</span><span><Box size={11} /> {copy.products}</span><span><Layers3 size={11} /> {copy.inventory}</span><span><ShoppingBag size={11} /> {copy.sales}</span><span>{copy.register}</span><span>{copy.service}</span></aside>
      <div className="korus-demo__main"><small>{copy.context}</small><h4>{copy.title}</h4>
        <div className="korus-demo__modules"><div><span>{copy.catalog}</span><strong><i /> {copy.products}</strong></div><div><span>{copy.operation}</span><strong><i /> {copy.register}</strong></div><div><span>{copy.serviceLabel}</span><strong><i /> {copy.workOrder}</strong></div></div>
        <div className="korus-demo__flows"><strong>{copy.flows}</strong>{[copy.row1, copy.row2, copy.row3].map(([name,context,status],index)=><div key={name}><span className="korus-demo__row-index">{String(index+1).padStart(2,"0")}</span><div><b>{name}</b><small>{context}</small></div><span className={`korus-demo__status korus-demo__status--${index}`}>{status}</span></div>)}</div>
      </div>
    </div>
    <footer className="demo-window__footer">{copy.footer}</footer>
  </div>;
}

export function AlfaTabelasPreview({locale = DEFAULT_LOCALE}: {locale?: Locale} = {}) {
  const ui = getProjectInterface(locale);
  const copy = ui['alfa-tabelas'];
  return <div className="alfa-demo demo-window">
    <header className="demo-window__bar"><strong><span className="alfa-demo__brand-chip"><Image src="/companies/alfa-tabelas/logo.png" width={17} height={17} alt="" /></span>Alfa Tabelas<span> / {copy.platform}</span></strong><span className="alfa-demo__connected"><i /> {copy.connected}</span></header>
    <div className="alfa-demo__layout"><aside aria-label={ui.shared.modules}><span className="alfa-demo__sidebar-mark"><Image src="/companies/alfa-tabelas/logo.png" width={20} height={20} alt="" /></span><span className="alfa-demo__nav-active"><Building2 size={11} /> {copy.properties}</span><span><FileSpreadsheet size={11} /> {copy.aiTables}</span><span><Layers3 size={11} /> {copy.agencies}</span><span><Users size={11} /> {copy.agents}</span><span>{copy.documents}</span><span>{copy.permissions}</span></aside>
      <div className="alfa-demo__main"><small>{copy.context}</small><h4>{copy.title}</h4>
        <div className="alfa-demo__modules"><div><span>{copy.documentLabel}</span><strong><i /> {copy.pdfs}</strong></div><div><span>{copy.extraction}</span><strong><i /> {copy.tables}</strong></div><div><span>{copy.collection}</span><strong><i /> {copy.properties}</strong></div></div>
        <div className="alfa-demo__flows"><strong>{copy.flows}</strong>{[copy.row1, copy.row2, copy.row3].map(([name, context, status], index) => <div key={name}><span className="alfa-demo__row-index">{String(index + 1).padStart(2, "0")}</span><div><b>{name}</b><small>{context}</small></div><span className={`alfa-demo__status alfa-demo__status--${index}`}>{status}</span></div>)}</div>
      </div>
    </div>
  </div>;
}

/** Register a new React demonstration here; content never imports React. */
const previews: Record<string, (props: {locale?: Locale}) => React.ReactNode> = { "alfa-tabelas": AlfaTabelasPreview, une: UnePreview, korus: KorusPreview };
const previewPillVariants: Record<string, GlassPillVariant> = { "alfa-tabelas": "light", une: "dark", korus: "light" };

function featureIcon(demo: string, index: number) {
  if (demo === "alfa-tabelas") return index === 0 ? <Sparkles size={14} /> : index === 1 ? <Building2 size={14} /> : <FileSpreadsheet size={14} />;
  return index === 0 ? <MapPin size={14} /> : index === 1 ? <Layers3 size={14} /> : <Box size={14} />;
}

export function ProjectPreview({ presentation, name, locale = DEFAULT_LOCALE }: { presentation: ProjectShowcase; name: string; locale?: Locale }) {
  const ui = getProjectInterface(locale);
  const Preview = previews[presentation.demo];
  const pillVariant = previewPillVariants[presentation.demo] ?? "light";
  return <div className="project-preview" data-preview={presentation.demo}>
    <div className="project-preview__aura" aria-hidden="true" />
    <div className="project-preview__interface">
      {presentation.desktopImage ? <picture>{presentation.mobileImage && <source media="(max-width: 700px)" srcSet={presentation.mobileImage} />}<img src={presentation.desktopImage} alt={ui.shared.interfaceAlt.replace("{name}", name)} loading="lazy" /></picture> : Preview ? <Preview locale={locale} /> : <p className="project-preview__missing">{ui.shared.missing}</p>}
    </div>
    {presentation.features.slice(0, 3).map((feature, index) => (
      <GlassPill
        key={feature}
        variant={pillVariant}
        className={`project-float project-float--${index + 1}`}
        icon={featureIcon(presentation.demo, index)}
      >
        {feature}
      </GlassPill>
    ))}
  </div>;
}

export { ProjectLogo } from "./ProjectLogo";
