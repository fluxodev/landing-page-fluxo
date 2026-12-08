# FLUXO 2.0 — Inventário Técnico e Governança de Ativos de Marca (`BRAND-ASSETS.md`)

> **Classificação documental**: Inventário oficial e normativo (`FLX-004`).
> **Escopo desta fase**: Auditoria técnica e documental dos ativos presentes em `docs/FLUXO_Kit_Logos_PNG/`, `public/`, `app/favicon.ico` e na worktree experimental do Codex (`/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo`). **Nenhum ativo original foi movido, excluído, recolorido, vetorizado ou comprimido.** A organização física definitiva em `public/` será conduzida pelo agente OpenAI Codex durante a promoção da fundação visual.

---

## 1. Diretrizes normativas de reprodução (Manual da Marca v1.0)

Extraídas de [FLUXO_Manual_da_Marca_v1.pdf](FLUXO_Manual_da_Marca_v1.pdf) (págs. 03–09):

- **Integridade da assinatura**: A relação entre o símbolo **Systema** e a logotipia **FLUXO** em caixa alta é fixa. **Jamais redigitar "FLUXO" com a fonte Inter** (ou qualquer outra fonte) para substituir a logotipia gráfica.
- **Área de proteção**: `X = 25%` da altura total do símbolo em todos os lados da assinatura, livre de textos, bordas, ícones ou grafismos.
- **Redução mínima digital recomendada (largura)**:
  - Assinatura horizontal: `120 px` (`35 mm` impresso)
  - Assinatura vertical: `96 px` (`25 mm` impresso)
  - Logotipia isolada: `80 px` (`24 mm` impresso)
  - Símbolo colorido isolado: `32 px` (`10 mm` impresso)
  - Símbolo simplificado / favicon: `16 px*` (`8 mm*` impresso — sujeito a validação em tamanho real após consolidação do vetor mestre)
- **Restrições severas**:
  - Não usar ativos da identidade antiga junto à nova identidade (*Systema / Mineral Flow*).
  - **Não utilizar o ícone de aplicativo (`07-Icone-app.png`) como escultura principal do Hero.**
  - Não utilizar as versões em contorno (`06` e `12`) em tamanhos reduzidos.
  - Não aplicar sombras, brilhos, `hue-rotate`, `saturate`, rotações ou deformações sobre a assinatura institucional.

---

## 2. Kit Oficial da Nova Identidade (`docs/FLUXO_Kit_Logos_PNG/`)

Todos os 12 arquivos abaixo pertencem à **nova identidade oficial (Systema / Mineral Flow)**, estão no formato **PNG RGBA (8-bit/canal)** e derivam da prancha aprovada do Manual v1.0.

> **Limitação técnica transversal do kit atual**: Conforme registrado nas páginas 04 e 09 do Manual da Marca, estes arquivos são **referências rasterizadas de aplicação (PNG)** em resolução moderada (`222 px` a `786 px` de largura); **o arquivo vetorial mestre (`.svg` / `.ai` / `.pdf` vetorial das assinaturas) ainda precisa ser consolidado** antes do fechamento definitivo de produção e telas de altíssima densidade (2x/3x em grandes escalas).

