# FLUXO — Motion Guidelines / Mineral Glass

> **Execução local atual — 28/11/2026**: Header/Hero promovidos à rota / no projeto principal, conforme autorização. A homepage usa o F Systema em SVG/CSS/Motion e Inter local; WebGL, SDF/Worker e ferramentas de laboratório não foram promovidos. Os detalhes experimentais abaixo permanecem referência histórica. Ver [HOME-IMPLEMENTATION.md](HOME-IMPLEMENTATION.md).

> **Classificação documental**: Diretrizes técnicas de movimento e budgets de performance alinhadas à direção artística aprovada (*B — Architectural Editorial*). A implementação de referência (`MineralScene`, `FluxoGlassReveal`, `motion-config.ts`, shaders e worker SDF) encontra-se **em estágio experimental** na worktree de consulta do Codex e **ainda não foi promovida à homepage oficial**.

## Narrativa de movimento

Estrutura inicialmente relacionada → pequenos deslocamentos → conexão evidente → organização → composição mineral estável.

- O progresso acompanha o **scroll nativo** e reverte deterministicamente ao rolar de volta.
- A informação textual e os CTAs permanecem no fluxo normal do documento.
- **Proibições**: sem scroll hijacking, sem introdução obrigatória, sem tela de carregamento bloqueante e sem trechos vazios de pinning.

## Implementação experimental de referência

- `MineralScene` utiliza `MotionValue` (`framer-motion`) em duas faces móveis e uma ligação central SVG, **sem `setState` por frame**.
- As faces compartilham duas arestas no estado final; os offsets iniciais são sutis `(12, -8) px` e `(-10, 6) px`, sem rotações.
- A política de qualidade GPU e movimento fica centralizada em `motion-config.ts` (na worktree experimental), compartilhada com `FluxoGlassReveal`.
- `FluxoGlassReveal` recebe `progress` normalizado (`0–1`) ou `time` em segundos via `MotionValue`. O modo temporal sem fonte externa executa uma única vez; `loop=false` é o padrão. `speed` é limitado numericamente; valores inválidos de tempo/progresso convergem para estado seguro. A spring analítica é determinística ao fazer seek reverso.

## Renderer WebGL2 e SDF Worker

- **Carregamento tardio (lazy)**: WebGL2 e shaders são importados dinamicamente apenas após a ilha entrar na viewport e existir janela ociosa curta após o carregamento principal.
- **Fallback primeiro**: A imagem oficial (`01-Simbolo-colorido.png`) permanece visível antes da inicialização e em qualquer condição de falha. Ela só é ocultada depois que o primeiro quadro GL é efetivamente desenhado (`data-rendered=true`), inclusive após `resize` ou restauração de contexto. Não há dependência de WebGL para H1, CTA, navegação ou SEO.
- **SDF em Web Worker**: Resolução `256` no mobile e `384` no desktop, calculada a partir dos bytes RGBA do símbolo oficial. Cores e canal alpha são preservados, sem chroma-key ou recorte destrutivo. O worker é encerrado ao concluir, falhar, abortar ou expirar por timeout. Cache restrito a dados CPU concluídos (máximo de 2 entradas); handles/texturas GPU não são compartilhados globalmente.
- **Shader**: Refinado a partir da abordagem SDF/textura da referência MIT ([LIQUID-GLASS-REVIEW.md](LIQUID-GLASS-REVIEW.md) e [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)): quatro leituras SDF para o gradiente e uma leitura de cor no refinamento B, sem amostragem espectral arco-íris e sem placa/superelipse. Somente o símbolo possui alpha (`alpha: true`, `premultipliedAlpha: true`), sem misturar cor com o fundo Obsidian. O efeito óptico é artístico, sem pretensão de simulação física rigorosa.

## Lifecycle e gerenciamento de recursos

- `IntersectionObserver` pausa a renderização fora da viewport.
- `visibilitychange` pausa quando a aba/página está oculta.
- `ResizeObserver` dimensiona o canvas com limite interno de `640 px` (mobile) / `960 px` (desktop) e DPR máximo de `1,25` (mobile) / `1,5` (desktop).
- `requestAnimationFrame` só é agendado quando há alteração efetiva ou playback finito ativo. Não há atualização de estado React por frame.
- `preserveDrawingBuffer` mantém o último quadro visível durante pausas; `resize` só realoca/limpa o buffer se as dimensões efetivas mudarem. O custo adicional de memória de framebuffer em GPUs móveis reais permanece como item obrigatório de validação.
- **Context loss / restore**: Em `webglcontextlost`, o canvas é ocultado e o ativo PNG oficial assume imediatamente sem descartar handles já invalidados; em `webglcontextrestored`, programa, buffers e texturas são recriados a partir do cache CPU. Falha na restauração mantém o fallback estático.
- **Cleanup completo**: Desmontagem encerra timers, RAF, observers, subscriptions, listeners, `fetch` abortável e Worker, além de excluir explicitamente texturas, shaders, buffers, VAO e programa GL.

## Acessibilidade e degradação graciosa

