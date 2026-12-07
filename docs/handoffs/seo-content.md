# Lote 02 — SEO-007, SEO-012, SEO-003 e SEO-009b

OpenAI Codex · início em 02/12/2026; fechamento em 03/12/2026 · America/Sao_Paulo. Execução exclusivamente local, conforme autorização do fundador para preparar propostas, sem aprovar publicação. O Codex assumiu as responsabilidades de conteúdo anteriormente atribuídas ao Sonnet, preservando a autoria histórica e a fundação técnica aceita do Lote 01.

## Entrega e estados por tarefa

A interface única de revisão e decisão é [FLUXO-CONTENT-APPROVAL.md](../FLUXO-CONTENT-APPROVAL.md). Não aprovar textos por meio deste handoff. O documento reúne IDs, página, atual/proposto PT, EN, justificativa, estado e aprovação necessária; blocos de tradução têm campos e condições comuns indicados explicitamente. Há registro final de decisões ainda vazio, sem aprovação presumida.

| Tarefa | Implementação / conteúdo preparado | Aprovação editorial / publicação | Evidência factual | Classificação |
|---|---|---|---|---|
| SEO-007 | Catálogo único com seis IDs; conteúdo PT/EN de problemas, público, exemplos e contratação; página de Serviços em preview; proposta da home em dados | PT, EN e composição aguardam fundador; produção não recebe drafts; Serviços segue noindex | Condições contratuais específicas permanecem a confirmar | Parcialmente concluída |
| SEO-012 | Fonte única com 24 FAQs e traduções propostas; distribuição candidata 4 home/11 serviços; 10 perguntas renderizadas em Serviços | Redação e seleção aguardam revisão; home pública mantém nove perguntas anteriores; sem FAQPage JSON-LD | Titularidade de código continua pending, fora do preview | Parcialmente concluída |
| SEO-003 | Auditoria de Alfa, Zions, Korus, UNE, demonstrações e todas as métricas/capturas identificadas; alternativas factuais PT/EN | Nenhuma narrativa, classificação ou métrica pública alterada | Natureza/papel, autorização externa, métodos e períodos pendentes | Parcialmente concluída |
| SEO-009b | Traduções preliminares de institucional, serviços, FAQ, cases/vitrine, navegação, headings, CTAs, footer, 404 e interfaces; contato separado para SEO-008 | Todas propostas; nenhuma rota EN liberada; sem sitemap/hreflang/seletor | Mesmos gates factuais de PT; ativos em imagem e depoimentos reais pendentes | Parcialmente concluída |

SEO-002/G1/SEO-009a continuam aceitos tecnicamente conforme decisão do fundador. SEO-005 continua parcial. SEO-006/010/011/015 não executadas; não houve integração de builders, metadata, schema, redirects ou políticas de crawling.

## Estado inicial e preservação

- Diretório `/home/augusto/landing-page-fluxo`; branch `feat/fluxo-2.0-homepage`; HEAD `76705d5435dbc4ef1996adefff26c4bde6cc0552`.
- O working tree inicial tinha **84 caminhos** de alterações do Lote 01, sem stage: 20 modificados, 58 novos e seis remoções nos caminhos anteriores, quatro movimentos. Não se tratava de working tree limpo nem trabalho descartável.
- Foram inspecionados branch/HEAD, status completo incluindo untracked, diffs staged/unstaged, worktrees e handoff. Snapshot SHA-256 de 523 arquivos existentes e conteúdo anterior em `docs/evidence/seo-content/initial-snapshot.json` e `content-before.json`.
- Nenhum reset/clean/stash/checkout/commit/push/merge/deploy, instalação, nova branch/worktree ou envio real. Pacotes/lockfile, backend/API, rotas/migração/i18n, conteúdo e imagens de cases, empresas, métricas, home aprovada, SystemaGenesis, tokens e ativos oficiais preservados. Mudanças incrementais em arquivos do Lote 01 estão separadas no inventário deste lote; não são reimplementação da fundação.

## Conteúdo e publicação

### SEO-007 — catálogo e composição

`content/services.ts` continua sendo o catálogo único, com `custom-software`, `integration-automation`, `digital-products`, `systems-modernization`, `institutional-sites`, `landing-pages`. Slugs legados, ofertas aprovadas e mapeamento dos cards atuais da home foram preservados. Dois grupos antes vazios passaram de pending para proposed porque esta tarefa autorizou redigir o texto, sem publicação. Mobile e IA têm descrições propostas, apoiadas pela autorização da oferta atual; a linha de documentação/suporte e a FAQ de titularidade continuam pending.

