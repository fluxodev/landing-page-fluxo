# FLUXO — Relatório Técnico do Refinamento B e Regras de Componentes

> **Status documental**: Relatório técnico da rodada de refinamento da proposta **B — Architectural Editorial** conduzida pelo Codex em `28/11/2026` na worktree experimental (`/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo`).
> **Importante**: A direção artística B está aprovada, e o `AGENTS.md` já foi consolidado na raiz do repositório principal (`FLX-001`). Contudo, **o protótipo e seus componentes experimentais ainda não foram promovidos à homepage oficial** (`feat/fluxo-2.0-homepage`) e permanecem sem aceite técnico final para produção. As capturas visuais (`.jpg`, `.gif`, `.mp4`) e os JSONs brutos de evidência permanecem arquivados em `/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo/docs/mineral-glass/b-refinement/`.

## 1. Refinamentos executados no protótipo experimental

Foram preservados na composição experimental: assimetria editorial, título à esquerda, escultura à direita, Header flutuante, atmosfera Obsidian (`#0B141B`), tipografia Inter e H1 **“Software sob medida. Negócios em evolução.”**, mantendo explícitos a descrição comercial e o CTA (**“Converse com a FLUXO”**).

- **Escultura geométrica Systema**: Composta por face superior, ligação vertical e face inferior alongada — superfícies de proporções distintas, com duas arestas compartilhadas e espessura discreta na mesma perspectiva. Não há três retângulos idênticos empilhados nem deformação da logomarca. Os planos iniciam relacionados com offsets sutis de `(12, -8) px` e `(-10, 6) px`, conectando-se no scroll sem rotação.
- **Símbolo e óptica Liquid Glass**: Utiliza exclusivamente o PNG transparente oficial `01-Simbolo-colorido.png`. A moldura e o fundo individual (placa/superelipse) foram eliminados do shader GLSL (não apenas ocultados via CSS), bem como as amostras espectrais cromáticas. O contexto opera com `alpha: true` e `premultipliedAlpha: true`, com refração restrita ao contorno do símbolo. A imagem oficial de fallback só desaparece após o primeiro quadro GL desenhado (`data-rendered=true`), inclusive após `resize` e restauração de contexto.
- **Limpeza editorial do Hero**: Removidos texto introdutório/eyebrow decorativo, órbitas, retículas, partículas, legendas sob o CTA e texto decorativo inferior. Não há badge substituta. A assinatura institucional (*Ideias em movimento. Negócios em evolução.*) aparece uma única vez no rodapé em `13 px`. Link de exploração funcional com área mínima de toque de `44 px`. Textos secundários em `12–13 px`, corpo em `16 px` e H1 mobile em `48 px`.

## 2. Verificação responsiva em cinco resoluções

No build experimental de produção, as cinco viewports testadas confirmaram: único `H1`, CTA visível dentro da primeira dobra, zero overflow horizontal, ausência do eyebrow removido e de elementos orbitais, e presença única da assinatura institucional.

| Viewport | Posição inferior do CTA (após refinamento) | Comportamento observado |
|---|---:|---|
| `390 × 844` (Mobile) | `525,7 px` | Oferta e CTA antes da escultura; zero overflow |
| `768 × 1024` (Tablet) | `458,4 px` | Reorganização vertical limpa |
| `1280 × 800` (Laptop) | `600,6 px` | Assimetria texto à esquerda / escultura à direita |
| `1440 × 900` (Desktop) | `649,8 px` | Separação clara entre proposta comercial e escultura |
| `1920 × 1080` (Full HD) | `739,6 px` | Espaço negativo e perspectiva preservados |

*(Capturas comparativas antes/depois arquivadas na pasta `b-refinement/before/` e `b-refinement/after/` da worktree experimental.)*

## 3. Paleta e contraste computado

Os seis valores hexadecimais oficiais da paleta **Mineral Flow** foram centralizados em `design-tokens.css` no protótipo:

- Título em destaque e CTA retornaram `rgb(102, 226, 197)` (`#66E2C5` — Flow Mint) nas cinco resoluções.
- Cadeia de ancestrais do CTA verificada com `filter: none`, `backdrop-filter: none`, `mix-blend-mode: normal` e `opacity: 1`.
- Removido `saturate(115%)` do Header experimental e removido brilho/alteração cromática de hover no CTA.
- SVG configurado com interpolação `sRGB` explícita e tokens compartilhados; logotipia renderizada via PNGs oficiais sem redigitação.
- **Razões de contraste em cores sólidas**:
  - Flow Mint (`#66E2C5`) sobre Obsidian (`#0B141B`): `11,72:1`
  - Mineral White (`#F1F5F2`) sobre Obsidian (`#0B141B`): `16,89:1`
  - Silver Mist (`#A3B3B9`) sobre Obsidian (`#0B141B`): `8,59:1`
  - Deep Mineral (`#174F58`) sobre Mineral White (`#F1F5F2`): `8,31:1`
  - *Nota*: Cálculos em cores sólidas não certificam automaticamente todos os pixels sobre superfícies translúcidas.