- **`prefers-reduced-motion`**: Prevalece sobre `time` ou `progress` externos — nenhum contexto WebGL é inicializado e os planos SVG permanecem no estado final estável (`p = 1`). A preferência do sistema é monitorada reativamente em tempo real.
- **Ausência de WebGL2 / erro de asset / falha de shader / sem JS**: Fallback estático oficial preservado com conteúdo textual, links e CTAs intactos.
- **Redução de transparência**: Header recorre a superfície opaca legível.
- **Semântica**: Canvas e grafismos decorativos recebem `aria-hidden="true"` e `pointer-events: none`, sem interceptar teclado, foco ou rolagem.

## Budgets de performance (normativos)

| Dimensão | Limite (Budget) | Observação |
|---|---|---|
| JS inicial comprimido | `≤ 200 KiB` | Chunks GPU devem carregar de forma assíncrona/lazy |
| CSS comprimido | `≤ 30 KiB` | Tokens compartilhados sem duplicação |
| Fontes | `≤ 80 KiB` | Exige remover Geist herdada ao promover Inter na fundação |
| Imagens da 1ª dobra (mobile) | `≤ 200 KiB` | Ativos oficiais otimizados sem perda de fidelidade |
| Transferência inicial total | `≤ 600 KiB` (mobile) · `≤ 800 KiB` (desktop) | Primeira carga fria |
| Movimento / CPU | Zero loop decorativo infinito · Zero long task `> 50 ms` atribuível ao motion | WebGL nunca obrigatório |
| Core Web Vitals (campo, p75) | `LCP ≤ 2,5 s` · `INP ≤ 200 ms` · `CLS ≤ 0,1` | Metas permanentes |

Os limites **não devem ser ampliados** para acomodar efeitos visuais. Qualquer estouro (como o orçamento atual de fontes herdado do layout base) deve ser registrado como pendência técnica para correção na etapa de fundação.

## Metodologia de medição e rastreabilidade

- Separar coletas de build de produção (`next build` + `next start`) de execuções de desenvolvimento.
- Distinguir claramente observações sintéticas locais de métricas reais de campo (CrUX / RUM): *blocking time* observado em PerformanceObserver não equivale a TBT do Lighthouse; submissão CPU de comandos GL não mede tempo de execução na GPU; `usedJSHeapSize` não inclui VRAM/framebuffer nativo.
- Os artefatos brutos de captura (`.jpg`, `.gif`, `.mp4` e `.json` de evidências) permanecem arquivados na worktree experimental (`/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo/docs/mineral-glass/`), enquanto os relatórios analíticos consolidados estão em [REPORT.md](REPORT.md) e [FINAL-REPORT.md](FINAL-REPORT.md).

## Licenciamento de referência

- Referência estudada: `https://github.com/zanwei/glass-icon-reveal/tree/ac9e6fac240686ebd84861634bc4f8ec30556a3c` — Copyright (c) 2026 Zanwei Guo, licença MIT preservada integralmente em [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
- Os arquivos React mencionados originalmente no briefing (`liquid-glass-logo-reveal.tsx`) estavam indisponíveis conforme confirmação humana; a revisão técnica ([LIQUID-GLASS-REVIEW.md](LIQUID-GLASS-REVIEW.md)) avalia estritamente a referência vanilla auditada.

## Abertura Systema Genesis (`FLX-HOME-00`, Canvas 2D → SVG)

- **Execução finita e cleanup**: `SystemaGenesis` utiliza exclusivamente Canvas 2D (`createGenesisParticleEngine`), sem `setState` por frame, sem `getBoundingClientRect` ou `getImageData` no loop de animação e sem manter `<canvas>` ou `requestAnimationFrame` ativos após `complete`.
- **Gate de prontidão sem disputa de CPU**: a pré-decodificação das imagens da página (`createSystemReadinessMonitor`) inicia apenas após a convergência inicial na fase `message` (`"Tudo começa com uma ideia."`), preservando fluidez máxima nos primeiros `2,4 s`.
- **Handoff e `prefers-reduced-motion`**: a transição final aplica conservação exata de alpha sobre os 5 planos separados de `<MineralScene>` (`progress = 0`), preservando a montagem reversível por scroll nativo. Com `prefers-reduced-motion: reduce`, o motor de partículas não é inicializado e a página exibe imediatamente o fallback estático. Detalhes em [handoffs/gemini-systema-genesis.md](handoffs/gemini-systema-genesis.md).


## Verificação Lote 04 — 04/12/2026

Readiness de Genesis agora considera imagens da viewport inicial e mantém lazy nas demais; remove listeners/timer/frame ao cancelar, sem alterar `GENESIS_TIMING`, paleta ou geometria. Footer consulta a redução compartilhada antes do import/montagem WebGL, preservando SVG. Medições reais e diagnóstico distinguem LCP nativo de disponibilidade sem o overlay (aproximadamente 8,7–9,5 s em entrada/reload mobile no cenário descrito). Long tasks e loops visíveis remanescentes impedem aceite do budget; nenhum limite foi aumentado. Proposta de duração/loops depende de decisão artística específica e não foi aplicada. Perfil, condições e matriz em [seo-release-readiness](handoffs/seo-release-readiness.md).