Os quatro grupos de engenharia cobrem sistemas web, APIs, processos, mobile, SaaS, MVP, manutenção, auditoria/segurança e Cloud/DevOps. Consultoria tecnológica e modalidades de contratação são seção transversal, sem novo serviço/rota. Sites e landing pages têm a mesma hierarquia visual e atenção editorial, sem obrigação artificial de igual número de palavras/cards. Exemplos são identificados como possibilidades. Não há preço, prazo universal, resultado financeiro, percentual de economia ou garantia de conversão/segurança/escala.

`content/services-page.ts` contém textos da página e a proposta dos seis cards da home derivada do catálogo, sem inventário concorrente. `content/page-editorial.ts` prepara títulos/descriptions/H1 e revisões de apoio/footer. Nada é conectado aos builders SEO. A home não monta essa proposta: H1, CTA, descrição, cards, FAQ, seções e movimento aprovados permanecem iguais.

A rota existente `/servicos` distingue o estágio pelo mecanismo já adotado: em desenvolvimento local, mostra os drafts; em produção, mantém a composição anterior com os textos já aprovados e noindex. Não há parâmetro de query, cookie ou URL pública que ative drafts. EN permanece bloqueado também em desenvolvimento. A publicação de Serviços depende de revisão artística/editorial e etapa futura autorizada.

### SEO-012 — FAQ e extração

`content/faq.ts` mantém IDs e cópia aprovada. A revisão candidata de “O que a FLUXO faz?” fica anexada como `proposedCopy`, sem substituir o original. Perguntas de atendimento nacional/outros estados foram reunidas em uma resposta. Orçamento, prazo, integração e manutenção reutilizam itens existentes; novas dúvidas de presença digital recebem IDs próprios sem duplicação de perguntas.

`getPageFaq` produz a distribuição candidata apenas em preview. `getFaq` preserva seu contrato anterior e acrescenta locale/edição opcional. `toQuestionAnswers` continua sendo a forma neutra compartilhável com schema futuro. `FaqSection` e `Accordion` existentes mantêm perguntas/respostas no HTML e controles por teclado. O teste HTTP remove scripts antes de verificar todas as dez respostas; não considera texto apenas em payload de hidratação como prova de HTML acessível. Pergunta de código-fonte permanece bloqueada até decisão contratual.

### SEO-003 — auditoria e limites

Nenhuma edição em `content/cases-stage01.ts`, `projects.ts`, `company-experiences.ts`, `testimonials.ts`, imagens ou componentes de cases/vitrine. A matriz central distingue cliente comercial, B2B condicional, projeto acadêmico colaborativo, startup/empreendedor e demonstração conceitual, sem converter logos em prova de vínculo.

Foram inventariados 12 indicadores de cases e três totais da home, além de valores nas capturas Korus/UNE e exemplos de interface. Alfa: confirmação interna de 80%, 5x, 120h e 1.440h, sem método/recorte; o anual é compatível com 120 × 12, o que não comprova observação anual. Korus/UNE: handoffs históricos falavam em metas/cenários; a retirada do rótulo não constitui mensuração. Totais da home têm confirmação interna, sem período/escopo detalhados. Korus exibe contagens numa captura; UNE mostra receita/compras zero e comparações negativas. As imagens não comprovam as melhorias dos contadores. Autorização interna de exibição e documento externo de consentimento são evidências distintas.

Apenas material do repositório/decisões fornecidas foi auditado. Não foram acessados sistemas de clientes, relatórios privados ou contratos externos. A classificação, o papel efetivo e a comprovação permanecem pendentes do fundador. Não foram criadas histórias adicionais nem inferidas stacks a partir do site FLUXO.

### SEO-009b — dados de tradução

Serviços e FAQs recebem traduções junto aos mesmos IDs canônicos. `content/messages/en.json` amplia o arquivo existente com textos de revisão identificados como proposed: institucional, home, cases/vitrine, empresas, métricas (somente labels), footer, 404, interfaces conceituais e contato. Números de resultados, permissões, URLs e stacks não são duplicados na tradução dos cases. `getDraftContentTranslation` libera o payload apenas para revisão explícita; `getUiMessages` projeta somente navigation para o provider client. Não há fallback comercial EN→PT; traduções ausentes/incompletas são excluídas pelos seletores.

