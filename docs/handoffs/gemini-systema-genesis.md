# FLUXO 2.0 — Handoff Técnico: `FLX-HOME-00 | Systema Genesis — Particle Intro & Hero Transition`

- **Agente responsável**: Google Gemini / Antigravity
- **Data**: `01/12/2026`
- **Diretório / Branch**: Checkout principal (`feat/fluxo-2.0-homepage`)
- **Ambiente validado**: `http://localhost:3000/`
- **Operações Git / Dependências / Deploy**: Nenhum commit, push, merge, worktree adicional, instalação de pacotes ou deploy executado. Coedições simultâneas de outros agentes (publicação editorial de seções e `/cases`) preservadas integralmente.

---

## 1. Objetivo

Implementar a abertura cinematográfica e tela de carregamento de entrada da homepage da FLUXO (**Systema Genesis**), estabelecendo uma narrativa visual contínua:

**Dispersão → Organização → Ideia (`"Tudo começa com uma ideia."`) → Transformação → Estrutura (*Microassembly* dos 5 planos separados *Systema*) → Conexão (*Macroassembly* via scroll nativo no Hero).**

Durante a revisão ao vivo com o responsável, três diretrizes complementares foram incorporadas:
1. **Ordem estrita de revelação do `Header`**: ocultar o `Header` desde o byte `0` do CSS para que jamais apareça antes ou durante `"Tudo começa com uma ideia."`, revelando-o suavemente apenas junto ao Hero (`revealingHero`).
2. **Permanência ampliada e gate real de prontidão do sistema**: tratar o início e a frase `"Tudo começa com uma ideia."` como tela de abertura e carregamento real do site, mantendo a frase nítida por janela confortável de leitura (`≥ 2400 ms`) e aguardando o carregamento e decodificação de todas as fontes e imagens (`<img>`) da página antes de iniciar a dissolução para os planos da marca.
3. **Fluidez contínua inicial e moldura editorial limpa**: eliminar qualquer patamar estático inicial nas partículas que formam a frase (convergência contínua desde `t = 0 ms` sem pontos parados e decodificação pesada de imagens adiada para a fase `message`) e remover o botão visual `"Acessar o site"`.

---

## 2. Arquitetura e Componentização

### 2.1. Componentes e módulos reutilizados / estendidos
- `components/motion/systema-assembly.ts`: estendido de forma retrocompatível com `systemaMaterials` (fonte única dos 5 gradientes das faces oficiais + `edge`, com tokens CSS `var(--fluxo-*)` e tuplas RGB `Mineral Flow`), `poseMatrix` e `applyPoseToPoint` (matriz afim 2D exata equivalente a `poseTransform`). Todos os consumidores existentes (`HeroScrollScene`, `MineralScene`, `logo-fragments`, `BrandImageMask`, testes) foram preservados.
- `components/motion/MineralScene.tsx`: refatorado para gerar seus `<linearGradient>` diretamente de `systemaMaterials` (eliminando duplicação de gradientes entre SVG e Canvas) e aceitar `progress` opcional com segurança para consumidores estáticos (`marketing/instagram`).
- `components/brand/logo-fragments.ts` e `components/motion/useMotionActivity.ts`: reutilizados sem alteração (`pathBounds` e ciclo de vida de viewport/aba/`prefers-reduced-motion`).
- `components/home/HomeExperience.tsx`: permanece **Server Component**; compõe `HeroSection` e `HomeSections` imediatamente no HTML SSR, injeta o script síncrono anti-flash (`adoptedStyleSheets`, zero mutação de atributos pré-hidratação), fallback `<noscript>` e monta a ilha client `<SystemaGenesis />`.
- `content/site.ts`: centraliza `systemaGenesis` (`status: "approved"`, `message: "Tudo começa com uma ideia."`), exportado por `@/content`.

