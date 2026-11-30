# FLX-HOME-04B/04C — Refinamento do Project Showcase e Header Fixo Adaptativo (Handoff Individual)

- **Agente responsável**: Google Gemini / Antigravity
- **Data**: `29/11/2026`
- **Branch**: `feat/fluxo-2.0-homepage` (sem novas worktrees, branches, commits, pushes, merges, deploys ou dependências)
- **Rota verificada com Fast Refresh**: `http://localhost:3000/` (`#inicio`, `#parceiros`, `#solucoes`, `#cases`, `#processo`, `#contato`)

---

## 1. Arquivos Alterados e Criados

### Arquivos modificados
- `components/brand/BrandLogo.tsx` — Adição da propriedade `adaptive?: boolean` (default `false`), renderizando ambas as assinaturas oficiais `786×233` (`09-Logo-horizontal-fundos-escuros.png` e `02-Logo-horizontal-colorida.png`) empilhadas com transição suave de opacidade e símbolo *Systema* estático.
- `components/layout/Header.tsx` — Integração do `HeaderSurfaceObserver` e ativação de `BrandLogo adaptive` mantendo `Header` como Server Component.
- `components/motion/project-showcase.ts` — Remoção de `openingFraction`, `closedAngle` e `macbookLidScale`; ajuste de `stickyTop: 0` com distribuição uniforme de scroll entre projetos.
- `components/projects/ProjectShowcaseSection.tsx` — Remoção de `"PROJETOS / 02"` e do wrapper auxiliar `.project-showcase__heading`.
- `components/projects/ScrollProjectShowcase.tsx` — Remoção da animação de abertura 3D (`angle`, `--device-open-angle`, `--device-lid-scale`, `--device-closure`) e da barra de textos auxiliares (`"Role para explorar..."`, `"Demonstrações conceituais..."`); uso de `ProjectLogo` padronizado nas abas e preservação do indicador minimalista `.project-progress`.
- `components/projects/ProjectDescription.tsx` — Remoção completa de `"Sobre esta demonstração"` (`<details>`), adoção de `SkewGlassCard` (`size="compact"`) como superfície principal à esquerda (alinhada visualmente a `"Como aceleramos o seu negócio"`), preservação do `SpotlightCard` compacto no destaque e uso de `Button` compartilhado quando houver CTA.
- `components/projects/ProjectPreviews.tsx` — Uso do componente compartilhado `GlassPill` (`dark` na UNE e `light` no Korus) e melhoria do `ProjectLogo` / enquadramento da marca Korus nas abas, card e demonstração.
- `components/ui/SkewGlassCard.tsx` — Adição controlada de `size?: "default" | "compact"` (default `"default"`, preservando integralmente `ServicesSection`).
- `components/ui/SpotlightCard.tsx` — Adição controlada de `size?: "default" | "compact"` (default `"default"`, preservando integralmente `MetricCard`).
- `components/ui/macbook-pro.tsx` — Remoção de `.macbook-pro__closed-edge`.
- `public/companies/korus/logo.svg` — Inclusão de `viewBox="0 0 1500 1500"` na tag raiz `<svg>` (preservando 100% dos paths e cores originais) para escalonamento vetorial nítido em qualquer dimensão.
- `styles/design-tokens.css` — Adição de tokens compartilhados para o vidro claro do Header (`--fluxo-surface-frosted-light`, `--fluxo-border-glass-light`, `--fluxo-shadow-glass-light`), `SpotlightCard` compacto e `GlassPill`.
- `styles/mineral.css` — Transformação do Header em fixo (`placement="overlay"`) / sticky (`placement="flow"`), compactação suave ao rolar (`data-scrolled="true"`) e alternância óptica entre superfícies escuras e claras (`data-surface="dark" | "light"`).
- `styles/device-frames.css` — Remoção de perspectiva e rotações 3D da tampa do MacBook.
- `styles/skew-glass-card.css` — Estilos isolados de `.skew-glass--compact` contidos no painel interno do MacBook sem extravasar limites.
- `styles/spotlight-card.css` — Estilos de `.mineral-spotlight--compact` com superfície mineral translúcida e halo externo contido.
- `styles/project-showcase.css` — Fundo interno do navegador em Obsidian (`#0B141B`) mantendo barra/abas claras, enquadramento `.project-brand` para Korus/UNE, eliminação de scrollbars internas e respiro superior para o Header fixo em desktop e mobile.
- `styles/horizontal-scroll-section.css` e `styles/home-sections.css` — Garantia de folga superior (`84px`) nos estágios sticky e âncoras para não colidir com o Header fixo.
- `tests/home/project-showcase.test.ts` — Atualização dos testes unitários da timeline estática do MacBook.
- `docs/AGENT-HANDOFF.md` — Atualização do estado vigente para o próximo agente.

