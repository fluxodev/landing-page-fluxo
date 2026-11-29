# FLUXO — Instruções Centrais do Projeto

Este arquivo (`AGENTS.md`) é a referência central e normativa de instruções para todos os agentes de desenvolvimento que atuam no projeto **FLUXO 2.0** (`sejafluxo.com`).

## Component Reuse First
Antes de criar um componente, pesquise os existentes, leia responsabilidades e propriedades, identifique consumidores e avalie reutilização. Prefira composição, variantes ou extensão controlada. Crie um componente somente para uma responsabilidade distinta ou necessidade justificada. Não duplique componentes por página.

## Shared Design System
Use tokens compartilhados para cores, tipografia, espaçamentos, radius, bordas, shadows, opacidades, backdrop blur, superfícies de vidro, durações, easing, z-index e breakpoints. Não espalhe valores de identidade pela aplicação. Exceções artísticas devem ficar isoladas e justificadas. No protótipo experimental (worktree de consulta), a fonte desses tokens é `components/prototype/design-tokens.css`; a política de qualidade GPU e movimento fica em `motion-config.ts`. Não promova esses arquivos automaticamente à fundação oficial sem autorização explícita.

## Component Variants
Prefira variantes explícitas nos componentes compartilhados. Adicione somente variantes com consumidores reais; não antecipe todos os estilos de `Button`, `GlassSurface`, `Section`, `Container` ou `BrandLogo`.

## Composition Over Duplication
Componha páginas com componentes de layout, interface, conteúdo e seções. Diferenças de composição não justificam copiar JSX, CSS ou comportamentos entre rotas.

## Separation of Concerns
Separe, quando adequado, estrutura visual, conteúdo institucional, interatividade, animações, WebGL, configurações, integrações externas e dados estruturados. Evite componentes monolíticos e wrappers sem responsabilidade própria.

## Server Components First
Use Server Components por padrão. Restrinja Client Components a estado, eventos, APIs do navegador e animações. Uma ilha animada não deve tornar a página inteira client.

## Motion Reuse
Centralize comportamentos reutilizáveis. Preserve Motion Values, scroll nativo e reversível, `prefers-reduced-motion` inclusive com controle externo, fallbacks, visibilidade, lifecycle, cleanup e limites de performance. Não repita a mesma lógica de animação em cada seção.

## Brand Integrity
Respeite o manual oficial (`docs/FLUXO_Manual_da_Marca_v1.pdf`), o conceito **Systema**, a família tipográfica **Inter** e os ativos gráficos oficiais (`docs/FLUXO_Kit_Logos_PNG/`). Não redigite a logotipia FLUXO (ela é um ativo gráfico, não texto digitado em Inter), não utilize a identidade visual antiga e não introduza cores institucionais sem aprovação.

- **Direção aprovada**: Conceito *Systema* · Paleta *Mineral Flow* · Direção digital *Mineral Glass* · Proposta visual *B — Architectural Editorial*.
- **Essência**: Evolução contínua.
- **Assinatura**: *Ideias em movimento. Negócios em evolução.*
- **Paleta oficial**:
  - Obsidian: `#0B141B`
  - Deep Mineral: `#174F58`
  - Flow Mint: `#66E2C5`
  - Mineral White: `#F1F5F2`
  - Silver Mist: `#A3B3B9`
  - Mineral Teal: `#2BB8A6`
- **Aplicação**: O símbolo artístico deve ser transparente e integrado, sem moldura ou placa de aplicativo; a assinatura institucional permanece íntegra. Não utilizar o ícone de aplicativo (`07-Icone-app.png`) como escultura principal do Hero.

## Accessibility and Performance
Considere semântica, teclado, foco, contraste, responsividade, `prefers-reduced-motion`, fallback, bundle e custo de renderização em todo componente. Preserve os budgets técnicos:

- **JS inicial**: ≤ 200 KiB comprimidos
- **CSS**: ≤ 30 KiB comprimidos
- **Fontes**: ≤ 80 KiB
- **Imagens da primeira dobra mobile**: ≤ 200 KiB
- **Transferência inicial total**: mobile ≤ 600 KiB · desktop ≤ 800 KiB
- **Execução e movimento**: nenhum loop decorativo permanente, nenhum WebGL obrigatório e nenhuma long task > 50 ms atribuível ao motion no cenário de aceite.
- **Metas de campo (Core Web Vitals, p75)**: LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1.

Não amplie limites para acomodar efeitos; registre medições ausentes e falhas de orçamento de forma transparente.

## Avoid Premature Abstraction
Componentização deve melhorar manutenção. Não crie componentes genéricos, wrappers, diretórios vazios ou estruturas complexas apenas para cumprir uma regra. Componentes de seção são válidos quando têm responsabilidade clara e não duplicam comportamento.