### 2.2. Componentes e módulos criados (com justificativa)
1. `components/motion/genesis-config.ts`: centraliza a paleta institucional *Mineral Flow* em RGB (`MINERAL_LIGHT_PALETTE` e `MINERAL_DARK_PALETTE`), durações (`GENESIS_TIMING`), máquina de estados determinística (`resolveGenesisTimeline`), curva cromática `Mineral White → Deep Mineral → Obsidian` (`interpolateGenesisSurfaceRgb`), fórmula conservadora de alpha (`alphaConservedCanvasAlpha`), budgets adaptativos de partículas (`resolveParticleBudget`), monitor de carregamento/decodificação de ativos (`createSystemReadinessMonitor`) e elegibilidade de navegação (`evaluateGenesisEligibility` + `buildGenesisBootScript`).
2. `components/motion/systema-particle-targets.ts`: `SystemaParticleTargets` — achata os paths `M/L/H/V/Q/Z` de `systema-assembly.ts` em polígonos no espaço `428 × 300`, subdivide cada uma das 5 faces oficiais em microcélulas geométricas, avalia analiticamente os gradientes `systemaMaterials` e projeta cada célula nas coordenadas reais da viewport do palco `.systema-stage` na pose inicial separada (`progress = 0`).
3. `components/motion/particle-engine.ts`: `ParticleEngine` em Canvas 2D puro contendo:
   - `createTextParticleEngine` (motor genérico reutilizável para títulos em partículas, com execução finita por padrão e suporte opcional a `loop`).
   - `createGenesisParticleEngine` (motor finito de abertura e metamorfose texto → microfacetas *Systema* → planos vetoriais com handoff para SVG).
4. `components/ui/particle-title.tsx`: componente reutilizável `ParticleTitle` adaptado da referência `21st.dev` à paleta *Mineral Flow*, tipografia `Inter` local, semântica configurável (`as?: "h2" | "h3" | "p"`), `prefers-reduced-motion` e suspensão fora da viewport via `useMotionActivity`.
5. `components/home/SystemaGenesis.tsx` e `styles/systema-genesis.css`: orquestrador client da abertura na homepage e folha de estilos consumindo tokens `--fluxo-*`.
6. `tests/home/systema-genesis.test.ts`: suíte automatizada de testes unitários cobrindo conteúdo, máquina de estados, gate de carregamento, ocultação do `Header`, transição cromática, conservação de alpha, elegibilidade de sessão/navegação e equivalência geométrica com o Hero.

### 2.3. Lista exata de arquivos criados e modificados

**Criados:**
- `components/motion/genesis-config.ts`
- `components/motion/systema-particle-targets.ts`
- `components/motion/particle-engine.ts`
- `components/ui/particle-title.tsx`
- `components/home/SystemaGenesis.tsx`
- `styles/systema-genesis.css`
- `tests/home/systema-genesis.test.ts`
- `docs/handoffs/gemini-systema-genesis.md`

**Modificados:**
- `content/site.ts`
- `components/motion/systema-assembly.ts`
- `components/motion/MineralScene.tsx`
- `components/home/HomeExperience.tsx`
- `docs/THIRD-PARTY-NOTICES.md`
- `docs/AGENT-HANDOFF.md`
- `docs/HOME-IMPLEMENTATION.md`
- `docs/MOTION-GUIDELINES.md`

---

## 3. Motor de Partículas, Máquina de Estados e Durações

### 3.1. Adaptações em relação ao `ParticleTitle` original
- **Remoção do ciclo infinito**: substituído o loop perpétuo (`hold: 5200 ms`, `travel: 4200 ms`, `field: 1400 ms` com canvas limpo em branco) por sequência única finita com encerramento completo do `requestAnimationFrame` e desmontagem do `<canvas>`.
- **Fluidez contínua desde `t = 0 ms`**: `textGather` avança linearmente de `0,12 → 1,0` desde o primeiro frame pós-hidratação, com trajetórias curvas amplas (`bowAt`, `88..223 px`) e filtro `lt > 0` idêntico ao `ParticleTitle` combinado a partículas ambientes com velocidade laminar contínua (`breezeVx`, `breezeVy`), garantindo **zero pontos estáticos/travados**.
- **`getImageData` restrito à caixa do texto**: o canvas auxiliar `textCv` é alocado e consultado apenas sobre o retângulo delimitador real das linhas renderizadas (reduzindo em > 95% a área lida em relação à viewport cheia), com suporte a quebra balanceada automática em 2 linhas no mobile (`"Tudo começa"` / `"com uma ideia."`).
- **Zero alocações de cor por frame**: cada partícula pré-computa tabelas LUT de 9 passos (`gatherLut`, `morphLutA`, `morphLutB`) na construção da cena, eliminando concatenação e parsing de strings `rgb(...)` dentro do loop de animação.
- **Resolução real da fonte `Inter`**: lê `--font-inter` aplicada pelo `next/font/local` em `document.documentElement` (aguardando até `90 ms` antes do frame `0` para evitar reconstrução `buildScene()` no meio do voo).

