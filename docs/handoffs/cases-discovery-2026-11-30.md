# Cases FLUXO — descoberta inicial (30/11/2026)

Estado: estratégia preliminar, sem implementação, aprovação editorial ou autorização de publicação.

## Escopo desta rodada

O briefing solicita iniciar pela estratégia, levantamento de informações, narrativa e direção artística. Nenhum código, rota, asset, dependência ou configuração foi alterado nesta rodada.

## Auditoria do repositório

- Checkout `feat/fluxo-2.0-homepage`; havia alterações locais de outras frentes antes desta leitura. Preservá-las.
- O App Router ainda não tem `/cases` nem `/projetos`; `/#cases` é uma âncora da homepage. O plano em `docs/SEO-AEO-STRATEGY.md` prevê `/projetos`, condicionado a autorização. Definir rota canônica antes de implementar.
- `components/layout/Header.tsx` é compartilhado; a navegação atual lista apenas Início. A futura entrada Cases precisa de decisão editorial e ajuste compatível com as outras rotas.
- `components/ui/browser-frame.tsx` já fornece moldura de navegador reutilizável. Avaliar sua extensão para a apresentação sem MacBook. `components/ui/AnimatedCounter.tsx` existe, mas sua animação atual dispara uma vez; o requisito de contagem reversível por scroll exigirá evolução.
- Reutilizáveis pertinentes: `SpotlightCard`, `MetricCard`, `GlassPill`, `SkewGlassCard`, `SectionShell`, `Button`, tokens em `styles/design-tokens.css` e movimento existente com `useScroll`/`useTransform`.
- Logos existentes: `public/companies/korus/logo.svg` e `public/companies/une/Logo.jpg`. O dashboard real do Korus está apenas no anexo desta conversa; a captura mostra nome de usuário e dados de uma conta, então requer recorte ou versão sanitizada antes de publicação.
- `content/projects.ts` mantém Korus e UNE como `proposed`, `reviewOnly` e com autorização pendente. `content/company-experiences.ts` os apresenta como empresas em contexto de homepage. O vínculo, a autoria e a forma pública de apresentação precisam de confirmação.

## Hipótese estratégica para discussão

A página principal pode demonstrar a capacidade da FLUXO por meio de problema, escolhas de produto, solução e evidências verificáveis. Korus pode ser o primeiro estudo, focado na integração da operação de lojas de tecnologia; UNE pode representar outra modalidade de experiência digital, após levantamento próprio. Essas posições são hipóteses editoriais, não fatos aprovados.

Estrutura proposta: Hero editorial claro com marcas oficiais → transição para o estudo Korus → narrativa curta com interface real e benefícios qualitativos → UNE em etapa posterior → caminho de contato contextual. Páginas individuais só após validação de autoria, estado, evidências e autorização.

## Pendências de decisão

1. Confirmar relação entre FLUXO, Korus e UNE, participação da equipe e permissão de divulgar marcas e telas.
2. Escolher a rota canônica (`/cases` solicitada no briefing, `/projetos` prevista no plano SEO) e harmonizar com a homepage.
3. Confirmar o estado atual de cada produto e quais funcionalidades estão realmente disponíveis.
4. Fornecer versão sanitizada do dashboard do Korus ou autorizar um recorte sem dados pessoais.
5. Validar a narrativa e os benefícios antes de qualquer implementação ou indexação.

## Retomada

Entrevistar primeiro a origem, autoria, papel da FLUXO, estado atual e autorização de Korus e UNE. Não repetir contexto e descrição do Korus já fornecidos no briefing. Depois consolidar estratégia, arquitetura, conteúdo, direção visual e plano de implementação para aprovação por seção.
