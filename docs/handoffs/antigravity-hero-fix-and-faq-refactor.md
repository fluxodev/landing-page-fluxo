# FLUXO 2.0 — Handoff: Correção da Animação Inicial do Hero e Implementação Editorial do FAQ

- **Agente responsável**: Google Gemini / Antigravity
- **Data**: `30/11/2026`
- **Diretório / Branch**: `/home/augusto/landing-page-fluxo` (checkout principal) · `feat/fluxo-2.0-homepage`
- **Preview local**: `http://localhost:3000/` e `http://localhost:3000/#faq`
- **Operações Git / Deploy / Dependências**: Nenhum commit, push, merge, worktree, branch adicional, deploy ou instalação de pacotes executados. Coedições paralelas (incluindo `#processo` / `FLX-HOME-07`) preservadas integralmente.

---

## 1. Causa Raiz Identificada no Hero e Solução Implementada

### 1.1. Causa raiz do flash da logo completa no topo
1. **SSR e primeiro paint pré-hidratação (`data-layout="false"`)**: `HeroScrollScene` iniciava `measurement = null`. Sem layout medido, `MineralScene` renderizava `viewBox="0 0 428 300"` com `transform={undefined}` nos 5 grupos `[data-systema-part]` e `data-progress="1"`, desenhando a logo *Systema* completamente unida desde o primeiro byte de HTML até o término do download, parse e execução do JavaScript.
2. **JSX pós-medição sobrescrevendo `progress = 1`**: Em `MineralScene.tsx`, o JSX passava `fragmentPose(fragment, 1, layout)` (pose unida) diretamente no atributo `transform` e `data-progress="1"`, corrigindo para o progresso real apenas em `useEffect` (que executa **após** o paint do navegador no React 19). Assim, toda re-renderização (medição inicial, `IntersectionObserver` de `useMotionActivity`, carregamento de fontes) podia expor um frame com a logo montada.
3. **Sincronização assíncrona de `useScroll()` e `IntersectionObserver`**: `useScroll().scrollY` inicializa em `0` antes do seu `useEffect` interno, enquanto `distance` começava em `1`, gerando risco de progresso transitório incorreto em recarregamentos com posição de scroll restaurada, além de atrasar `data-ambient="true"` no topo até o disparo assíncrono do `IntersectionObserver`.

### 1.2. Solução implementada
- **Estado pré-hidratação separado via SSR + CSS (`styles/systema-assembly.css`)**: Dentro de `@media (scripting: enabled) and (prefers-reduced-motion: no-preference) and (min-height: 680px)`, `.systema-art[data-layout=false]` posiciona imediatamente os 5 fragmentos (`spine`, `ramp`, `upper-arm`, `crossbar`, `fold`) nas poses separadas equivalentes a `progress = 0` (calibradas para desktop, tablet `≤ 1100px` e mobile `≤ 700px`) com flutuação `systema-ambient` ativa desde o primeiro paint, sem esconder o Hero. Navegadores sem JS (`scripting: none` / `<noscript>`), telas curtas (`< 680px`) e `prefers-reduced-motion: reduce` continuam recebendo a composição estática unida acessível.
- **Medição e sincronização antes do paint (`useLayoutEffect` isomórfico)**: `HeroScrollScene.tsx` e `MineralScene.tsx` passaram a sincronizar `origin`, `distance` e `window.scrollY` via `progress.jump(...)` dentro de `useLayoutEffect` antes do paint pós-hidratação, além de escutar `scroll` passivo, `resize` e `pageshow`.
- **Renderização JSX coerente com o progresso real**: `MineralScene.tsx` calcula `currentProgress = layout ? (enhanced ? progress.get() : 1) : 0` diretamente na renderização, eliminando qualquer escrita transitória de `fragmentPose(..., 1, layout)` quando a página está no topo ou em posição intermediária restaurada.

---

## 2. Implementação Editorial do FAQ e Componentes

