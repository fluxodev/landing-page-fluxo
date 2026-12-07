# SEO-002, G1, SEO-005 e SEO-009a — execução local

OpenAI Codex · 02/12/2026 · America/Sao_Paulo. Autorização: dois textos fornecidos pelo fundador nesta sessão, sendo o segundo ampliação explícita do primeiro. Resultado local, sem homologação de produção.

## Situação das tarefas

| Tarefa | Classificação | Entrega e limite |
|---|---|---|
| SEO-002 | Concluída | Ambiente operacional, expectativa editorial reconciliada com evidência, lint localizado, typecheck/testes/build aprovados. Resend já estava instalado; nenhuma instalação foi necessária. |
| G1 | Concluída | [Contratos técnicos](../SEO-ARCHITECTURE-CONTRACTS.md): três IDs, dois locales, registro único, publicação, navegação, CTAs, serviços e fronteiras de conteúdo/SEO/contato. |
| SEO-005 | Parcialmente concluída | Arquitetura/migração técnica implementadas; Serviços é rascunho 200/noindex; copy integral, aprovação da composição e mapa de redirects permanecem pendentes. Não declarar aceite integral. |
| SEO-009a | Concluída no escopo de fundação | next-intl existente integrado, URL determina locale, raiz PT, EN reservado/bloqueado, mensagens de interface e conteúdo tipado preparados, sem duplicação de JSX. |
| SEO-009b | Pendente de aprovação | Tradução e revisão integral não executadas nem autorizadas. Internacionalização completa permanece parcial. |

SEO-006, SEO-010 e SEO-011 não foram concluídas. Metadata, sitemap, robots e JSON-LD não foram conectados aos builders. A Master Strategy não foi alterada.

## Estado Git e comparação com o plano

Inicial: `/home/augusto/landing-page-fluxo`, branch `feat/fluxo-2.0-homepage`, HEAD `76705d5435dbc4ef1996adefff26c4bde6cc0552`, índice e working tree limpos. Duas worktrees preexistentes registradas; a experimental foi somente inventariada e não modificada. Nenhuma nova branch/worktree/clone/stash/reset/clean.

O plano analisou Windows com HEAD `c4a82b54b427987f50b3b276b89e6e0ee61da8fa` e 23 caminhos locais modificados. O ambiente atual é Linux e esse número não se aplica: sete commits posteriores estão presentes, incluindo o próprio plano (`704adb3`), remoção de quote (`712614a`), empresas (`56ce931`), vitrine Alfa (`14fb039`), case/métricas Alfa (`3e27e7a`), handoff (`c4045ea`) e documentos (`76705d5`). `git diff --stat c4a82b5..HEAD` identificou 26 caminhos; todas essas entregas foram preservadas. Não foi consultado nem atualizado o remoto.

Final: mesma branch e HEAD, nenhum arquivo staged. Apenas alterações deste lote no working tree; inventário exato ao final. Nenhum commit/push/merge/deploy. `package.json`, lockfile, Resend/configurações externas, credenciais, cases/dados/métricas, SystemaGenesis, imagens oficiais e tokens preservados.

## SEO-002 — causas e correções

### Dependências e runtime

Node `25.0.0`, npm `11.6.2`; dependências físicas e lockfile: Next `16.1.5`, next-intl `4.5.7`, Resend `6.9.1`. Next requer Node >=20.9 e Resend >=20; runtime local compatível. Não havia processo Node ativo na inspeção inicial. `npm ls resend next next-intl --depth=0` confirmou que Resend já estava restaurado nesta máquina, divergindo do snapshot Windows. Nada instalado/atualizado; manifests sem diff. A versão efetiva do ambiente de deploy não foi verificada. Node 25 local não equivale a confirmação de runtime LTS em produção.

### Teste editorial

