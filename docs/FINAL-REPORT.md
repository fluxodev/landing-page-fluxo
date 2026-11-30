# FLUXO 2.0 — Mineral Glass: Relatório Histórico da Primeira Prototipagem (A/B)

> **Classificação documental**: Registro histórico e analítico da **primeira rodada experimental** do estudo *Mineral Glass* (comparação entre as propostas *A — Cinematic Centered* e *B — Architectural Editorial*), realizada em `28/11/2026` na worktree isolada do Codex (`/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo`, base `master` `b9b25c1`).
> **Evolução posterior**: A direção **B — Architectural Editorial** foi aprovada artisticamente e recebeu refinamento específico documentado em [REPORT.md](REPORT.md). **Nenhuma versão do protótipo foi promovida à homepage oficial até o momento.** Capturas `.jpg`, vídeos `.mp4`/`.gif` e JSONs de evidência permanecem arquivados na worktree experimental.

## 1. Avaliação crítica da referência Liquid Glass

Os arquivos `liquid-glass-logo-reveal.tsx` e instruções React citados inicialmente estavam indisponíveis, conforme confirmação do usuário. Foi revisado integralmente o código vanilla, README e licença da [referência pública fixada no commit `ac9e6fac`](https://github.com/zanwei/glass-icon-reveal/tree/ac9e6fac240686ebd84861634bc4f8ec30556a3c), sem presumir equivalência com o componente ausente.

A referência original concentra controles, timeline, textura e WebGL2 em um único arquivo HTML/JS, com qualidade óptica baseada em GLSL ES 3.00, SDF exato e amostragem espectral, mas apresentava riscos incompatíveis com produção React/Next.js: SDF `1024²` síncrono na thread principal, 20 amostras espectrais por fragmento, `requestAnimationFrame` perpétuo, caches sem teto, recorte/chroma-key capaz de descaracterizar ativos oficiais, ausência de `IntersectionObserver`/`ResizeObserver`/`visibilitychange` e descarte apenas via perda forçada de contexto. A análise detalhada está em [LIQUID-GLASS-REVIEW.md](LIQUID-GLASS-REVIEW.md) e a licença MIT preservada em [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## 2. Adaptações de engenharia implementadas no protótipo

- **Isolamento em ilha Client**: `FluxoGlassReveal` foi construído como ilha decorativa opcional (`originalColors=true`, `loop=false`), preservando a assinatura institucional em PNG oficial fora do canvas.
- **Processamento assíncrono**: Cálculo EDT/SDF movido para Web Worker com resolução `256` (mobile) e `384` (desktop), suporte a timeout, abort e transferência *zero-copy* de `ArrayBuffer`, além de cache CPU limitado a duas entradas sem compartilhar handles GPU.
- **Lifecycle rigoroso**: Import dinâmico após interseção na viewport, pausa por `IntersectionObserver` e `visibilitychange`, `ResizeObserver` com teto de resolução/DPR, RAF sob demanda, bloqueio total de GPU sob `prefers-reduced-motion` e limpeza explícita de recursos WebGL2.
- **Correções de validação**: Tratamento seguro de `webglcontextlost` (sem deletar handles invalidados) e ativação de `preserveDrawingBuffer` para reter o último quadro em pausas sob demanda. *(Nota: na rodada posterior documentada em [REPORT.md](REPORT.md), a placa/superelipse e a dispersão espectral foram totalmente removidas do shader para respeitar a integridade do símbolo transparente).*

## 3. Comparação histórica das propostas visuais (A vs B)

| Critério | A — Cinematic Centered (proposta estudada) | B — Architectural Editorial (direção aprovada) |
|---|---|---|
| **Hierarquia** | Mensagem centralizada, grande impacto inicial | Mensagem à esquerda, composição assimétrica |
| **Grafismo** | Escultura abaixo do CTA, horizonte amplo | Planos à direita, identidade arquitetônica |
| **Atmosfera** | Mais imersiva e teatral | Mais editorial, conectada à lógica *Systema* |
| **Clareza comercial** | Boa, porém grafismo próximo da descrição | Melhor separação perceptiva entre oferta e escultura |
| **Mobile (`390×844`)** | Centraliza oferta antes da escultura | Alinha oferta à esquerda e preserva destaque do CTA |

## 4. Auditoria de bytes, budgets e métricas observadas na 1ª rodada

Coleta realizada via HTTP sobre build local de produção (`Accept-Encoding: gzip`), incluindo chunks lazy WebGL:

| Métrica | Obtido (1ª rodada) | Budget normativo | Situação |
|---|---:|---:|---|
| JavaScript observado (incluindo lazy) | `187,3 KiB` | `≤ 200 KiB` inicial | Dentro numericamente |
| CSS observado | `10,0 KiB` | `≤ 30 KiB` | Dentro |
| Fontes (`Inter` `60,6 KiB` + 2 `Geist` herdados `52,4 KiB`) | `110,4 KiB` | `≤ 80 KiB` | **Fora do budget (pendente para fundação)** |
| HTML comprimido (rota A) | `8,4 KiB` | Integra o total | Registrado |
| Imagens observadas na coleta inicial | `162,6 KiB` | `≤ 200 KiB` (1ª dobra mobile) | Pendente coleta fria mobile dedicada |

### Amostras locais de tempo (Chromium local, sem throttle, amostra única sem valor estatístico p75)

| Amostra | Inicialização GL | SDF no Worker | FCP | LCP | CLS acumulado |
|---|---:|---:|---:|---:|---:|
| 1ª navegação A (`1280×720`) | `344,6 ms` | `159,7 ms` | `476 ms` | `476 ms` | `0,00739` |
| B (`390×844`, cache aquecido) | `80,8 ms` | `23,7 ms` | `272 ms` | `272 ms` | `0` |
| A (`1440×900`, cache aquecido) | `170,6 ms` | `75,2 ms` | `416 ms` | Indisponível (`0` = não observado) | `0,00112` |

- Na primeira coleta fria foram observadas 3 *long tasks* (máx. `104 ms`), sem atribuição isolada ao motion; em amostras aquecidas posteriores, zero *long tasks* na janela observada.
- Submissão CPU durante playback (144 quadros): média `0,216 ms`, máx. `0,7 ms` (não mede tempo de GPU nem substitui aferição em hardware móvel físico).

## 5. Cenários de acessibilidade e degradação verificados

| Cenário testado | Resultado verificado |
|---|---|
| GPU desativada no laboratório | Símbolo PNG oficial visível; H1 e CTA acessíveis (`renderer: static`) |
| `prefers-reduced-motion` forçado + modo temporal | Canvas desativado, planos estáveis no estado final (`renderer: reduced-motion`) |
| Falha real de `fetch` da textura | Fallback oficial mantido sem bloquear navegação ou CTA |
| `WEBGL_lose_context` + `restoreContext` reais | Transição `context-lost → ready` mantendo imagem oficial durante a perda |
| JavaScript bloqueado via CSP (`script-src 'none'`) | H1, links e imagem oficial renderizados via SSR |
| Scroll nativo ida e volta (`0 → 468 px → 0`) | Progresso `0 → 1 → 0` totalmente reversível |

## 6. Síntese de governança e preservação

Nenhum arquivo da homepage oficial foi sobrescrito pela prototipagem na worktree isolada. A evolução atual da direção aprovada B deve ser consultada em [DESIGN-DIRECTION.md](DESIGN-DIRECTION.md), [MOTION-GUIDELINES.md](MOTION-GUIDELINES.md) e [REPORT.md](REPORT.md).