A tradução é preliminar, sem promessa de suporte em inglês ou atuação internacional irrestrita. Público: empresas estrangeiras com operações brasileiras. Cases traduzidos preservam as mesmas alegações sob auditoria, sem validá-las. Depoimentos placeholder não foram transformados em prova social; seus textos reais continuam pendentes. Capturas de produtos em português precisam de ativos autorizados/tratamento EN antes da publicação.

### Ajuste mínimo na composição do contato

A auditoria dos chunks descobriu que os defaults client de `ContactForm` chamavam `getContactSolutions` e importavam o catálogo inteiro, levando novos drafts e EN ao JavaScript público, apesar de ausentes no HTML. Corrigido no limite da composição: `ContactSection`, que já fornecia opções/WhatsApp filtrados, passa também a cópia aprovada; `ContactForm` recebe esses props explicitamente e mantém importação de tipos. Único consumidor identificado: `ContactSection`.

Nenhum texto, campo, validação, estado, valor de service, canal ou envio foi alterado. A API/backend não foram tocados. O teste de integração do build verifica que os chunks públicos não contêm resumos propostos PT/EN nem sentinelas comerciais EN. Esse saneamento é necessário para o gate editorial; não conclui SEO-008. Tradução de fieldErrors, opções novas, mensagens e eventuais mudanças de formato/contrato continuam separadas para SEO-008 no documento de aprovação. O tipo de cópia atual é o contrato PT aprovado; ampliação para cópia localizada e validação completa pertence à SEO-008.

## Reutilização, novos arquivos e impactos

- Reutilizados: Header/Footer, SectionShell/SectionHeader, SpotlightCard, Button, FaqSection/Accordion, catálogo/seletores, next-intl, provider, getContactHref/getPageHref, ContactSection/ContactForm e backend existente.
- Modificados: composição existente de Serviços; SectionHeader admite H3 com consumidor real; catálogos/seletores ganham campos/locale/edição; provider recebe somente navigation; plumbing de props do formulário elimina importação de dados server. Nenhum novo componente de apresentação foi criado.
- Novos módulos de conteúdo: `services-page.ts` (texto de página/proposta da home) e `page-editorial.ts` (propostas para SEO futuro). Não são registros de URLs/serviços. Novos testes verificam gates, traduções, fatos preservados, HTTP, bundle e navegador.
- CSS novo isolado em `styles/services-page.css`, usando tokens existentes. Nenhum token, cor, fonte, logo, fundo, animação ou configuração global de identidade foi alterado. Breakpoint 900 px acompanha os padrões existentes.
- Consumidores afetados: `/servicos` em preview; seletores de conteúdo, FAQ e traduções; provider de navegação; fronteira server/client de contato. Home/Cases receberam verificação de regressão, com cópia e layout atuais preservados.

## Verificações executadas

### Resultado consolidado — fechamento em 03/12/2026

| Verificação | Resultado |
|---|---|
| Typecheck e lint global | PASS, saída 0 em ambos |
| Conteúdo, SEO, i18n, home, cases e componentes | PASS, 157/157 |
| API de contato com mocks | PASS, 17/17; nenhum e-mail real |
| Build de produção | PASS, compilação, TypeScript e 11 páginas geradas |
| Ausência de novos drafts nos chunks públicos | PASS, 1/1, repetido após o build final |
| HTTP local de produção / preview | PASS, 7/7 e 3/3 grupos |
| Navegador em produção | PASS, 6 combinações de rota/largura, zero erros registrados |
| Serviços em preview | PASS, 320/390/768/1440 px, FAQ por teclado, menu e CTAs |
| Preservação e whitespace | PASS; resultado e inventário abaixo |

Na retomada de 03/12, o preview HTTP/responsivo foi reexecutado; as capturas foram atualizadas, o build final foi concluído e typecheck/lint/teste de chunks foram repetidos com sucesso. A interrupção anterior por limite da revisão automática não deixou verificação bloqueada. Servidores de QA da sessão encerrados. A revisão artística e o aceite de produção continuam pendentes.

### Typecheck

`node node_modules/typescript/bin/tsc --noEmit --incremental false` — log `typecheck.txt`, com código de saída.

### Lint global

`npm run lint` — log `lint.txt`. Tabela Baseline antiga continua como aviso informativo do pacote; não foi atualizada dependência para ocultá-lo. Nenhum ignore ou regra geral foi ampliado.

### Conteúdo, SEO, i18n, homepage, cases e componentes