Handoff §26 e `acceleration` confirmam promoção aprovada de apps, ERP e IA. `getContactSolutions` deriva as opções de `services` e `acceleration`; não usa seletores de DOM para validar aprovação. O teste residual ainda esperava cinco opções sem esses termos. Passou a exigir sete e a presença explícita das três opções aprovadas. Adicionado negativo que temporariamente torna ERP `proposed` e `conditional`, verifica exclusão em produção/preview e restaura o estado em `finally`. Gates de descrições técnicas pendentes, serviços, empresas, cases e depoimentos continuam intactos. O formulário e seu backend não foram alterados.

### Lint

Override limitado a `marketing/instagram/scripts/export.cjs` para permitir `require` em um runner Node CommonJS que usa `registerHooks` síncrono. Todas as demais regras permanecem. Exceção de uma linha em `pieces.jsx`: `<img>` é rasterizado localmente pelo renderizador de impressão, sem servidor Next de imagens. Nenhuma exclusão global de marketing, autofix, reestruturação ou mudança no exportador; `node --check` passou. Exportação completa das peças não foi reexecutada porque não houve mudança funcional.

### Artefatos gerados

Tipos antigos de `.next` referenciavam `/quote`, já removida por trabalho anterior. `next typegen` regenerou tipos; foi removido somente o arquivo gerado/obsoleto `.next/dev/types/validator.ts` com import de quote. Builds posteriores regeneraram `.next/types`. Nenhum arquivo-fonte preexistente foi apagado para ocultar erro de tipos.

### Matriz solicitada da baseline

| Verificação | Estado anterior (plano) | Estado atual | Evidência |
|---|---|---|---|
| Dependência Resend | Ausente | PASS — 6.9.1 já instalada no início local | npm ls e lockfile; sem instalação |
| Typecheck | Bloqueado | PASS — sem erros após regenerar tipos | `seo002-typecheck.txt`; check final separado |
| Conteúdo, SEO e home | 141/142 | PASS — 143/143 na SEO-002, incluindo novo negativo | `seo002-tests.txt` |
| API com mocks | Bloqueada | PASS — 17/17 | `seo002-contact-api.txt` |
| Lint global | 14 erros e 1 aviso | PASS — 0 erros, 0 avisos ESLint | `seo002-lint.txt` |
| Build | Não homologado | PASS local — Webpack na baseline; padrão Turbopack no final | `seo002-build-webpack.txt`, `final-build.txt` |

Todos os logs estão em [evidence/seo-foundation](../evidence/seo-foundation/). `baseline-tests.txt` registra 19/20 **arquivos**, não cenários individuais: o isolamento padrão do runner Node 25 não detalhou os subtestes neste ambiente. As contagens auditáveis usam `--test-isolation=none`, infraestrutura Node já existente; nenhum framework instalado. O primeiro Turbopack no sandbox ficou em compilação sem progresso e foi interrompido (130). Webpack concluiu; Turbopack fora do sandbox concluiu. Não foi alterado o script de build nem a versão de dependências.

## G1 e mudanças estruturais