| Nome | Caminho | Formato | Dimensões | Transparência (Alpha real) | Finalidade | Aplicação recomendada | Identidade | Possível duplicação | Limitações técnicas |
|---|---|---|---|---|---|---|---|---|---|
| `01-Simbolo-colorido.png` | `docs/FLUXO_Kit_Logos_PNG/01-Simbolo-colorido.png` | PNG (`74.904 B`) | `428 × 300 px` | **Sim** — RGBA real (`55,5%` pixels `alpha=0`, sem placa/fundo) | Símbolo principal *Systema* em gradiente *Mineral Flow* | Símbolo isolado (`≥ 32 px`), avatares sem moldura, fallback e textura da ilha óptica artística do Hero | **Nova** (*Systema*) | Cópia idêntica byte a byte (`sha256:aed85243907b`) na worktree do Codex em `public/prototype/brand/01-Simbolo-colorido.png` | Rasterizado (`428×300`); exige vetor mestre para ampliações acima de ~`400 px` CSS em telas Retina 2x |
| `02-Logo-horizontal-colorida.png` | `docs/FLUXO_Kit_Logos_PNG/02-Logo-horizontal-colorida.png` | PNG (`61.139 B`) | `786 × 233 px` | **Sim** — RGBA real (`80,6%` pixels `alpha=0`) | Assinatura horizontal positiva (símbolo colorido + logotipia Obsidian) | **Header claro**, seções editoriais em *Mineral White* (`#F1F5F2`) e documentos institucionais claros (`≥ 120 px`) | **Nova** (*Systema*) | Cópia idêntica byte a byte (`sha256:e903249a590f`) na worktree do Codex em `public/prototype/brand/02-Logo-horizontal-colorida.png` | Rasterizado (`786×233`); adequado para Header (`122–180 px` CSS mesmo em DPR 3x), limitado para banners gigantes sem SVG |
| `03-Logo-vertical-colorida.png` | `docs/FLUXO_Kit_Logos_PNG/03-Logo-vertical-colorida.png` | PNG (`59.941 B`) | `365 × 300 px` | **Sim** — RGBA real (`66,3%` pixels `alpha=0`) | Assinatura vertical positiva (símbolo colorido + logotipia escura centralizada) | Composições centralizadas sobre fundo claro, capas quadradas e peças sociais claras (`≥ 96 px`) | **Nova** (*Systema*) | Sem duplicata no repositório (`sha256:9f470e73cbc3`) | Rasterizado (`365×300`); não recomendado para barras de navegação horizontais compactas |
| `04-Simbolo-monocromatico-escuro.png` | `docs/FLUXO_Kit_Logos_PNG/04-Simbolo-monocromatico-escuro.png` | PNG (`17.047 B`) | `304 × 215 px` | **Sim** — RGBA real (`57,5%` pixels `alpha=0`, fendas transparentes entre planos) | Símbolo *Systema* sólido escuro | Aplicações de 1 cor sobre fundos claros, chancelas técnicas, base para favicon de alto contraste em tema claro | **Nova** (*Systema*) | Par cromático invertido de `05` (`sha256:43a07b5060f7`) | Rasterizado (`304×215`); perde os gradientes minerais, restrito a contextos monocromáticos ou microescala |
| `05-Simbolo-monocromatico-branco.png` | `docs/FLUXO_Kit_Logos_PNG/05-Simbolo-monocromatico-branco.png` | PNG (`15.732 B`) | `304 × 215 px` | **Sim** — RGBA real (`57,5%` pixels `alpha=0`, fendas transparentes entre planos) | Símbolo *Systema* sólido branco | Aplicações de 1 cor sobre fundos escuros, marcas d'água discretas, base para favicon simplificado `16×16 px` | **Nova** (*Systema*) | Par cromático invertido de `04` (`sha256:6db1a8d8ca55`) | Rasterizado (`304×215`); uso complementar quando a versão colorida não tiver suporte ou contraste |
| `06-Simbolo-contorno.png` | `docs/FLUXO_Kit_Logos_PNG/06-Simbolo-contorno.png` | PNG (`25.010 B`) | `300 × 217 px` | **Sim** — RGBA real (`87,3%` pixels `alpha=0`) | Grafismo linear escuro da estrutura *Systema* | Diagramas editoriais e grafismos técnicos amplos sobre fundos claros (`#F1F5F2`) | **Nova** (*Systema*) | Par cromático invertido de `12` (`sha256:c7fd32ed61f0`) | **Proibido em tamanhos reduzidos** (Manual pág. 04); resolução `300×217` limita uso em grande escala até existir SVG |
| `07-Icone-app.png` | `docs/FLUXO_Kit_Logos_PNG/07-Icone-app.png` | PNG (`41.486 B`) | `222 × 221 px` | **Parcial (apenas cantos externos)** — RGBA com `22,9%` transparente fora da superelipse; **interior opaco escuro** | Ícone de aplicativo / avatar com margem interna (~15%) | Avatares de redes sociais, `apple-touch-icon` (`180×180`) e base de referência para favicon `32×32` | **Nova** (*Systema*) | Sem duplicata (`sha256:596340c6b4f7`) | **Proibido como escultura principal do Hero**; dimensões `222×221` (não quadradas por `1 px` e abaixo de `512×512` exigido por manifestos PWA modernos) |
| `08-Logotipia-escura.png` | `docs/FLUXO_Kit_Logos_PNG/08-Logotipia-escura.png` | PNG (`18.254 B`) | `414 × 101 px` | **Sim** — RGBA real (`75,8%` pixels `alpha=0`) | Logotipia **FLUXO** isolada escura | Uso complementar sobre fundo claro **apenas quando o símbolo já estiver presente na peça/tela** (`≥ 80 px`) | **Nova** (*Systema*) | Par cromático invertido de `11` (`sha256:960885ad98d1`) | Rasterizado (`414×101`); não substitui a assinatura principal isoladamente |
| `09-Logo-horizontal-fundos-escuros.png` | `docs/FLUXO_Kit_Logos_PNG/09-Logo-horizontal-fundos-escuros.png` | PNG (`52.388 B`) | `786 × 233 px` | **Sim** — RGBA real (`80,6%` pixels `alpha=0`) | Assinatura horizontal negativa (símbolo colorido + logotipia clara) | **Header escuro**, **Footer escuro** e composições sobre Obsidian `#0B141B` (`≥ 120 px`) | **Nova** (*Systema*) | Cópia idêntica byte a byte (`sha256:0c9281b58e10`) na worktree do Codex em `public/prototype/brand/09-Logo-horizontal-fundos-escuros.png` | Rasterizado (`786×233`); excelente nitidez para Header/Footer, porém aguarda vetor mestre para peças de grande formato |
| `10-Logo-vertical-fundos-escuros.png` | `docs/FLUXO_Kit_Logos_PNG/10-Logo-vertical-fundos-escuros.png` | PNG (`53.504 B`) | `365 × 300 px` | **Sim** — RGBA real (`66,3%` pixels `alpha=0`) | Assinatura vertical negativa (símbolo colorido + logotipia clara centralizada) | Composições centralizadas sobre fundo escuro, fechamentos institucionais e cards Open Graph/sociais (`≥ 96 px`) | **Nova** (*Systema*) | Sem duplicata (`sha256:48b9344168b3`) | Rasterizado (`365×300`); exige área de respiro generosa (`X = 25%`) |
| `11-Logotipia-branca.png` | `docs/FLUXO_Kit_Logos_PNG/11-Logotipia-branca.png` | PNG (`10.841 B`) | `414 × 101 px` | **Sim** — RGBA real (`75,8%` pixels `alpha=0`) | Logotipia **FLUXO** isolada branca | Uso complementar em rodapé/fechamento escuro **somente quando o símbolo já estiver presente** (`≥ 80 px`) | **Nova** (*Systema*) | Par cromático invertido de `08` (`sha256:f96e78bb450b`) | Rasterizado (`414×101`); não usar como assinatura primária isolada |
| `12-Simbolo-contorno-branco.png` | `docs/FLUXO_Kit_Logos_PNG/12-Simbolo-contorno-branco.png` | PNG (`16.868 B`) | `300 × 217 px` | **Sim** — RGBA real (`87,3%` pixels `alpha=0`) | Grafismo linear branco da estrutura *Systema* | Grafismos técnicos e diagramas conceituais amplos sobre fundos escuros (`#0B141B` / `#174F58`) | **Nova** (*Systema*) | Par cromático invertido de `06` (`sha256:da0fd32ed...` / `da0fd7febb54`) | **Proibido em tamanhos reduzidos**; baixa resolução (`300×217`) recomenda recriação em SVG fiel quando autorizado |