`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./content/__tests__/register.mjs --test --test-isolation=none --test-reporter=spec content/__tests__/*.test.ts lib/seo/__tests__/*.test.ts tests/home/*.test.ts tests/i18n/*.test.ts` — 157/157 em `unit-tests.txt`. Novos testes cobrem seis IDs, traduções completas/ausentes, quatro estados editoriais, FAQ candidata sem duplicação, ausência de fallback e igualdade dos dados públicos com o snapshot aceito.

Expectativas antigas de quatro serviços e ausência de qualquer termo “software house independente” em dados brutos foram reconciliadas com esta autorização. A proteção passa a verificar o conteúdo realmente publicado e a identidade exata do snapshot, não a ausência de um rascunho explicitamente autorizado. Negativos de documentos/SLA, titularidade, autorizações de cases e traduções não aprovadas permanecem.

### API de contato com mocks

`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test --test-isolation=none --test-reporter=spec tests/contact/contact-api.test.mjs` — 17/17 em `contact-api.txt`. Zero envio real, credenciais reais em fixtures ou alteração externa.

### Build e dados públicos do navegador

`npm run build` fora do sandbox — log `build.txt`, mesmo Next 16.1.5/Turbopack e configuração aceita. Os caminhos internos de SSG não equivalem a publicação de EN. `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test --test-isolation=none --test-reporter=spec tests/content/bundle.test.mjs` — 1/1 em `bundle-tests.txt`, após correção da importação de dados pelo formulário.

### HTTP de produção

Servidor: `npm run start -- --hostname localhost --port 3000`. `FLUXO_LOCAL_BASE_URL=http://localhost:3000 node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test --test-isolation=none --test-reporter=spec tests/i18n/http.test.mjs tests/i18n/content-http.test.mjs` — 7 grupos em `production-http.txt`. Verifica indexação existente, noindex de Serviços, ausência de drafts em HTML/RSC, query sem bypass, EN/rotas extras bloqueadas, sitemap de duas URLs, locale sem detecção de navegador, 404 e endpoint técnico preservado.

### HTTP do preview

Servidor: `npm run dev -- --hostname localhost --port 3000`. Mesma suíte editorial, com `FLUXO_CONTENT_STAGE=preview` e `tests/i18n/content-http.test.mjs` — três grupos em `preview-http.txt`. Valida os seis grupos/cópia candidata e dez perguntas/respostas fora de scripts, mantendo propriedade intelectual bloqueada e EN/rotas extras 404.

### Navegação, teclado e revisão responsiva

`FLUXO_CHROME_PATH=/usr/bin/google-chrome node tests/content/browser.mjs` (produção); acrescentar `FLUXO_CONTENT_STAGE=preview` no desenvolvimento. Chrome/Playwright já disponíveis; nada instalado. Logs/JSON: `production-browser.*` e `preview-browser.*`. Produção: seis combinações, home/cases/serviços em 390/1440. Preview: Serviços em 320/390/768/1440, seis grupos, dez FAQs, ArrowDown/Enter, menu/Escape, navegação para Cases e contato único na home. Nenhuma submissão real.

Capturas: `preview-services-320.jpg`, `-390.jpg`, `-768.jpg`, `-1440.jpg`; também produção home/cases/serviços 390/1440. Fullpage decodifica imagens lazy no navegador para evidência; aplicação não é alterada por isso. Inspeção visual real das capturas desktop/mobile confirmou hierarquia, leitura, fontes/paleta existentes e ausência de sobreposição/overflow. A composição é proposta para revisão artística, sem aprovação implícita. O indicador Next de desenvolvimento pode aparecer nas capturas de preview.

### Preservação e limites

`preservation.json` registra hashes e o delta real contra o início deste lote, incluindo arquivos untracked anteriores. A matriz de fatos e o teste de snapshot preservam narrativas/métricas e copy pública. `git diff --check` verifica whitespace. Nenhum arquivo do lote anterior foi removido.

Budgets/transferência/CWV/long tasks, dispositivos reais, Safari/Firefox, revisão nativa de inglês, mensuração dos resultados de clientes, produção externa e sistemas externos: NOT RUN / evidência pendente conforme o caso. Não declarar homologação de produção ou aceite desses budgets a partir do build local.

## Próxima dependência, sem iniciar