## Change Safety
Antes de alterar algo compartilhado, identifique consumidores e impactos, preserve contratos quando possível, atualize testes relevantes e valide páginas afetadas. Não reorganize automaticamente o repositório. Ferramentas `PrototypeControls` e `PerformanceProbe` pertencem ao laboratório experimental e não devem integrar automaticamente a implementação definitiva.

## Definition of Done
Informe componentes reutilizados, modificados e novos; justifique novos componentes; liste consumidores afetados, testes executados, possíveis regressões e alterações nos tokens. Mudanças visuais exigem capturas reais e revisão responsiva. Separe aprovação artística de aceite técnico.

## Escopo e Governança do Ambiente
A partir da consolidação desta diretriz:

- **Diretório principal de desenvolvimento**: `/home/augusto/landing-page-fluxo`.
- **Branch oficial de trabalho**: `feat/fluxo-2.0-homepage`.
- **Worktrees**: Novas worktrees, clones ou branches **não estão autorizados** sem solicitação explícita. A worktree experimental existente (`/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo`) deve ser tratada apenas como fonte de consulta e referência até promoção explícita.
- **Preservação obrigatória**: Alterações locais existentes (`package.json`, `package-lock.json`, configurações relacionadas ao Resend, manual da marca e ativos oficiais) devem ser preservadas integralmente. Não executar comandos destrutivos (`git reset --hard`, `git clean`, force checkout) nem expor credenciais ou variáveis de ambiente.
- **Ambientes protegidos**: `master` e produção não devem ser alteradas sem autorização.
- **Operações controladas**: Commit, push, merge, instalação de dependências e deploy dependem de autorização explícita.

## Multi-Agent Collaboration
O projeto é desenvolvido colaborativamente entre agentes com responsabilidades complementares (como OpenAI Codex para arquitetura visual complexa, Design System, motion, glassmorphism, SVG/WebGL e promoção dos componentes experimentais; e Google Gemini / Antigravity para preparação técnica, documentação, qualidade de código, conteúdo institucional, SEO/AEO e organização). Todos os agentes devem cumprir as 7 regras abaixo:

1. **Inspecionar antes de atuar**: Agentes devem inspecionar alterações existentes (`pwd`, `git branch --show-current`, `git status`, `git diff`, `git diff --cached`, `git worktree list` e `docs/AGENT-HANDOFF.md`) antes de modificar qualquer arquivo.
2. **Preservar trabalho alheio**: Agentes não devem sobrescrever, reverter ou descartar alterações realizadas por outros agentes ou presentes localmente.
3. **Escopo explícito por tarefa**: Cada tarefa deve possuir escopo delimitado e critérios claros antes da execução.
4. **Respeito a arquivos reservados**: Não modificar arquivos reservados a outra tarefa ou agente ativo.
5. **Rastreabilidade de componentes**: Registrar objetivamente componentes reutilizados, modificados e criados.
6. **Registro de verificação**: Registrar testes executados, pendências técnicas/humanas e lista exata de arquivos alterados.
7. **Handoff obrigatório**: Antes de encerrar sua sessão ou etapa, produzir ou atualizar um handoff objetivo para o próximo agente em `docs/AGENT-HANDOFF.md`, permitindo retomada imediata sem depender do histórico de conversa.

## Compatibilidade e Carregamento Automático de Instruções
- **OpenAI Codex**: Reconhece `AGENTS.md` nativamente na raiz do repositório.
- **Google Antigravity**: Verificado na documentação interna do sistema instalado (`agy-customizations` / `docs/rules.md`) — o Antigravity descobre e aplica **automaticamente** arquivos `AGENTS.md` ao percorrer do diretório de trabalho até a raiz do repositório (`.git`). Regras para manter o carregamento automático íntegro no Antigravity:
  - Manter `AGENTS.md` em Markdown puro, **sem bloco de frontmatter YAML** no topo (arquivos `AGENTS.md` standalone são sempre ativos no escopo do diretório e não aceitam frontmatter).
  - Manter o tamanho do arquivo abaixo do limite individual de `24.000 bytes` (`24 KB`) para injeção integral em contexto.
  - **Não duplicar** este conteúdo em `GEMINI.md` ou `.agents/rules/`, preservando `AGENTS.md` como fonte única de verdade (*Single Source of Truth*).


## Fundação visual promovida localmente — 28/11/2026
A promoção seletiva do Header/Hero B para / foi explicitamente autorizada. A fonte atual dos tokens definitivos é styles/design-tokens.css; estilos de aplicação em styles/mineral.css; movimento em components/motion/mineral-motion.ts. Conteúdo institucional continua em content/; infraestrutura SEO e de contato não deve ser duplicada. A worktree permanece apenas referência. Estado, verificações, pendências e URL local estão em docs/HOME-IMPLEMENTATION.md e docs/AGENT-HANDOFF.md. A estratégia final de SEO/AEO/GEO é obrigatória antes da publicação; aprovação visual não encerra o P0 de produção.