### 2.1. Componentes reutilizados e adaptados
- `SectionShell` (`components/sections/SectionShell.tsx`): reutilizado sem alterações (`tone="dark"`, `id="faq"`, `aria-labelledby="faq-title"`).
- `logoFragments` (`components/brand/logo-fragments.ts`): reutilizado e estendido com `logoSymbolBounds` para calcular a caixa delimitadora exata do símbolo *Systema* completo a partir das 5 faces oficiais de `systema-assembly.ts`, sem redesenhar coordenadas.
- `FaqAccordion` (`components/sections/FaqAccordion.tsx`): adaptado para delegar ao novo `Accordion`, preservando compatibilidade de contrato.
- Seletores `getFaq`, `toQuestionAnswers` (`content/selectors.ts`) e compatibilidade direta com `buildFaqPageSchema` (`lib/seo/json-ld.ts`).

### 2.2. Componentes e módulos novos (com justificativa)
1. `components/ui/BrandImageMask.tsx` (Server Component): responsabilidade reutilizável distinta de recortar uma única fotografia (vertical ou horizontal, sem distorção) na geometria completa do símbolo oficial *Systema* da FLUXO (distinta de `LogoFragmentFrame`, que recorta peças individuais no cluster de 4 fotos do CTA). Garante IDs únicos de `<mask>` via `useId()`, costura subpixel das faces internas, contorno mineral perimetral opcional (`false | "subtle" | "accent" | "facets"`), suporte a `priority`/`sizes`/`objectPosition` com `next/image` e fallback mineral neutro caso `src` esteja ausente.
2. `components/ui/Accordion.tsx` (`Accordion` + `AccordionItem`, Client Component): primitiva compartilhada acessível para páginas futuras de serviços e institucional, com controles `<button type="button">`, `aria-expanded`, `aria-controls`, `role="region"`, navegação por teclado (`Tab`, `Enter`, `Space`, `ArrowDown`, `ArrowUp`, `Home`, `End`), ícones `Plus` e `Minus` de `lucide-react`, abertura exclusiva de um item por vez com possibilidade de fechar todos e expansão suave via CSS Grid (`0fr → 1fr`) mantendo 100% das respostas renderizadas no HTML inicial (SSR).
3. `components/sections/FaqSection.tsx` (Server Component): composição editorial da seção de FAQ com layout invertido em relação à referência (FAQ à esquerda com ~55–58% da largura e `BrandImageMask` à direita ancorada em `align-self: start` / `sticky` para não saltar ao expandir respostas), título `"Perguntas frequentes."` com destaque em Flow Mint e empilhamento proporcional no mobile (`≤ 740px`) mantendo duas colunas em tablet (`768px`).
4. `components/sections/faq-media.ts`: reserva o caminho definitivo `public/images/faq/faq-portrait.webp` (`/images/faq/faq-portrait.webp`) e resolve automaticamente em servidor para esse arquivo assim que disponibilizado em disco; enquanto ausente, utiliza temporariamente o retrato institucional já otimizado e autorizado `/home/cta-converse-especialista/fragmento-03.webp` (`33,8 KiB`), sem erros `404`.
5. `styles/faq-section.css` e `tests/home/faq-section.test.ts`.

---

## 3. Conteúdo e Preparação SEO / AEO / GEO

- Atualizado `content/faq.ts` com as 9 perguntas da homepage sem duplicar tópicos existentes, sem travessões (`—`/`–`) em nenhuma resposta da coleção e sem promessas comerciais, preços ou prazos fixos.
- Itens propostos permanecem com `status: "proposed"` (visíveis em `preview` no `localhost:3000`, retornando `[]` em `published`), com `pendingDecision` documentada nas capacidades comerciais em validação (`faq-ai-agents`, `faq-custom-erp`, `faq-apps-platforms`, `faq-budget`, `faq-maintenance`) e `faq-intellectual-property` mantido em `pending`.
- Adicionados `homeFaqIds` e `getHomeFaq(stage)` em `content/home-sections.ts`, prontos para alimentar `buildRouteJsonLd("/", { faq: toQuestionAnswers(getHomeFaq("published")) })` quando os itens forem aprovados, sem duplicar JSON-LD inline e sem alterar `canonical`, `sitemap.ts`, `robots.ts` ou indexação.

---

