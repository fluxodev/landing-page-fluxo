# Contratos vigentes — integração do Lote 03 — 04/12/2026

As aprovações expressas de slugs, conteúdo, composição, migração e idiomas substituem as restrições históricas do G1 abaixo no alcance autorizado. Relatório: [seo-integration](handoffs/seo-integration.md).

- Único registro: `lib/seo/routes.ts`, três IDs e seis versões localmente publicadas (`/`, `/servicos`, `/cases`, `/en`, `/en/services`, `/en/cases`). `published` não significa deploy executado.
- Next-intl deriva pathnames do registro; locale é resolvido por URL, sem negociação por cookie/navegador e sem alternates automáticos concorrentes.
- `getLanguageTargets` fornece apenas versões publicadas e hashes conhecidos, sem copiar query. Header desktop/mobile recebe os equivalentes por ID; contato em `/#contato` e `/en#contact`.
- Metadata, canonical, OG/Twitter, sitemap e hreflang derivam do mesmo registro. Canonical autorreferente; pt-BR/en/x-default recíprocos. Desenvolvimento/preview: noindex em HTML/header, sitemap vazio; robots permite ler as diretivas.
- Migração ativa: `/services` → `/servicos` e `/quote` → `/#contato`, 308; `/about-us` sem equivalente continua 404. `/og` é endpoint técnico da imagem social; não ampliar registro comercial.
- Seis serviços e FAQ 4/14 aprovados por campo. Gates pending/conditional preservados. `localized.ts` aplica textos EN aos fatos canônicos; `project-interface.ts` localiza demos React, sem modificar capturas reais.
- `getContactSolutions` conserva valores legados e filtra o grupo editorial; `institutional-sites/landing-pages` são aceitos no mapa conhecido. Pré-seleção por ID não pessoal. `Button.reloadDocument` tem consumidores reais nos CTAs com pré-seleção, para inicialização confiável da URL; demais links mantêm SPA.
- ContactForm recebe cópia, mensagens, opções e locale filtrados do servidor. Validações/erros são apresentados pelo idioma, sem texto arbitrário da API. POST nativo explícito evita campos em URLs; sucesso exige `accepted_by_provider`. Backend/segurança/Resend mantidos, exceto ampliação aditiva do mapa conhecido de serviços.
- Um grafo por página, Organization/WebSite estáveis, Service por âncora real. Sem case cliente presumido, Review/Rating, endereço ou FAQPage emitido. Serialização segura existente preservada.
- Analytics só recebe páginas/IDs controlados; todos os gates de ambiente/configuração/privacidade/consentimento precisam passar. Nenhum carregamento real nesta entrega.

## Histórico G1/Lote 02 — preservado para rastreabilidade

# Contratos G1 — rotas, idiomas e integração

Executor: OpenAI Codex · 02/12/2026. Escopo: SEO-002 → G1 → SEO-005 → SEO-009a, conforme as duas autorizações do fundador. Não autoriza SEO-009b nem publicação.

## Fonte única e responsabilidades

