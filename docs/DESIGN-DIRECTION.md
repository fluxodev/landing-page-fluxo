# FLUXO — Design Direction / Mineral Glass

> **Execução local atual — 28/11/2026**: Header/Hero promovidos à rota / no projeto principal, conforme autorização. A homepage usa o F Systema em SVG/CSS/Motion e Inter local; WebGL, SDF/Worker e ferramentas de laboratório não foram promovidos. Os detalhes experimentais abaixo permanecem referência histórica. Ver [HOME-IMPLEMENTATION.md](HOME-IMPLEMENTATION.md).

> **Classificação documental**: Direção artística **aprovada** (*B — Architectural Editorial*); implementação correspondente permanece **experimental** na worktree de consulta do Codex (`/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo`, base isolada `b9b25c17a2cede8e10e827b6715fcb3bbd028b13`). **O protótipo ainda não foi promovido à homepage oficial** e aguarda aceite técnico para produção.

## Composição aprovada

Preservar assimetria, texto à esquerda, escultura à direita, Header flutuante, atmosfera Obsidian (`#0B141B`), família tipográfica Inter e escala tipográfica institucional.

- **H1 aprovado**: “Software sob medida. Negócios em evolução.”
- **Descrição aprovada**: “Desenvolvimento de software sob medida para transformar processos e acompanhar a evolução do seu negócio.”
- **CTA aprovado**: “Converse com a FLUXO” (ou “Converse com a FLUXO.” conforme pontuação editorial do contexto).
- **Restrições**: A proposta comercial e o CTA seguem explícitos. Não criar uma terceira proposta, não reintroduzir “Software house independente” como eyebrow decorativo do Hero e não reconstruir o Hero como interface simulada de aplicativo.

## Refinamento B (estado experimental atual)

A escultura passa a ser uma peça dobrada: face superior, ligação vertical e face inferior alongada. Duas arestas compartilhadas estabelecem continuidade; espessuras discretas mantêm a perspectiva. As proporções são diferentes e a geometria é um grafismo derivado da linguagem **Systema**, sem reproduzir literalmente a logomarca.

O estado inicial já apresenta alinhamento e relação estrutural. Deslocamentos relativos máximos de `12×8 px` e `10×6 px` resolvem-se no scroll. Sem rotações. Órbitas, partículas, linhas circulares e retículas de fundo foram removidas. A iluminação fica localizada na escultura.

O símbolo oficial usa o PNG transparente `01-Simbolo-colorido.png`. O renderer não desenha placa, moldura, superelipse ou fundo individual. Refração opcional acompanha somente o canal alpha do símbolo; a escultura SVG funciona independentemente do WebGL. A assinatura institucional permanece íntegra no Header.

Foi removida a frase introdutória do Hero. Não há badge substituta. Textos decorativos sob o CTA e no canto inferior foram retirados; a assinatura institucional (*Ideias em movimento. Negócios em evolução.*) aparece uma única vez no rodapé, em tamanho legível. O link de exploração é funcional, com alvo mínimo de `44 px`.

## Materiais

| Tratamento | Uso concreto |
|---|---|
| **Frosted** | Header; `backdrop-filter` blur sem saturação adicional, com fundo opaco de fallback |
| **Liquid** | Refração contida no símbolo transparente, opcional e sem dispersão arco-íris |
| **Layered** | Faces SVG conectadas, espessura e arestas minerais |
| **Light** | Transição editorial clara (`Mineral White`) do estudo de movimento |

## Marca, paleta e tipografia

O manual (`docs/FLUXO_Manual_da_Marca_v1.pdf`) e os PNGs oficiais (`docs/FLUXO_Kit_Logos_PNG/`) são normativos (ver inventário completo em [BRAND-ASSETS.md](BRAND-ASSETS.md)). Não redigitar a logotipia nem substituir a família Inter.

- **Paleta oficial Mineral Flow**:
  - Obsidian: `#0B141B`
  - Deep Mineral: `#174F58`
  - Flow Mint: `#66E2C5`
  - Mineral White: `#F1F5F2`
  - Silver Mist: `#A3B3B9`
  - Mineral Teal: `#2BB8A6`

No protótipo experimental, os tokens estão em `components/prototype/design-tokens.css` (na worktree de consulta). Título em destaque e CTA usam Flow Mint opaco `#66E2C5`; não há `saturate`, `hue-rotate`, `mix-blend-mode`, glow ou alteração cromática de hover sobre esses elementos. A saturação adicional do Header foi removida. O SVG explicita interpolação `sRGB` e usa os mesmos tokens. Capturas JPEG e percepção em telas não substituem a verificação dos estilos computados; evidências cromáticas constam em [REPORT.md](REPORT.md).

Tipografia Inter `400` / `500` / `600`, corpo `16 px`, H1 mobile `48 px`. Textos funcionais mínimos `12–13 px`. Assinatura horizontal do Header `≥ 122 px` (acima do mínimo de `120 px` do manual); área de proteção mantida. Arquivo vetorial mestre da marca permanece pendente.

## Reutilização e separação de responsabilidades

No protótipo experimental, `GlassPrototype` permanece uma composição server isolada. `PrototypeHeader`, `PrototypeContactLink` e `BrandLogo` isolam responsabilidades reais (logo e contato possuem dois consumidores/variantes). Não foram criados componentes genéricos antecipados nem aplicadas alterações prematuras no `Header` ou `Button` atuais da branch principal. As regras permanentes de engenharia estão consolidadas em [../AGENTS.md](../AGENTS.md).

## Aceite e pendências antes da promoção

A promoção dos componentes experimentais do Codex para a homepage oficial na branch `feat/fluxo-2.0-homepage` depende de execução dedicada pelo Codex e resolução/acompanhamento das pendências técnicas documentadas em [REPORT.md](REPORT.md) e [FINAL-REPORT.md](FINAL-REPORT.md):

- Orçamento de fontes (`110,4 KiB` observados vs budget `≤ 80 KiB`, causado pela soma de Inter + Geist herdada no layout atual).
- Atribuição conclusiva de long tasks e medição final de LCP desktop.
- Testes em Safari, Firefox e dispositivos móveis/GPUs físicas reais (incluindo custo de memória do `preserveDrawingBuffer`).
- Consolidação do arquivo vetorial mestre da marca e confirmação definitiva do canal comercial / entregabilidade Resend.
