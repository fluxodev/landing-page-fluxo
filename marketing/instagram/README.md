# FLUXO · Instagram

Cinco peças da campanha **Tecnologia como parceria estratégica**. A [prévia de aprovação](previa-interna.png) reúne as cinco imagens, na ordem de uso. Os arquivos individuais para publicação ficam em [exports](exports/).

| Arquivo | Aplicação | Pixels |
| --- | --- | --- |
| [01-perfil-fluxo.png](exports/01-perfil-fluxo.png) | Perfil | 1000 × 1000 |
| [02-destaque-fluxo.png](exports/02-destaque-fluxo.png) | Capa universal de destaque | 1000 × 1000 |
| [03-carrossel-identificacao.png](exports/03-carrossel-identificacao.png) | Abertura | 1080 × 1350 |
| [04-carrossel-transformacao.png](exports/04-carrossel-transformacao.png) | Capacidades | 1080 × 1350 |
| [05-carrossel-parceria.png](exports/05-carrossel-parceria.png) | Contato | 1080 × 1350 |

## Regenerar

Na raiz de `landing-page-fluxo`, execute:

```powershell
node marketing/instagram/scripts/export.cjs
```

O renderizador usa as dependências do checkout, Playwright e Chrome ou Chromium. Ambiente verificado com Node 24.15.0, Playwright 1.62.1, Chrome 158.0.8127.38 e Sharp 0.34.5. O script procura Playwright no projeto, no runtime local do Codex e nos caminhos de módulos do Node. Em outra máquina, disponibilize Playwright com Chromium ou defina `CHROME_PATH` com o caminho absoluto de um executável Chrome compatível. No Windows, o Chrome em Program Files é detectado automaticamente.

A exportação renderiza React em HTML estático e atende os recursos localmente pelo Playwright. Dispensa o servidor do Next. Aguarda a decodificação das imagens e os três pesos de Inter, captura com animação desativada em escala 2× e reduz para o tamanho final com perfil ICC sRGB. A geração valida as dimensões, a presença do perfil, os limites do texto e a ausência de rolagem antes de gravar os arquivos.

## Editar as composições

- [pieces.jsx](src/pieces.jsx) reúne os textos, o diagrama, a paginação e o catálogo com dimensões e nomes de saída.
- [print.css](src/print.css) controla escala, enquadramento, alinhamentos e tipografia de cada peça. As cores e pesos vêm de `styles/design-tokens.css`.
- [export.cjs](scripts/export.cjs) gera os cinco PNGs de publicação e a prévia interna em uma execução.

## Identidade e componentes

O manual v1 e o kit de logos em `docs` são as referências da direção Systema. Os arquivos 01, 02 e 09 em `public/brand` foram conferidos byte a byte com os originais do kit.

| Peça | Origem no projeto e aplicação |
| --- | --- |
| Perfil | `BrandLogo`, variante `symbol`, carrega `public/brand/01-Simbolo-colorido.png`. O símbolo ocupa cerca de 70% da largura sobre Obsidian. |
| Destaque | `docs/FLUXO_Kit_Logos_PNG/04-Simbolo-monocromatico-escuro.png` sobre Mineral White. A versão escura preserva o contraste no círculo pequeno. |
| Identificação | `BrandLogo` aplica a assinatura horizontal 09. As cinco faces e os gradientes de `MineralScene`, do hero, aparecem separados para representar sistemas desconectados. |
| Transformação | `SectionHeader`, usado em `ServicesSection`, apresenta a proposta. O diagrama usa o `BrowserFrame` das demonstrações do site e relaciona três camadas às capacidades comerciais. A assinatura horizontal 02 acompanha o fundo claro. |
| Parceria | Um detalhe ampliado das mesmas faces de `MineralScene`, agora conectadas, fecha a narrativa. A assinatura horizontal negativa 09 acompanha o endereço de contato. |

A fonte variável `public/fonts/inter-latin.woff2` oferece os eixos de peso (100–900) e tamanho óptico (14–32). Os títulos usam 600 com ajuste óptico automático. Chamadas usam 500 e os textos complementares usam 400. As assinaturas usam os rasters oficiais. O símbolo colorido tem 428 × 300 px e o monocromático escuro tem 304 × 215 px. Isso limita a definição de bordas quando ampliados para a tela de 1000 px.

## Inspeção

As cinco imagens foram abertas e revisadas. O carrossel foi conferido lado a lado a 360 px de largura por slide. A revisão levou ao ajuste de espaçamento dos títulos, ao aumento dos rótulos do diagrama e ao balanceamento da chamada final. Os recortes circulares de perfil e destaque foram simulados a 96 e 32 px. Ambos conservam a silhueta completa. O menor contraste entre as combinações de texto usadas é 8,31:1 (Deep Mineral sobre Mineral White).

## Legenda sugerida

Quando uma venda precisa ser digitada em dois sistemas e o relatório depende de juntar planilhas à mão, sua equipe gasta tempo reconstruindo informações que a empresa já tem.

Na FLUXO, começamos entendendo como o trabalho acontece. A partir daí, desenvolvemos sistemas sob medida, automatizamos etapas e conectamos as ferramentas que fazem parte da sua operação. E seguimos ao seu lado quando o negócio muda.

Qual processo mais toma tempo da sua equipe hoje? Conte para a gente em sejafluxo.com.
