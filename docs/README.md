# FLUXO 2.0 — Índice Documental (`docs/`)

Este diretório reúne a documentação oficial de marca, estratégia institucional, SEO/AEO, direção artística, diretrizes de movimento, auditorias técnicas e governança multiagente da reconstrução do site institucional da **FLUXO** (`sejafluxo.com`).

Documento de implementação atual: [HOME-IMPLEMENTATION.md](HOME-IMPLEMENTATION.md).

> **Estado atual do projeto**: Header e Hero B implementados localmente em /home/augusto/landing-page-fluxo, branch feat/fluxo-2.0-homepage, disponíveis em **http://localhost:3000/** com Fast Refresh. [Entrega e verificações](HOME-IMPLEMENTATION.md). Backend Resend validado localmente pelo responsável; P0 de produção permanece aberto. A worktree experimental é apenas referência.

---

## 1. Mapa rápido de documentos

| Área | Documento / Ativo | Natureza | Resumo |
|---|---|---|---|
| **Governança e Arquitetura** | [../AGENTS.md](../AGENTS.md) | **Normativo / Definitivo** | Regras centrais de engenharia, Design System, performance, integridade de marca, escopo e colaboração multiagente |
| **Handoff entre Agentes** | [AGENT-HANDOFF.md](AGENT-HANDOFF.md) | **Operacional / Definitivo** | Estado atual do repositório, entregas concluídas (FLX-001 a FLX-006), arquivos preservados e instruções de retomada para o Codex |
| **Identidade Visual** | [FLUXO_Manual_da_Marca_v1.pdf](FLUXO_Manual_da_Marca_v1.pdf) | **Normativo / Aprovado** | Manual oficial da marca FLUXO v1.0 (Conceito *Systema*, paleta *Mineral Flow*, tipografia *Inter*, regras de uso e redução) |
| **Identidade Visual (Ativos)** | [BRAND-ASSETS.md](BRAND-ASSETS.md) + `FLUXO_Kit_Logos_PNG/` | **Inventário / Normativo** | Inventário técnico completo dos 12 PNGs oficiais, ativos legados em `public/`, dimensões, alpha, hashes e mapa de aplicação |
| **Direção Artística** | [DESIGN-DIRECTION.md](DESIGN-DIRECTION.md) | **Direção Aprovada / Protótipo Experimental** | Composição aprovada *B — Architectural Editorial*, materiais *Mineral Glass*, regras de paleta e escultura *Systema* |
| **Motion Design e Budgets** | [MOTION-GUIDELINES.md](MOTION-GUIDELINES.md) | **Diretriz Técnica / Protótipo Experimental** | Narrativa de scroll reversível, arquitetura SVG + WebGL2 opcional, SDF em Worker, acessibilidade e budgets rigorosos |
| **Estratégia e Conteúdo** | [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md) | **Aprovado (Hero) + Proposta (Seções/Páginas)** | Headline/CTA aprovados da homepage e propostas completas de conteúdo institucional sem dados inventados |
| **SEO, AEO e GEO** | [SEO-AEO-STRATEGY.md](SEO-AEO-STRATEGY.md) | **Proposta Estratégica / Matriz Técnica** | Matriz para 12 rotas planejadas, metadados, Schema.org, redirecionamentos, SEO nacional/Campinas e diretrizes AEO/GEO |
| **Infraestrutura de Contato** | [CONTACT-INTEGRATION.md](CONTACT-INTEGRATION.md) | **Implementação Server-Side Definitiva** | Especificação do endpoint `POST /api/contact`, contratos, variáveis `.env.local`/Vercel, antispam, smoke test e integração futura do `ContactForm` |
| **Homologação e QA** | [QA-CHECKLIST.md](QA-CHECKLIST.md) | **Checklist Normativo de Aceite** | Critérios verificáveis de funcionalidade, 5 viewports, acessibilidade, budgets de performance, SEO/AEO e segurança |
| **Relatórios Técnicos** | [REPORT.md](REPORT.md) | **Relatório Experimental (Atual)** | Resultados do refinamento da proposta B, contraste computado, componentes do protótipo e testes de ciclo de vida |
| **Relatórios Técnicos** | [FINAL-REPORT.md](FINAL-REPORT.md) | **Relatório Experimental (Histórico)** | Registro histórico da 1ª prototipagem comparativa (A vs B), auditoria inicial de bytes e testes de degradação |
| **Auditoria de Terceiros** | [LIQUID-GLASS-REVIEW.md](LIQUID-GLASS-REVIEW.md) | **Auditoria Técnica** | Revisão crítica da referência `zanwei/glass-icon-reveal` e adaptações de segurança, memória e performance |
| **Licenças de Terceiros** | [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) | **Legal / Atribuição** | Licença MIT integral referente aos conceitos ópticos/SDF adaptados na worktree experimental |

