# Third-Party Notices

Este documento registra atribuições e licenças de referências externas estudadas ou adaptadas no âmbito do projeto **FLUXO 2.0**.

---

## Glass Icon Reveal — Zanwei Guo

- **Fonte**: `https://github.com/zanwei/glass-icon-reveal/tree/ac9e6fac240686ebd84861634bc4f8ec30556a3c`
- **Escopo de uso**: Estudo e adaptação de conceitos de GLSL, algoritmo de transformada de distância euclidiana (EDT/SDF) e curvas analíticas de spring na implementação experimental localizada na worktree de consulta do Codex (`components/prototype/glass/` e `public/prototype/sdf-worker.js`). Marcas de exemplo, interface de upload, armazenamento local, dispersão espectral intensa e loop perpétuo foram removidos.

### MIT License

Copyright (c) 2026 Zanwei Guo

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


---

## Tool Wheel — Louis Studios (FLX-HOME-02B)

- Referência e licença MIT verificada em 29/11/2026: [Tool Wheel no 21st.dev](https://21st.dev/@louisstudios/components/tool-wheel).
- Código original do componente React e da demonstração fornecido pelo responsável nesta sessão. Não foram seguidas as instruções genéricas anexas para instalar shadcn: o projeto já tem React, TypeScript e seus próprios componentes/tokens.
- Aviso original preservado: **Tool Wheel by Louis Studios. 220 more hand-made React components at https://studios.lou15.com/?ref=21st-code**.
- Adaptação efetiva em `components/motion/tool-wheel-geometry.ts`, `orbit-controller.ts`, `tool-wheel-painter.ts`, `components/ui/OrbitHub.tsx` e `MineralOrbit.tsx`. Mantidos interpolação linear orbital, easeInOutQuad da escala, pull, proporções de discos/halos/hub, máscaras dos sete tracks, hash dos caracteres e cometa de doze segmentos.
- Alterações: quatro representantes únicos a 90°, extensão vertical para mostrar a circunferência inteira sem sobrepor o cabeçalho, paleta FLUXO/Inter, imagens HTML oficiais no lugar dos paths de demonstração, disclosures semânticos, controles e suspensão efetiva do RAF ao pausar/ocultar/sair da viewport. Nenhum ícone ou logotipo de demonstração do autor foi promovido.
- O arquivo fornecido contém atribuição ao autor, sem ano de copyright explícito. Mantida a identificação do autor sem inventar um ano. A licença listada pelo distribuidor é MIT; este aviso inclui seu texto integral.

### MIT License

Copyright (c) Louis Studios

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


## GlowCard / Spotlight Card — Hossain Jahed / EaseMize (FLX-HOME-02C)

- Código e demo fornecidos pelo responsável nos anexos da tarefa. Referência pública identificada: [Spotlight Card de Hossain Jahed](https://21st.dev/@jahed/components/spotlight-card), consultada em 29/11/2026.
- Arquivos derivados: `components/ui/SpotlightCard.tsx` e `styles/spotlight-card.css`. Preservados os conceitos ópticos do gradiente radial, duas camadas de borda mascarada e halo difuso. Adaptação usa coordenadas locais, eventos React locais, CSS compartilhado e identidade Mineral Flow.
- Removidos listener global por instância, CSS injetado, background fixed, hue variável por viewport, proporção/tamanhos fixos e bloqueio de scroll touch.
- A página pública consultada identifica autor/componente, mas não expôs um texto de licença verificável; o código fornecido também não inclui aviso de licença. **Não atribuir MIT por inferência.** Manter esta atribuição e confirmar a licença exata do artefato antes de publicação. A implementação permanece local e a seção editorialmente pendente permanece fora da produção.


## FLX-HOME-03 — SkewCards / Gradient Card Showcase

- Autor creditado: **Le Thanh (@minhxthanh)**.
- Referência: https://21st.dev/@minhxthanh/components/gradient-card-showcase
- Fonte efetiva: componente React completo fornecido pelo responsável no chat em 29/11/2026 (sem cabeçalho de licença).
- Adaptado em `SkewGlassCard.tsx`/`skew-glass-card.css`; composição/demo e paleta de exemplo descartadas. Preservados planos a 15°, camada difusa, superfície frontal, expansão/deslocamento e blocos de vidro. Ativação por scroll solicitada posteriormente; blob infinito convertido em ciclo finito.
- A página pública e o material fornecido não informam a licença específica. O registry público exigiu autenticação (403); não se contornou o bloqueio. Consulta aos [termos da plataforma](https://21st.dev/terms) não estabelece uma licença MIT para este componente. **Licença específica não confirmada**; preservar atribuição e obter confirmação antes de publicação. Uso atual restrito ao preview editorial local. Nenhuma mídia de demonstração foi incorporada.


## FLX-HOME-04 — Macbook Pro / Ali Imam

- Autor: Ali Imam (`designali-in`, designali.in).
- Código SVG fornecido pelo responsável no chat. [Página original no 21st.dev](https://docs.21st.dev/@designali-in/components/macbook-pro), consultada em 29/11/2026, declara **MIT License**.
- Adaptação efetiva em `components/ui/macbook-pro.tsx`: paths originais preservados, viewBox fixo, clipPath único, tela HTML, separação tampa/base e dobradiça por CSS. Sem imagem Neon Gradients ou Apple logo. iPhone e navegador são representação HTML/CSS local.
- As cores dos controles macOS e o reforço preto da moldura são exceções de representação do dispositivo solicitadas explicitamente pelo responsável, não novas cores da identidade FLUXO.

MIT License

Copyright (c) Ali Imam

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


---

## FLX-HOME-06 — Warp Carousel — Louis Studios

- Autor creditado no código fornecido pelo responsável: **Louis Studios** (`https://studios.lou15.com/?ref=21st-code`, `https://21st.dev/@louisstudios/components/warp-carousel`).
- Adaptação efetiva em `components/home/TestimonialWarpStage.tsx`, `components/home/testimonial-card-painter.ts` e `components/home/testimonial-carousel-state.ts`: preservados o shader WebGL2 de lente grande-angular nas bordas laterais (`lensH`, `lensS`, dispersão cromática em 3 canais e `glowAt`), o fallback Canvas 2D em faixas afins, a interpolação B-spline de malha e a curva Hermite `spin` + drag com mola.
- Alterações para a identidade FLUXO: geometria horizontal editorial (`412 × 240`), malhas B-spline na paleta oficial *Mineral Flow*, suporte a canal alpha pré-multiplicado para o recorte negativo ("mordida") do símbolo oficial *Systema* (`01-Simbolo-colorido.png`) no canto superior direito, retrato `1000 × 1500` aplicado diretamente na base do card sem sub-container, rotação automática a cada `15s` sem loop de `requestAnimationFrame` durante o repouso e suspensão automática fora da viewport/aba oculta/`prefers-reduced-motion`.
- O código fornecido pelo responsável não inclui bloco textual explícito de licença; manter atribuição ao autor e confirmar a licença específica do componente antes da publicação em produção.
