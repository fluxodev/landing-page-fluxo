# Revisão Técnica — Referência Liquid Glass

> **Classificação documental**: Auditoria técnica de código de terceiros utilizada como insumo para o experimento *Mineral Glass*. Implementação derivada encontra-se restrita à worktree experimental do Codex e **não foi promovida à homepage oficial**.

## Escopo e procedência

Os dois arquivos React mencionados originalmente no briefing (`liquid-glass-logo-reveal.tsx` e respectivas instruções) estavam indisponíveis, conforme confirmação humana. Foi lida integralmente a referência pública vanilla (`index.html` e `README.md`) fixada no commit `ac9e6fac240686ebd84861634bc4f8ec30556a3c` do repositório `zanwei/glass-icon-reveal` (`https://github.com/zanwei/glass-icon-reveal/tree/ac9e6fac240686ebd84861634bc4f8ec30556a3c`). Não se presume equivalência entre o componente React ausente e a versão vanilla auditada.

## Matriz de avaliação e adaptação

| Aspecto | Comportamento na referência vanilla verificada | Risco identificado / Adaptação definida para a FLUXO |
|---|---|---|
| **Arquitetura** | Aplicação single-file; DOM, controles, renderer e timeline acoplados | Separar componente React, lifecycle, preparação de textura/Worker e shaders |
| **GLSL** | GLSL ES 3.00, fragment shader extenso, uniformes e triângulo fullscreen | Manter como ilha decorativa opcional; falhas de compilação/link acionam fallback estático |
| **WebGL2** | Obrigatório na referência; contexto sem antialias | Detectar indisponibilidade sem erro fatal; carregar de forma lazy após conteúdo crítico |
| **SDF** | EDT exata síncrona; dois `Float64Array` de `1024²`, saída `Float32` | Bloqueio severo da main thread; reduzir para `256` (mobile) / `384` (desktop) em Web Worker |
| **Textura** | Recorte automático por pixels e chroma-key para fontes opacas | **Remover keying e recorte**: preservar integralmente dimensões, cores e alpha dos PNGs oficiais |
| **Cores** | Textura mipmapped premultiplicada; `originalColors` alterna textura e cor sólida | Fixar `originalColors=true`; proibir recoloração arbitrária da marca |
| **Dispersão e placa** | 20 amostras espectrais, foco de cantos, superelipse/placa e chroma lift | No refinamento B ([REPORT.md](REPORT.md)), remover placa/superelipse e amostras espectrais; manter refração contida apenas no alpha do símbolo |
| **Timeline** | `frameAt(t)`, springs analíticas determinísticas | Desacoplar progresso normalizado (`0–1` via scroll) e `time` finito em segundos |
| **Integração React** | Estado mutável global e `window.glassReveal.seek` | Consumir `MotionValue` sem re-render React por frame; `prefers-reduced-motion` prevalece |
| **Velocidade / escala** | Controles livres no inspetor | API enxuta com limites numéricos estritos e convergência para estado seguro |
| **Loop** | `requestAnimationFrame` contínuo mesmo sem mutação; loop ativo por padrão | `loop=false` por padrão; RAF estritamente sob demanda |
| **IntersectionObserver** | Ausente | Pausar imediatamente quando fora da viewport |
| **ResizeObserver** | Ausente; leitura de layout a cada frame | Observar container e limitar resolução interna (`640 px` mobile / `960 px` desktop) |
| **Visibilidade da aba** | Sem listener de `document.hidden` | Pausar em `visibilitychange` |
| **Cache** | `reachCache` e objetos de snapshot retidos sem teto explícito | Limitar cache CPU a no máximo 2 entradas concluídas; não reter handles GPU globais |
| **Descarte (dispose)** | Força apenas `WEBGL_lose_context` | Excluir explicitamente texturas, shaders, buffers, VAO e programa GL, além de encerrar Worker e listeners |
| **Context loss** | Sem recuperação em `webglcontextlost` / `webglcontextrestored` | Exibir fallback oficial imediato e reconstruir recursos GL a partir do cache CPU quando restaurado |
| **Reduced motion** | Lido apenas na carga inicial; controles podiam reativar animação | Monitoramento reativo; bloqueia inicialização WebGL e estabiliza geometria no estado final |
| **Falha de imagem** | Exibe erro textual sem garantia de assinatura alternativa | Manter `<img>` / `next/image` oficial independente de `fetch` e shader |
| **SSR / Next.js** | Acesso direto a `window` e `document` no escopo de módulo | Isolar APIs de navegador em hooks client e import dinâmico |
| **Mobile** | DPR até `2`, textura `1024` e 20 samples por pixel | Limitar DPR a `1,25` e dimensão máxima a `640 px`; exigir validação em aparelhos reais |
| **Licença** | MIT — Copyright (c) 2026 Zanwei Guo | Aviso de copyright e permissão preservados integralmente em [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md); marcas de terceiros removidas |
| **Utilitários UI** | Sem dependência de `shadcn` ou helper `cn` | Zero instalação de pacotes extras |

## Limites de aceite para futura promoção

A ilha WebGL2 só deve acompanhar a promoção para a homepage oficial se respeitar simultaneamente os budgets de performance ([MOTION-GUIDELINES.md](MOTION-GUIDELINES.md)), o ciclo de vida sem vazamentos e a validação em Safari, Firefox e dispositivos móveis físicos. Caso o custo supere o benefício em determinado ambiente, a composição SVG/CSS/Motion sustenta integralmente a narrativa visual sem WebGL.