## 4. Lista Exata de Arquivos Alterados e Criados nesta Tarefa

### Criados
- `components/ui/BrandImageMask.tsx`
- `components/ui/Accordion.tsx`
- `components/sections/FaqSection.tsx`
- `components/sections/faq-media.ts`
- `styles/faq-section.css`
- `tests/home/faq-section.test.ts`
- `docs/handoffs/antigravity-hero-fix-and-faq-refactor.md`

### Modificados
- `components/motion/HeroScrollScene.tsx`
- `components/motion/MineralScene.tsx`
- `styles/systema-assembly.css`
- `components/brand/logo-fragments.ts`
- `styles/logo-fragment.css`
- `components/sections/FaqAccordion.tsx`
- `components/home/HomeSections.tsx` (exclusivamente a seção `#faq`, preservando `#processo` e demais seções)
- `styles/home-sections.css` (remoção apenas do seletor antigo `.flow-faq-section .flow-section__inner`)
- `content/faq.ts`
- `content/home-sections.ts`
- `content/__tests__/content.test.ts`
- `tests/home/systema-assembly.test.ts`
- `docs/AGENT-HANDOFF.md`

---

## 5. Verificações Executadas

| Verificação | Método / Comando | Resultado |
|---|---|---|
| **Suíte de testes automatizados** | `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./content/__tests__/register.mjs --test --test-isolation=none content/__tests__/*.test.ts tests/home/*.test.ts lib/seo/__tests__/*.test.ts` | **`119/119` testes passando** (`0` falhas) |
| **ESLint global** | `npm.cmd run lint` | **Sucesso (`exit code 0`)** — `0` erros, `0` warnings |
| **TypeScript** | `npx.cmd tsc --noEmit --incremental false` | `0` erros nos arquivos novos/modificados (único erro no repositório é o pré-existente `TS2307: Cannot find module 'resend'` em `lib/contact/email-service.ts`, pois `npm install` permanece vedado sem autorização) |
| **Integridade de diff** | `git diff --check` | Limpo (`0` erros de whitespace/conflito) |
| **Validação visual e funcional em navegador (`localhost:3000`)** | Desktop `1440×900`, Tablet `768×1024`, Mobile `390×844` | Hero inicia separado nos 4 quadrantes (`data-progress="0"`, `data-ambient="true"`), pré-hidratação CSS confirmada sem flash da logo unida em reload normal e sem cache, convergência `0 → 0,49 → 1` e reversibilidade `1 → 0` validadas, restauração de scroll em `480px` (`p ≈ 0,494`) validada; FAQ à esquerda e `BrandImageMask` à direita em desktop/tablet e empilhado proporcional no mobile (`0` salto na imagem ao abrir/fechar itens, `0` erros de console, `0` overflow horizontal) |

---

## 6. Pendências e Limitações Conhecidas

1. **Fotografia definitiva do FAQ**: o caminho `public/images/faq/faq-portrait.webp` está reservado e pronto para detecção automática por `resolveFaqPortrait()`; enquanto o arquivo dedicado não for adicionado em disco, o site exibe temporariamente `/home/cta-converse-especialista/fragmento-03.webp` (`33,8 KiB`).
2. **Aprovação editorial para produção (`published`)**: os 9 itens do FAQ da homepage permanecem com `status: "proposed"` (visíveis em `preview` / desenvolvimento, ocultos em `published` e fora do JSON-LD de produção até validação humana final).
3. **Limitação do ambiente de QA automatizado para throttling de rede**: o webview sandboxed não expõe `page.route()` para injetar latência artificial por chunk HTTP; a ausência de flash em JS lento foi validada inspecionando o DOM pré-hidratação (`domcontentloaded`, `data-layout="false"`) e as regras CSS compiladas que posicionam os 5 fragmentos já separados antes da hidratação do React. Recomenda-se conferência visual complementar pelo responsável no Chrome DevTools (*Network → Slow 3G + Disable cache*).
4. **Testes em dispositivos físicos / Safari / Firefox / CWV de campo** e **P0 de produção + integração final SEO/AEO/GEO** permanecem como gates gerais pré-publicação do projeto.