Revisão do fundador em `FLUXO-CONTENT-APPROVAL.md`: textos PT/EN, composição, seleção de FAQ, slugs/âncoras e fatos/métricas. SEO-008 integra o contato e localização; SEO-006/010/011/015 e publicação dependem de autorização própria. SEO-003 permanece aberta até comprovações e decisões. SEO-004 continua P0 de lançamento. Não iniciar novos IDs, liberar EN/indexação, ativar redirects ou publicar automaticamente após este lote.

## Inventário deste lote

Comparação SHA-256 contra os 523 arquivos existentes no início: **15 alterados, 508 idênticos e nenhuma remoção**. Há **39 arquivos novos** neste lote, incluindo documentação, testes e evidências. As seis exclusões antigas no status Git pertencem ao Lote 01 e não foram alteradas aqui.

Branch e HEAD preservados (`feat/fluxo-2.0-homepage`, `76705d5435dbc4ef1996adefff26c4bde6cc0552`); índice vazio e `git diff --check` PASS. Nenhum commit, push, merge, deploy ou instalação. O status final completo está em `docs/evidence/seo-content/final-git-status.txt`; hashes comparados e lista legível por máquina em `docs/evidence/seo-content/preservation.json`.

### Arquivos preexistentes alterados neste lote (15)

- `app/[locale]/servicos/page.tsx`
- `components/contact/ContactForm.tsx`
- `components/sections/ContactSection.tsx`
- `components/sections/SectionShell.tsx`
- `content/__tests__/content.test.ts`
- `content/faq.ts`
- `content/localization.ts`
- `content/messages/en.json`
- `content/selectors.ts`
- `content/services.ts`
- `content/types.ts`
- `docs/AGENT-HANDOFF.md`
- `docs/CONTENT-VALIDATION.md`
- `docs/FLUXO-SEO-AEO-GEO-IMPLEMENTATION-PLAN.md`
- `docs/SEO-ARCHITECTURE-CONTRACTS.md`

### Arquivos novos deste lote (39)

- `content/__tests__/editorial.test.ts`
- `content/page-editorial.ts`
- `content/services-page.ts`
- `docs/FLUXO-CONTENT-APPROVAL.md`
- `docs/evidence/seo-content/build.txt`
- `docs/evidence/seo-content/bundle-tests.txt`
- `docs/evidence/seo-content/contact-api.txt`
- `docs/evidence/seo-content/content-before.json`
- `docs/evidence/seo-content/final-git-status.txt`
- `docs/evidence/seo-content/initial-snapshot.json`
- `docs/evidence/seo-content/lint.txt`
- `docs/evidence/seo-content/preservation.json`
- `docs/evidence/seo-content/preview-browser.json`
- `docs/evidence/seo-content/preview-browser.txt`
- `docs/evidence/seo-content/preview-http.txt`
- `docs/evidence/seo-content/preview-server.txt`
- `docs/evidence/seo-content/preview-services-1440-fold.jpg`
- `docs/evidence/seo-content/preview-services-1440.jpg`
- `docs/evidence/seo-content/preview-services-320.jpg`
- `docs/evidence/seo-content/preview-services-390-fold.jpg`
- `docs/evidence/seo-content/preview-services-390.jpg`
- `docs/evidence/seo-content/preview-services-768.jpg`
- `docs/evidence/seo-content/production-browser.txt`
- `docs/evidence/seo-content/production-http.txt`
- `docs/evidence/seo-content/production-server.txt`
- `docs/evidence/seo-content/published-browser.json`
- `docs/evidence/seo-content/published-cases-1440.jpg`
- `docs/evidence/seo-content/published-cases-390.jpg`
- `docs/evidence/seo-content/published-home-1440.jpg`
- `docs/evidence/seo-content/published-home-390.jpg`
- `docs/evidence/seo-content/published-services-1440.jpg`
- `docs/evidence/seo-content/published-services-390.jpg`
- `docs/evidence/seo-content/typecheck.txt`
- `docs/evidence/seo-content/unit-tests.txt`
- `docs/handoffs/seo-content.md`
- `styles/services-page.css`
- `tests/content/browser.mjs`
- `tests/content/bundle.test.mjs`
- `tests/i18n/content-http.test.mjs`

### Áreas preservadas

Todos os demais 508 arquivos do snapshot permaneceram idênticos, incluindo Master Strategy, dependências, backend e contratos da API, dados públicos de home/cases/empresas/métricas, imagens e logos, tokens e motion, fundação de rotas e i18n e evidências do Lote 01. Alterações de encanamento de dados do ContactForm foram isoladas e verificadas por mocks e pelo teste de chunks; não alteram o fluxo de contato.