- `lib/seo/routes.ts`: registro existente, reconciliado para os IDs `home`, `services`, `cases`. Cada versão tem locale, pathname público, caminho interno, estado editorial e critérios de publicação. Sem páginas-filhas comerciais. Nenhum registro paralelo de URLs.
- `i18n/locales.ts`: únicos idiomas suportados (`pt-BR`, padrão; `en`). `i18n/routing.ts` deriva os pathnames do registro; `as-needed`, detecção por URL, sem negociação por navegador/cookie e sem alternates automáticos.
- `i18n/request.ts`: carrega mensagens de interface de `content/messages/`; traduções comerciais permanecem em `content/`, sem um catálogo concorrente e sem fallback inglês para português.
- `lib/navigation.ts`: resolve destinos por ID/locale e publicação. Header/mobile/footer consomem o mesmo contrato; futuro seletor conserva o ID da página, mapeia apenas fragmentos conhecidos e não propaga query de formulário.
- `content/`: fonte dos fatos/textos e gates `approved/proposed/conditional`, autorização e preview. Publicação da rota exige também tradução integral, metadata e QA; aprovação PT não aprova EN.
- `content/types.ts` / `services.ts`: preservam IDs `custom-software`, `integration-automation`, `digital-products`, `systems-modernization`; acrescentam `institutional-sites` e `landing-pages` como IDs sem descrição aprovada. IDs não mudam com o idioma. Capacidades ERP/IA/apps continuam apresentações dos grupos, sem rotas próprias.
- Apresentação: componentes existentes Mineral Glass; HomeExperience, cases e movimento preservados. Formulário montado somente na home; Cases usa CTA existente para a home. SEO-008 continua responsável por opções, campos, mensagens e integração completa do contato.
- `lib/contact/`: contrato HTTP, validação, aliases de `service` e Resend preservados. IDs canônicos novos não substituem silenciosamente valores já aceitos pelo formulário. Mapeamento completo futuro depende de SEO-007/008.

## Publicação e navegação

| ID | PT | EN reservado | Estado nesta etapa |
|---|---|---|---|
| home | `/` | `/en` | PT publicado; EN bloqueado |
| services | `/servicos` | `/en/services` | PT rascunho técnico noindex; EN bloqueado |
| cases | `/cases` | `/en/cases` | PT publicado; EN bloqueado |

Slugs EN são provisórios, aguardando fundador. URLs EN devem retornar 404 antes de qualquer apresentação comercial incompleta. Serviços fica acessível diretamente para revisão; navegação pública inclui apenas rotas publicadas, preview pode incluir o rascunho. Contato aponta para `home#contato`; `#contact` reservado para EN, sem anunciá-lo agora. Seletor público não será exibido até haver equivalentes publicados.

## Integração SEO posterior

Preservar builders, serialização e comportamento público de raiz/cases. O registro deixa de conter as 12 rotas obsoletas. Não conectar metadata/sitemap/robots/JSON-LD neste lote; metadata mínima de serviços aplica noindex para impedir indexação do rascunho. Home/cases conservam seus metadados atuais.

SEO-006/010/011 deverão receber `{pageId, locale}` (ou resolver pelo pathname registrado) em `buildRouteMetadata`; acrescentar `locale` e equivalentes publicados a `PageMetadataInput`/`buildPageMetadata`, locale OG em `buildOpenGraph`, `inLanguage` nos builders JSON-LD (`buildWebSiteSchema`, páginas e serviços), e locale/ID de serviço para IDs estáveis no schema. `buildSitemapEntries` usa apenas versões publicadas; hreflang e x-default futuros precisam partir do mesmo grupo, com reciprocidade e tradução completa. Canonical será por versão, nunca EN→PT. `absoluteUrl`/`normalizePath` continuam sem locale implícito.

## Migração legada — proposta, sem redirects ativos

- `/services`: antigo placeholder sem conteúdo comercial equivalente completo. Recomendar 308 para `/servicos` somente após destino completo e mapa aprovado; nesta etapa remover placeholder, retornar 404.
- `/about-us`: antigo placeholder, sem Sobre autorizada nem equivalente aprovado. Retornar 404; 410 depende de decisão própria e evidência histórica.
- `/quote`: já removida, preservar 404. Possível 308 para `/#contato` depende de decisão do fundador. Não reativar.
- `/cases`: preservar URL, dados, autorização, narrativas e métricas. Única adaptação de composição autorizada: substituir formulário por CTA à home, reutilizando texto e Button existentes.

GSC, analytics, backlinks e logs históricos não estão disponíveis nesta sessão; não inferir tráfego nem permanência de remoção. O contrato de redirect separa pathname e fragmento, valida destino publicado e mantém tudo desativado. Não normalizar `/#contato` por função que descarte o fragmento.

## Gates restantes

