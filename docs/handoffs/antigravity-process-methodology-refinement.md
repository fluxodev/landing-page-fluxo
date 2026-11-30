# FLX-HOME-07 — Refinamento da Seção de Metodologia e Processo de Desenvolvimento (`#processo`)

- **Agente responsável**: Google Gemini / Antigravity
- **Data**: `30/11/2026`
- **Diretório e Branch**: `/home/augusto/landing-page-fluxo` · `feat/fluxo-2.0-homepage` (sem novas worktrees, branches, commits, pushes, merges, deploys ou dependências)
- **Rota verificada em tempo real**: `http://localhost:3000/#processo`

---

## 1. Arquivos Alterados e Criados

### Arquivos modificados
- `content/types.ts` — Adição dos contratos puros `MethodologyIcon` (`"Search" | "PenTool" | "Code2" | "Rocket" | "TrendingUp"`) e `MethodologyStep`, sem importar React ou bibliotecas de ícone na camada editorial.
- `content/site.ts` — Atualização de `methodology` (`status: "proposed"`) com as 5 etapas orientadas a dados (*Imersão e descoberta*, *Estratégia e design*, *Desenvolvimento*, *Validação e implantação* e *Evolução contínua*), sem promessas de SLA, garantia ou prazos fixos.
- `content/__tests__/content.test.ts` — Atualização das asserções de `methodology` (`5` etapas propostas, ícones tipados e visibilidade restrita a `preview`).
- `components/ui/SpotlightCard.tsx` e `styles/spotlight-card.css` — Extensão opcional `active?: boolean` (`data-active`), aplicando realce mineral sutil na borda e na superfície translúcida sem alterar a aparência dos consumidores existentes (`MetricCard` e `ProjectDescription`).
- `components/ui/ScrollConnectionLine.tsx` — Importação direta do CSS compartilhado `styles/scroll-connection.css` e adição das propriedades opcionais `className`, `staticMode` (para `prefers-reduced-motion`) e `hidePointWhenIdle` (mantendo o caminho discreto e sem ponto aceso antes da entrada na seção), preservando integralmente o comportamento padrão em `HorizontalScrollSection` (`#solucoes`).
- `styles/horizontal-scroll-section.css` — Remoção apenas das 4 regras duplicadas `.scroll-connection*`, agora centralizadas em `styles/scroll-connection.css`.
- `components/motion/scroll-connection.ts` — Adição da geometria pura `processConnectionGeometry` e do interpolador monotônico `resolveProcessProgress`, mantendo `connectionPath` e `ConnectionRect` intactos.
- `tests/home/scroll-connection.test.ts` — Adição de testes geométricos e de progresso cobrindo 3, 5 e 6 etapas no desktop (`1280px` com inclinações `±1.25deg`), tablet (`768px` com `±0.65deg`) e mobile (`390px` em coluna única com `0deg`), comprovando ausência de cruzamento interno nos cards e ausência de overflow horizontal.
- `components/sections/ProcessTimeline.tsx` — Refatoração para ilha client semântica (`<ol>`) que mede dimensões reais dos cards via `ResizeObserver` coalescido em `requestAnimationFrame` (zero leitura de layout por frame), dirige `ScrollConnectionLine` por `MotionValue` de scroll nativo e alterna `data-reached` / `data-current` apenas ao cruzar thresholds das etapas (zero `setState` por frame).
- `components/home/HomeSections.tsx` — Substituição exclusiva do bloco claro anterior de `#processo` por `<ProcessSection />` em tom escuro (`Obsidian`), preservando as coedições simultâneas em `#faq` e no Hero.
- `styles/home-sections.css` — Desacoplamento de `.flow-roadmap .flow-section__inner` da grade de duas colunas legada e limpeza das classes órfãs `.flow-timeline*`, mantendo `.flow-faq-section` e demais regras intactas.
- `docs/AGENT-HANDOFF.md` — Registro incremental desta entrega.

### Arquivos criados
- `components/sections/ProcessSection.tsx` — Server Component de composição institucional da seção `#processo` (`SectionShell` `tone="dark"` + `SectionHeader` + resolução server-side dos ícones `lucide-react` para zero impacto no bundle JS do cliente).
- `components/sections/ProcessStepCard.tsx` — Server Component reutilizável de etapa (`number`, `title`, `description`, `icon`, `active`, `className`) construído sobre `SpotlightCard`.
- `styles/scroll-connection.css` — Estilos compartilhados da linha luminosa (`.scroll-connection`, `.scroll-connection__base`, `.scroll-connection__fill` e `.scroll-connection__point`) consumidos por `#solucoes` e `#processo`.
- `styles/process-section.css` — Estilos escuros *Mineral Glass* da seção `#processo`, distribuição zigue-zague responsiva, inclinações sutis, estados discreto/ativo, acessibilidade (`prefers-reduced-motion`, `prefers-reduced-transparency`) e fallback CSS estático na ausência de JavaScript.
- `docs/handoffs/antigravity-process-methodology-refinement.md` — Este documento de handoff.

---

## 2. Reutilização de Componentes e Justificativas

