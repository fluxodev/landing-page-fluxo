# Lote 03 — Integração SEO, conteúdo, conversão e idiomas

OpenAI Codex · início em 03/12/2026, retomada em 04/12/2026 · America/Sao_Paulo. Implementação e homologação exclusivamente locais. Sem commit, push, merge, deploy, instalações ou alterações externas.

**Fechamento local em 04/12/2026:** conteúdo e traduções integrados; build, typecheck, lint, 164 testes unitários, 17 testes de API, 8 grupos HTTP, 1 teste de chunks, 5 checks de preview e 24 combinações responsivas passaram. Fluxos de teclado, idiomas, contato com mocks, pré-seleção, Genesis EN/reduced-motion e fallback sem JS validados. Servidores de QA encerrados. Nenhum aceite de produção, performance de campo ou ativação de analytics é presumido.

## Autorização e decisões

As decisões do Lote 03 prevalecem sobre os estados históricos dos Lotes 01/02. O fundador aprovou textos comerciais PT/EN, composição de Serviços, seis cards, FAQ 4/14, resposta específica de código-fonte, slugs e migrações, GA4 e Search Console. Registrar aprovação por ID/campo em `../FLUXO-CONTENT-APPROVAL.md`; nenhum fato, autorização externa, SLA ou depoimento pendente recebeu aprovação automática.

O fundador confirmou expressamente a confiabilidade e preservação das métricas existentes. Isso é confirmação do fundador, **não verificação independente**. Classificações externas, direitos, períodos e métodos de mensuração continuam pendentes quando não documentados; indicadores e narrativas públicas PT não foram alterados.

## Base e preservação

Branch `feat/fluxo-2.0-homepage`; HEAD `76705d5435dbc4ef1996adefff26c4bde6cc0552`. Início com 128 caminhos locais anteriores e índice vazio. Snapshot SHA-256 de 562 arquivos e exportação dos conteúdos em `../evidence/seo-integration/initial-snapshot.json` e `content-before.json`. Master Strategy, dependências, configurações de Resend/segredos e ativos oficiais preservados. Nenhuma branch/worktree criada.

## Entrega e estados individuais das 17 issues

“Concluída” abaixo se refere ao escopo autorizado de implementação e homologação local, sem afirmar deploy ou indexação real. As pendências externas relevantes mantêm as respectivas issues parciais.

| Issue | Estado | Evidência / limite |
|---|---|---|
| SEO-001 | Concluída | Governança anterior aceita; snapshots/diff e preservação renovados neste lote. |
| SEO-002 | Concluída | Fundação aceita; typecheck, lint, testes e build repetidos. |
| SEO-003 | Parcialmente concluída | Confirmação expressa do fundador registrada; indicadores preservados. Classificações, autorizações externas e documentação independente ainda pendentes. |
| SEO-004 | Pendente | Reservada para conformidade/licenças e decisões de privacidade; não homologada neste lote. |
| SEO-005 | Concluída | Seis rotas locais completas, contato só nas homes, navegação, migrações e 404 reais. |
| SEO-006 | Parcialmente concluída | Metadata/OG/canonical local completos. Normalização externa www/apex/HTTPS não homologada: consultas HTTP ao host público não conectaram neste ambiente. |
| SEO-007 | Concluída | Dois eixos, seis grupos e seis cards aprovados; IDs canônicos, Hero e footer integrados. |
| SEO-008 | Parcialmente concluída | Interface, opções, erros, telefone internacional, pré-seleção, sucesso contratual e testes locais completos. Aceite de privacidade SEO-004 e homologação operacional externa permanecem. |
| SEO-009 | Concluída | Seis versões PT/EN locais, traduções aprovadas, seletor, âncoras, atributos e 404. Capturas reais PT preservadas conforme autorização. |
| SEO-010 | Parcialmente concluída | Sitemap/robots/hreflang e gates locais completos; normalização de host e rastreamento em hospedagem/WAF ainda não homologados. |
| SEO-011 | Concluída | Grafo mínimo factual, seis serviços em âncoras reais e serialização segura; testes locais. Validadores externos NOT RUN, sem promessa de rich result. |
| SEO-012 | Concluída | Quatro FAQs na home e quatorze em Serviços, PT/EN, HTML inicial e teclado. |
| SEO-013 | Parcialmente concluída | Fallbacks/motion anteriores preservados; budgets/CWV e homologação de performance reservados para a tarefa própria. |
| SEO-014 | Parcialmente concluída | Dez eventos, consentimento/configuração, allowlist e deduplicação implementados. Coleta desativada; ID, privacidade e validação da propriedade Google pendentes. |
| SEO-015 | Parcialmente concluída | Entidade Campinas/SP/Brasil consistente e revisão oficial de bots documentada; decisão de treinamento e acesso efetivo em hospedagem pendentes. Sem GBP/endereço inventado. |
| SEO-016 | Pendente | Reservada para homologação final e preparação de release. Os testes locais deste lote não encerram seu aceite. |
| SEO-017 | Adiada | Sem blog, central editorial, CMS, artigo ou rota futura. |

## Rotas disponíveis, indexabilidade e migração

| Página | PT-BR | EN | Estado local do build de produção |
|---|---|---|---|
| Home | `/` | `/en` | 200, indexáveis, autocanônicas, formulário único por idioma |
| Serviços | `/servicos` | `/en/services` | 200, indexáveis após gates integrados, seis grupos e 14 FAQs |
| Cases | `/cases` | `/en/cases` | 200, indexáveis, mesmos fatos, indicadores e imagens |