- Registro existente `lib/seo/routes.ts` reconciliado para seis versões dos IDs `home/services/cases`. Somente PT home/cases têm `published`; PT serviços é `existing`; EN é `planned`. `i18n/routing.ts` deriva os pathnames desse registro. Locales somente em `i18n/locales.ts`.
- `localePrefix: as-needed`, `localeDetection: false`, `localeCookie: false`, `alternateLinks: false`. Sem negociação por navegador/cookie ou anúncios automáticos de versões incompletas.
- Layout/documento movido para `[locale]`, com `lang` pelo parâmetro validado e `generateStaticParams`; home, cases e serviços pré-renderizados. A tabela de build mostra caminhos **internos** `/pt-BR/*` e `/en/servicos`, não URLs comerciais adicionais. Publicação real é verificada por HTTP/Proxy.
- Raiz, Cases e Serviços compartilham componentes; sem árvores JSX por idioma. `content/localization.ts` carrega mensagens de interface e define tradução tipada sem fallback comercial EN→PT.
- Header resolve links e contato por locale; MobileNavigation recebe os mesmos destinos/mensagens do servidor. Footer preserva o conteúdo PT e resolve destinos pelo contrato. Seletor público permanece ausente enquanto não houver equivalentes publicados.
- Quatro IDs de serviços existentes mantidos; `institutional-sites` e `landing-pages` acrescentados no mesmo catálogo, sem descrições inventadas e com status editorial pendente. Mapeamento para `acceleration` usa IDs, sem copiar textos aprovados.
- Serviços usa SectionShell, SectionHeader, ServiceCard, Button, Header e Footer. Seis grupos/âncoras em uma página; sites/landing pages só têm títulos aprovados no briefing. Sem textos propostos promovidos, prazos, preços, garantias ou SLA. Navegação pública não expõe o rascunho; Header de desenvolvimento permite revisão.
- SectionHeader ganhou `as="h1"` com consumidor real em Serviços; estilo existente de títulos estendido ao H1, sem valores/tokens novos. Não é composição artística definitiva.
- Cases mantém dados, vitrine, narrativas, métricas, movimento e demais seções. A única alteração de fechamento é retirar ContactSection e montar CTA com SectionShell/SectionHeader/Button e copy existente para `/#contato`, exigência de contato exclusivo na home. SEO-008 continua aberta.

## Rotas e migração

| URL externa | HTTP final | Publicação/descoberta |
|---|---|---|
| `/` | 200 | Indexabilidade e canonical existentes preservados; form único |
| `/cases` | 200 | Indexabilidade/canonical existentes preservados; sem form |
| `/servicos` | 200 | Rascunho noindex, follow; fora do sitemap e menu público |
| `/en`, `/en/services`, `/en/cases` | 404 | Gate no Proxy e nas páginas; nenhum conteúdo comercial inglês incompleto servido |
| `/services`, `/about-us`, `/quote` | 404 | Placeholders retirados; quote não reativada; nenhum redirect de migração ativo |
| `/pt-BR/cases` | 307 → `/cases` | Somente normalização do prefixo redundante de locale, sem cadeia |
| Idiomas/slugs/rotas comerciais não autorizados | 404 | Sem soft 404 nem redirecionamento para home |
| `/api/contact` GET | 405, Allow POST | JSON/contrato preservados; POST coberto por mocks |
| `/robots.txt`, `/sitemap.xml`, favicon, fonte | 200 | Infraestrutura preservada; sitemap segue com duas URLs PT |

O Proxy rejeita aliases, legados e versões planejadas, encaminhando ao 404 global. A interface 404 permanece em português enquanto EN não é publicado; o HTML global declara `pt-BR`. Publicação futura de EN exige tradução de 404, footer, formulário e conteúdo integral, além de revisão editorial. Isso não é uma versão inglesa publicada.

Mapa proposto, **pendente de aprovação**: services→servicos somente quando completo; quote→home#contato somente se aprovado; about-us sem equivalente, manter 404 ou decidir 410 após análise histórica. Registro de redirect separa pathname/fragmento e mantém propostas desabilitadas. Dados GSC/logs/backlinks não disponíveis; histórico externo não inferido.

## Correções de compatibilidade verificadas