---

## 2. Visão por disciplina

### Identidade visual
- **Conceito aprovado**: *Systema* — planos dobrados e conectados que sugerem fluxo, estrutura e evolução contínua, com alusão geométrica discreta à letra F.
- **Assinatura verbal**: *Ideias em movimento. Negócios em evolução.*
- **Paleta Mineral Flow**: Obsidian (`#0B141B`), Deep Mineral (`#174F58`), Flow Mint (`#66E2C5`), Mineral White (`#F1F5F2`), Silver Mist (`#A3B3B9`) e Mineral Teal (`#2BB8A6`).
- **Tipografia institucional**: **Inter** (`400`, `500`, `600`). A logotipia **FLUXO** é um ativo gráfico próprio e jamais deve ser redigitada em fonte tipográfica.
- **Referências**: [FLUXO_Manual_da_Marca_v1.pdf](FLUXO_Manual_da_Marca_v1.pdf) e [BRAND-ASSETS.md](BRAND-ASSETS.md).

### Estratégia e conteúdo institucional
- Posicionamento como software house orientada à engenharia e à evolução de produtos e operações digitais.
- Hero da nova homepage definido com foco comercial direto; demais seções e páginas institucionais (`Sobre`, `Serviços`, `Contato`, verticais de serviço e FAQ) documentadas como propostas prontas para revisão em [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md).

### Arquitetura e engenharia
- Aplicação **Next.js 16 (App Router)** + **React 19** + **TypeScript 5** + **Tailwind CSS 4** + **Framer Motion 12** + **Resend** (dependência já presente localmente em `package.json`).
- Princípios obrigatórios em [../AGENTS.md](../AGENTS.md): *Component Reuse First*, *Shared Design System*, *Server Components First*, *Separation of Concerns*, *Motion Reuse* e *Change Safety*.

### Direção artística
- Direção digital **Mineral Glass**, proposta **B — Architectural Editorial**: composição assimétrica em fundo Obsidian, oferta comercial e CTA à esquerda, escultura mineral de planos conectados à direita, Header flutuante em *Frosted Glass* sem saturação artificial e símbolo oficial transparente (`01-Simbolo-colorido.png`) sem moldura de aplicativo. Detalhes em [DESIGN-DIRECTION.md](DESIGN-DIRECTION.md).

### Motion design
- Movimento guiado pelo scroll nativo e totalmente reversível, operando via `MotionValue` sem re-renderizações React por frame.
- Degradação graciosa obrigatória: `prefers-reduced-motion` desativa WebGL2 e estabiliza a cena no estado final; falha de GPU/rede/JS preserva o ativo PNG oficial, H1 e CTAs. Detalhes em [MOTION-GUIDELINES.md](MOTION-GUIDELINES.md).

### SEO, AEO e GEO
- Arquitetura planejada de 12 rotas cobrindo páginas institucionais, 4 páginas pilares de serviço, portfólio/cases (condicionado à autorização), metodologia, contato e privacidade, além do plano de redirecionamentos `301` das rotas atuais (`/about-us`, `/services`, `/quote`). Detalhes em [SEO-AEO-STRATEGY.md](SEO-AEO-STRATEGY.md).

### Relatórios técnicos
- Auditoria da referência externa em [LIQUID-GLASS-REVIEW.md](LIQUID-GLASS-REVIEW.md), histórico A/B em [FINAL-REPORT.md](FINAL-REPORT.md) e consolidação do refinamento B em [REPORT.md](REPORT.md).

---

## 3. Classificação rigorosa de maturidade (O que é aprovado vs proposta vs experimental)

Para evitar ambiguidades entre agentes e revisores humanos, cada frente do projeto enquadra-se em uma das cinco categorias abaixo:

### A. Decisões aprovadas
- Identidade visual oficial v1.0: conceito **Systema**, paleta **Mineral Flow** (6 cores hexadecimais normativas), tipografia **Inter** e assinatura *“Ideias em movimento. Negócios em evolução.”*
- Direção digital **Mineral Glass** e proposta visual **B — Architectural Editorial**.
- Copy principal do Hero da homepage:
  - **H1**: *“Software sob medida. Negócios em evolução.”*
  - **Descrição**: *“Desenvolvimento de software sob medida para transformar processos e acompanhar a evolução do seu negócio.”*
  - **CTA**: *“Converse com a FLUXO.”*
  - Remoção definitiva do eyebrow decorativo *“Software house independente”* no Hero.
- Governança de desenvolvimento no diretório principal (`/home/augusto/landing-page-fluxo`), branch `feat/fluxo-2.0-homepage`, com regras de [../AGENTS.md](../AGENTS.md).

### B. Implementações definitivas (já presentes no repositório principal)
- Diretrizes centrais e regras multiagente consolidadas em [../AGENTS.md](../AGENTS.md).
- Documentação estruturada em `docs/` e inventário de ativos oficiais em [BRAND-ASSETS.md](BRAND-ASSETS.md).
- Correções de lint em `NotFound.tsx`, `UnderConstruction.tsx` e `Footer.tsx` já incorporadas no histórico da branch `feat/fluxo-2.0-homepage` (`npm run lint` limpo, zero erros e zero warnings).
- Dependência `resend` adicionada localmente em `package.json` / `package-lock.json` (preservada para futura integração de formulário).

### C. Implementações experimentais (isoladas na worktree do Codex — NÃO promovidas)
- Rotas `/prototype/mineral-glass/[variant]` e componentes em `components/prototype/` (`GlassPrototype`, `MineralScene`, `FluxoGlassReveal`, `PrototypeHeader`, `PrototypeContactLink`, `BrandLogo`, `design-tokens.css`, `motion-config.ts`, `renderer.ts`, `shaders.ts`, `texture.ts`, `sdf-worker.js`).
- A homepage em app/page.tsx agora utiliza Header/Hero definitivos derivados seletivamente da proposta B; materiais de laboratório permanecem na worktree. Consulte HOME-IMPLEMENTATION.md.

### D. Propostas (aguardando aprovação humana antes de implementação em código)
- Arquitetura de copy institucional para as seções internas da homepage e páginas `Sobre`, `Serviços`, `Contato` e `FAQ` em [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md).
- Matriz de 12 rotas, metadados, JSON-LD (`Organization`, `ProfessionalService`, `Service`, `FAQPage`, `BreadcrumbList`), redirecionamentos `301` e diretrizes AEO/GEO em [SEO-AEO-STRATEGY.md](SEO-AEO-STRATEGY.md).
- Recomendações de substituição de ativos legados em `public/` e geração de novos ícones/Open Graph em [BRAND-ASSETS.md](BRAND-ASSETS.md).

### E. Pendências de validação (técnicas e institucionais)
- **Orçamento de fontes**: Eliminar o carregamento duplo de fontes (`Geist` + `Inter`, hoje somando `110,4 KiB` no experimento contra o limite de `≤ 80 KiB`) durante a fundação técnica oficial pelo Codex.
- **Compatibilidade e GPU real**: Validar renderização transparente WebGL2, memória de `preserveDrawingBuffer`, LCP frio desktop e ausência de *long tasks* atribuíveis ao motion em Safari, Firefox e dispositivos móveis físicos.
- **Ativos gráficos mestres**: Consolidar o arquivo vetorial mestre oficial da marca (`.svg` / `.ai`) e gerar imagem Open Graph (`1200×630`) e favicons definitivos na identidade *Systema / Mineral Flow*.
- **Validações comerciais e jurídicas**:
  - Autorização formal do cliente **Alfa Tabelas** antes de publicar estudo de caso (`/projetos/alfa-tabelas`) ou depoimento nominal na nova identidade.
  - Confirmação institucional sobre endereço/atuação local em **Campinas — SP**, CNPJ/razão social, política de privacidade (`/privacidade`), telefone/WhatsApp oficial e entregabilidade do formulário de contato via **Resend**.