`published` no registro significa disponibilidade técnica local autorizada, não deploy executado. Todas as versões derivam dos três IDs `home/services/cases` em `lib/seo/routes.ts`. Os caminhos internos `[locale]/servicos` mostrados pelo build não são slugs públicos adicionais.

- `/services` → `/servicos`: 308, destino 200, sem cadeia.
- `/quote` → `/#contato`: 308, fragmento exato preservado, sem página de orçamento.
- `/about-us`, idiomas inexistentes, `/en/servicos`, Sobre, Contato independente, privacidade não autorizada, blog, serviço/case individual e demais caminhos não registrados: 404 real, sem redirect indiscriminado.
- `/pt-BR/cases` normaliza o prefixo redundante uma vez (307) para `/cases`; não cria equivalente duplicado.
- Endpoints técnicos: `/api/contact`, `/robots.txt`, `/sitemap.xml`, `/og`, assets e documento 404. `/og` é a imagem social, não página comercial; Proxy permite esse endpoint explicitamente.

Desenvolvimento, `VERCEL_ENV=preview` ou `FLUXO_PREVIEW=true`: HTML e header `X-Robots-Tag: noindex, nofollow`; sitemap vazio. Robots permite ler o noindex e não anuncia sitemap nesse ambiente. Na produção elegível, robots mantém acesso público, exclui API/laboratório e declara o sitemap. Não foi criada regra específica de treinamento.

## Metadata, sitemap, hreflang e imagem social

`buildDefaultMetadata` e `buildRouteMetadata` substituem literais antigos. Um domínio de referência (`https://sejafluxo.com`), sem keywords e sem OG legado. Cada versão recebe title/description aprovados, canonical próprio, `pt-BR/en/x-default` recíprocos, OG completo (`pt_BR`/`en_US`), Twitter `summary_large_image`, autoria institucional e logo oficial. `x-default` aponta à página PT equivalente. O Next normaliza a escrita da raiz sem barra no HTML; a URL absoluta é equivalente à raiz com barra, validada pelo parser de URL.

Sitemap deriva exclusivamente de versões publicadas no registro. São seis `<loc>`, com alternates iguais aos do HTML. Sem datas artificiais, fragmentos, redirects, API, erros ou páginas futuras. A imagem `/og` é PNG 1200×630, composta com logo oficial intacto e cores Mineral Flow isoladas no endpoint; não redigita a logotipia nem usa o ícone de aplicativo. Nenhum token global foi alterado. `seo-pages.json` registra os metadados e grafos efetivamente recebidos do localhost; `og.png` preserva o resultado gerado.

### Metadata por página e idioma

| Rota / idioma | Title | Description | H1 |
|---|---|---|---|
| `/` · pt-BR | Software house em Campinas \| FLUXO | Software sob medida, integrações, aplicativos, sites profissionais e landing pages. FLUXO: software house em Campinas com atendimento a empresas de todo o Brasil. | Software sob medida. Negócios em evolução. |
| `/servicos` · pt-BR | Software sob medida e criação de sites \| FLUXO | Conheça os serviços da FLUXO: sistemas personalizados, integrações, automação, aplicativos, manutenção, sites institucionais e landing pages. Orçamento conforme escopo. | Software sob medida e presença digital para o seu negócio. |
| `/cases` · pt-BR | Cases e Projetos de Software \| FLUXO | Conheça projetos e experiências digitais apresentados pela FLUXO, com contexto, desafios e soluções descritos para cada trabalho. | Solucionamos dores e criamos oportunidades reais. |
| `/en` · en | Software Development Company in Brazil \| FLUXO | FLUXO develops custom software, integrations, mobile apps, professional websites and landing pages. Based in Campinas, working with businesses operating in Brazil. | Custom software. Evolving businesses. |
| `/en/services` · en | Custom Software and Website Development \| FLUXO | Explore custom business systems, API integration, automation, mobile apps, maintenance, websites and landing pages from FLUXO in Brazil. Proposals are scoped to your needs. | Custom software and digital presence for your business. |
| `/en/cases` · en | Software Projects and Case Studies \| FLUXO | Explore digital projects and experience presented by FLUXO, with context, challenges and the solutions described for each initiative. | We address challenges and create real opportunities. |

## Conteúdo aprovado, tradução e FAQ

A página de Serviços conserva a composição aprovada, agora comum aos dois idiomas e ao build de produção, sem ramo visual duplicado de rascunho. Consultoria, auditoria, segurança, Cloud/DevOps, ERP e IA continuam agrupados; nenhuma subrota foi criada. A home deriva os seis cards do catálogo, na ordem aprovada, com descrição exata do Hero e subtítulo institucional aprovados. H1/CTA PT, geometria, paleta, Inter e movimento permanecem.

Os seletores ainda distinguem approved/proposed/pending/conditional. Só os seis serviços, suas linhas aprovadas, os textos de página e as 18 FAQs selecionadas foram promovidos no alcance pertinente. `cs-del-docs-support`, depoimentos, e-mail comercial e permissões/fatos condicionais continuam bloqueados. Candidatas de FAQ não selecionadas não são publicadas automaticamente.

Traduções se projetam sobre os fatos canônicos via `content/localized.ts`; números, unidades, nomes próprios, imagens, permissões e estrutura permanecem nas fontes existentes. Não há segunda árvore JSX ou catálogo comercial. Provider next-intl recebe apenas mensagens de navegação. Ausência de tradução comercial aprovada não recorre ao PT; testes cobrem remoção, texto vazio e estado não aprovado. As imagens reais Korus/UNE mantêm o conteúdo PT original, com alt/legendas EN, conforme autorização para não simular evidências traduzidas. As interfaces conceituais React, seus rótulos e atributos acessíveis foram traduzidos.

