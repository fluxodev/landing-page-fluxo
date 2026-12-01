# Cases — fechamento, divisória e depoimentos compartilhados (01/12/2026)

## Composição entregue

Após Korus e UNE, a página reutiliza `TestimonialSection`, `ContactSection` (Onde quer que você esteja, estamos prontos para ajudar) e o Footer autoral existente. A assinatura final da UNE foi removida dos dados, do apresentador e do CSS. Não foram criadas versões dessas seções por rota.

O responsável corrigiu explicitamente a seleção inicial do depoimento: **todos os consumidores de TestimonialSection devem mostrar a mesma coleção**. O componente agora carrega exclusivamente `getTestimonials(stage)` e não aceita mais a prop `items`. Home e Cases usam a mesma chamada e os três registros existentes: Matheus Pereira da Silva, Parceiro convidado e Cliente parceiro. A seleção inicialmente feita na página de Cases foi removida. A fonte de textos continua única em `content/testimonials.ts`; nenhuma cópia local foi criada.

## Divisória autoral

`SystemaDivider` recebeu variante `mineral`, utilizada entre UNE e os depoimentos. A variante original `fold` permanece padrão do Footer. A nova composição combina planos angulares translúcidos, arestas minerais e traços das faces reais de `logoFragments`. SVG renderizado pelo servidor, IDs de gradientes únicos por useId, nenhum pacote ou canvas novo. Animação de facetas/brilho reutiliza o CSS progressivo existente por scroll; reduced motion e ausência de suporte ficam estáticos. Elemento decorativo aria-hidden, sem foco ou interferência no scroll. No mobile, enquadramento próprio de 160 px dentro do contêiner recortado evita vazamento horizontal.

## Outros ajustes necessários à composição

- Importados estilos compartilhados de `home-sections.css` e usado o escopo `flow-sections` para preservar os tokens locais de espaçamento/tipografia dessas seções.
- Removida a declaração fixa de superfície clara no contêiner da página para permitir a detecção do Header nas áreas escuras; a navegação ativa ganha contraste mint sobre fundo escuro.
- Footer usa sua composição autoral existente e `surfaceAbove=obsidian`; correção em `getFooterNavigation` preserva o href de Cases nas páginas internas, em vez de convertê-lo em `/`. Destino de Início permanece correto.

## Arquivos desta rodada

- `app/cases/page.tsx`
- `components/cases/ProductCase.tsx`
- `content/cases-stage01.ts`
- `content/home-sections.ts` (correção do destino de navegação do Footer)
- `components/home/TestimonialSection.tsx` (coleção única sem override por página)
- `components/ui/SystemaDivider.tsx` (variante mineral)
- `styles/cases.css`
- `styles/systema-divider.css`
- Este handoff, `docs/AGENT-HANDOFF.md` e evidências em `docs/evidence/cases-closing/`.

Consumidores: Home e Cases compartilham TestimonialSection; Footer em todas as rotas mantém seus destinos e sua variante fold. Não alterados os dados dos depoimentos, os gates dos cases ou as autorizações. Alterações simultâneas de Hero/Genesis e entregas anteriores preservadas. Sem dependência, branch, worktree, commit, push, merge, deploy ou envio de formulário.

## Verificação

- 14/14 testes de Cases, depoimentos e Footer passaram após a unificação. ESLint direcionado passou.
- Typecheck realizado antes da última alteração simultânea: apenas resend ausente, bloqueio já documentado. Build de produção não repetido nesta etapa; budgets/CWV não homologados.
- Página inteira conferida em 320×568, 360×640, 390×844, 768×1024, 1024×768, 1280×720, 1440×900 e 1920×1080: sem overflow horizontal, exatamente um formulário e um Footer. Dados em `responsive.json`. Também conferido 844×390 em orientação horizontal, sem overflow.
- Confirmados sequência das seções, remoção da assinatura, foto do Matheus, contato com globo, Footer e contraste adaptativo do Header. Foco por Tab avança de Nome para Empresa. Nenhum envio real.
- Capturas desktop/mobile da divisória, contato e Footer salvas em evidence/cases-closing. Console estava sem avisos/erros ao concluir essa validação.
- Após a correção para usar os três depoimentos, a árvore do navegador confirmou as três opções de paginação. Na mesma recarga surgiu um bloqueio global de compilação causado por uma edição simultânea fora do escopo: `SystemaGenesis.tsx` importa `clearGenesisSessionSeen`, mas `genesis-config.ts` passou a exportar `clearGenesisSpaCompleted`. O overlay impediu a última interação dos cards. Nenhum desses arquivos foi modificado por esta rodada; não corrigir uma entrega ativa alheia automaticamente. A edição simultânea foi concluída antes do fechamento: após recarga o overlay desapareceu e foram testados os botões 02 (Parceiro convidado), 03 (Cliente parceiro) e retorno ao 01 (Matheus), com seleção/atribuição corretas e sem overflow. A captura mobile-testimonials-03.jpg registra a validação. Os logs consultados ainda continham o erro histórico, sem bloqueio visual na verificação final.

## Aprovação de produção (01/12/2026)

O responsável aprovou Korus e UNE para publicação. `content/projects.ts` registra ambos como `approved` e `authorized` com evidência da aprovação do responsável; `/cases` consulta o estágio publicado fora de development, aparece na navegação e no sitemap e permite indexação. As imagens ficam em `public/cases`; o endpoint privado de preview foi removido. Os indicadores seguem explicitamente rotulados como metas/cenário de referência.

Os três itens de depoimento seguem na única coleção usada pela Home e Cases. O seletor de publicação ainda omite os mocks/proposed (dois também aguardam autorização), para não atribuir frases fictícias a terceiros. Next build não completou por ausência local do pacote `resend`, já listado em `package.json`; dependências não foram instaladas.

Este checkout não possui `.openai/hosting.json` nem workflow de CI; commit/push da branch foram autorizados, mas nenhuma implantação de hospedagem foi acionada. Responsivo foi revisado na etapa anterior em oito viewports de 320 px a 1920 px, incluindo paisagem.