## 4. Comportamento de scroll

Scroll nativo aferido na worktree experimental: `0 px → 248 px → 496 px → 0 px` correspondendo a progresso `0 → 0,504 → 1 → 0`. As arestas alinham-se progressivamente sem dispersão exagerada, rotações, pinning ou bloqueio de leitura, restaurando os offsets iniciais ao retornar ao topo.

## 5. Mapa de componentes experimentais (worktree do Codex)

Antes da criação de componentes experimentais na worktree (baseada em `master` `b9b25c1`), foram avaliados `Header`, `Button` e `HeroSection`, mantendo-os isolados para não impactar rotas fora do laboratório:

| Categoria | Elementos na worktree experimental | Responsabilidade / Consumidores |
|---|---|---|
| **Reutilizados e refinados** | `GlassPrototype`, `MineralScene`, `FluxoGlassReveal` | Composição server e ilhas interativas das rotas experimentais A/B |
| **Reutilizados sem alteração** | `texture.ts`, `sdf-worker.js`, `PrototypeControls`, `PerformanceProbe`, PNGs oficiais, fonte Inter | Processamento SDF, fallback, instrumentação de laboratório e ativos |
| **Modificados no refinamento** | `GlassPrototype`, `MineralScene`, `FluxoGlassReveal`, `renderer.ts`, `shaders.ts`, `mineral-glass.css` | Composição server, geometria Systema, controle de primeiro quadro, alpha premultiplicado e óptica sem placa |
| **Novos componentes (protótipo)** | `PrototypeHeader`, `PrototypeContactLink`, `BrandLogo` | Header experimental server, link de contato com variantes `primary`/`navigation` e assinatura gráfica `on-dark`/`on-light` |
| **Novos módulos (protótipo)** | `design-tokens.css`, `motion-config.ts`, `prototype-content.ts` | Tokens CSS, política de qualidade/motion e conteúdo institucional desacoplado |

`PrototypeControls` e `PerformanceProbe` são ferramentas exclusivas de laboratório e **não devem** ser promovidas para páginas oficiais.

## 6. Verificações executadas na worktree experimental

- **Build**: `next build --webpack` aprovado (TypeScript e geração de rotas sem erros; `--webpack` foi necessário na worktree apenas devido ao symlink externo de `node_modules`).
- **Lint no protótipo**: `app/prototype` e `components/prototype` passaram sem erros ou avisos. *(Nota de reconciliação na branch principal `feat/fluxo-2.0-homepage`: os dois erros `next/no-html-link-for-pages` em `NotFound.tsx` e `UnderConstruction.tsx` e o warning em `Footer.tsx` observados pelo Codex na base `master` `b9b25c1` já haviam sido resolvidos nos commits `3400504` e `bc1b403` da branch `feat/fluxo-2.0-homepage`, conforme documentado em `FLX-003` / [AGENT-HANDOFF.md](AGENT-HANDOFF.md)).*
- **Testes automatizados do Worker**: `node --test` (`tests/prototype/sdf-worker.test.mjs`) com `3/3` casos aprovados (SDF assinado/finito/simétrico e preservação de cor; alpha premultiplicado sem keying; rejeição de dimensão excessiva).
- **Testes de ciclo de vida e degradação em navegador local**: shader compilado/desenhado; fallback sem GPU; falha forçada de textura; `reduced-motion` forçado sobrepondo modo temporal; perda e restauração reais de contexto WebGL (`WEBGL_lose_context`); skip link via `Enter` movendo foco para `main#conteudo`; bloqueio de JS via CSP `script-src 'none'`; e smoke test da variante A.

## 7. Pendências técnicas e humanas para produção

1. **Orçamento de fontes**: Reduzir de `110,4 KiB` para `≤ 80 KiB` na etapa de fundação técnica oficial (substituindo Geist por Inter no layout principal quando autorizado ao Codex).
2. **Performance e observabilidade**: Determinar atribuição de eventuais long tasks iniciais, obter medição conclusiva de LCP desktop frio e avaliar custo de memória do `preserveDrawingBuffer` em hardware físico.
3. **Compatibilidade multi-navegador e dispositivos reais**: Testar composição transparente WebGL2 e fallback em Safari (macOS/iOS), Firefox e smartphones reais.
4. **Ativos e operação comercial**: Consolidar arquivo vetorial mestre (`.svg`/`.ai`/`.pdf` vetorial das assinaturas) e validar entregabilidade do formulário/Resend e canal comercial definitivo.