- **Reutilizados sem alteração de contrato**: `SectionShell` (`tone="dark"`), `SectionHeader`, `useMotionActivity`, `visibleSection`, tokens oficiais `--fluxo-*` e ícones `lucide-react` (`Search`, `PenTool`, `Code2`, `Rocket`, `TrendingUp`).
- **Adaptados com preservação total dos consumidores existentes**:
  - `SpotlightCard`: escolhida como superfície principal dos cards de processo por já concentrar glassmorphism *Mineral Glass* (`backdrop-filter: blur(var(--fluxo-blur))`), bordas mascaradas em `Flow Mint`, sombra mineral e geometria retangular limpa. Recebeu apenas `active?: boolean` opcional.
  - `ScrollConnectionLine` + `scroll-connection.ts`: reutilizam exatamente o mesmo traço base (`--fluxo-silver`), preenchimento luminoso (`--fluxo-mint` + `drop-shadow` em `--fluxo-teal`) e ponto luminoso (`--fluxo-white` + halo `--fluxo-mint`) da seção *"Como aceleramos o seu negócio"* (`#solucoes`).
- **Criados por responsabilidade distinta**:
  - `ProcessStepCard`: estrutura semântica interna (`<article>`, numeração tabular `01`–`05`, `<h3>`, descrição e área de ícone grande e discreto `aria-hidden="true"`) sobre `SpotlightCard`, análogo a `ServiceCard` e `MetricCard`.
  - `ProcessSection`: composição server-side da seção e mapeamento tipado de `MethodologyStep[]` + ícones Lucide fora do bundle client.

---

## 3. Implementação Compartilhada da Linha Luminosa

1. **Geometria contínua orientada a dados (`processConnectionGeometry`)**: calcula os 4 cantos expandidos (`clearance`) de cada card considerando seu lado (`left` / `right`) e ângulo real de inclinação (`--process-card-tilt`), gerando um único `<path>` SVG contínuo (`M ... L ... Q ...`) que inicia acima da 1ª etapa, contorna externamente as bordas de cada card com curvas quadráticas concêntricas, cruza os corredores intermediários e finaliza após a última etapa sem atravessar textos, ícones ou faces internas.
2. **Sincronização com scroll real (`resolveProcessProgress`)**: mapeia a posição vertical de leitura na viewport para a fração exata de comprimento de arco (`pathLength="1"` e `offset-distance`) em cada card. Antes da seção, `progress = 0` (linha discreta sem preenchimento e sem ponto aceso); durante a descida, avança continuamente destacando cada etapa ao atingi-la; ao subir, retrai proporcionalmente; ao alcançar o último card, atinge `100%` de iluminação.

---

## 4. Testes Executados e Evidências de Responsividade

- **Testes automatizados**: `119/119` aprovados (`node --import ./content/__tests__/register.mjs --test content/__tests__/*.test.ts lib/seo/__tests__/*.test.ts tests/home/*.test.ts`), incluindo validação matemática para **3, 5 e 6 etapas** em desktop, tablet e mobile.
- **ESLint e formatação**: `npm run lint` (`0` erros, `0` warnings) e `git diff --check` (`0` erros de espaçamento).
- **TypeScript**: `tsc --noEmit` sem erros nos módulos novos ou alterados *(permanece apenas o `TS2307` pré-existente de `resend` ausente em `node_modules` local, documentado nas seções 17 e 18 de `AGENT-HANDOFF.md`)*.
- **Build global**: coordenado para não sobrescrever `.next` enquanto o servidor `localhost:3000` e agentes paralelos operam no mesmo workspace.
- **Validação em navegador real (`http://localhost:3000/#processo`, `0` erros de console)**:
  - **Desktop (`1440×900`)**: fundo `Obsidian`, Header fixo em `data-surface="dark"`, cards alternados à esquerda/direita com inclinação `±1.25deg`, trilha apagada antes da seção (`0/5`), avanço contínuo (`3/5` no meio), `100%` iluminada no card `05` (`stroke-dashoffset: 0`, `offset-distance: 100%`, `5/5`) e retração reversível ao rolar para cima (`37,36%` / `2/5` → `0/5`). `html` `1430 <= 1440` (zero overflow).
  - **Tablet (`768×1024`)**: alternância preservada com inclinações reduzidas (`±0.65deg`), SVG recalculado (`667×1785`), zero sobreposição e `html` `758 <= 768`.
  - **Mobile (`390×844` e `320×800`)**: coluna única com `0deg` de inclinação, títulos/descrições/ícones legíveis, linha luminosa vertical preservada (`332×1692` em `390px`; `262×1996` em `320px`) e zero overflow horizontal (`380 <= 390` e `310 <= 320`).
  - **Teste dinâmico temporário com 3 e 6 etapas no navegador**: comprovado com `3` etapas (`svg` `1258×1060`, encerrando à esquerda com `3/3` e `100%`) e `6` etapas (`svg` `1258×2065`, encerrando à direita com `6/6` e `100%`), restaurando imediatamente as `5` etapas oficiais.

---

## 5. Pendências e Limitações

1. **Aprovação visual e editorial**: aguarda revisão humana em `http://localhost:3000/#processo` e aprovação editorial para promover `methodology` de `proposed` para `approved` antes da publicação em produção (`stage="published"`).
2. **Validações físicas de pré-produção**: aferição em Safari/Firefox, dispositivos touch físicos, preferência `prefers-reduced-motion` nativa do sistema operacional e métricas de campo (CWV / long tasks em build de produção isolado).