### 3.2. Máquina de estados e durações (`GENESIS_TIMING`)
`idle → dispersing → gatheringText → message (gate de prontidão) → dissolvingText → assemblingFragments → revealingHero → complete` (além de `skipped`, `interrupted`, `unsupported`).

- **Pré-gate (`0 → 2400 ms` + hold)**:
  - `0 – 480 ms` (`dispersing`) e `480 – 2400 ms` (`gatheringText`): convergência contínua em arcos curvos até cristalizar `"Tudo começa com uma ideia."` em `Inter Semibold` (`Obsidian #0B141B` sobre `Mineral White #F1F5F2`). `Header` permanece oculto (`opacity: 0; visibility: hidden`).
  - `2400 ms → ≥ 4800 ms` (`message`): a frase permanece nítida por no mínimo **`2400 ms`** enquanto `createSystemReadinessMonitor` inicia (somente nesta fase, sem competir com os frames `0..2400 ms`) a verificação de `document.readyState === "complete"`, `document.fonts.ready` e o carregamento + `img.decode()` de todas as imagens `<img>` da homepage (teto de segurança de `8000 ms` para ativos lentos).
- **Pós-gate (`0 → 1950 ms` após liberação simultânea do tempo mínimo e dos ativos)**:
  - `0 – 780 ms` (`dissolvingText`): dissolução progressiva das células do texto na mesma população de partículas e início da transição cromática `Mineral White → Deep Mineral → Obsidian`. `Header` continua oculto.
  - `780 – 1500 ms` (`assemblingFragments`): voo curvo e metamorfose híbrida das partículas circulares em microfacetas paralelogrâmicas orientadas pelas matrizes afins das 5 faces separadas *Systema*.
  - `1420 – 1950 ms` (`revealingHero` → `complete`): em `1420 ms` pós-gate (`headerRevealPostMs`), `html[data-genesis-header="visible"]` revela suavemente o `Header` junto ao conteúdo do Hero, enquanto os planos Canvas transferem a composição para o `<MineralScene>` SVG (`1540 – 1950 ms`) e desmontam o overlay em `1950 ms` (teto absoluto de segurança `12000 ms`).
- **Duração total observada em navegador (`localhost:3000`)**: `~6,4 – 6,7 s` em carga completa com pré-decodificação das `17` requisições de imagem da página.

---

## 4. Fonte Única da Geometria, Subdivisão Híbrida e Handoff Canvas → SVG

- **Fonte única (`systema-assembly.ts`)**: as 5 faces (`spine`, `ramp`, `upper-arm`, `crossbar`, `fold`), o viewBox `428 × 300`, as poses iniciais separadas (`fragmentPose(face, 0, layout)`), as matrizes `poseMatrix` e os gradientes `systemaMaterials` pertencem a um único módulo consumido tanto pelo SVG (`MineralScene`) quanto pelo Canvas (`SystemaParticleTargets` / `ParticleEngine`).
- **Subdivisão híbrida (Alternativa C)**:
  - Durante dispersão e texto, cada elemento é renderizado como grão circular mineral.
  - Durante a transformação (`lt ≥ 0,38`), cada partícula interpola para um microparalelogramo alinhado aos vetores base `(m11, m12)` e `(m21, m22)` da respectiva face *Systema*, com ponte cromática intermediária (`Mineral Teal` / `Flow Mint` / `Silver Mist`) até a cor/alpha exata do gradiente analítico naquele ponto `(artX, artY)`.
  - Pareamento por ordenação angular polar em torno do centro da viewport evita cruzamentos caóticos e mantém IDs estáveis na mesma população de partículas (partículas excedentes surgem/desaparecem gradualmente sem teleporte).
