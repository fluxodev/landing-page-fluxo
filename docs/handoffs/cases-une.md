# Cases — UNE e apresentação como empresas (01/12/2026)

## Entrega local

Revisão em http://localhost:3000/cases. UNE incluída abaixo do Korus. O responsável confirmou o enquadramento como empresas reais em atividade e solicitou retirar a terminologia de projetos da página. Removidos `01 / GESTÃO` do Hero e a linha numerada `PROJETO EM FOCO` dos dois cases. Hero/metadados agora falam de empresas. Texto da UNE reduzido a quatro blocos, na mesma extensão editorial do Korus, após refinamento solicitado durante a execução.

## Reutilização

O apresentador existente `components/cases/KorusCase.tsx` foi generalizado e renomeado para `ProductCase.tsx`, sem criar outra composição paralela. A página renderiza Korus e UNE com o mesmo componente, orientado por `CaseStudy` e `caseStudies` em `content/cases-stage01.ts`. Mantidos BrowserFrame, MetricCard, SpotlightCard, AnimatedCounter, ScrollHighlight e GlassPill. Nenhum token global novo. BrowserFrame recebe overflow:clip apenas na variante case, permitindo que a imagem sticky acompanhe a leitura. Margem de âncora considera o Header. Ajuste localizado do botão de contato da página em <=360 px elimina excesso de largura observado na validação.

Indicadores UNE: −60% credenciamento, −50% administrativo, +20% vendas, −80% conferências manuais. Estão identificados como **CENÁRIO DE REFERÊNCIA**, pois o material recebido apresenta simulação hipotética, não medição comercial. Contagem e grifos reutilizam o progresso reversível por scroll existente, com fallback estático para reduced motion. Os números técnicos da imagem de referência (643 testes, 22 telas etc.) não foram adicionados ao site.

## Ativo e publicação

`assets/cases/une-dashboard.webp` é recorte exato da captura anexada: x443/y164, 1280×630, 56.156 bytes. Remove toda a lateral com nome/avatar/e-mail e preserva a visão geral e os valores originais, inclusive ausência de compras no período. Não há dados redesenhados ou tela fictícia. Originais preservados.

`/cases/preview-image?project=une` reaproveita o endpoint do Korus com allowlist própria (`korus`/`une`), cache private/no-store e bloqueio fora de development. Testes manuais de handler: ambas as imagens retornam 404 em production; UNE retorna 200 em development; parâmetro inválido `constructor` retorna 404. Página continua noindex e indisponível em produção. Confirmação de que são empresas reais não foi convertida em autorização de publicação ou vínculo comercial. `content/projects.ts` e seus gates não foram alterados.

## Arquivos desta entrega

- Modificados: `app/cases/page.tsx`, `app/cases/preview-image/route.ts`, `components/cases/CasesHero.tsx`, `content/cases-stage01.ts`, `styles/cases.css`, `tests/home/cases.test.ts`.
- Renomeado e generalizado: `components/cases/KorusCase.tsx` → `components/cases/ProductCase.tsx`.
- Novo ativo: `assets/cases/une-dashboard.webp`.
- Documentação: este handoff, `docs/AGENT-HANDOFF.md`; logs/capturas em `docs/evidence/cases-une/`.
- Alterações locais anteriores no Hero/Systema/Genesis e THIRD-PARTY-NOTICES preservadas. Sem branch/worktree/dependência/commit/push/merge/deploy.

## Validação

- Cases: **5/5 testes passaram**, incluindo gates, ordem/IDs únicos e correspondência dos percentuais à simulação fornecida.
- Suíte content/home/SEO: **141/142 passaram**; único erro no teste existente `solution options respect editorial stages and satisfy backend API validation`, em contact-with-globe, que ainda espera opções de serviços não publicadas apesar da promoção editorial da sessão anterior. Nenhum arquivo do formulário/serviços foi modificado aqui.
- ESLint direcionado: passou sem erros/avisos. Typecheck global: apenas `TS2307` de `resend` ausente em email-service, já documentado. Não houve instalação. Build não repetido nesta etapa; aceite global de produção continua pendente.
- Revisão 21st: 7 arquivos, seis informações sobre cores translúcidas já presentes em cases.css; nenhum erro de implementação ou autofix.
- Navegador: 1440, 768, 390 e 320 px; sem overflow horizontal no fechamento (320→310 px de documento). Screenshots desktop/mobile finais salvos. Console final consultado sem warnings/erros. Confirmada ausência de “projeto” no texto visível.
- Indicadores da UNE chegaram a −60/−50/+20/−80 ao descer e retornaram a zero ao subir. Imagens carregadas. Não foram medidos CWV, waterfall fria ou dispositivos físicos; reduced motion mantém o fallback compartilhado existente.

## Próxima revisão

Avaliação visual de `/cases`. A implementação das páginas individuais e a publicação continuam fora desta etapa. Alterações editoriais solicitadas nesta rodada não autorizam deploy.