1. Ao iniciar Next com `--hostname 127.0.0.1`, o rewrite absoluto interno de next-intl usava `localhost`, provocando uma nova passagem e 307 para a própria URL. O Proxy isolado retornava 200; servidor alinhado em `localhost` passou. Comando de QA: `npm run start -- --hostname localhost --port 3000`. Testes finais usam a origem `http://localhost:3000`; a configuração real de proxy/host da hospedagem precisa ser validada no QA de deploy. Nenhum redirecionamento de idioma do navegador foi introduzido.
2. `notFound()` sob layout por idioma produzia o shell de erro do framework antes do documento completo no HTML inicial. O bloqueio de URLs inexistentes/incompletas foi antecipado no Proxy, com documento 404 global reutilizando a composição existente. Foi necessário `experimental.globalNotFound`, disponível no Next 16.1.5 instalado; risco de atualização do framework registrado. Layout de locale estático evita converter as páginas públicas para SSR em todas as requisições. O primeiro alvo de fallback usava um locale inválido e gerava `NoFallbackError` nos logs mesmo com HTTP 404 correto; o Proxy final encaminha diretamente ao `/_not-found` gerado pelo framework. A rodada HTTP final confirmou os quatro grupos sem erros no servidor (`final-server.txt`); smoke final do navegador 404/retorno à home em `final-404-browser.txt`.
3. Exceções de SEO estritamente indispensáveis: noindex do rascunho Serviços e do 404 global. Metadata PT existente foi movida integralmente, sem reescrita estratégica; sitemap/robots e builders de metadata/JSON-LD intactos. Ajustes de testes do registro substituem expectativas das 12 rotas obsoletas, mantendo negativos de segurança/publicação.

## Verificações finais

### Typecheck — PASS

`node node_modules/typescript/bin/tsc --noEmit --incremental false` — resultado em `final-typecheck.txt`.

### Conteúdo, SEO, homepage, cases e componentes — PASS

`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./content/__tests__/register.mjs --test --test-isolation=none --test-reporter=spec content/__tests__/*.test.ts lib/seo/__tests__/*.test.ts tests/home/*.test.ts tests/i18n/*.test.ts` — 149 cenários, resultado em `final-unit-tests.txt`. Inclui publicação/autorizações, cópia aprovada, casos e métricas preservados, geometrias/motion e testes de locale, navegação e traduções sem fallback.

### Formulário e API de contato — PASS

Formulário/submit/validação estão nas suítes de home; API: `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test --test-isolation=none --test-reporter=spec tests/contact/contact-api.test.mjs` — 17 cenários em `final-contact-api.txt`, com injeção de mocks e fixtures de teste. Nenhum e-mail real, credencial real em fixture ou configuração externa alterada.

### Lint global — PASS

`npm run lint` — resultado em `final-lint.txt`; aviso informativo Baseline antigo é separado dos diagnósticos ESLint. Nenhuma atualização indiscriminada para eliminá-lo.

### Build de produção — PASS

`npm run build` (Turbopack, fora do sandbox) — `final-build.txt`. Rotas SSG em `[locale]`, API dinâmica, robots/sitemap estáticos e Proxy. Build local não é homologação de produção. A flag experimental de 404 é reportada pelo build.

### HTTP local — PASS

`FLUXO_LOCAL_BASE_URL=http://localhost:3000 node --test --test-isolation=none --test-reporter=spec tests/i18n/http.test.mjs` — `final-http-tests.txt`. Testa URLs publicadas, rascunho, 17 destinos indisponíveis/legados, raiz com Accept-Language/cookie EN, normalização PT, assets, 405 da API, sitemap e ausência de hreflang em HTML/header. Header Link de preload de fonte é permitido, alternates não.

### Navegador, navegação e revisão responsiva — PASS

`FLUXO_CHROME_PATH=/usr/bin/google-chrome node tests/i18n/browser.mjs`. Chrome real via Playwright já disponível no ambiente, sem instalar biblioteca/browser. Capturas antes em 1440/390 e depois em 320/390/768/1440; 12 combinações de página/largura, navegação Home/Cases→contato, menu/Escape/devolução de foco, ausência de overflow e uma única montagem de formulário. Genesis conferido com movimento ativo em 390/1440; demais capturas com reduced motion para estabilizar a revisão. As imagens lazy são decodificadas na sessão de teste antes das capturas fullpage, sem alteração do código da aplicação. Evidências `browser-results.json`, `browser-tests.txt` e `before-*/after-*`.