---

## 3. Ativos atualmente em `public/` e `app/` (Repositório Principal)

A inspeção técnica e visual revelou que **todos os ativos de marca em `public/` e `app/favicon.ico` pertencem à identidade antiga (laço infinito azul/roxo `#38b6ff`), a templates do Next.js ou a bancos de imagem genéricos**, devendo ser substituídos na etapa de promoção visual reservada ao Codex.

| Nome | Caminho | Formato | Dimensões | Transparência | Finalidade atual no código | Aplicação recomendada | Identidade | Possível duplicação | Limitações técnicas e riscos |
|---|---|---|---|---|---|---|---|---|---|
| `Fluxo-logo-site.png` | `public/Fluxo-logo-site.png` | PNG (`7.063 B`) | `160 × 40 px` | Sim — RGBA (`52,0%` `alpha=0`) | Usado atualmente em `Header.tsx` e `Footer.tsx` | **Descontinuar** quando o Codex promover o novo Header/Footer | **Antiga** (infinito azul/roxo + tipografia antiga preta) | Mesma família visual de `og.png` e `favicon.ico` (`sha256:e0e80a08d154`) | Resolução muito baixa (`160×40`, borrado em telas Retina 2x), texto escuro sem contraste em fundos escuros e identidade revogada |
| `Fluxo-5.png` | `public/Fluxo-5.png` | PNG (`40.946 B`) | `500 × 300 px` | Sim — RGBA (`84,1%` `alpha=0`) | Símbolo antigo em contorno azul (`#38b6ff`), sem consumidor ativo | **Descontinuar** (não misturar com *Systema*) | **Antiga** (laço infinito linear azul) | Variante em linha do símbolo antigo (`sha256:05a01cebf50c`) | Identidade revogada (Manual pág. 02 e 09 proíbem representação literal do infinito e mistura com versão antiga) |
| `og.png` | `public/og.png` | PNG (`265.314 B`) | `1200 × 630 px` | Sim — RGBA (`29,0%` `alpha=0`) | Imagem Open Graph e Twitter Card em `app/layout.tsx` | **Substituir** por nova peça OG `1200×630` opaca na identidade *Mineral Flow* | **Antiga** (símbolo infinito azul/roxo gigante sem texto) | Mesma arte base de `app/favicon.ico` (`sha256:4dc078d58a0f`) | Identidade antiga; fundo transparente renderiza de forma imprevisível (branco ou preto) em WhatsApp, LinkedIn, Slack e X; `265 KiB` sem proposta comercial textual |
| `favicon.ico` | `app/favicon.ico` | ICO com PNG embutido (`34.258 B`) | `256 × 256 px` (`32 bpp`) | Sim — RGBA | Favicon automático do App Router Next.js | **Substituir** por favicon da identidade *Systema* | **Antiga** (laço infinito azul/roxo) | Mesma arte do símbolo de `og.png` e `Fluxo-logo-site.png` (`sha256:bcb98c7640a4`) | Identidade antiga; contém apenas 1 entrada (`256×256`), sem variante simplificada de alto contraste para `16×16 px` |
| `empresa.png` | `public/empresa.png` | PNG (`287.786 B`) | `520 × 380 px` | **Não** — RGB opaco | Usado no componente legado `HeroSection.tsx` (modo "Para Empresas") | **Não utilizar / Remover oportunamente** | Legado / Banco de imagens | Sem duplicata (`sha256:50e449533aa4`) | **Risco jurídico e de marca grave**: fotografia exibe prédios espelhados com o letreiro **"ORACLE"** visível na fachada; viola diretriz do Manual (pág. 08) de priorizar material próprio e produtos reais |
| `ideia.png` | `public/ideia.png` | PNG (`230.923 B`) | `520 × 380 px` | **Não** — RGB opaco | Usado no componente legado `HeroSection.tsx` (modo "Tem uma ideia?") | **Não utilizar** na nova identidade *Mineral Glass* | Legado / Banco de imagens | Sem duplicata (`sha256:302d6024e0d9`) | Foto genérica de escritório em PNG pesado (`231 KiB`), desalinhada da direção editorial *Mineral Glass* |
| `claudio.jpg` | `public/claudio.jpg` | JPEG (`207.071 B`) | `1438 × 1474 px` | **Não** — RGB opaco | Avatar de depoimento no componente legado `Testimonials.tsx` | **Reter apenas mediante validação humana e autorização formal de uso de imagem** | Ativo de depoimento (legado) | Sem duplicata (`sha256:62e1d80dc430`) | `207 KiB` e `1438×1474 px` para exibição em `48×48 px`; uso condicionado à autorização explícita do cliente |
| `letra-a.png` | `public/letra-a.png` | PNG (`16.640 B`) | `1000 × 1000 px` | **Não** — RGB opaco | Avatar para depoimento "Anônimo" em `Testimonials.tsx` | **Descontinuar** (evitar depoimentos anônimos na nova estratégia institucional) | Legado | Sem duplicata (`sha256:c02aced8997d`) | Depoimento sem identificação verificável enfraquece credibilidade B2B e E-E-A-T |
| `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | `public/*.svg` | SVG (`128 B` a `1.375 B`) | Vetorial | Sim | Sem consumidores ativos no projeto | **Remover na limpeza final do Codex** | Boilerplate `create-next-app` | Artefatos padrão de inicialização Next.js | Sem relação com a marca FLUXO |

---

## 4. Ativos na Worktree Experimental do Codex (Somente Consulta)

Localizados em `/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo/public/prototype/`:

| Nome | Caminho na worktree experimental | Formato / Tamanho | Relação com o repositório principal | Observações técnicas |
|---|---|---|---|---|
| `01-Simbolo-colorido.png` | `public/prototype/brand/01-Simbolo-colorido.png` | PNG · `428 × 300 px` (`74.904 B`) | **Duplicata exata** (`sha256:aed85243907b...`) de `docs/FLUXO_Kit_Logos_PNG/01-Simbolo-colorido.png` | Consumido por `MineralScene` / `FluxoGlassReveal` (fallback + textura SDF) |
| `02-Logo-horizontal-colorida.png` | `public/prototype/brand/02-Logo-horizontal-colorida.png` | PNG · `786 × 233 px` (`61.139 B`) | **Duplicata exata** (`sha256:e903249a590f...`) de `docs/FLUXO_Kit_Logos_PNG/02-Logo-horizontal-colorida.png` | Consumido por `BrandLogo` (`variant="on-light"`) |
| `09-Logo-horizontal-fundos-escuros.png` | `public/prototype/brand/09-Logo-horizontal-fundos-escuros.png` | PNG · `786 × 233 px` (`52.388 B`) | **Duplicata exata** (`sha256:0c9281b58e10...`) de `docs/FLUXO_Kit_Logos_PNG/09-Logo-horizontal-fundos-escuros.png` | Consumido por `BrandLogo` (`variant="on-dark"`) |
| `inter-latin.woff2` + `OFL.txt` | `public/prototype/fonts/` | WOFF2 (`60.604 B`) + TXT (`4.380 B`) | Fonte institucional **Inter** local e licença SIL Open Font License | Dentro do budget individual (`60,6 KiB ≤ 80 KiB`), desde que `Geist` seja removida na fundação oficial |
| `sdf-worker.js` | `public/prototype/sdf-worker.js` | JS (`2.041 B`) | Web Worker experimental para cálculo EDT/SDF | Reservado ao Codex |

---

## 5. Matriz de Seleção Recomendada por Contexto de Uso

| Contexto de aplicação | Ativo oficial recomendado | Versão alternativa / Condição | Regras técnicas obrigatórias |
|---|---|---|---|
| **Header escuro** (`#0B141B` / *Frosted Glass* escuro) | `09-Logo-horizontal-fundos-escuros.png` (`786×233`) | Composição monocromática clara (`05` + `11`) apenas em suportes restritos a 1 cor | Largura renderizada `≥ 120 px` (ex.: `122 px` mobile / `158 px` desktop); preservar `X = 25%` de margem livre |
| **Header claro** (`#F1F5F2` — *Mineral White*) | `02-Logo-horizontal-colorida.png` (`786×233`) | Composição monocromática escura (`04` + `08`) apenas em impressão/1 cor | Largura renderizada `≥ 120 px`; sem filtros CSS que alterem matiz ou saturação |
| **Footer** (fundo escuro *Obsidian*) | `09-Logo-horizontal-fundos-escuros.png` (`786×233`) | `11-Logotipia-branca.png` (`≥ 80 px`) **somente se** o símbolo já estiver visível na mesma dobra; em rodapé claro, usar `02-Logo-horizontal-colorida.png` | Não repetir a assinatura verbal decorativamente em excesso; manter nitidez e contraste |
| **Símbolo isolado** (UI, marcadores institucionais) | `01-Simbolo-colorido.png` (`428×300`) | `05-Simbolo-monocromatico-branco.png` (fundo escuro) ou `04-Simbolo-monocromatico-escuro.png` (fundo claro) | Largura mínima `32 px`; fundo transparente real, sem caixa ou sombra artificial |
| **Favicon e App Icons** (`16×16`, `32×32`, `180×180`, `512×512`) | **Gerar novo conjunto a partir dos ativos oficiais** (substituindo `app/favicon.ico` legado): `07-Icone-app.png` para `180×180` (`apple-touch-icon`) e `32×32`; `05-Simbolo-monocromatico-branco.png` sobre fundo sólido `#0B141B` para `16×16 px` | Após consolidação do vetor mestre, exportar `icon.svg` + `512×512.png` para manifesto web | Reservar margem interna de ~`15%` da largura; testar nitidez real em `16×16 px` em abas claras e escuras |
| **Open Graph / Social Share** (`1200 × 630 px`) | **Criar nova peça oficial `og.png` opaca** sobre fundo sólido Obsidian (`#0B141B`) utilizando `09-Logo-horizontal-fundos-escuros.png` (ou `10-Logo-vertical-fundos-escuros.png`) + headline aprovada em Inter Semibold | Versão clara em *Mineral White* (`#F1F5F2`) com `02-Logo-horizontal-colorida.png` para artigos específicos se necessário | **Nunca usar fundo transparente em imagens OG**; manter peso otimizado (`< 150 KiB`) e zona de segurança centralizada |
| **Redes sociais (Perfis e Posts)** | **Avatar**: `07-Icone-app.png` (ou `01-Simbolo-colorido.png` centralizado com 15% de margem sobre `#0B141B` ou `#F1F5F2`). **Peças centralizadas**: `10-Logo-vertical-fundos-escuros.png` (escuro) ou `03-Logo-vertical-colorida.png` (claro) | `09` / `02` para capas horizontais (LinkedIn) | Respeitar redução mínima (`96 px` para assinatura vertical) e contraste da tabela *Mineral Flow* |
| **Composições artísticas e Hero** | **`01-Simbolo-colorido.png`** integrado sem placa/moldura + planos geométricos SVG da linguagem *Systema* | `06-Simbolo-contorno.png` (fundo claro) e `12-Simbolo-contorno-branco.png` (fundo escuro) apenas como grafismo técnico amplo | **Proibido usar `07-Icone-app.png` como escultura principal do Hero**; proibido usar contorno em tamanho reduzido |


## Promoção local — 28/11/2026

public/brand contém cópias exatas dos ativos 01, 02 e 09. Header usa 09 e Footer usa 02; o grafismo do Hero interpreta a geometria dos ativos 01/06 em SVG, sem substituir a marca. Inter e OFL foram promovidos para public/fonts; next/font/local fornece um único WOFF2 (60.604 bytes). app/favicon.ico foi reexportado do ativo 07 oficial, somente para o contexto de aba (16/32/48/64/128/256 px); validar microescala em telas reais. Kit e manual originais intocados. OG legado continua pendente da etapa SEO pré-publicação.

## Assets de metadata — 07/12/2026 (estado vigente)

Este registro substitui as descrições históricas acima sobre favicon e OG. Na auditoria desta tarefa, o favicon em `app/` já era Systema e o builder social usava `/og` com a assinatura oficial 09; entretanto, `public/og.png` ainda expunha o infinito da identidade antiga. Não existiam Apple touch icon, Twitter PNG dedicado, manifest ou outros arquivos de metadata visual por convenção do Next.js.

| Uso | Arquivo atual | Dimensões | Origem |
|---|---|---|---|
| Favicon | `public/favicon.ico` | 16, 32, 48, 96 e 256 px | Símbolo 05 em 16 px; símbolo 01 nas demais entradas; fundo Obsidian |
| Ícone PNG | `public/icon-192.png` | 192 × 192 | Símbolo 01 centralizado em Obsidian |
| Ícone PNG | `public/icon-512.png` | 512 × 512 | Mesma composição |
| Apple touch | `public/apple-touch-icon.png` | 180 × 180 | Mesma composição, sem transparência nem texto pequeno |
| Open Graph | `public/og.png` | 1200 × 630 | Assinatura 09 íntegra, Inter, tokens Mineral Flow, superfície Mineral Glass e assinatura verbal aprovada |
| Twitter/X | `public/twitter-card.png` | 1200 × 630 | Mesma composição da OG, sem cortes |

Todas as PNGs são sRGB e opacas. O favicon automático de `app/favicon.ico` foi removido para não disputar a URL `/favicon.ico` com `public/`; `buildDefaultMetadata` declara os ícones explicitamente para PT/EN. `siteConfig` aponta OG e Twitter para suas PNGs; overrides de imagem por página continuam funcionando. `/og` serve os mesmos bytes de `og.png` para compatibilidade. Nenhum manifest foi introduzido, pois não havia manifest/PWA neste projeto.

Reprodução: `node scripts/generate-branding-assets.cjs` usando Sharp já presente e Playwright do runtime existente. No Windows deste ambiente: `$env:FLUXO_BROWSER_CHANNEL='chrome'` antes do comando. Sem instalação ou mudança de dependências. Kit e logotipia não foram redesenhados/recoloridos. O ícone de 512 px deriva de raster com ampliação moderada; continua válida a pendência histórica do vetor mestre para ampliações maiores. Os arquivos `Fluxo-logo-site.png` e `Fluxo-5.png` não têm consumidores em `app/`, `lib/seo/` ou `components/`; não foram usados nos novos assets. Imagens históricas de evidência e outros arquivos sem uso em metadata foram preservados.

Resultados e capturas de conferência local: `docs/evidence/branding-assets/`; registro final em `docs/AGENT-HANDOFF.md`. Critérios consultados: [favicon do Google](https://developers.google.com/search/docs/appearance/favicon-in-search) e [ícones do Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons). Nenhum conteúdo de página, title, description, canonical, hreflang, JSON-LD ou métrica foi alterado.