SEO-007: completar e aprovar copy dos seis grupos, com sites/landing pages, sem inventar SLAs/preços/prazos. SEO-009b: tradução integral do conteúdo tipado, interface/formulário/404, metadata e revisão humana por idioma. SEO-006/010/011: integração SEO. Fundador: slugs EN, âncoras finais, mapa de migração e aprovação artística de alterações futuras de composição. Nenhuma dessas pendências é aprovada implicitamente pela fundação técnica.


## Documento por idioma e 404

`app/[locale]/layout.tsx` contém HTML/lang, fonte Inter compartilhada em `styles/fonts.ts`, globals e provider. `generateStaticParams` mantém SSG, `dynamicParams=false` rejeita locales não suportados. Gate de publicação também no Proxy: versões `planned` e URLs não registradas seguem diretamente para `/_not-found`, documento global 404 gerado pelo framework (composição NotFoundPage existente), sem emitir conteúdo comercial em inglês. O documento global é PT e declara `pt-BR`; a tradução da interface 404 integra SEO-009b.

`experimental.globalNotFound=true` é necessário à raiz dinâmica no Next 16.1.5 e foi validado por build/HTTP. O Proxy não processa API, `_next`, arquivos com extensão, sitemap/robots. Testes locais usam hostname `localhost`; confirmar origem interna do proxy na hospedagem antes do deploy. Normalização redundante `/pt-BR/*` é 307 do next-intl, distinta dos redirects de migração não aprovados.

Referências técnicas consultadas, junto aos tipos/API da versão instalada: [configuração de rotas next-intl](https://next-intl.dev/docs/routing/configuration), [setup de locale](https://next-intl.dev/docs/routing/setup), [404 global com raiz dinâmica no Next](https://nextjs.org/docs/app/api-reference/file-conventions/not-found). Usado `requestLocale`/`setRequestLocale` suportado pelo next-intl 4.5.7, sem exigir APIs novas de versões posteriores do Next.


## Lote 02 — extensão de conteúdo para revisão, 02/12/2026

IDs/rotas/idiomas e publicação permanecem iguais. `getServices(stage, locale)` e `getFaq(stage, filter, locale)` acrescentam locale opcional mantendo chamadas anteriores; drafts e traduções incompletas nunca fazem fallback comercial. `getPageFaq` define somente distribuição candidata e `getHomeOfferProposal` deriva os seis cards do catálogo sem alterar a home. Revisões de FAQ ficam em `proposedCopy`, sem sobrescrever cópia aprovada ou contornar status pending.

`services-page.ts` é texto de apresentação, não registro de serviços. `page-editorial.ts` guarda sugestões para revisão, sem conexão com builders. A ampliação do arquivo EN é somente texto, sem duplicar valores de métricas/permissões/stack. Provider client recebe só navigation; ContactForm recebe cópia/opções/WhatsApp aprovados do servidor, sem importar catálogos completos. Backend, envios e valores legados não mudam; integração de mensagens/formulário EN continua SEO-008.

Aprovação e versões editoriais: [FLUXO-CONTENT-APPROVAL.md](FLUXO-CONTENT-APPROVAL.md). Estado técnico/inventário: [handoff do Lote 02](handoffs/seo-content.md). Nenhuma aprovação nova foi registrada por esta extensão de contrato.


## Lote 04 — contrato de privacidade e release — 04/12/2026

Preferências no footer e formulário, com diálogo compartilhado PT/EN sob demanda; nenhuma rota adicional. Escolha mínima em localStorage, recusa/revogação sem bloquear contato. Aviso proposto apenas em ambiente de revisão, sem aprovação jurídica automática; publicação exige texto e operação aprovados. Analytics reutiliza allowlist/eventos existentes e transporte isolado, com gates originais intactos. Noindex de preview não equivale a autenticação. Evidências, limitações e bloqueadores em [seo-release-readiness](handoffs/seo-release-readiness.md). Os contratos comerciais, números e seis URLs dos lotes anteriores continuam válidos.