- **Continuidade Canvas → SVG sem flutuação de luminância**:
  - `measureHeroSystemaTargets` lê `.systema-stage`, `h1`, CTA e `.mineral-header` fora do loop de animação (e atualiza silenciosamente antes da dissolução), aplicando a mesma `poseMatrix` em `Path2D(fragment.path)`.
  - Na sobreposição controlada (`svgHandoff ∈ [0, 1]`), enquanto `.systema-art` sobe `opacity: u`, o alpha dos planos no Canvas usa `alphaConservedCanvasAlpha(faceAlpha, u) = (faceAlpha * (1 - u)) / (1 - u * faceAlpha)`, garantindo matematicamente `alpha_canvas + (u * faceAlpha) * (1 - alpha_canvas) === faceAlpha` tanto em planos translúcidos (`0,58 – 0,85`) quanto opacos, sem brilho duplo nem salto posicional.
  - Ao concluir (`complete`), os 5 planos permanecem **separados** (`data-progress="0"`), preservando integralmente a montagem *Macroassembly* reversível controlada exclusivamente pelo scroll nativo no Hero.

---

## 5. Sessão, Replay em Desenvolvimento, Interrupção, Acessibilidade e Fallbacks

- **Quando executa**:
  - Atua como tela de abertura na carga/recarga de topo de `/` (`scrollY ≤ 6`, sem `#hash`).
  - **Não executa** em navegação interna SPA (`/cases` → `Início`, via flag em memória `spaCompleted`), links com âncora (`/#contato`), restauração de scroll (`scrollY > 6`), retorno BFCache (`back_forward`), `prefers-reduced-motion: reduce` ou ausência de Canvas 2D.
- **Replay em desenvolvimento (sem controles públicos na UI)**:
  - Executar `window.__fluxoReplayGenesis()` no console, pressionar `Alt + Shift + G` ou acessar `http://localhost:3000/?genesis=1` (exclusivos de `NODE_ENV === "development"`).
- **Interrupção e não-aprisionamento**:
  - Nenhum `overflow: hidden` no `<body>`/`<html>` e nenhum `preventDefault` em eventos de rolagem.
  - Interrompível imediatamente por tecla `Escape`, foco no link de acessibilidade `.mineral-skip` (`Pular para o conteúdo`), rolagem intencional (`scrollY > 28` após `450 ms`), mudança severa de orientação/viewport, navegação de rota ou timeout de segurança.
- **Acessibilidade e SEO**:
  - Frase disponível em `<p className="systema-genesis-sr">Tudo começa com uma ideia.</p>` (sem criar segundo `<h1>` e sem `aria-live` ruidoso); `<canvas aria-hidden="true">`.
  - `HeroSection` (`<h1>`, descrição, CTA) e `HomeSections` continuam 100% renderizados no servidor no HTML inicial; `<noscript>` garante `Header` e `Hero` imediatamente visíveis sem JavaScript.

---

## 6. Desempenho e Verificações Executadas

### 6.1. Tamanhos medidos dos módulos adicionados (`gzip -6` local, nível de fonte)
- `components/home/SystemaGenesis.tsx`: `13.878 B` raw / `3.986 B` (`3,89 KiB`) gzip6
- `components/motion/genesis-config.ts`: `17.805 B` raw / `5.762 B` (`5,63 KiB`) gzip6
- `components/motion/particle-engine.ts`: `41.445 B` raw / `11.623 B` (`11,35 KiB`) gzip6 *(inclui também `createTextParticleEngine` para `ParticleTitle`, passível de tree-shaking na home)*
- `components/motion/systema-particle-targets.ts`: `11.518 B` raw / `3.678 B` (`3,59 KiB`) gzip6
- `styles/systema-genesis.css`: `3.743 B` raw / `1.252 B` (`1,22 KiB`) gzip6
- `components/ui/particle-title.tsx`: `5.435 B` raw / `2.222 B` (`2,17 KiB`) gzip6 *(não importado no bundle inicial da homepage)*
- *Estimativa de impacto no bundle minificado + gzip da homepage* (após remoção de tipos TypeScript, comentários e `createTextParticleEngine` via tree-shaking): `~6,5 – 8,0 KiB` JS e `~0,9 KiB` CSS, mantendo CSS dentro do budget (`≤ 30 KiB`). A medição exata do bundle final de produção requer `next build` após a instalação autorizada de `resend` em `node_modules`.