Seletor PT/EN no Header desktop/mobile: idioma atual identificado, teclado, página equivalente e hashes conhecidos; nenhum parâmetro de formulário é carregado ao trocar idioma. Navegação não negocia idioma pelo navegador/cookie. O 404 global lê apenas o locale controlado pelo Proxy e retorna o documento/metadata correspondentes, sem anunciar uma rota comercial adicional.

### FAQs publicadas — fonte única PT/EN

| Página | ID | Pergunta PT | Question EN |
|---|---|---|---|
| home | `faq-what-fluxo-does` | O que é a FLUXO? | What is FLUXO? |
| home | `faq-service-area` | Onde a FLUXO atende? | Where does FLUXO work? |
| home | `faq-how-to-hire` | Como começo uma conversa com a FLUXO? | How can I start working with FLUXO? |
| home | `faq-how-development-works` | Como funciona o processo de desenvolvimento? | How does the development process work? |
| services | `faq-budget` | Quanto custa desenvolver um software sob medida? | How much does custom software development cost? |
| services | `faq-timeline` | Quanto tempo demora para desenvolver um software? | How long does software development take? |
| services | `faq-spreadsheets` | É possível transformar planilhas em um sistema? | Can spreadsheets be turned into a business system? |
| services | `faq-integrations` | É possível integrar o novo sistema com o ERP, CRM ou ferramentas que já usamos? | Can FLUXO integrate systems we already use? |
| services | `faq-intellectual-property` | A quem pertence o código-fonte e como ficam os dados do projeto? | Who owns the source code and how is project data handled? |
| services | `faq-maintenance` | A FLUXO acompanha o software depois do lançamento? | Does FLUXO support software after launch? |
| services | `faq-business-websites` | A FLUXO desenvolve sites institucionais? | Does FLUXO develop business websites? |
| services | `faq-site-vs-landing` | Qual a diferença entre um site e uma landing page? | What is the difference between a business website and a landing page? |
| services | `faq-website-budget` | Quanto custa desenvolver um site profissional? | How much does a professional website cost? |
| services | `faq-site-whatsapp` | É possível integrar um site ao WhatsApp? | Can a website connect to WhatsApp? |
| services | `faq-website-maintenance` | A FLUXO oferece manutenção de sites? | Does FLUXO offer website maintenance? |
| services | `faq-custom-erp` | Vocês desenvolvem sistemas ERP sob medida? | Do you develop custom ERP systems? |
| services | `faq-ai-agents` | Vocês desenvolvem agentes de inteligência artificial? | Do you develop AI agents? |
| services | `faq-apps-platforms` | Vocês desenvolvem aplicativos e plataformas digitais? | Do you develop apps and digital platforms? |

