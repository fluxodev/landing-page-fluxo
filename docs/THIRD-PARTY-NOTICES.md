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
- A página pública consultada identifica autor/componente, mas não expôs um texto de licença verificável; o código fornecido também não inclui aviso de licença. **Não atribuir MIT por inferência.** Manter esta atribuição e confirmar a licença exata do artefato antes de publicação. O componente é consumido pela implementação comercial aprovada localmente (Home/Serviços/Cases conforme composição). A aprovação editorial não resolve a licença; publicação permanece bloqueada por essa confirmação.


## FLX-HOME-03 — SkewCards / Gradient Card Showcase

- Autor creditado: **Le Thanh (@minhxthanh)**.
- Referência: https://21st.dev/@minhxthanh/components/gradient-card-showcase
- Fonte efetiva: componente React completo fornecido pelo responsável no chat em 29/11/2026 (sem cabeçalho de licença).
- Adaptado em `SkewGlassCard.tsx`/`skew-glass-card.css`; composição/demo e paleta de exemplo descartadas. Preservados planos a 15°, camada difusa, superfície frontal, expansão/deslocamento e blocos de vidro. Ativação por scroll solicitada posteriormente; blob infinito convertido em ciclo finito.
- A página pública e o material fornecido não informam a licença específica. O registry público exigiu autenticação (403); não se contornou o bloqueio. Consulta aos [termos da plataforma](https://21st.dev/terms) não estabelece uma licença MIT para este componente. **Licença específica não confirmada**; preservar atribuição e obter confirmação antes de publicação. Componente presente na implementação comercial aprovada localmente; publicação bloqueada por licença específica não confirmada. Nenhuma mídia de demonstração foi incorporada.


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
- A página oficial do distribuidor [Warp Carousel](https://docs.21st.dev/@louisstudios/components/warp-carousel), consultada em 04/12/2026, declara MIT License. Preservar atribuição Louis Studios e o texto MIT integral desta documentação. O código de depoimentos permanece sem conteúdo público aprovado; licença permissiva não autoriza depoimentos ou retratos.


---

## FLX-HOME-10 — GlassFold / GradFlow — Meer Bahadin

- **Autor**: Meer Bahadin (`meerbahadin`)
- **Referências oficiais**: `https://gradflow.meerbahadin.dev` e `https://github.com/meerbahadin/gradflow` (distribuído também via `21st.dev`).
- **Licença confirmada**: **MIT License** (verificada no repositório oficial `meerbahadin/gradflow`).
- **Adaptação efetiva em `components/ui/glass-fold.tsx` e `components/motion/glass-fold-config.ts`**:
  - Preservados integralmente o vertex shader e o fragment shader de 6 planos de vidro dobrados com composição screen blend (`body`, `fresnel`, `rim`, `inner`, `bloom` e `grain`), bem como a interface pública (`color1`, `color2`, `color3`, `speed`, `scale`, `noise`, `className`).
  - Melhorias técnicas incorporadas para a arquitetura FLUXO *Mineral Glass*: paleta institucional *Mineral Flow* (`Deep Mineral`, `Obsidian`, `Flow Mint`), suporte a tokens CSS (`var(--fluxo-*)`), inicialização tardia próxima à viewport (`IntersectionObserver`), suspensão de `requestAnimationFrame` fora da viewport / aba oculta / `prefers-reduced-motion` / pausa acessível sem saltos de tempo, `ResizeObserver` com DPR e limite adaptativo de pixels por faixa de dispositivo, cache de uniforms estáticos, verificação explícita de shaders/programa/buffers sem non-null assertions, recuperação de `webglcontextlost`/`webglcontextrestored` e descarte completo dos recursos WebGL.

### MIT License

Copyright (c) meerbahadin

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

## FLX-HOME-09 — Contact With Globe / GlobeWireframe — ScrollX UI (Ahdeetai)

- **Autor creditado**: **Ahdeetai / Aditya Kishore** — [ScrollX UI](https://scrollxui.dev) (`ContactWithGlobe` / `GlobeWireframe`, distribuído via 21st.dev e repositório open-source ScrollX UI sob **MIT License**).
- **Adaptação efetiva**: `components/ui/GlobeWireframe.tsx`, `components/motion/globe-projection.ts`, `components/sections/ContactSection.tsx`, `components/contact/ContactChannels.tsx`, `components/contact/ContactForm.tsx`, `styles/globe-wireframe.css` e `styles/contact-section.css`.
- **Alterações realizadas**: substituídas dependências externas (`d3`, `topojson-client`, `@radix-ui/react-separator`, `@radix-ui/react-slot`, `class-variance-authority`) e fetch de CDN externo por decodificador TopoJSON e projeção ortográfica esférica 3D próprios sem `setState` por frame e sem recriação de nós SVG; dados geográficos hospedados localmente em `public/data/geography/countries-110m.json`; cores genéricas `rose`/`zinc`, canais fictícios e formulário estático substituídos pela paleta institucional *Mineral Flow*, `SpotlightCard` (`variant="form"`), `GlassPill`, `Button` e integração real com `POST /api/contact` (Resend).

### MIT License (ScrollX UI)

Copyright (c) Aditya Kishore (Ahdeetai) / ScrollX UI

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

## Dados Geográficos (`public/data/geography/countries-110m.json`) — Natural Earth & world-atlas

- **Base cartográfica**: [Natural Earth](https://www.naturalearthdata.com/) (`1:110m Cultural Vectors — Admin 0 Countries`) — **Domínio Público (*Public Domain*)**.
- **Empacotamento TopoJSON**: `world-atlas@2` (`https://github.com/topojson/world-atlas`, `countries-110m.json`, `SHA-256: 2516c915867c7baf18ddec727aec46c315541a07cfb3d79a6559b05d5e94eee8`) — **ISC License**.

### ISC License (`world-atlas`)

Copyright 2013-2019 Michael Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.


---

## FLX-HOME-00 — ParticleTitle — saki (21st.dev)

- **Autor creditado**: **saki** (distribuído via [21st.dev](https://21st.dev) — componente `ParticleTitle`).
- **Licença identificada**: **MIT License** (verificada no registro público do componente `particle-title` no 21st.dev).
- **Arquivos derivados e adaptados**: `components/ui/particle-title.tsx`, `components/motion/particle-engine.ts` e `components/motion/genesis-config.ts`.
- **Elementos preservados da referência**: gerador pseudoaleatório determinístico (`createRng`), funções de interpolação e curvatura (`smooth`, `ease`, `bowAt`), modos de dispersão (`smoke`, `vortex`, `sand`, `burst`, `sweep`, `absorb`), amostragem atmosférica ponderada (`glowAt`, `sampleFieldPoint`) e consolidação progressiva de células rasterizadas de texto (`drawImage` por célula).
- **Alterações realizadas para a arquitetura FLUXO (*Systema Genesis*)**: substituição integral das paletas originais pela paleta institucional *Mineral Flow* e tipografia `Inter` local; recorte restrito de `getImageData` à caixa delimitadora do texto (eliminando leitura da viewport inteira); quebra balanceada responsiva em múltiplas linhas para mobile; conversão do loop perpétuo (`5200 ms / 4200 ms / 1400 ms`) em máquina de estados finita (`~2,12 s`, teto de segurança `< 2,5 s`) sem tela vazia intermediária; e extensão híbrida para transformar a mesma população de partículas em microfragmentos orientados das 5 faces oficiais *Systema* com handoff conservador de alpha para `<MineralScene>`.

### MIT License

Copyright (c) saki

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


## Revisão de release — Lote 04 — 04/12/2026

Inventário consolidado por pacote e arquivo: [npm-licenses.json](evidence/seo-release-readiness/npm-licenses.json), [textos de licença encontrados](evidence/seo-release-readiness/npm-notices.txt) e [ativos, origem e direitos](evidence/seo-release-readiness/assets.json). São 492 entradas do lockfile, com versão, caminho, licença declarada, escopo dev/direto, repositório quando disponível, hashes dos textos encontrados e obrigações. Pacotes opcionais não instalados podem não ter texto local: a licença declarada não substitui o exame da distribuição real.

- Dependências diretas: clsx, Framer Motion, Next, next-intl, React, React DOM, Resend, ESLint/config, Tailwind/PostCSS e tipos sob MIT; lucide-react sob ISC; TypeScript sob Apache-2.0. Preservar notices na distribuição. Não houve alteração de dependências.
- Transientes incluem LGPL (binários/libvips), MPL e CC-BY: uso comercial não equivale a ausência de obrigações. Conferir fontes correspondentes/relinking, arquivos cobertos, NOTICE e atribuição no pacote efetivamente distribuído. O inventário identifica essas entradas para revisão específica; não há declaração de conformidade global.
- [Tool Wheel](https://docs.21st.dev/@louisstudios/components/tool-wheel) e Warp Carousel: MIT declarada pelo distribuidor, reconfirmada em 04/12/2026. [ScrollX UI](https://github.com/Adityakishore0/SCROLLX-UI) e [GradFlow](https://github.com/meerbahadin/gradflow): MIT no repositório oficial; notices existentes preservados.
- Macbook Pro: evidência histórica do distribuidor e aviso MIT já registrados; sem nova versão/copiação. ParticleTitle: registro histórico MIT preservado, mas URL pública específica não foi recuperada nesta rodada; arquivar a evidência original antes do release, sem fingir reconfirmação atual.
- Spotlight e SkewCards: **BLOCKED** por licença específica não verificada; páginas públicas e termos genéricos não bastam. Não foram obtidos códigos autenticados nem contornado bloqueio.
- Inter: OFL local; ícones Lucide: ISC; WhatsApp/Instagram SVGs locais representam marcas de terceiros, sem presumir autorização de marca a partir da licença do desenho. Conferir diretrizes dos respectivos titulares.
- Kit FLUXO, logos de empresas, capturas de produtos, fotografias CTA e retratos: ver inventário individual. Aprovação de conteúdo e métricas não é recibo de cessão/licença de imagem. Nenhum ativo foi removido, recriado ou substituído. Nenhuma imagem nova foi gerada no lote.
- Geografia: world-atlas/Natural Earth com avisos locais. Elementos Systema, shaders e ilustrações locais derivados têm referências nos blocos acima; as cores de interfaces Alfa/UNE permanecem exceções artísticas documentadas, sem nova cor institucional.

A revisão técnica não concede direitos ausentes. Plano de regularização e impedimentos em [seo-release-readiness](handoffs/seo-release-readiness.md).
