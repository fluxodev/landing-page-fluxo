# Ativos de empresas — FLX-HOME-02B

Três arquivos locais foram copiados byte a byte de Downloads; a logo UNE foi adicionada pelo responsável durante a tarefa. Todos são usados para revisão. Autorização de publicação continua pendente; nenhuma marca foi redesenhada ou recolorida.

| Empresa | Logo atual / destino | Imagem futura |
| --- | --- | --- |
| Alfa Tabelas | `alfa-tabelas/logo.png` (já disponível) | `alfa-tabelas/experience.webp` |
| UNE | `une/Logo.jpg` (adicionado pelo responsável) | `une/experience.webp` |
| Korus | `korus/logo.svg` (já disponível) | `korus/experience.webp` |
| Zions Vision | `zions-vision/logo.webp` (já disponível) | `zions-vision/experience.webp` |

Os caminhos públicos começam em `/companies/`. Também aceitamos PNG transparente ou SVG oficial local revisado, preservando proporções e cores. O SVG de Korus foi inspecionado: apenas quatro paths, sem script, referências externas ou foreignObject.

Editar `content/company-experiences.ts`: `reviewLogos` recebe os arquivos e `companyExperiences` recebe os dados editoriais de cada empresa. Um ativo tem `src`, `alt`, `width`, `height`, `authorization` e, para uso apenas na revisão local, `reviewOnly: true`. `surface: "dark"` preserva a leitura de marcas feitas para fundo escuro. `blue` usa o azul #021954 da Alfa; `black` usa o preto #0A0A0A da UNE. Essas superfícies são compartilhadas pelo círculo Canvas, fallback e banner, sem editar os arquivos originais. As quatro empresas agora têm logos reais; futuros itens sem ativo usam nome textual somente na revisão.

Para publicar: status editorial aprovado, relação correta aprovada, segmento/descrição completos, consentimento da associação com evidência e logo com autorização própria. `reviewOnly` não autoriza produção. A imagem opcional também requer autorização, assim como um eventual link HTTPS. O título da seção tem gate próprio em `content/home-sections.ts`.

Métricas: preencher valor finito, prefixo/sufixo opcionais, unidade, título, descrição, fonte, variante e aprovação com evidência; período/escopo são metadados opcionais que devem ser preenchidos quando confirmados. Valores atuais foram confirmados diretamente pelo responsável (29/11/2026); a data da confirmação não é período de apuração. A contagem ao entrar na viewport dura 4 segundos. `0` confirmado é válido. Pendências aparecem apenas no preview local, sem número. A contagem usa somente valores confirmados; o valor final existe no HTML sem depender de JavaScript.


## Banner e texto por empresa

O painel aparece abaixo do círculo em qualquer posição. Para substituir o fallback com a logo por uma foto grande, adicionar `experience.webp` no diretório da empresa e preencher no respectivo registro de `companyExperiences`:

```ts
image: {
  src: "/companies/alfa-tabelas/experience.webp",
  alt: "Descrição real e objetiva da fotografia",
  width: 1600,
  height: 900,
  reviewOnly: true,
  authorization: {state: "pending"},
},
segment: "Segmento confirmado pelo responsável",
description: "Texto confirmado sobre o que a empresa faz e seu papel no mercado.",
```

Dimensões devem corresponder ao arquivo real. Banner usa proporção16:9 e object-fit cover; revisar corte/bytes depois da substituição. O exemplo descreve a estrutura, não fatos da Alfa. Só publicar foto/textos/relação após confirmação e direitos com evidência. Na ausência de dados, não há descrição fictícia nem foto gerada.