### 6.2. Resultados de verificação técnica e navegador
- **ESLint** (`npx eslint` em todos os arquivos novos e modificados): **`0` erros e `0` warnings**.
- **Testes unitários** (`tests/home/systema-genesis.test.ts`, `tests/home/systema-assembly.test.ts`, `tests/home/logo-fragments.test.ts`): **`24/24` aprovados** (`0` falhas). *(Na suíte global de 140 testes, 137 passam e 3 asserções antigas em `content.test.ts`, `project-showcase.test.ts` e `contact-with-globe.test.ts` refletem a promoção editorial concorrente de UNE/Korus/`acceleration` realizada em paralelo por outro agente, mantida intocada).*
- **TypeScript (`tsc --noEmit`)**: `0` erros em todos os módulos criados/alterados; único erro global permanece o pré-existente `TS2307: Cannot find module 'resend'` em `lib/contact/email-service.ts` (que também impede a conclusão de `next build` até autorização para `npm install`).
- **Validação em navegador real (`http://localhost:3000/`)**:
  - `0` erros de console e `0` avisos de hidratação React 19.
  - `Header` confirmado oculto (`isVisible() === false`) em `dispersing`, `gatheringText`, `message`, `dissolvingText` e `assemblingFragments`, tornando-se visível exclusivamente em `revealingHero` / `complete`.
  - Botão `"Acessar o site"` confirmado removido (`count === 0`).
  - Fluidez contínua inicial validada comparando capturas em `350 ms` vs `1150 ms` vs `message` (convergência ativa sem pontos congelados).
  - Todas as `17` requisições de imagem da homepage concluíram com `HTTP 200` durante a abertura antes da revelação do Hero.
  - Montagem por scroll (`0 → 0,51 → 1 → 0`) reversível preservada integralmente; navegação `/cases` → `Início` e `/#contato` pulam a abertura imediatamente.
  - Resoluções `320×740`, `390×844` (frase em 2 linhas balanceadas), `768×1024`, `1280×800`, `1440×900` e `1920×1080` verificadas (`1` único `<h1>`, zero scroll horizontal no documento; observada apenas restrição interna pré-existente de largura na pílula do `Header` em `320 px`, mantida intocada por escopo e regra de redução mínima de `120 px` da marca).

---

## 7. Licença, Limitações e Decisões Humanas Pendentes

- **Licença e atribuição**: componente de referência `ParticleTitle` criado por **saki** no `21st.dev` sob **MIT License**; atribuição e texto integral da licença registrados em `docs/THIRD-PARTY-NOTICES.md`.
- **Limitações de medição**:
  1. No webview automatizado isolado sem `page.emulateMedia()` e `PerformanceObserver` injetável, `prefers-reduced-motion: reduce` foi validado por teste unitário da máquina de elegibilidade e regras `@media (prefers-reduced-motion: reduce)` em CSS, restando conferência manual direta nas preferências do sistema operacional.
  2. Como a abertura agora atua deliberadamente como tela de abertura e carregamento completo das imagens do site (`~6,4 s` totais, mantendo o `Header` e o `Hero` cobertos até a formação dos planos), o LCP visual percebido acompanha a revelação intencional pós-abertura — decisão artística solicitada explicitamente pelo responsável que deve ser ponderada em relação à meta de campo `LCP ≤ 2,5 s` antes da publicação final em produção.
  3. Build completo `next build` depende de autorização para instalar `resend` em `node_modules`.
- **Decisões que dependem de aprovação do responsável**:
  1. Aprovação artística final do tempo de permanência de `"Tudo começa com uma ideia."` (`2400 ms` mínimos) e da curva de revelação em `http://localhost:3000/`.
  2. Definição se em produção (`published`) a tela de abertura deve executar em todo carregamento completo de `/` (comportamento atual de loader de entrada) ou apenas na primeira entrada por sessão (`sessionStorage`), considerando o impacto sobre LCP em visitas recorrentes.
