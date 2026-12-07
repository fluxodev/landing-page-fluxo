import BrandLogo from "@/components/brand/BrandLogo";
import MineralScene from "@/components/motion/MineralScene";
import { SectionHeader } from "@/components/sections/SectionShell";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { ArrowRight, ArrowUpRight } from "lucide-react";

function Avatar({ light = false }) {
  return <article className={`square ${light ? "light" : "dark"}`}>
    {light
      // Static print renderer: this asset is rasterized locally, outside Next's image server.
      // eslint-disable-next-line @next/next/no-img-element
      ? <img className="highlight-symbol" src="/kit/04-Simbolo-monocromatico-escuro.png" alt="Símbolo Systema" />
      : <BrandLogo variant="symbol" />}
  </article>;
}

function Folio({ page }) {
  return <div className="folio" aria-label={`Página ${page} de 3`}>
    <span>0{page} / 03</span>
    <div className="progress">{[1, 2, 3].map(i => <i key={i} className={i === page ? "current" : ""} />)}</div>
  </div>;
}

// The server-rendered state contains the same five SVG faces and materials as the hero.
function Sculpture({ className }) {
  return <div className={className}><MineralScene layout={null} active={false} reduced /></div>;
}

function Identification() {
  return <article className="poster dark identification">
    <header className="masthead"><BrandLogo /><Folio page={1} /></header>
    <h1>Seu negócio evoluiu.<br />Seus sistemas<br /><em>acompanharam?</em></h1>
    <div className="explosion">
      <svg className="construction" viewBox="0 0 1080 420" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.3" strokeDasharray="6 9">
          <path d="M85 307 555 75M288 382 751 155M568 360 977 159"/>
          <path d="m287 149 288 139m-102-228 395 188"/>
        </g>
      </svg>
      <Sculpture className="separated" />
    </div>
    <footer className="closing-note"><p>Processos manuais, informações desconectadas e sistemas limitados não deveriam impedir o crescimento da sua empresa.</p><ArrowRight /></footer>
  </article>;
}

const capabilities = ["Sistemas personalizados.", "Automação de processos.", "Integração de dados e ferramentas."];

function ConnectedDiagram() {
  return <BrowserFrame label="Diagrama conceitual de integração" className="diagram" tabs={<span>Fluxo operacional <b>/</b> Diagrama conceitual</span>}>
    <svg className="stack" viewBox="0 0 930 400" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="layer" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="var(--fluxo-white)" /><stop offset="1" stopColor="var(--fluxo-mint)" />
        </linearGradient>
      </defs>
      {[2, 1, 0].map(i => <g key={i} transform={`translate(50,${27 + 86 * i})`}>
        <path d="M0 73 150 0 290 68 140 141Z" fill={i === 2 ? "var(--fluxo-deep)" : i === 1 ? "var(--fluxo-teal)" : "url(#layer)"} stroke="var(--fluxo-deep)" strokeWidth="2"/>
        <path d="M0 73 140 141 290 68V78L140 151 0 83Z" fill="var(--fluxo-deep)" />
        {i === 0 && <path d="m47 73 103-50 92 45-102 50Z" stroke="var(--fluxo-deep)" opacity=".45"/>}
      </g>)}
      {[95, 202, 310].map((y, i) => <g key={y} stroke="var(--fluxo-deep)" strokeWidth="2">
        <path d={`M330 ${95 + 86*i}h24l26 ${y - 95 - 86*i}h26`}/><circle cx="407" cy={y} r="4" fill="var(--fluxo-deep)"/>
      </g>)}
    </svg>
    <ol>{capabilities.map(item => <li key={item}>{item}</li>)}</ol>
  </BrowserFrame>;
}

function Transformation() {
  return <article className="poster light transformation">
    <header className="masthead"><BrandLogo surface="light" /><Folio page={2} /></header>
    <SectionHeader id="transformacao" title={"Transformamos desafios\nem soluções digitais."} intro="Desenvolvemos tecnologia sob medida para a realidade da sua empresa." />
    <ConnectedDiagram />
    <footer className="next"><ArrowRight /></footer>
  </article>;
}

function Partnership() {
  return <article className="poster dark partnership">
    <div className="crop"><Sculpture className="joined" /></div>
    <div className="masthead"><Folio page={3} /></div>
    <section className="partnership-copy">
      <h1>Mais que software.<br />Uma <em>parceria</em><br />para evoluir.</h1>
      <p>Entendemos seu negócio, desenvolvemos a solução e acompanhamos sua evolução.</p>
    </section>
    <footer className="contact"><div><p>Vamos conversar sobre o futuro da sua empresa?</p>
      <strong>sejafluxo.com <ArrowUpRight /></strong></div><BrandLogo /></footer>
  </article>;
}

export const pieces = [
  { name: "01-perfil-fluxo", width: 1000, height: 1000, art: <Avatar /> },
  { name: "02-destaque-fluxo", width: 1000, height: 1000, art: <Avatar light /> },
  { name: "03-carrossel-identificacao", width: 1080, height: 1350, art: <Identification /> },
  { name: "04-carrossel-transformacao", width: 1080, height: 1350, art: <Transformation /> },
  { name: "05-carrossel-parceria", width: 1080, height: 1350, art: <Partnership /> },
];