A revisão visual da home preserva headline, geometria Systema, seções e identidade; Cases preserva as três experiências e o fechamento muda somente conforme exigência de contato. Serviços continua proposta de composição reutilizada, incompleta e pendente de aprovação artística/editorial. Sem aprovação artística implícita por screenshot. Safari/Firefox, dispositivos reais, performance/CWV, Lighthouse e budgets de transferência/long tasks não medidos — NOT RUN. Não declarar esses budgets aprovados.

## Reutilização e impacto

Reutilizados: HomeExperience/HomeSections, SystemaGenesis e motor de movimento, CasesHero/ProductCase/vitrine, TestimonialSection, SectionShell/SectionHeader, ServiceCard/SkewGlassCard, Button, Header/MobileNavigation, Footer/MineralGlassFloor e NotFound. Formulário/validação/backend reaproveitados integralmente, sem alteração.

Modificados: Header/MobileNavigation/Footer para destinos por locale; SectionHeader com nível semântico; composição de Cases remove form; coleção de serviços recebe estrutura de dois grupos sem copy; registry/navigation e testes atualizados. `NotFoundPage` é a composição 404 existente movida, não um novo design.

Novos componentes de apresentação: nenhum. Novas entradas técnicas de layout e 404 são necessárias para documento por locale e status HTTP correto; Serviços é a única nova composição comercial autorizada, com componentes existentes. Nenhum token global/identidade alterado; CSS muda somente o seletor que aplica os mesmos tokens do H2 ao H1 do SectionHeader. Consumidores: home, Cases, rascunho Serviços, header desktop/mobile, footer e 404. Componentes/motion/dados de cases permanecem intactos.

## Pendências, riscos e próxima dependência

- Fundador: slugs EN finais, âncoras/contato EN, mapa de migração/quote/about-us, revisão da composição de Serviços. Copy de seis grupos, especialmente sites/landing pages, precisa SEO-007 e aprovação própria.
- SEO-009b: traduções completas tipadas, 404/interface/formulário/footer, metadata, revisão e QA; nenhuma versão EN liberada por esta fundação.
- SEO-006/010/011: integração posterior de metadata/canonical/hreflang/sitemap/JSON-LD; não conectar automaticamente o registro antigo ou assumir conteúdo completo.
- SEO-008: contato comercial completo, opções dos novos serviços e localização. O gate atual mantém apenas a home como local do formulário.
- Riscos de regressão: origem de rewrite em hospedagem diferente de localhost; recurso globalNotFound experimental; dependência dos gates de publicação; mudança de tipagem do registro afeta futuros consumidores de builders. Há cobertura local; deploy/hosts/reais browsers adicionais precisam QA próprio.
- Pré-requisitos externos de projetos/métricas, privacidade, licenças e produção continuam em seus IDs originais; aprovação artística não encerra P0 de produção.

Próxima tarefa recomendada: SEO-007, após autorização, para completar e aprovar a página de Serviços; mapa de migração depende de decisão do fundador. SEO-003/004 continuam P0 do lançamento. Não iniciar nenhum desses IDs neste lote.

## Inventário exato dos arquivos desta sessão

A lista abaixo é gerada do estado Git final, sem stage. Movimentos de home/cases/layout/404 aparecem como remoção + novo caminho porque não foi feito `git add`.

<!-- inventory -->

### Criados (inclui evidências) — 58

