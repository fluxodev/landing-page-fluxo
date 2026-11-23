"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, BrainCircuit, Cloud, Link2, Mail, MoveDown, PanelsTopLeft, Phone, Smartphone, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Button from "@/components/ui/Button";

const email = "mailto:contatoagenciafluxo@sejafluxo.com?subject=Projeto%20sob%20medida";

function useDesktopMotion() {
  const reducedMotion = useReducedMotion();
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px)");
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return desktop && !reducedMotion;
}

function Eyebrow({ number, children }: { number: string; children: ReactNode }) {
  return <p className="eyebrow"><span>{number}</span>{children}</p>;
}

function FlowScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flow-screen ${compact ? "flow-screen-compact" : ""}`} aria-hidden="true">
      <div className="flow-screen-top"><span className="flow-screen-symbol">F<span>.</span></span><span>VISÃO GERAL</span><span className="flow-screen-dots"><i /><i /><i /></span></div>
      <div className="flow-screen-body">
        <div className="flow-screen-sidebar"><span className="side-active" /><span /><span /><span /><span className="side-short" /></div>
        <div className="flow-screen-main">
          <div className="screen-intro"><span>Operação conectada</span><span>01 / 03</span></div>
          <div className="screen-graph"><div className="graph-label">ENTRADA</div><div className="graph-route"><span /><span /><span /></div><div className="graph-label">RESULTADO</div></div>
          <div className="screen-bottom"><div><span className="bar-one" /><span className="bar-two" /><span className="bar-three" /></div><div className="screen-ring"><span /></div></div>
        </div>
      </div>
    </div>
  );
}

function HeroStory({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const copyOpacity = useTransform(scrollYProgress, [0, 0.33, 0.67], [1, 1, 0.15]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -95]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [0.92, 1.08]);
  const visualY = useTransform(scrollYProgress, [0, 1], [25, -42]);

  return (
    <section ref={ref} className={`hero-story ${animated ? "is-animated" : ""}`} aria-labelledby="hero-title">
      <div className="hero-stage section-shell">
        <motion.div className="hero-copy" style={animated ? { opacity: copyOpacity, y: copyY } : undefined}>
          <Eyebrow number="01 / 06">Software sob medida para empresas</Eyebrow>
          <h1 id="hero-title">Seu negócio evolui.<br /><span>Seu software também deveria.</span></h1>
          <p>Desenvolvemos sistemas sob medida que transformam processos complexos em operações mais simples, integradas e eficientes.</p>
          <div className="hero-actions"><Button href={email} variant="arrow">Conversar sobre meu projeto</Button><Button href="#solucoes" variant="secondary">Conhecer nossas soluções</Button></div>
        </motion.div>
        <motion.div className="hero-visual" style={animated ? { scale: visualScale, y: visualY } : undefined}>
          <div className="hero-orbit hero-orbit-one" /><div className="hero-orbit hero-orbit-two" />
          <div className="hero-visual-label"><span className="status-dot" /> IDEIAS EM MOVIMENTO</div>
          <FlowScreen />
          <div className="hero-visual-note">Demonstração conceitual</div>
        </motion.div>
        <div className="hero-scroll-cue" aria-hidden="true"><MoveDown size={16} /><span>Role para explorar</span></div>
      </div>
    </section>
  );
}

function StoryVisual({ progress, animated }: { progress: ReturnType<typeof useScroll>["scrollYProgress"]; animated: boolean }) {
  const first = useTransform(progress, [0, 0.23, 0.37], [1, 1, 0]);
  const second = useTransform(progress, [0.24, 0.4, 0.57, 0.72], [0, 1, 1, 0]);
  const third = useTransform(progress, [0.61, 0.78, 1], [0, 1, 1]);
  const progressWidth = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div className="story-visual" aria-hidden="true">
      <div className="story-visual-header"><span>O CAMINHO DA INFORMAÇÃO</span><span>FLUXO / 01</span></div>
      <div className="story-visual-stage">
        <motion.div className="story-frame story-frame-first" style={animated ? { opacity: first } : undefined}>
          <div className="fragment fragment-a">Planilhas<span>versões dispersas</span></div><div className="fragment fragment-b">Pedidos<span>sem contexto</span></div><div className="fragment fragment-c">Equipes<span>dados separados</span></div>
          <div className="story-frame-caption">Pontos isolados criam atrito.</div>
        </motion.div>
        <motion.div className="story-frame story-frame-second" style={animated ? { opacity: second } : { display: "none" }}>
          <div className="story-hub"><span>FLUXO</span><strong>Um lugar para<br />tudo fazer sentido.</strong></div>
          <div className="hub-node hub-node-one">Equipe</div><div className="hub-node hub-node-two">Dados</div><div className="hub-node hub-node-three">Processos</div>
        </motion.div>
        <motion.div className="story-frame story-frame-third" style={animated ? { opacity: third } : { display: "none" }}>
          <div className="automation-line"><span>Solicitação</span><i /><span>Validação</span><i /><span>Conclusão</span></div>
          <div className="automation-mark">✓</div><div className="story-frame-caption">O trabalho avança com mais clareza.</div>
        </motion.div>
      </div>
      <div className="story-visual-progress"><motion.span style={animated ? { width: progressWidth } : { width: "33%" }} /></div>
      <span className="story-visual-footnote">Exemplo ilustrativo, sem dados de clientes</span>
    </div>
  );
}

function ProblemStory({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 45%"] });
  const steps = [
    { number: "01", title: "Processos desconectados.", body: "Quando cada informação vive em um lugar, acompanhar o trabalho exige esforço demais." },
    { number: "02", title: "Informações centralizadas.", body: "Um sistema pensado para a operação reúne o que importa e dá contexto a cada decisão." },
    { number: "03", title: "Operações automatizadas.", body: "Tarefas repetitivas deixam de interromper o fluxo e as pessoas ganham espaço para avançar." },
  ];

  return (
    <section ref={ref} id="transformacao" className={`story-section ${animated ? "is-animated" : ""}`} aria-labelledby="story-title">
      <div className="section-shell"><div className="section-intro"><Eyebrow number="02 / 06">Da complexidade à clareza</Eyebrow><h2 id="story-title">Quando o trabalho flui,<br /><span>o negócio acompanha.</span></h2></div>
        <div className="story-layout"><StoryVisual progress={scrollYProgress} animated={animated} /><div className="story-steps">
          {steps.map((step) => <article className="story-step" key={step.number}><span className="step-number">{step.number} / 03</span><h3>{step.title}</h3><p>{step.body}</p></article>)}
        </div></div>
      </div>
    </section>
  );
}

const services: { title: string; description: string; icon: LucideIcon; className: string; tag: string }[] = [
  { title: "Sistemas sob medida", description: "Software desenhado em torno dos processos, pessoas e objetivos da sua empresa.", icon: Workflow, className: "service-featured", tag: "NOSSO FOCO" },
  { title: "Automações e integrações", description: "Fluxos conectados para reduzir retrabalho e aproximar ferramentas.", icon: Link2, className: "", tag: "CONEXÃO" },
  { title: "Aplicações web", description: "Experiências digitais úteis, claras e acessíveis em qualquer tela.", icon: PanelsTopLeft, className: "", tag: "WEB" },
  { title: "Aplicativos", description: "Produtos móveis alinhados à rotina de quem precisa usá-los.", icon: Smartphone, className: "", tag: "MOBILE" },
  { title: "Cloud e infraestrutura", description: "Uma base técnica planejada para a necessidade de cada projeto.", icon: Cloud, className: "", tag: "BASE" },
  { title: "IA quando faz sentido", description: "Aplicações de IA avaliadas pelo problema que resolvem, não pela tendência.", icon: BrainCircuit, className: "", tag: "POSSIBILIDADES" },
];

function Solutions() {
  return (
    <section id="solucoes" className="solutions-section" aria-labelledby="solutions-title"><div className="section-shell">
      <div className="section-intro section-intro-split"><div><Eyebrow number="03 / 06">O que construímos</Eyebrow><h2 id="solutions-title">Tecnologia feita<br /><span>para o seu contexto.</span></h2></div><p>Começamos pelo desafio do negócio. A tecnologia entra para simplificar o caminho.</p></div>
      <div className="services-grid">{services.map(({ title, description, icon: Icon, className, tag }) => <article className={`service-card ${className}`} key={title}>
        <div className="service-top"><span>{tag}</span><Icon size={25} strokeWidth={1.5} aria-hidden="true" /></div><div><h3>{title}</h3><p>{description}</p></div>
        <a href={`mailto:contatoagenciafluxo@sejafluxo.com?subject=${encodeURIComponent(`Projeto: ${title}`)}`} aria-label={`Conversar sobre ${title}`}>Conversar sobre esta solução <ArrowUpRight size={17} aria-hidden="true" /></a>
      </article>)}</div>
    </div></section>
  );
}

function ConceptShowcase({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 20%"] });
  const scale = useTransform(scrollYProgress, [0, 0.6, 1], [0.88, 1, 1]);
  const y = useTransform(scrollYProgress, [0, 0.6, 1], [65, 0, 0]);

  return (
    <section ref={ref} id="projeto" className="concept-section" aria-labelledby="concept-title"><div className="section-shell">
      <div className="section-intro section-intro-split"><div><Eyebrow number="04 / 06">Da ideia à interface</Eyebrow><h2 id="concept-title">Uma visão mais clara<br /><span>do que vem a seguir.</span></h2></div><p>Este exemplo visual mostra como organizamos uma operação em software. É uma demonstração conceitual, sem dados ou telas de clientes.</p></div>
      <motion.div className="concept-stage" style={animated ? { scale, y } : undefined}>
        <div className="concept-stage-orbit" /><div className="concept-screen-wrap"><FlowScreen compact /></div>
        <div className="concept-stage-label"><span>Demonstração conceitual</span><span>Interface ilustrativa · Fluxo</span></div>
      </motion.div>
      <p className="concept-after">Projetos reais serão apresentados aqui quando houver materiais aprovados para publicação.</p>
    </div></section>
  );
}

const process = [
  { number: "01", title: "Diagnóstico", body: "Entendemos o desafio, as pessoas envolvidas e o que precisa mudar." },
  { number: "02", title: "Planejamento e proposta", body: "Desenhamos o caminho, definimos prioridades e alinhamos o escopo." },
  { number: "03", title: "Desenvolvimento e validação", body: "Construímos em etapas e validamos o funcionamento com você." },
  { number: "04", title: "Entrega e evolução", body: "Preparamos a entrada em uso e planejamos os próximos passos." },
];

function Process({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 72%", "end 35%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return <section ref={ref} id="processo" className="process-section" aria-labelledby="process-title"><div className="section-shell process-layout">
    <div className="process-intro"><Eyebrow number="05 / 06">Como trabalhamos</Eyebrow><h2 id="process-title">Do primeiro encontro<br /><span>à evolução contínua.</span></h2><p>Um processo claro para que você acompanhe as decisões e participe do que está sendo construído.</p></div>
    <div className="process-list"><div className="process-track" aria-hidden="true"><motion.span style={animated ? { scaleY: lineScale } : { scaleY: 1 }} /></div>
      {process.map((step) => <article className="process-step" key={step.number}><span className="process-marker" aria-hidden="true" /><span className="process-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></article>)}
    </div>
  </div></section>;
}

function ClosingCTA() {
  return <section id="contato" className="closing-section" aria-labelledby="closing-title"><div className="section-shell closing-inner">
    <Eyebrow number="06 / 06">O próximo movimento</Eyebrow><h2 id="closing-title">Vamos transformar sua ideia<br /><span>em software?</span></h2><p>Conte o que sua empresa precisa resolver. A primeira conversa começa pelo seu contexto.</p>
    <div className="closing-actions"><Button href={email} variant="arrow">Conversar sobre meu projeto</Button><a href="tel:+5519982349298" className="closing-phone"><Phone size={18} aria-hidden="true" /> Ligar para a Fluxo</a></div>
    <a className="closing-email" href="mailto:contatoagenciafluxo@sejafluxo.com"><Mail size={17} aria-hidden="true" /> contatoagenciafluxo@sejafluxo.com <ArrowRight size={16} aria-hidden="true" /></a>
  </div><div className="closing-arc" aria-hidden="true" /></section>;
}

export default function HomeExperience() {
  const animated = useDesktopMotion();
  return <><HeroStory animated={animated} /><ProblemStory animated={animated} /><Solutions /><ConceptShowcase animated={animated} /><Process animated={animated} /><ClosingCTA /></>;
}