As respostas completas estão em `content/faq.ts` e no HTML inicial. O componente existente `Accordion` conserva estados, foco e ArrowUp/ArrowDown/Home/End/Enter. FAQPage não é emitido nas páginas: o Google documentou a retirada do recurso de FAQ dos resultados; não há benefício de rich result que justifique seu uso aqui. O conteúdo semântico permanece íntegro. [Atualizações oficiais do Google Search](https://developers.google.com/search/updates).

## Contato e conversão

Formulário somente em `/` e `/en`, ancorado em `#contato/#contact`. Nove opções, mesmas entradas/aliases aceitos anteriormente, acrescidas de `institutional-sites` e `landing-pages` no mapa conhecido da API. ERP, IA e aplicativos são apresentações das capacidades; não renomeiam IDs canônicos. Opções dependem do gate do grupo aprovado, sem depender dos cards antigos removidos.

Interface, labels, placeholders, validações e estados PT/EN completos. Telefones continuam aceitando caracteres usuais e 8–15 dígitos, incluindo código internacional, sem máscara exclusivamente brasileira. Erros da API são tratados pelos códigos e associados aos campos com mensagens localizadas; texto arbitrário do servidor não é encaminhado ao visitante. `accepted_by_provider` com HTTP de sucesso, `ok=true` e `code=ACCEPTED` continua sendo requisito para sucesso e lead.

CTAs com pré-seleção usam a opção explícita `Button.reloadDocument`, com consumidores nos seis cards e grupos de Serviços, para inicializar a seleção pela URL também quando o visitante já está na home. O fragmento de contato evita repetir Genesis; links comuns continuam client-side. CTAs podem passar somente um dos seis IDs não pessoais em `?service=...`; o formulário o mapeia ao valor legado aceito. Queries desconhecidas são ignoradas; troca de idioma descarta todas. Nenhum campo é acrescentado à URL. O formulário declara POST explicitamente para impedir GET nativo com campos em URL quando JS está desativado. Nesse cenário, o aviso localizado oferece WhatsApp; a API mantém contrato JSON (não foi recriado um backend paralelo).

Permanecem Resend, limites, Origin, honeypot, rate limiting, validações, resposta e isolamento do sender. Somente o mapa de serviços conhecidos foi ampliado; credenciais/configurações externas não foram alteradas. Testes com mocks e interceptações do navegador, zero envios reais. Política/base legal/retenção/controlador/licenças não foram homologados: SEO-004 permanece aberta.

## Dados estruturados e identidade GEO

Um grafo por documento com uma `Organization` e um `WebSite` de IDs estáveis entre idiomas; WebSite bilíngue e página com `inLanguage` específico. Cases usa `CollectionPage`, sem classificar projetos como clientes nem inferir Review/ratings. Serviços acrescenta `OfferCatalog` e seis `Service`, com IDs/URLs em âncoras reais, `provider` na mesma Organization e conteúdo derivado do catálogo aprovado. Nenhum preço ou URL individual fictícia. Sem BreadcrumbList emitido onde não há breadcrumb visual.

Campinas, São Paulo e atendimento a empresas de todo o Brasil aparecem de forma coerente no conteúdo e schema. Somente o perfil Instagram previamente aprovado e o logo oficial foram acrescentados à configuração institucional. Não há endereço, sede estrangeira, telefone inventado, CNPJ, founder/Person, LocalBusiness, avaliação, garantia de ranking ou promessa de citação.

### Política de bots — avaliação, sem alterar treinamento

| Agente | Função documentada / decisão neste lote |
|---|---|
| Googlebot | Pesquisa/indexação; acesso público mantido. [Documentação oficial](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers). |
| Bingbot | Rastreamento para índice Bing; acesso público mantido. [Bing Webmaster](https://www.bing.com/webmasters/help/?topicid=cb7c31ec). |
| OAI-SearchBot | Descoberta na pesquisa do ChatGPT; não equivale a treinamento. |
| GPTBot | Uso potencial para treinamento; decisão específica continua com o fundador. |
| ChatGPT-User | Acesso iniciado pelo usuário; distinto do rastreador automático de pesquisa. [OpenAI, fonte dos três agentes](https://developers.openai.com/api/docs/bots). |
| PerplexityBot / Perplexity-User | Pesquisa/descoberta e acesso solicitado pelo usuário são descritos separadamente. [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers). |
| Google-Extended | Token de controle de uso para produtos de IA, separado da inclusão na Pesquisa Google. Decisão de treinamento não foi tomada pelo agente. [Google](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers). |

A política genérica de acesso às páginas públicas foi mantida, sem criar novas permissões ou bloqueios específicos para treinamento. Acesso real por CDN/WAF e inclusão/citações não foram homologados. Sem GBP, páginas geográficas, llms.txt ou instruções artificiais para respostas de IA.

## Mensuração e Search Console

Integração isolada em `lib/analytics/events.ts` e `components/analytics/Analytics.tsx`, sem biblioteca nova e sem GTM/container. O carregador oficial gtag do GA4 só pode iniciar com todas as condições: ambiente Vercel production, Measurement ID válido, privacidade aprovada, confirmação de configuração manual de eventos e consentimento de runtime. Nenhum default fictício, coleta, cookie, fila de eventos anterior ao consentimento ou erro quando o ID está ausente.

Variáveis previstas, sem valores inseridos em arquivos: `NEXT_PUBLIC_GA4_MEASUREMENT_ID`, `NEXT_PUBLIC_ANALYTICS_PRIVACY_APPROVED`, `NEXT_PUBLIC_GA4_MANUAL_EVENTS_CONFIRMED`. As três estão ausentes na configuração local verificada. Consentimento futuro usa `updateAnalyticsConsent(granted)`; não foi criado banner/política sem o aceite da SEO-004. Revogação desabilita a propriedade e interrompe o transporte. Antes de ativar, o responsável deve completar tratamento, consentimento/retenção e configuração externa; isso não foi homologado pelo teste unitário.

| Evento | Gatilho e proteção |
|---|---|
| page_view | Página canônica/idioma reconhecidos; mesmo caminho consecutivo não duplica; hash/query não gera nova página. |
| cta_click | Link de CTA, posição controlada; não vira lead. |
| service_click | Interação em grupo/âncora de serviço, ID permitido. |
| case_view | Título de case visível ao menos 50% por 750 ms; uma vez por case/caminho, sem evento tardio após sair da rota. |
| form_start | Primeiro preenchimento real ou seleção, sem ler/enviar valor. |
| form_submit | Tentativa efetiva, com bloqueio de clique duplo durante pendência. |
| generate_lead | Somente sucesso completo do contrato do provedor; ausente em validação, falha, spam ou 200 incompleto. |
| whatsapp_click | Link para WhatsApp, sem número ou texto da conversa nos parâmetros. |
| email_click | Link mailto quando houver canal aprovado; não ativa canal condicional. |
| language_change | Mudança para idioma distinto, sem query de formulário. |

Payload com allowlist: page_id, locale, service_id, case_id, cta_position, target_locale e URL canônica conhecida, sem query/fragmento. Nome, e-mail, telefone, empresa, mensagem, conteúdo DOM e URL arbitrária não entram. Referrer é suprimido no payload. O evento manual page_view exige desligar a medição aprimorada de alterações de histórico no GA4; eventos automáticos de formulário/cliques externos também devem ser revistos para não duplicar os manuais. A flag de confirmação não foi habilitada. [Orientação oficial de pageviews](https://developers.google.com/analytics/devguides/collection/ga4/views?client_type=gtag), [política de dados pessoais](https://support.google.com/analytics/answer/6004245?hl=en).

Search Console: nenhum arquivo/tag/metadata de verificação foi localizado no checkout; nada foi removido ou substituído. Consulta DNS pública encontrou registro TXT de verificação Google, sem divulgar seu valor e sem alterar DNS. Isso é indício público, não valida propriedade, titularidade, acesso à conta ou estado de indexação. Nenhuma propriedade criada, Google modificado ou sitemap submetido.

### Checklist para o deploy futuro autorizado

1. Validar na conta a propriedade existente, método efetivo e responsáveis; preservar a verificação vigente.
2. Confirmar HTTPS e www→apex na Vercel/DNS, sem cadeias e com canonicals coerentes. As consultas HTTP externas desta sessão não conectaram; o resultado não prova defeito no site público.
3. Inspecionar seis URLs reais, sitemap/robots/headers/hreflang e acessibilidade por crawlers/WAF.
4. Submeter o sitemap à propriedade existente e acompanhar cobertura, sem presumir indexação.
5. Registrar baseline GSC por período/consulta/página/país/dispositivo, sem números inventados.
6. Somente após SEO-004/configuração/consentimento, validar GA4 no ambiente autorizado e conferir eventos/duplicação sem PII.

## Reutilização, componentes e riscos

Reutilizados: SectionShell/SectionHeader, Header/MobileNavigation/Footer, Button, ServiceCard, SkewGlassCard, SpotlightCard, HorizontalScrollSection, FaqSection/Accordion, ContactSection/ContactForm/Dropdown, ProductCase, ProjectPreview, next-intl, builders/serialização JSON-LD e API/Resend existentes.

Novas responsabilidades: `LanguageSwitcher` (navegação acessível por idioma), `Analytics` (carregamento condicionado e delegação dos eventos); `ProjectLogo` foi extraído do módulo de demos existente para impedir que a ilha client importe todo o conteúdo de demonstração/tradução. Não é uma segunda apresentação de logo. Novos módulos de dados `localized.ts`, `project-interface.ts`, mensagens de contato e eventos isolam tradução, fatos e transporte. Não há componentes duplicados por idioma.

Adaptações compartilhadas: Header acomoda seletor; no mobile, contato fica no menu e no CTA principal da home, evitando overflow. Dropdown admite valor controlado para pré-seleção. A identificação do caminho da home em Genesis é fornecida pelo registro por locale; tempos, engine, geometrias e paletas permanecem iguais. O foco de ponteiro em cards não deve reposicionar o link entre pointerdown e click; o reveal por teclado deve continuar. Este caso foi acrescentado à validação. Nenhum loop/motion novo, token, fonte ou ativo oficial foi alterado.

Consumidores afetados: seis versões, Header/Footer e 404, seção de soluções, contato, catálogo/FAQ e SEO. Os maiores riscos restantes são ativação indevida de mensuração, configuração do host real, futuras alterações nas traduções sem repetir gates, contratos/autorização factual e performance no ambiente de release. Budgets não foram ampliados. A composição de Serviços já foi aprovada; não foi solicitada aprovação artística repetida.

## Matriz de verificação e comandos

| Verificação | Estado | Evidência / limite |
|---|---|---|
| Typecheck independente | PASS | `typecheck.txt`, saída 0; build também verifica TypeScript. |
| Lint global | PASS | `lint.txt`, 0 erros/avisos; aviso informativo de base Baseline antiga, sem atualização de dependências. |
| Conteúdo, SEO, i18n, home/cases/componentes e eventos | PASS | `unit-tests.txt`, 164/164, 16 suítes. |
| API de contato com mocks | PASS | `contact-api.txt`, 17/17; limites, spam, Origin, rate limit e falhas do provedor. |
| Build de produção Next 16.1.5/Turbopack | PASS | `build.txt`; compilação, TypeScript e geração das páginas. |
| Chunks sem cláusulas/traduções não aprovadas | PASS | `bundle.txt`, 1/1; inclui a linha de documentação/suporte e traduções candidatas. |
| HTTP local de produção | PASS | `http.txt`, 8/8 grupos; seis páginas e rotas/endpoint/headers/XML/metadados. |
| Preview / desenvolvimento | PASS | `preview-http.json`, cinco checks de noindex/header, robots e sitemap vazio. |
| Chrome responsivo | PASS | `browser.json` e `browser.txt`, 24 combinações (6 rotas × 4 larguras), zero overflow/erros JS registrados. |
| Menu, seletor, hashes, FAQ por teclado | PASS | Chrome; Escape retorna foco, equivalência de página/âncoras e descarte de queries. |
| Formulários PT/EN e eventos | PASS | Browser intercepta todos os POSTs; erro/422/429/503/200 incompleto/sucesso; cliques duplos e um lead apenas após aceitação. Nenhum e-mail real. |
| Pré-seleção na mesma home e vinda de Serviços | PASS | Fluxo de ponteiro corrigido; serviço selecionado e foco de contato, sem dados pessoais em URL. |
| Genesis EN e reduced motion | PASS | Chrome normal e mudança para reduce; elegibilidade por home do locale, mesmos tempos/engine. |
| Sem JavaScript | PASS limitado | Conteúdo inicial/formulário e aviso acessíveis; POST explícito evita GET com campos. Submissão JSON requer JS; WhatsApp é o fallback. Não é homologação integral da aplicação sem JS. |
| Métricas/narrativas/imagens/autorização | PASS | `facts-preservation.json`, comparação exata contra snapshot e hashes de arquivos/ativos. Confirmação do fundador distinta de verificação independente. |
| Host público www/apex/HTTPS | BLOCKED | HTTP fetch/curl sem conexão neste ambiente; resultado não diagnostica a infraestrutura real. Nenhuma alteração externa. |
| Search Console, propriedade e baseline | NOT RUN | Sem acesso à conta; TXT público observado, sem validar propriedade ou indexação. |
| Coleta real / Google DebugView | BLOCKED | ID ausente e condições de privacidade/consentimento/configuração não satisfeitas. Zero requisição externa no teste. |
| Schema Markup Validator / Rich Results Test externos | NOT RUN | Validação local de sintaxe, IDs, relações, idioma, fatos e segurança passou. |
| Safari, Firefox e dispositivos físicos | NOT RUN | Sem instalação de navegadores ou frameworks. |
| Budgets, transferência, long tasks e CWV de campo | NOT RUN | Reservados a SEO-013/016; nenhum limite ampliado e nenhuma homologação p75 presumida. |
| Git, arquivos anteriores e whitespace | PASS | `preservation.json`, `final-git-status.txt`, branch/HEAD/index e `git diff --check`. |

### Typecheck

`node node_modules/typescript/bin/tsc --noEmit --incremental false`

### Lint global

`npm run lint`

### Testes unitários integrados

`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./content/__tests__/register.mjs --test --test-isolation=none --test-reporter=spec content/__tests__/*.test.ts lib/seo/__tests__/*.test.ts tests/home/*.test.ts tests/i18n/*.test.ts tests/integration/*.test.ts`

Expectativas antigas que exigiam Serviços/EN bloqueados, nove FAQs na home ou cards ERP/IA foram reconciliadas com a autorização do Lote 03. Não se removeram os testes de URLs/segurança, contratos do provedor, gates, métrica/narrativa ou privacidade; foram acrescentadas provas de aprovação seletiva, ausência de tradução e fatos exatos. Os logs `*-initial.txt` registram o estado intermediário, não o aceite final. O diagnóstico adicional de browser isolou o deslocamento de foco do card e a seleção em navegação para a própria home; ambos foram corrigidos e a matriz final passou.

### API com mocks

`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test --test-isolation=none --test-reporter=spec tests/contact/contact-api.test.mjs`

### Build e chunks

`npm run build` fora do sandbox, conforme necessidade de execução Turbopack já observada nos lotes anteriores. Depois:

`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./content/__tests__/register.mjs --test --test-isolation=none --test-reporter=spec tests/content/bundle.test.mjs`

### HTTP de produção e preview

Produção: `npm run start -- --hostname localhost --port 3000` e:

`FLUXO_LOCAL_BASE_URL=http://localhost:3000 node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./content/__tests__/register.mjs --test --test-isolation=none --test-reporter=spec tests/i18n/http.test.mjs`

Desenvolvimento: `npm run dev -- --hostname localhost --port 3001`; verificação de `/`, `/en/services`, 404, robots e sitemap em `preview-http.json`. Não houve POST ao serviço real nesses checks.

### Navegador e capturas

`FLUXO_CHROME_PATH=/usr/bin/google-chrome node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./content/__tests__/register.mjs tests/integration/browser.mjs`

Chrome/Playwright já existentes, nada instalado. Os entrypoints antigos de browser em `tests/content` e `tests/i18n` encaminham ao teste integrado, preservando comandos anteriores. Interceptação impede envio real de formulário; rede externa é bloqueada e registrada. O teste final completo passou; o log `browser-dev-interactions.txt` contém diagnóstico anterior ao ajuste do seletor de teste de noscript (o elemento era visível, mas o seletor textual o ignorava). O teste final usa o elemento real.


## Capturas e revisão visual

| Página / idioma | 320 px | 390 px | 768 px | 1440 px |
|---|---|---|---|---|
| home · pt-BR | [320](../evidence/seo-integration/pt-BR-home-320.jpg) | [390](../evidence/seo-integration/pt-BR-home-390.jpg) | [768](../evidence/seo-integration/pt-BR-home-768.jpg) | [1440](../evidence/seo-integration/pt-BR-home-1440.jpg) |
| services · pt-BR | [320](../evidence/seo-integration/pt-BR-services-320.jpg) | [390](../evidence/seo-integration/pt-BR-services-390.jpg) | [768](../evidence/seo-integration/pt-BR-services-768.jpg) | [1440](../evidence/seo-integration/pt-BR-services-1440.jpg) |
| cases · pt-BR | [320](../evidence/seo-integration/pt-BR-cases-320.jpg) | [390](../evidence/seo-integration/pt-BR-cases-390.jpg) | [768](../evidence/seo-integration/pt-BR-cases-768.jpg) | [1440](../evidence/seo-integration/pt-BR-cases-1440.jpg) |
| home · en | [320](../evidence/seo-integration/en-home-320.jpg) | [390](../evidence/seo-integration/en-home-390.jpg) | [768](../evidence/seo-integration/en-home-768.jpg) | [1440](../evidence/seo-integration/en-home-1440.jpg) |
| services · en | [320](../evidence/seo-integration/en-services-320.jpg) | [390](../evidence/seo-integration/en-services-390.jpg) | [768](../evidence/seo-integration/en-services-768.jpg) | [1440](../evidence/seo-integration/en-services-1440.jpg) |
| cases · en | [320](../evidence/seo-integration/en-cases-320.jpg) | [390](../evidence/seo-integration/en-cases-390.jpg) | [768](../evidence/seo-integration/en-cases-768.jpg) | [1440](../evidence/seo-integration/en-cases-1440.jpg) |

As capturas completas foram atualizadas no build final; versões de primeira dobra em 390/1440 também estão disponíveis com sufixo `-fold.jpg`. Revisão visual real confirmou leitura e hierarquia em mobile/desktop, seletor sem sobreposição, composição aprovada de Serviços e preservação visual de Home/Cases. Os testes verificaram as demais larguras e ausência de overflow. Antes/depois da home: capturas publicadas do Lote 02 em `../evidence/seo-content/published-home-{390,1440}.jpg` versus `pt-BR-home-{390,1440}.jpg` deste lote. Imagem social gerada: [og.png](../evidence/seo-integration/og.png). Imagens lazy foram decodificadas no navegador para as capturas, sem alterar a aplicação.

## Bloqueadores, decisões pendentes e próxima ação

- SEO-004: conformidade, licenças, operação e texto de privacidade; nenhum aceite jurídico presumido.
- SEO-003: classificações/autorizações externas e documentação independente pendentes; confiabilidade dos indicadores confirmada pelo fundador e valores preservados.
- GA4: falta Measurement ID, além das condições de ativação de privacidade/consentimento/configuração externa. **Informação a fornecer para a etapa futura: Measurement ID do GA4.** Coleta continua desativada.
- Search Console: propriedade existente não acessada; validação de conta/baseline e submissão somente em etapa autorizada.
- Host/CDN/WAF e políticas específicas de treinamento: sem alteração externa, decisões do fundador preservadas.
- SEO-013/016: performance, budgets, ambientes e release final reservados; nenhum deploy está autorizado por esta entrega.

Próxima ação recomendada: tratar as pendências reservadas de SEO-003/004/013/016 e a configuração externa pertinente antes de qualquer publicação autorizada. Não iniciar automaticamente outra issue, ativar GA4, cadastrar GBP, instalar ferramentas ou executar Git/deploy. O lote termina com os servidores de QA encerrados e os arquivos locais disponíveis para revisão.

## Inventário exato do Lote 03

Estado inicial: **128 caminhos locais anteriores**. Estado final: **239 caminhos no status completo do Git**, incluindo o trabalho anterior. Comparação com os **562 arquivos existentes no início deste lote**: **75 modificados**, **487 idênticos**, **nenhum removido** e **76 novos**. As seis exclusões antigas no status pertencem aos lotes anteriores, não a esta execução.

Branch/HEAD iguais ao início, índice vazio e whitespace PASS. Nenhuma alteração em Master Strategy, dependências, tokens, ativos oficiais, engine de partículas ou evidências dos Lotes 01/02. Fatos/narrativas/métricas/permissões dos projetos preservados; backend igual, exceto o mapa aditivo de serviços em `lib/contact/types.ts`.

### Arquivos preexistentes modificados (75)

- `app/[locale]/cases/page.tsx`
- `app/[locale]/layout.tsx`
- `app/[locale]/not-found.tsx`
- `app/[locale]/page.tsx`
- `app/[locale]/servicos/page.tsx`
- `app/global-not-found.tsx`
- `app/robots.ts`
- `app/sitemap.ts`
- `components/brand/BrandLogo.tsx`
- `components/cases/CasesHero.tsx`
- `components/cases/ProductCase.tsx`
- `components/contact/ContactForm.tsx`
- `components/contact/submit-contact.ts`
- `components/home/HomeExperience.tsx`
- `components/home/HomeSections.tsx`
- `components/home/SystemaGenesis.tsx`
- `components/layout/Footer.tsx`
- `components/layout/Header.tsx`
- `components/layout/HeroSection.tsx`
- `components/layout/NotFound.tsx`
- `components/layout/NotFoundPage.tsx`
- `components/motion/genesis-config.ts`
- `components/projects/ProjectDescription.tsx`
- `components/projects/ProjectPreviews.tsx`
- `components/projects/ProjectShowcaseSection.tsx`
- `components/projects/ScrollProjectShowcase.tsx`
- `components/sections/CompanyCloud.tsx`
- `components/sections/ContactSection.tsx`
- `components/sections/ImpactMetrics.tsx`
- `components/sections/ServiceCard.tsx`
- `components/sections/ServicesSection.tsx`
- `components/ui/Button.tsx`
- `components/ui/Dropdown.tsx`
- `components/ui/HorizontalScrollSection.tsx`
- `components/ui/MineralOrbit.tsx`
- `content/__tests__/content.test.ts`
- `content/__tests__/editorial.test.ts`
- `content/faq.ts`
- `content/home-sections.ts`
- `content/localization.ts`
- `content/messages/en.json`
- `content/page-editorial.ts`
- `content/selectors.ts`
- `content/services-page.ts`
- `content/services.ts`
- `content/site.ts`
- `docs/AGENT-HANDOFF.md`
- `docs/CONTENT-STRATEGY.md`
- `docs/CONTENT-VALIDATION.md`
- `docs/FLUXO-CONTENT-APPROVAL.md`
- `docs/FLUXO-SEO-AEO-GEO-IMPLEMENTATION-PLAN.md`
- `docs/SEO-ARCHITECTURE-CONTRACTS.md`
- `docs/SEO-IMPLEMENTATION.md`
- `lib/contact/types.ts`
- `lib/navigation.ts`
- `lib/seo/__tests__/json-ld.test.ts`
- `lib/seo/__tests__/metadata.test.ts`
- `lib/seo/__tests__/routes.test.ts`
- `lib/seo/config.ts`
- `lib/seo/json-ld.ts`
- `lib/seo/metadata.ts`
- `lib/seo/routes.ts`
- `next.config.ts`
- `proxy.ts`
- `tests/content/browser.mjs`
- `tests/content/bundle.test.mjs`
- `tests/home/contact-with-globe.test.ts`
- `tests/home/faq-section.test.ts`
- `tests/home/home.test.ts`
- `tests/home/mineral-glass-footer.test.ts`
- `tests/home/scroll-connection.test.ts`
- `tests/i18n/browser.mjs`
- `tests/i18n/content-http.test.mjs`
- `tests/i18n/http.test.mjs`
- `tests/i18n/routing.test.ts`

### Arquivos criados (76)

- `app/og/route.tsx`
- `components/analytics/Analytics.tsx`
- `components/layout/LanguageSwitcher.tsx`
- `components/projects/ProjectLogo.tsx`
- `content/localized.ts`
- `content/project-interface.ts`
- `docs/evidence/seo-integration/analytics-gates.json`
- `docs/evidence/seo-integration/browser-dev-interactions.txt`
- `docs/evidence/seo-integration/browser-interactions.txt`
- `docs/evidence/seo-integration/browser.json`
- `docs/evidence/seo-integration/browser.txt`
- `docs/evidence/seo-integration/build-initial.txt`
- `docs/evidence/seo-integration/build.txt`
- `docs/evidence/seo-integration/bundle.txt`
- `docs/evidence/seo-integration/contact-api.txt`
- `docs/evidence/seo-integration/content-before.json`
- `docs/evidence/seo-integration/en-cases-1440-fold.jpg`
- `docs/evidence/seo-integration/en-cases-1440.jpg`
- `docs/evidence/seo-integration/en-cases-320.jpg`
- `docs/evidence/seo-integration/en-cases-390-fold.jpg`
- `docs/evidence/seo-integration/en-cases-390.jpg`
- `docs/evidence/seo-integration/en-cases-768.jpg`
- `docs/evidence/seo-integration/en-home-1440-fold.jpg`
- `docs/evidence/seo-integration/en-home-1440.jpg`
- `docs/evidence/seo-integration/en-home-320.jpg`
- `docs/evidence/seo-integration/en-home-390-fold.jpg`
- `docs/evidence/seo-integration/en-home-390.jpg`
- `docs/evidence/seo-integration/en-home-768.jpg`
- `docs/evidence/seo-integration/en-services-1440-fold.jpg`
- `docs/evidence/seo-integration/en-services-1440.jpg`
- `docs/evidence/seo-integration/en-services-320.jpg`
- `docs/evidence/seo-integration/en-services-390-fold.jpg`
- `docs/evidence/seo-integration/en-services-390.jpg`
- `docs/evidence/seo-integration/en-services-768.jpg`
- `docs/evidence/seo-integration/external-host-readonly.json`
- `docs/evidence/seo-integration/facts-preservation.json`
- `docs/evidence/seo-integration/final-git-status.txt`
- `docs/evidence/seo-integration/http.txt`
- `docs/evidence/seo-integration/initial-snapshot.json`
- `docs/evidence/seo-integration/lint.txt`
- `docs/evidence/seo-integration/motion-preservation.json`
- `docs/evidence/seo-integration/og.png`
- `docs/evidence/seo-integration/preservation.json`
- `docs/evidence/seo-integration/preview-http.json`
- `docs/evidence/seo-integration/preview-server.txt`
- `docs/evidence/seo-integration/pt-BR-cases-1440-fold.jpg`
- `docs/evidence/seo-integration/pt-BR-cases-1440.jpg`
- `docs/evidence/seo-integration/pt-BR-cases-320.jpg`
- `docs/evidence/seo-integration/pt-BR-cases-390-fold.jpg`
- `docs/evidence/seo-integration/pt-BR-cases-390.jpg`
- `docs/evidence/seo-integration/pt-BR-cases-768.jpg`
- `docs/evidence/seo-integration/pt-BR-home-1440-fold.jpg`
- `docs/evidence/seo-integration/pt-BR-home-1440.jpg`
- `docs/evidence/seo-integration/pt-BR-home-320.jpg`
- `docs/evidence/seo-integration/pt-BR-home-390-fold.jpg`
- `docs/evidence/seo-integration/pt-BR-home-390.jpg`
- `docs/evidence/seo-integration/pt-BR-home-768.jpg`
- `docs/evidence/seo-integration/pt-BR-services-1440-fold.jpg`
- `docs/evidence/seo-integration/pt-BR-services-1440.jpg`
- `docs/evidence/seo-integration/pt-BR-services-320.jpg`
- `docs/evidence/seo-integration/pt-BR-services-390-fold.jpg`
- `docs/evidence/seo-integration/pt-BR-services-390.jpg`
- `docs/evidence/seo-integration/pt-BR-services-768.jpg`
- `docs/evidence/seo-integration/seo-pages.json`
- `docs/evidence/seo-integration/server-initial.txt`
- `docs/evidence/seo-integration/server.txt`
- `docs/evidence/seo-integration/typecheck.txt`
- `docs/evidence/seo-integration/unit-tests-initial.txt`
- `docs/evidence/seo-integration/unit-tests.txt`
- `docs/handoffs/seo-integration.md`
- `lib/analytics/events.ts`
- `lib/contact/messages.ts`
- `lib/seo/environment.ts`
- `styles/language-switcher.css`
- `tests/integration/analytics.test.ts`
- `tests/integration/browser.mjs`

### Arquivos removidos neste lote

Nenhum. Manifesto de hashes: `docs/evidence/seo-integration/preservation.json`; status global: `final-git-status.txt`. Todos os caminhos acima são relativos à raiz `/home/augusto/landing-page-fluxo`.