- `app/[locale]/cases/page.tsx`
- `app/[locale]/layout.tsx`
- `app/[locale]/not-found.tsx`
- `app/[locale]/page.tsx`
- `app/[locale]/servicos/page.tsx`
- `app/global-not-found.tsx`
- `components/layout/NotFoundPage.tsx`
- `content/localization.ts`
- `content/messages/en.json`
- `content/messages/pt-BR.json`
- `docs/SEO-ARCHITECTURE-CONTRACTS.md`
- `docs/evidence/seo-foundation/after-404-390.jpg`
- `docs/evidence/seo-foundation/after-cases-1440.jpg`
- `docs/evidence/seo-foundation/after-cases-320.jpg`
- `docs/evidence/seo-foundation/after-cases-390.jpg`
- `docs/evidence/seo-foundation/after-cases-768.jpg`
- `docs/evidence/seo-foundation/after-genesis-1440.jpg`
- `docs/evidence/seo-foundation/after-genesis-390.jpg`
- `docs/evidence/seo-foundation/after-home-1440.jpg`
- `docs/evidence/seo-foundation/after-home-320.jpg`
- `docs/evidence/seo-foundation/after-home-390.jpg`
- `docs/evidence/seo-foundation/after-home-768.jpg`
- `docs/evidence/seo-foundation/after-services-1440.jpg`
- `docs/evidence/seo-foundation/after-services-320.jpg`
- `docs/evidence/seo-foundation/after-services-390.jpg`
- `docs/evidence/seo-foundation/after-services-768.jpg`
- `docs/evidence/seo-foundation/baseline-lint.txt`
- `docs/evidence/seo-foundation/baseline-tests.txt`
- `docs/evidence/seo-foundation/before-cases-1440.png`
- `docs/evidence/seo-foundation/before-cases-390.png`
- `docs/evidence/seo-foundation/before-home-1440.png`
- `docs/evidence/seo-foundation/before-home-390.png`
- `docs/evidence/seo-foundation/browser-results.json`
- `docs/evidence/seo-foundation/browser-tests.txt`
- `docs/evidence/seo-foundation/final-404-browser.txt`
- `docs/evidence/seo-foundation/final-build.txt`
- `docs/evidence/seo-foundation/final-contact-api.txt`
- `docs/evidence/seo-foundation/final-git-status.txt`
- `docs/evidence/seo-foundation/final-http-tests.txt`
- `docs/evidence/seo-foundation/final-lint.txt`
- `docs/evidence/seo-foundation/final-server.txt`
- `docs/evidence/seo-foundation/final-typecheck.txt`
- `docs/evidence/seo-foundation/final-unit-tests.txt`
- `docs/evidence/seo-foundation/seo002-build-webpack.txt`
- `docs/evidence/seo-foundation/seo002-build.txt`
- `docs/evidence/seo-foundation/seo002-contact-api.txt`
- `docs/evidence/seo-foundation/seo002-lint.txt`
- `docs/evidence/seo-foundation/seo002-tests.txt`
- `docs/evidence/seo-foundation/seo002-typecheck.txt`
- `docs/handoffs/seo-foundation.md`
- `i18n/locales.ts`
- `i18n/request.ts`
- `i18n/routing.ts`
- `proxy.ts`
- `styles/fonts.ts`
- `tests/i18n/browser.mjs`
- `tests/i18n/http.test.mjs`
- `tests/i18n/routing.test.ts`

### Modificados — 20

- `components/layout/Footer.tsx`
- `components/layout/Header.tsx`
- `components/layout/MobileNavigation.tsx`
- `components/sections/SectionShell.tsx`
- `content/__tests__/content.test.ts`
- `content/home-sections.ts`
- `content/services.ts`
- `content/types.ts`
- `docs/AGENT-HANDOFF.md`
- `docs/FLUXO-SEO-AEO-GEO-IMPLEMENTATION-PLAN.md`
- `eslint.config.mjs`
- `lib/navigation.ts`
- `lib/seo/__tests__/json-ld.test.ts`
- `lib/seo/__tests__/metadata.test.ts`
- `lib/seo/__tests__/routes.test.ts`
- `lib/seo/routes.ts`
- `marketing/instagram/src/pieces.jsx`
- `next.config.ts`
- `styles/home-sections.css`
- `tests/home/contact-with-globe.test.ts`

### Removidos nos caminhos anteriores — 6

- `app/about-us/page.tsx`
- `app/cases/page.tsx`
- `app/layout.tsx`
- `app/not-found.tsx`
- `app/page.tsx`
- `app/services/page.tsx`