### Arquivos criados
- `components/ui/GlassPill.tsx` e `styles/glass-pill.css` — Componente compartilhado Server-compatible de pílulas flutuantes com glassmorphism real (`light` / `dark`).
- `components/layout/header-surface.ts` e `components/layout/HeaderSurfaceObserver.tsx` — Classificador puro de luminância CSS (`rgb/rgba`, `oklch/oklab`, `color(srgb)`) e ilha client zero-render (`requestAnimationFrame` passivo) que sincroniza `data-surface` e `data-scrolled` no `<header>`.
- `tests/home/header-surface.test.ts` — Testes unitários da classificação claro/escuro da paleta oficial FLUXO.
- `docs/handoffs/gemini-project-showcase-refinement.md` — Este handoff técnico.

---

## 2. Componentes Reutilizados e Adaptados

- **Reutilizados**: `SectionHeader`, `MacbookPro`, `IphoneFrame`, `BrowserFrame`, `Button`, `useMotionActivity`.
- **Adaptados sem quebrar consumidores anteriores**:
  - `SkewGlassCard` (`size="compact"` adicionado; `ServicesSection` mantém `size="default"`).
  - `SpotlightCard` (`size="compact"` adicionado; `MetricCard` mantém `size="default"`).
  - `BrandLogo` (`adaptive` adicionado; `Footer` e `OrbitHub` mantêm contratos anteriores).
  - `Header` (permanece Server Component, auxiliado pela ilha `HeaderSurfaceObserver`).
- **Criado por responsabilidade distinta**: `GlassPill` (`children`, `icon?`, `variant?: "light" | "dark"`, `className?`, `translucency?`).

---

## 3. Soluções Aplicadas por Requisito

1. **Remoção de “Sobre esta demonstração” e textos auxiliares**: removido `<details>` de `ProjectDescription.tsx`, além de `"PROJETOS / 02"`, `"Role para explorar..."` e `"Demonstrações conceituais..."`. Zero ocorrências no DOM.
2. **Consistência com “Como aceleramos o seu negócio”**: a coluna esquerda dentro do MacBook agora reutiliza `SkewGlassCard` (`variant="mineral"` na UNE e `variant="mint"` no Korus, `size="compact"`), com plano luminoso inclinado e difuso ao fundo, eyebrow em `Flow Mint`, tipografia clara e `SpotlightCard` compacto integrado.
3. **Fundo interno do MacBook**: `.project-showcase .project-browser__body` adota `var(--fluxo-obsidian)` (`#0B141B`) com luz radial mineral sutil (mesma base de `#solucoes`), enquanto `.project-browser__bar` e a aba selecionada permanecem claras (`--fluxo-white` / `--fluxo-surface-paper`).
4. **Melhoria da logo do Korus**: adicionado `viewBox="0 0 1500 1500"` ao `logo.svg` (que possuía apenas `width/height="1500"` e paths até a borda sem margem) e criado o container `.project-brand` com padding óptico dedicado (`4px` na aba `24×24`, `6.5px` no card `38×38` e chip dedicado na barra da demo), garantindo nitidez vetorial e proporção equivalente à marca da UNE.
5. **Eliminação do scroll piscando e MacBook estático**: removidas todas as rotações/perspectivas 3D da tampa; calibradas as alturas internas de UNE/Korus; isolada `@keyframes project-enter` nos filhos internos com `overflow: clip` em `.project-presentation` e `.project-panel` (`scrollbar-width: none` / `::-webkit-scrollbar { display: none }`), mantendo a scrollbar global intacta.
6. **Header fixo e adaptação automática da logo**: `.mineral-header--overlay` usa `position: fixed` (compactando suavemente ao rolar para `64px` desktop / `54px` mobile, com `padding-top` coordenado nas seções sticky para zero sobreposição). `HeaderSurfaceObserver` avalia a seção sob o header via `elementsFromPoint` + luminância CSS e alterna `data-surface="dark"` (vidro escuro + wordmark branca) e `data-surface="light"` (vidro claro + wordmark escura `Obsidian`, mantendo o símbolo *Systema* alinhado).

---

## 4. Testes Executados

- **ESLint**: `npm run lint` → `0` erros, `0` warnings.
- **TypeScript**: `npx tsc --noEmit` → `0` erros em todos os módulos da homepage, layout, UI, conteúdo, SEO e testes *(apenas `lib/contact/email-service.ts` acusa ausência de `resend` em `node_modules` neste checkout Windows local por não termos executado `npm install`, respeitando a restrição de não instalar pacotes)*.
- **Testes automatizados**: `102/102` testes aprovados (`content`, `home`, `header-surface`, `project-showcase`, `orbit-controller`, `scroll-connection`, `systema-assembly`, `seo`).
- **Validação real no navegador (`http://localhost:3000/`)**: verificadas transições `dark ↔ light` do Header em `#inicio` (`dark`), `#parceiros` (`light`), `#solucoes` (`dark`), `#cases` (`light`), `#processo` (`light`) e `#contato` (`dark`); ausência de sobreposição do Header em `1440×900` (`18px` de folga) e `390×844` (`10px` de folga); `0` scrollbars internas em `1440×900`, `1280×720` e `390×844`; `0` erros de console.

---

## 5. Pendências

1. Revisão visual final pelo responsável em `http://localhost:3000/`.
2. Aprovação editorial e autorizações formais antes de promover itens `proposed`/`reviewOnly` para produção (`published`), além dos itens globais de pré-publicação já registrados em `docs/AGENT-HANDOFF.md`.
