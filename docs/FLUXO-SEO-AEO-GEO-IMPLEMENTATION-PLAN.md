> **Encerramento técnico de SEO, AEO e GEO — 05/12/2026:** implementação local encerrada no escopo autorizado. Resultado por requisito, evidências reutilizadas, dependências externas e checklist pós-deploy na [seção 19](#19-encerramento-técnico-de-seo-aeo-e-geo--05122026). Os diagnósticos e checklists de lançamento anteriores são históricos; encerramento local não significa homologação integral para produção.

> **Lote 04 — 04/12/2026:** preferências PT/EN, proposta jurídica local, auditoria de licenças/segurança, medições antes/depois e QA consolidados em [seo-release-readiness](handoffs/seo-release-readiness.md). Produção **BLOCKED** por dependências vulneráveis, direitos/privacidade e budgets/motion. GA4 permanece desativado; sem Git/deploy. Registros anteriores são históricos.

> **Estado vigente — Lote 03 — 04/12/2026:** decisões do fundador aplicadas e integração e verificações locais concluídas. Escopo, evidências, estados individuais das 17 issues e pendências externas estão no [relatório seo-integration](handoffs/seo-integration.md). Os planos/prompts e pendências históricas abaixo não desfazem aprovações supervenientes. Master Strategy preservada. Sem deploy/coleta real/Git.

# FLUXO 2.0 — Plano de implementação SEO, AEO e GEO

**Data:** 02/12/2026 · America/Sao_Paulo

**Estado:** plano histórico aprovado em direcionamento; execução limitada de SEO-002 → G1 → SEO-005 → SEO-009a autorizada por dois pedidos posteriores do fundador em 02/12/2026. Demais recomendações R/validações V não aprovadas implicitamente. Ver atualização de execução ao final.

**Checkout analisado:** `C:\Users\Pichau\Desktop\Fluxo\landing-page-fluxo`

**Branch:** `feat/fluxo-2.0-homepage`

**HEAD:** `c4a82b54b427987f50b3b276b89e6e0ee61da8fa`

**Base efetiva:** HEAD **mais alterações locais**, identificadas na seção 2. O commit isolado não reproduz o estado reconciliado.

**Referências centrais:** [Master Strategy](FLUXO-SEO-AEO-GEO-MASTER-STRATEGY.md), [auditoria de 01/12](FLUXO-CURRENT-STATE-AUDIT.md), [AGENTS.md](../AGENTS.md).

**Legenda de decisão:** **A** = decisão aprovada pelo fundador; **R** = recomendação sujeita a validação; **V** = evidência ou validação pendente. Aprovação de oferta, aprovação de texto, autorização de uso de marca e comprovação de resultado são verificações distintas. Uma marcação `approved` no código registra uma aprovação; não comprova automaticamente todos os fatos associados.

## 1. Sumário executivo

A base existente é reaproveitável: Design System Mineral Glass, composição server da home, componentes de cases, conteúdo tipado, seletores editoriais, formulário integrado, backend de contato e builders de SEO. O principal trabalho consiste em reconciliar contratos e conectar essa infraestrutura às três páginas conceituais e suas traduções, preservando o layout e o movimento aprovados.

A auditoria anterior continua correta quanto à desconexão de SEO, placeholders, ausência de i18n, oferta digital incompleta, privacidade, licenças e dependência Resend ausente. Entretanto, o working tree mudou: `/quote` foi removida; seu item saiu do sitemap; Alfa Tabelas foi incluída; as quatro marcas foram liberadas na órbita; existe CTA da vitrine para `/cases`; e duas das três falhas de testes foram reconciliadas. Nenhuma dessas alterações locais deve ser refeita ou revertida.

Há **17 IDs originais revisados: SEO-001 concluída nesta etapa de planejamento, 15 tarefas de lançamento abertas (SEO-002 a SEO-016) e SEO-017 adiada, fora do escopo**. As tarefas abertas incluem entregas parciais e evidências externas pendentes; não representam 15 implementações do zero. Atualizar posteriormente os documentos existentes é trabalho de governança vinculado a SEO-001/016, sem criar outro ID nem considerar tal atualização realizada agora.

Recomendação de início após aprovação: **Codex coordena SEO-002**, com Gemini na dependência Resend e contato. Em seguida, Codex, Opus, Sonnet e Gemini alinham os contratos de rotas, conteúdo, idioma e contato antes de editar arquivos compartilhados. Os trabalhos de conteúdo e conformidade podem avançar em paralelo em áreas reservadas. O lançamento depende de QA integrado e autorização própria de publicação.

## 2. Estado atual do repositório

### 2.1. Baseline e alterações locais

- Uma worktree registrada, no checkout Windows informado. Não foi criada branch, clone ou worktree.
- Índice vazio na inspeção; **23 caminhos rastreados com alteração local**, sendo 22 modificados e `app/quote/page.tsx` removido.
- Dois documentos não rastreados preexistentes: auditoria e Master Strategy. Este plano é o único arquivo criado nesta tarefa.
- Alterações preexistentes: `app/{cases/page.tsx,sitemap.ts,quote/page.tsx}`; `components/cases/{BrandMotion,CasesHero,ProductCase}.tsx`; `components/projects/{ProjectDescription,ProjectPreviews,ProjectShowcaseSection,ScrollProjectShowcase}.tsx`; `content/{cases-stage01,company-experiences,home-sections,projects}.ts`; `content/__tests__/{content,home-sections}.test.ts`; `docs/AGENT-HANDOFF.md`; `styles/{cases,project-showcase}.css`; `tests/home/{cases,company-experiences,home,project-showcase}.test.ts`.
- `git diff`, `git diff --cached`, status, branch, HEAD e worktrees foram inspecionados. Nenhuma referência remota foi atualizada. Não se infere estado de produção a partir desta árvore.

### 2.2. Stack e infraestrutura confirmadas

| Item | Estado confirmado no checkout |
|---|---|
| Runtime desta verificação | Node `24.15.0`; os handoffs citam Node 25 de outro ambiente |
| Dependências resolvidas no lockfile | Next `16.1.5`, React `19.2.0`, TypeScript `5.9.3`, next-intl `4.5.7`, Resend `6.9.1` |
| Dependências físicas | `node_modules/next-intl` presente; `node_modules/resend` ausente |
| Scripts | `dev`, `build`, `start`, `lint`; não há script `test` |
| SEO | `lib/seo/{config,url,routes,metadata,json-ld,index}.ts` e `JsonLd.tsx`; não existe `lib/seo/types.ts` citado genericamente na Master |
| Conteúdo | TS puro em `content/`, estados editoriais, autorização e seletores; sem locale |
| Contato | `ContactForm` → `submitContact` → `POST /api/contact` → handler/validação/Resend |
| Design System vigente | `styles/design-tokens.css`, `styles/mineral.css`, `components/motion/mineral-motion.ts`; não os tokens experimentais |
| i18n | Pacote disponível; nenhuma configuração, proxy, tradução ou seletor ativo |
| Analytics | Nenhum código de instrumentação encontrado nas rotas/componentes examinados; configuração externa não verificada |

### 2.3. Rotas reais e diferenças em relação à auditoria

| Rota | Evidência atual | Implicação |
|---|---|---|
| `/` | `app/page.tsx`, `HomeExperience`, `HomeSections` | Página existente; metadata literal antiga; sem builders/JSON-LD integrado |
| `/cases` | `app/cases/page.tsx:21`, coleção `caseStudies` | Página preservada; três estudos agora: Korus, UNE e Alfa Tabelas; formulário ainda duplicado nesta página |
| `/services`, `/about-us` | Arquivos `page.tsx` com `UnderConstruction` | Placeholders permanecem, herdando metadata indexável do layout |
| `/quote` | Arquivo removido no working tree; sem redirect em `next.config.ts` | Remoção já feita. Handoff §34 reporta 404 local; runtime não reproduzido nesta tarefa. Migração continua pendente |
| `/servicos`, `/en`, `/en/services`, `/en/cases` | Sem arquivos/configuração de roteamento | Pendentes |
| `/api/contact`, `/robots.txt`, `/sitemap.xml`, 404 | Infraestrutura existente | Preservar e adaptar sem transformá-la em páginas comerciais |

O sitemap atual lista apenas raiz e `/cases`, mas ainda usa `new Date()`. `lib/seo/routes.ts` contém 12 entradas antigas, nenhuma `published`, e não registra `/cases`. Integrar os builders sem reconciliar o registro produziria sitemap vazio e noindex indevido na home.

As quatro empresas/logos agora passam pelo seletor público de `company-experiences.ts:46`. O gate permite relação/segmento ausentes: aprovação de exibição passou a ser suficiente para a apresentação. Isso não fornece a classificação factual exigida pela Master. UNE e Korus seguem com `relationship: "unconfirmed"` em `projects.ts:51` e `:65`.

`cases-stage01.ts:63`, `:95` e `:158` contém indicadores sem fonte/período/metodologia no contrato `benefits`. Os rótulos de referência foram retirados localmente; a aprovação do fundador está registrada, porém os dados de mensuração não estão documentados. Alfa Tabelas possui autorização interna de publicação em `projects.ts:14`; comprovação de resultados e alcance da autorização da cliente precisam ser rastreados separadamente. Não marcar novamente toda a exibição como pendente nem tratar a aprovação como estudo de medição.

### 2.4. Testes de conteúdo, SEO e homepage — executados

Comando PowerShell, somente leitura e execução em memória:

```powershell
$tests = @(Get-ChildItem content/__tests__/*.test.ts, lib/seo/__tests__/*.test.ts, tests/home/*.test.ts | ForEach-Object FullName)
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./content/__tests__/register.mjs --test --test-reporter=spec $tests
```

**Resultado:** 142 testes, 141 aprovados, 1 falha; saída 1. Falha: `tests/home/contact-with-globe.test.ts:113`, asserção na linha 118 que proíbe ERP, IA e aplicativos nas opções publicadas, apesar da promoção editorial registrada no handoff §26. A auditoria registrava 139/142: duas falhas antigas já foram resolvidas. Atualizar a expectativa somente após conferir a decisão editorial; preservar testes negativos de itens não aprovados.

### 2.5. Typecheck — executado

`node node_modules/typescript/bin/tsc --noEmit --incremental false` → saída 2, `TS2307` em `lib/contact/email-service.ts:1`, pacote `resend` ausente. Não foi gravado `tsbuildinfo`. Não há evidência de typecheck global aprovado neste snapshot.

### 2.6. Testes da API — executados com mocks

`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/contact/contact-api.test.mjs` → saída 1, `ERR_MODULE_NOT_FOUND` no import de Resend, antes da execução dos cenários. Não contabilizar isso como execução dos 17 cenários internos nem como falha funcional de entrega. Nenhum e-mail real foi enviado.

### 2.7. Lint global — executado

`node node_modules/eslint/bin/eslint.js .` → saída 1: **14 erros** `no-require-imports` em `marketing/instagram/scripts/export.cjs` e **1 aviso** `no-img-element` em `marketing/instagram/src/pieces.jsx:10`. Aviso informativo adicional de tabela `baseline-browser-mapping` antiga. Não houve autofix nem instalação. Preferir ajuste específico do ambiente CommonJS do exportador, preservando a cobertura; não ignorar todo `marketing/**` para obter verde artificial.

### 2.8. Build, navegador, produção e dados externos — não executados

Não foi executado build/typegen/dev server, pois esta etapa autoriza criar somente o plano; essas operações escrevem artefatos. Não se reproduziram HTTP local, screenshots, Lighthouse, WAF, DNS, Resend, GSC ou produção. Build permanece **não homologado**, com pré-requisito Resend ausente, e não “reprovado nesta execução”. Medições/capturas anteriores são históricas. Não foram lidos arquivos de credenciais.

## 3. Decisões arquiteturais aprovadas

| ID lógico | Português — A | Inglês — equivalência R a validar | Contato |
|---|---|---|---|
| `home` | `/` | `/en` | Home do idioma |
| `services` | `/servicos` | `/en/services` | Home do idioma |
| `cases` | `/cases` | `/en/cases` | Home do idioma |

**A:** três páginas conceituais; PT na raiz; inglês em `/en`; `/cases` preservada; contato exclusivamente na homepage. **R:** validar `/en/services` e `/en/cases` como slugs finais, sem reabrir a quantidade de páginas. **R:** IDs `#contato` e `#contact` para as homes e âncoras de serviços da Master §14.

**A:** software e presença digital têm igual importância comercial; Campinas é a base e Brasil o atendimento, com inglês para empresas estrangeiras com operação no Brasil. H1 e CTA PT aprovados permanecem. A inclusão de novo texto de apoio continua R, inclusive quando substitui uma descrição antes aprovada.

Não criar páginas Sobre, Contato, metodologia, serviços individuais, cases individuais, cidades ou países. `/conteudos` é futura; nenhuma rota, placeholder, CMS, MDX, feed ou schema editorial deve ser criado agora. Necessidade de rota legal será decisão separada, sem inclusão silenciosa na arquitetura. Preservar API, sitemap, robots e tratamento de inexistentes.

## 4. Conflitos entre documentos existentes

| Fonte | Conflito/obsolescência | Reconciliação proposta — sem editar agora |
|---|---|---|
| `SEO-AEO-STRATEGY.md` §2/3 | Doze páginas, verticais individuais, Sobre, Contato, metodologia e privacidade; nota final ainda prevê `/cases/korus` e `/cases/une` | Master e pedido atual limitam a três páginas. Transformar aprofundamentos em seções; rota legal somente por decisão específica |
| `lib/seo/routes.ts` e `SEO-IMPLEMENTATION.md` | `/projetos`, `/projetos/alfa-tabelas`, redirects para `/sobre` e `/contato`, zero publicadas | Atualizar contrato existente para seis URLs alvo, mantendo estados por versão; não implementar o registro antigo literalmente |
| `CONTENT-STRATEGY.md` | Quatro pilares de engenharia, páginas individuais, seis FAQs e quatro fases; Alfa bloqueada | Integrar presença digital, usar seções, preservar metodologia atual de cinco etapas e aprovações posteriores. Publicação Alfa está registrada; fatos/resultados continuam V |
| `CONTENT-VALIDATION.md` | Declara apenas Hero aprovado, FAQ/metodologia propostos e Alfa invisível | Código e handoff §§26/29/34 são mais recentes; reconciliar por item, sem liberar textos novos automaticamente |
| Auditoria §§18/22/23 | Sugere expansão de páginas, editorial no lançamento e contato dedicado; debate `/cases` versus `/projetos` | Evidência histórica útil, recomendações de arquitetura superadas. Não é backlog executável vigente |
| Auditoria versus working tree | `/quote` ativa, Alfa pendente, marcas ocultas, ausência de CTA `/cases`, três testes falhos | Estado novo documentado em §2: remoção e promoções realizadas; 141/142; CTA presente |
| Handoffs §§27/29/34 versus Master §19 | Apresentação como empresas; remoção dos avisos de referência; classificação acadêmica/empreendedora ausente | Preservar decisões de exibição; obter classificação/papel/escopo e fontes de métricas. Não confundir todos os itens com clientes comerciais |
| `THIRD-PARTY-NOTICES.md` | Declara Spotlight/Skew restritos a preview, mas ambos são consumidos por conteúdo público | Confirmar licença ou alternativa aprovada antes do lançamento. Warp continua bloqueado por depoimentos placeholder e licença V |
| `DESIGN-DIRECTION.md` | Cabeçalho registra promoção, trecho seguinte diz que protótipo não foi promovido; tokens e fonte antigos; restrições anteriores a partículas | Separar direção artística aprovada de descrição histórica; fundação real é a de `styles/`. Não desfazer refinamentos artísticos por esse texto antigo |
| `AGENTS.md`, motion e handoff Genesis | Budgets e ausência de loops versus abertura aprovada e efeitos posteriores; aviso de licença fala em ~2,12 s, handoff em ~6,4–6,7 s | Não escolher arbitrariamente uma duração nem chamar esse tempo de LCP. Medir e submeter adaptação concreta; preservar motion até aprovação |
| `AGENTS.md` | Caminhos Linux históricos e obrigação de atualizar handoff | Checkout atual é Windows. O pedido explícito limita escrita a este plano; registrar passagem de bastão aqui, sem editar handoff nesta etapa |
| `CONTACT-INTEGRATION.md`, `QA-CHECKLIST.md` | Trechos iniciais ainda tratam formulário como futuro e redirects para Contato/Sobre | Backend/UI existentes são base; atualizar os alvos e estados de QA após execução autorizada |
| `docs/README.md`, README raiz e `.21st/DESIGN.md` | Índices incompletos, Geist e estado inicial | Atualização documental posterior vinculada a SEO-016; não usar esses resumos como prova do código vigente |
| Estratégia AEO inicial | Respostas obrigatórias de 40–60 palavras | Master rejeita contagem artificial; resposta útil e condições reais governam a redação |

### Organização documental proposta

1. **Master Strategy:** fonte de escopo e intenção comercial, preservando A/R/V e registro de decisões do fundador. Versão 0.9 ainda contém recomendações; não dar aprovação global implícita.
2. **Este plano:** fonte operacional de IDs, dependências, responsabilidades, gates e aceite. Após execução, atualizar estados/evidências sem duplicar a estratégia comercial.
3. **AGENTS:** regras de engenharia e colaboração. Manual e Design Direction: identidade visual, com descrições históricas identificadas.
4. **SEO-IMPLEMENTATION / CONTACT-INTEGRATION / CONTENT-VALIDATION:** contratos reais, exemplos compatíveis e pendências por domínio. `CONTENT-STRATEGY` mantém diretrizes editoriais alinhadas à Master.
5. **Auditoria:** snapshot histórico de 01/12, sem reescrever achados para parecerem atuais. Estratégia SEO antiga deve receber, futuramente, aviso de arquitetura superada e referência à Master, preservando histórico.
6. **AGENT-HANDOFF:** resumo atual no topo e links aos registros detalhados; histórico não deve parecer tarefa nova. Índice `docs/README` aponta cada responsabilidade, sem outra matriz comercial independente.

Essa reconciliação editorial ocorrerá depois da aprovação do plano e dentro das tarefas correspondentes; nenhum documento existente foi alterado nesta etapa.

## 5. Matriz de requisitos versus implementação atual

| Requisito / classe | Estado | Evidência direta | Trabalho restante / ID |
|---|---|---|---|
| Três páginas e seis URLs / A com slugs EN R | Parcial | `app/page.tsx`, `app/cases/page.tsx`; sem serviços/i18n | SEO-005/009 |
| Contato só na home / A | Parcial | `app/cases/page.tsx:29` monta `ContactSection` | Centralizar composição/CTAs, SEO-008 |
| Migração / R/V | Parcial | `/quote` removida, `next.config.ts` sem redirects | Mapear equivalência e histórico, SEO-005 |
| Metadata central / R | Infra pronta, não integrada | `lib/seo/metadata.ts`; literals em `app/` | SEO-006 |
| Registro correto / R | Divergente | `routes.ts:45`, 12 rotas, `/cases` ausente | SEO-005 contrato + SEO-006 integração |
| Canonical/OG / R/V host | Parcial | Layout `/og.png`; home OG parcial; cases herda URL raiz | SEO-006 |
| Hreflang/lang / R | Ausente/estático PT | `app/layout.tsx`; builder sem locale por página | SEO-009/010 |
| Sitemap / R | Parcial | `app/sitemap.ts` só raiz/cases, datas artificiais | SEO-010 |
| Robots/preview / R/V bots | Parcial | `app/robots.ts` permite `*`; sem proteção de preview no código | SEO-010/015 |
| Dados estruturados / R | Builders prontos, nenhum grafo nas páginas | `json-ld.ts`, `JsonLd.tsx`; nenhum consumo em `app/` | SEO-011 |
| Serviços e dois eixos / A | Parcial | Quatro serviços propostos; seis cards de software, sem sites/landing pages | SEO-007 |
| Projetos classificados / A, detalhes V | Divergente | Relações UNE/Korus não confirmadas, categorias factuais ausentes | SEO-003 |
| Resultados comprováveis / A/V | Parcial e risco de credibilidade | `benefits` sem fonte; métricas agregadas têm confirmação, sem período/escopo detalhado | SEO-003 |
| FAQs e extração / R | Parcial | Nove perguntas aprovadas, respostas em accordion, cinco pendências residuais | SEO-012 |
| Segurança e Resend / R/V | Implementados; execução local bloqueada | Handler, validation, security; pacote físico ausente | SEO-002/008; operação externa V |
| Privacidade e terceiros / V | Pendente | Aviso de uso curto; link legal condicional; notices de licença sem confirmação | SEO-004 |
| Performance/acessibilidade / A budgets, V medição | Bases implementadas, aceite aberto | `useMotionActivity`, fallbacks; Genesis/readiness; evidências antigas | SEO-013/016 |
| Analytics/conversão / R/V | Ausente no código | Nenhuma instrumentação encontrada | SEO-014 após escolha |
| Identidade local/GEO / A/R/V | Parcial | `siteConfig` BR; Campinas não incorporada à narrativa ativa | SEO-007/015 |
| Conteúdos futuros / A | Corretamente ausentes | Sem rotas/editorial/CMS | SEO-017 permanece adiada |

## 6. Arquitetura técnica recomendada

Tudo nesta seção é **R**, condicionado à aprovação técnica. Não é instrução de editar agora.

### 6.1. Rotas, publicação e internacionalização

Estender o **registro existente** em `lib/seo/routes.ts`, associando ID lógico `home/services/cases`, locale, pathname público, estado de publicação e textos de metadata. Seis entradas públicas alvo; nenhuma rota rejeitada como destino planejado. A implementação pode derivar agrupamentos por ID sem criar dois registros manuais concorrentes.

Codex e Opus devem alinhar o mapeamento consumido pelo next-intl e SEO: `pathnames` não pode virar segunda fonte divergente. Dados mínimos de caminhos/idiomas não importam React, conteúdo completo, backend nem segredos. Inspecionar ciclos já possíveis: `content/home-sections` importa navegação e SEO; não fazer `routes.ts` importar esse módulo de volta. Não construir um framework de configuração novo para apenas três páginas.

Recomendação: `next-intl` com `localePrefix: 'as-needed'`, padrão `pt-BR`, alternativa `en`, `localeDetection: false`, e correspondências `/servicos` ↔ `/en/services`. Configuração inicial mínima em `i18n/`, plugin no Next e `proxy.ts`, após conferir os exports reais do pacote instalado. A convenção Proxy é a apropriada à série Next 16. A documentação online consultada já exibe Next 16.5; não pressupor APIs posteriores às versões 16.1.5/4.5.7 do lockfile.

Alvo físico recomendado, a validar na execução: três páginas compartilhadas em `app/[locale]/page.tsx`, `app/[locale]/servicos/page.tsx`, `app/[locale]/cases/page.tsx`, com mapeamento de pathname para inglês. API e metadata routes permanecem fora do segmento. O layout que emite `<html>` precisa receber o locale efetivo; remover o `lang` fixo, sem criar HTML aninhado. Manter Inter/CSS e metadata padrão na composição adequada. Se o layout raiz atual impedir isso, planejar sua migração no mesmo lote SEO-009, preservando 404 e fontes. A árvore proposta não autoriza diretórios vazios nem duplicação PT/EN de JSX.

Excluir `/api`, `/_next`, arquivos estáticos, sitemap e robots do processamento de locale; preservar 404 para slugs/idiomas inexistentes e impedir que um catch-all transforme qualquer URL em home 200. Prefixos redundantes ou slugs do idioma errado não podem criar URLs indexáveis extras; testar redirecionamento de normalização ou 404. `/cases` não muda de URL nem depende de Korus especificamente para existir: a página atual já trata coleção vazia.

Propor `alternateLinks: false` no next-intl e emitir alternates pelo builder central condicionado a publicação/tradução completa. Isso evita que o header `Link` anuncie uma versão ainda ausente. Se a equipe optar pelo header automático, deve demonstrar a mesma filtragem e paridade com HTML/XML. Seletor mantém o ID da página equivalente; mapeia fragmentos conhecidos (`contato`/`contact`) e remove os que não têm correspondente, sem carregar dados pessoais na URL. Não usar idioma do navegador para redirecionar obrigatoriamente a raiz.

**Gate de publicação:** conteúdo `approved` não basta para uma versão de rota virar `published`: tradução integral, metadata, HTTP, QA e decisão do fundador também contam. Antes de conectar builders, reconciliar o estado atual da raiz e cases; nunca trocar indexabilidade pública por acidente. Preview recebe proteção/noindex verificável; `NODE_ENV=production` também ocorre em preview e não prova domínio de produção.

### 6.2. Metadata, canonical e indexação

Reutilizar `buildDefaultMetadata`, `buildPageMetadata`, `buildRouteMetadata`, `buildSitemapEntries`, `buildRobots`, `absoluteUrl` e `normalizePath`. Acrescentar parâmetros de idioma e equivalentes publicados às assinaturas existentes com testes de consumidores. Canonical por página e por língua; `pt-BR`, `en` e `x-default` proposto para o equivalente PT de cada página, condicionado à aprovação. Sem canonical EN→PT.

OG/Twitter devem ser emitidos completos por página, resolvendo o merge raso já tratado no builder. `locale` de OG é distinto do código usado em HTML/hreflang. Remover `keywords`, slogan e imagem antigos. Aproveitar ativos oficiais em `public/brand` para uma imagem OG Mineral Flow aprovada; enquanto não existir, o builder já suporta omitir imagem e usar `summary`. Esse fallback não equivale a concluir o aceite de OG aprovado.

Sitemap derivado somente de entradas publicadas, canônicas, 200 e indexáveis: **seis URLs ao concluir PT/EN**. Sem fragmentos, rotas legadas, API, central futura ou URLs rejeitadas. `lastModified` somente com data editorial significativa; desconhecida implica omissão. Hreflang no HTML é a fonte recomendada; se também emitido em XML, gerar do mesmo agrupamento.

Robots referencia sitemap absoluto e preserva acesso aos recursos públicos. Bloqueio de `/api/` é organização de crawling, não proteção da API. Não bloquear rastreamento de páginas que precisam ter `noindex` lido. Proteção de preview deve distinguir ambiente/host sem noindex acidental no domínio final. Host apex/www, HTTPS e comportamento de barra final permanecem V até validação real.

### 6.3. Migração de URLs — mapa proposto

| Origem | Tratamento R | Condição e teste |
|---|---|---|
| `/services` | 308 → `/servicos` | Destino definitivo 200, links atualizados, sem cadeia |
| `/quote` | 308 → `/#contato` | Fundador valida preservar esse acesso; home equivalente e fragmento funcional. Não recriar página |
| `/about-us` | 404; ou 410 se houver decisão de remoção definitiva e mecanismo adequado | Sem equivalência real. 308 para seção institucional somente se o conteúdo equivalente existir e for aprovado |
| `/cases` | Manter 200 autocanônica | Sem renomear para `/projetos` |
| `/projetos`, subpáginas de serviço/cases apenas documentadas | Não criar nem redirecionar preventivamente | Hoje não existem no App Router; investigar GSC/logs antes de atribuir histórico público |
| `/conteudos` e equivalente editorial futuro | Permanecer ausentes | Sem placeholder, links públicos ou sitemap |

O tipo atual `LegacyRedirect.destination: RoutePath` não representa `/#contato`; `normalizePath` remove fragmentos. Adaptar explicitamente o contrato para **destino de página + fragmento opcional**, verificar publicação pelo pathname e preservar fragmento no header `Location`. Não relaxar a validação de URL nem permitir hosts externos arbitrários. Testar parâmetros úteis sem propagar PII, loops, cadeias e precedência entre redirects e Proxy. A opção 410 precisa de teste HTTP próprio: não presumir que apagar o arquivo gera esse status.

### 6.4. Conteúdo e serviços

Manter `content/` puro e tipado, `PublicationStage`, `ContentStatus`, `authorization`, `reviewOnly` e seletores. Acrescentar locale mantendo IDs semânticos estáveis entre traduções; não usar nomes de serviço traduzidos como IDs do formulário. UI e JSON-LD recebem a mesma lista filtrada. Texto novo permanece proposto até revisão, inclusive tradução de texto PT já aprovado.

Consolidar `services.ts` como catálogo de fatos/IDs, preservando os quatro IDs existentes quando possível. `acceleration` passa a ser apresentação resumida desse catálogo em vez de outro inventário comercial. Os seis grupos e âncoras são proposta de organização da Master, não seis novas rotas:

| Grupo R em `/servicos` | Cobertura proposta |
|---|---|
| Software sob medida | Sistemas web, ERP/sistemas empresariais, operações antes em planilhas |
| Integrações e automações | APIs, sincronização, processos e IA quando tecnicamente pertinente e confirmada |
| Produtos digitais | Aplicativos, plataformas, SaaS e MVPs, sem promessas universais de prazo |
| Manutenção e evolução | Suporte, modernização, auditoria técnica/segurança e Cloud/DevOps conforme condições reais |
| Sites institucionais | Criação/reformulação, conteúdo, acessibilidade, desempenho e contato |
| Landing pages | Objetivo de campanha, captação, integrações e mensuração contratada |

Consultoria e modalidades de contratação entram como seção transversal. Nenhuma necessidade comercial deve desaparecer por não caber num card. Equalizar a relevância dos dois eixos sem exigir número igual de palavras ou redesenhar a home. Reaproveitar conteúdo institucional de `about.ts`/`site.ts` apenas se útil nas páginas aprovadas; não criar Sobre para “usar” um arquivo existente.

Para projetos, preservar IDs e as apresentações distintas (órbita, vitrine e narrativa), centralizando fatos compartilhados em dados existentes. Estender o contrato de natureza/papel para representar acadêmico, empreendedor, cliente e experiência profissional; `category` de setor não resolve natureza. Não forçar Korus ao valor `client` para satisfazer um enum antigo. Evidência de resultado deve ter fonte, período, escopo, método e autorização compatível. Métricas sem prova ficam fora do destaque de resultados, ou em contexto de simulação claramente aprovado; escolha final é do fundador. Para `1.440h`, distinguir projeção de `120h × 12` de economia anual efetivamente medida.

### 6.5. Dados estruturados sem páginas individuais

Preservar `JsonLd` server e `serializeJsonLd`; nenhum framework SEO adicional. Uma `Organization` estável, um `WebSite` compartilhado com idiomas coerentes e páginas com IDs por URL. Emitir o grafo uma vez por página; não repetir definições conflitantes entre layout e página.

`buildServiceSchema` gera hoje um ID `path#service`: seis chamadas com o mesmo `/servicos` colidiriam. Opus deve estender o ID com identificador do serviço/âncora validada, preservando o canonical da página. O `ItemList` atual lista rotas-filhas; adaptá-lo para ofertas/itens **visíveis na própria página**, sem fabricar subpáginas. Para cases, itens podem referenciar âncoras reais e dados factuais; não declarar cada experiência como cliente, review ou Article automaticamente.

Parametrizar `inLanguage`, hoje fixo em `siteConfig.language`, e breadcrumbs por idioma. `/en` é home do idioma, não subpágina cujo breadcrumb obriga navegação pela home PT. Breadcrumb visual/schema é opcional para essa estrutura curta; não criar componente sem necessidade real. FAQPage é opcional e usa exatamente perguntas/respostas visíveis filtradas por idioma. Sem promessa de rich result ou citação. Organization não exige preencher campos inventados; dados ausentes permanecem omitidos.

### 6.6. Contato, privacidade, segurança e mensuração

Reutilizar `ContactSection`, `ContactChannels`, `ContactForm`, `Dropdown`, `submitContact`, handler, validação e serviço de e-mail. Remover a montagem do formulário em Cases na implementação autorizada, mantendo CTA para a home do idioma em composição aprovada, sem refazer a seção de contato. Verificar todos os CTAs de orçamento, inclusive os que hoje abrem WhatsApp direto; canais diretos aprovados podem continuar na seção da home, mas o caminho principal de orçamento segue a decisão de centralização.

O backend aceita texto livre de serviço sanitizado (`validation.ts:260` faz mapeamento ou conserva valor), além dos slugs conhecidos. Portanto, incluir sites/landing pages não depende de trocar a API por uma allowlist nova. Recomenda-se enviar IDs estáveis e mapear rótulos no servidor, preservando consumidores antigos durante migração. Pré-seleção por CTA é melhoria R, não bloqueador para o contato básico; não criar URLs canônicas extras por serviço selecionado.

O sucesso exige HTTP válido, `ok: true`, `code: ACCEPTED` e `deliveryStatus: accepted_by_provider`; aceitação pelo provedor não é confirmação de leitura/entrega final. Preservar honeypot, 16 KiB, validação, anti-CRLF, escape HTML, logs sem PII, estados acessíveis e bloqueio de clique duplo.

Para EN, localizar labels, mensagens, estados, campos e acessibilidade. A API rejeita chaves desconhecidas: não adicionar `locale` ao payload sem alinhar o contrato. Preferir inicialmente passar locale à UI/validação e mapear mensagens por códigos; se mensagens por campo exigirem códigos estruturados ou locale no servidor, Gemini propõe extensão compatível antes da edição. Não exibir erros PT numa página EN como solução final.

Aviso de privacidade acessível na home e footer é R de formato, com texto e tratamento sujeitos à validação competente. Documentar finalidade, controlador, canal, retenção e operadores reais antes de aprovar publicação. Este plano não determina base legal nem exige checkbox/banner por suposição. Rota legal, nova ferramenta ou tratamento adicional exige decisão específica. Licença de Spotlight/Skew e uso efetivo devem ser comprovados; reescrita cosmética não comprova independência de código derivado. Alternativa com impacto visual deve ser aprovada.

Mensuração R: escolher uma solução dentro do orçamento; não instalar GA4, GTM e Vercel Analytics juntos por padrão. Eventos candidatos da Master: CTA, início, sucesso, erro, troca de idioma e case→serviço. Um sucesso processado gera uma conversão, com deduplicação definida; retries, honeypot e erros não geram lead. Não enviar nome, e-mail, telefone, empresa, mensagem livre ou URL contendo PII. Identificadores de deduplicação também precisam de escopo/retenção aprovados. WAF distribuído e DNS/e-mail são verificações operacionais separadas, sem mudanças de produção nesta fase.

## 7. Estratégia de reaproveitamento de código

| Origem/entrega | Reutilizar | Adaptar somente quando autorizado |
|---|---|---|
| Claude Opus — FLX-022/025 | `url.ts`, metadata builders, registro, grafos, serialização e testes | Seis URLs, locale, fragmentos em redirects, IDs de serviços e coleção sem subrotas |
| Claude Sonnet — FLX-026/030 | Tipos, status editoriais, seletores, serviços, FAQ e conteúdo institucional | Catálogo com presença digital, natureza de projeto, traduções e pendências residuais |
| Codex — fundação e seções | Header/Footer, BrandLogo, HomeExperience/HomeSections, SectionShell/SectionHeader, Button, ServiceCard, ProductCase, BrowserFrame e vitrine | Props de idioma/destino, composição de serviços e CTAs; preservar tokens/layout/motion |
| Gemini/Antigravity — contato | ContactForm/Channels, submitContact, API, lib/contact, testes com injeção de dependências | Opções coerentes, tradução de mensagens, aviso aprovado e eventos após escolha |
| Gemini/Antigravity — FAQ/processo/globo/Genesis | Accordion/FaqSection, ProcessSection, useMotionActivity, lifecycle e fallbacks | Locale via dados/props; performance inicialmente medida, alteração artística só aprovada |

Não reutilizar automaticamente `components/layout/ServicesSection.tsx` e `components/layout/FaqSection.tsx`: são versões antigas, diferentes dos componentes ativos em `components/sections/`. `ContactOptions` ficou sem rota consumidora após a remoção de `/quote`; não reativar seus canais antigos. Não remover código morto, fotos ou fontes só para limpar: isso fica delimitado no lote apropriado após mapear consumidores, incluindo `marketing/instagram`.

Novo componente plausível: seletor de idioma, responsabilidade ainda inexistente e com consumidores reais em navegação. Novos arquivos mínimos de configuração/mensagens i18n são necessários; não são justificativa para duplicar páginas ou criar outra camada SEO. Qualquer extensão de componente deve registrar props, consumidores e regressões; qualquer componente novo deve demonstrar por que composição não basta.

## 8. Backlog revisado — SEO-001 a SEO-017

**Prioridades originais preservadas.** Complexidade avalia esforço relativo, sem promessa de prazo. Risco considera mudanças futuras. Todas as tarefas de implementação aguardam aprovação explícita do plano; dependências humanas específicas aparecem em cada item.

### SEO-001 — Governança e reconciliação · P0

- **Objetivo/status:** conferir auditoria, documentos, alterações e baseline; **concluída nesta entrega de planejamento**. Não significa documentação antiga já corrigida.
- **Evidências/arquivos:** `AGENTS.md`, Master, auditoria, `docs/AGENT-HANDOFF.md` §34; branch/HEAD/diff e testes em §2. Único arquivo escrito: este plano.
- **Dependências/agente:** briefing e checkout; **Codex**. **Complexidade:** média. **Risco:** baixo, leitura e documento novo.
- **Aceite:** conflitos resolvidos em proposta com A/R/V, 17 IDs revisados, snapshot do working tree e limites de evidência explícitos; alterações alheias preservadas.
- **Testes:** comparação documental, baseline e preservação de arquivos; não implementar testes novos para o plano.
- **Paralelo:** leitura pode ocorrer, mas contratos futuros precisam de um integrador. **Fundador:** aprovação do plano e recomendações específicas; atualização documental posterior vinculada a SEO-016.

### SEO-002 — Ambiente e qualidade básica · P0

- **Objetivo/status:** liberar validação confiável; **pendente e bloqueada tecnicamente por Resend ausente**, com uma asserção e lint global ainda falhando.
- **Evidências/arquivos:** `package.json`, `package-lock.json`, `lib/contact/email-service.ts:1`, `tests/home/contact-with-globe.test.ts:118`, `eslint.config.mjs`, `marketing/instagram/{scripts/export.cjs,src/pieces.jsx}`. Não há motivo demonstrado para mudar versões do lockfile.
- **Dependências/agente:** SEO-001 e autorização de execução/instalação; **Codex responsável, Gemini apoio Resend**. **Complexidade:** média. **Risco:** médio, instalação afeta ambiente e expectativa editorial pode ser enfraquecida indevidamente.
- **Aceite:** instalação conforme lockfile quando autorizada; typecheck, lint, testes e build com resultados registrados; corrigir a asserção conforme conteúdo aprovado, mantendo negativos. Tratar CommonJS de forma localizada ou corrigir exportador; não excluir diretórios para ocultar erros.
- **Testes:** repetir quatro checks de §2 após saneamento; build de produção em janela exclusiva; sem envios reais. Confirmar runtime de testes versus runtime de deploy.
- **Paralelo:** análise/copy/conformidade podem avançar; nenhuma instalação/build simultânea com outro agente no mesmo checkout. **Fundador:** autorização de instalação exigida por AGENTS e definição editorial se houver dúvida real na asserção.

### SEO-003 — Classificação e evidências dos projetos · P0

- **Objetivo/status:** portfólio factual sem inflar vínculo ou resultados; **parcial**, com exibição aprovada e Alfa integrada, mas classificação e comprovação incompletas.
- **Evidências/arquivos:** `content/{projects,cases-stage01,company-experiences,types}.ts`; relações `unconfirmed`, métricas sem fonte; `components/{cases/ProductCase,projects/ProjectDescription}.tsx`, `tests/home/{cases,company-experiences,project-showcase}.test.ts`, testes de conteúdo.
- **Dependências/agente:** SEO-001, contratos de conteúdo alinhados e evidências do fundador; **Sonnet lidera editorial, Codex integra apresentação**. **Complexidade:** média. **Risco:** alto, seletores compartilhados afetam home, órbita e `/cases`.
- **Aceite:** cada experiência tem natureza/papel/escopo explícitos; distinção Korus acadêmico, UNE empreendedor e Alfa cliente; Zions com vínculo confirmado antes de alegação B2B. Preservar autorização existente e registrar alcance da cliente/marcas/imagens. Percentuais/horas só como resultado com prova, ou tratamento alternativo claramente aprovado. Demos identificadas como ilustrativas onde necessário.
- **Testes:** seletores positivos/negativos de status/autorização, paridade entre apresentações, ausência de resultado sem evidência, revisão factual PT/EN e visual quando apresentação mudar.
- **Paralelo:** pode ocorrer com SEO-004/002; **não** simultaneamente com SEO-007 em `content/types.ts` sem reserva. **Fundador:** fontes/metodologia das métricas, natureza e papel exatos, tratamento dos números sem prova e direitos de uso.

### SEO-004 — Privacidade e licenças · P0

- **Objetivo/status:** fechar pendências de coleta e artefatos de terceiros; **parcial**, aviso curto e notices existem, aceite aberto.
- **Evidências/arquivos:** `contactCopy.dataUse` em `content/home-sections.ts`, `getFooterLegalLinks`, `components/contact/ContactForm.tsx`, `components/layout/MineralGlassFloor.tsx`, `docs/THIRD-PARTY-NOTICES.md`, Spotlight/Skew/Warp e respectivos consumidores.
- **Dependências/agente:** fundador/responsável competente e proveniência das referências; **Gemini lidera levantamento, Codex cuida de alternativa visual, Sonnet revisa texto**. **Complexidade:** alta. **Risco:** alto por dependência externa e componentes compartilhados.
- **Aceite:** texto/formato acessível PT/EN aprovado; operação e tratamento descritos de forma real; licenças/permissões verificáveis para componentes usados ou alternativa independente aprovada e testada. Warp não é liberado junto com os demais por conveniência.
- **Testes:** acesso teclado/leitor de tela ao aviso na home/footer, ausência de links legais quebrados, inventário de consumidores/licenças e regressão visual se houver substituição. Revisão competente não é substituída por teste automatizado.
- **Paralelo:** pesquisa documental com 002/003/007; edição de formulário espera reserva de SEO-008. **Fundador:** operação/privacidade, eventual rota legal em decisão separada e alternativa se licença não obtida.

### SEO-005 — Arquitetura e migração · P0

- **Objetivo/status:** limitar site às páginas aprovadas e preservar acessos equivalentes; **parcial**: raiz/cases existem, quote removida, serviços e redirects pendentes.
- **Evidências/arquivos:** `app/{page,cases/page,services/page,about-us/page,not-found}.tsx`, futura composição de serviços, `next.config.ts`, `lib/{navigation,seo/routes}.ts`, Header/MobileNavigation/Footer e testes de rotas.
- **Dependências/agente:** SEO-001/002, mapa de URLs e decisões de migração; **Codex**, Opus consultado no registro. **Complexidade:** alta. **Risco:** alto: 404, canonicals, navegação e sinais antigos.
- **Aceite:** contrato de três IDs/seis URLs; `/cases` preservada; `/servicos` completa; placeholders resolvidos; mapa §6.3 testado; sem páginas comerciais adicionais. Contato centralizado em SEO-008. Somente destinos reais ativam redirects.
- **Testes:** HTTP 200/308/404 ou 410 decidido; `Location` com fragmento, parâmetros, loops/cadeias; links diretos; inexistentes e rotas técnicas; nenhum redirect de `/cases`.
- **Paralelo:** separar **005a contrato/mapa** de **005b integração de rotas**. Após 005a, Opus avança em lib e Sonnet em conteúdo; 005b e migração i18n são lote coordenado com SEO-009, não duas reestruturações sucessivas. **Fundador:** slugs EN, `/quote`, `/about-us`, âncoras e eventual mudança de composição ao retirar form de Cases.

### SEO-006 — Metadata, registro e OG · P0

- **Objetivo/status:** integrar builders sem metadata antiga ou regressão de indexabilidade; **parcial na infraestrutura, pendente nas páginas**.
- **Evidências/arquivos:** `lib/seo/{config,routes,metadata,url,index}.ts`, testes SEO; `app/layout.tsx`, `app/page.tsx`, `app/cases/page.tsx` e futuras entradas compartilhadas; ativos OG aprovados em `public/`.
- **Dependências/agente:** SEO-005a, host/títulos/imagem aprovados e contrato locale; **Opus dono de lib/seo, Codex integra app**. **Complexidade:** média. **Risco:** alto: sitemap vazio/noindex se estado antigo for conectado literalmente.
- **Aceite:** builders consumidos nas três páginas e seis versões finais; títulos/descriptions próprios, FLUXO, OG/Twitter completos e URL correta, canonical próprio; sem keywords, `/og.png` antigo ou perda por merge. Status reconciliado antes de conectar. Arte OG aprovada ou fallback temporário registrado como pendência.
- **Testes:** unidade de metadata e normalização; inspeção HTML real por URL; imagens 200/dimensões/alt e preview noindex. Não presumir que testes da biblioteca comprovam integração.
- **Paralelo:** lib após 005a em paralelo com composição/conteúdo; app somente pelo integrador. **Fundador:** host canônico, titles/descriptions propostos, imagem social e estados de publicação.

### SEO-007 — Oferta completa e camada de conteúdo · P0

- **Objetivo/status:** representar ambos os eixos e todas as capacidades aprovadas; **parcial**, somente engenharia ativa e catálogo expandido ainda proposto.
- **Evidências/arquivos:** `content/{types,services,site,home-sections,selectors,index}.ts`, `components/sections/{ServicesSection,ServiceCard,SectionShell}.tsx`, `components/home/HomeSections.tsx`, composição de serviços e testes de conteúdo/home.
- **Dependências/agente:** SEO-001, contrato de IDs/âncoras e revisão comercial; **Sonnet conteúdo, Codex composição**. **Complexidade:** alta. **Risco:** alto, serviços alimentam UI, contato, FAQs, schema e analytics.
- **Aceite:** seis grupos em seções, presença digital com relevância equivalente, consultoria/auditoria/Cloud cobertas, descrições factuais e limites contratuais. Eliminar inventários divergentes sem duplicar JSX. Não publicar texto proposto automaticamente nem mudar H1/CTA aprovado. Manter desenho aprovado; alteração artística exige demonstração e aprovação.
- **Testes:** IDs/referências estáveis, status por item/locale, seis grupos no HTML aprovado, headings e links, nenhum preço/SLA/prazo inventado; impacto nas opções de contato.
- **Paralelo:** redação com 004/006 após contratos; reservar `types.ts` perante 003/009 e `home-sections.ts` perante 008. **Fundador:** copy nova, agrupamento/âncoras, escopo técnico exato e termos de suporte/propriedade.

### SEO-008 — Contato exclusivo na homepage · P0

- **Objetivo/status:** uma experiência de orçamento por idioma com backend reutilizado; **parcial**, form integrado mas também montado em Cases, sem sites/landing pages.
- **Evidências/arquivos:** `components/contact/{ContactForm,ContactChannels,submit-contact}`, `components/sections/{ContactSection,ConversationCtaSection,ServicesSection}.tsx`, `app/cases/page.tsx`, Footer, `content/home-sections.ts`, `lib/contact/*`, `lib/navigation.ts`, API e testes.
- **Dependências/agente:** SEO-004, SEO-005a, IDs de SEO-007; **Gemini implementação do contato, Codex composição/navegação**. **Complexidade:** média. **Risco:** alto, conversão e validação.
- **Aceite:** form somente em `/` e `/en`; CTAs de orçamento chegam à home correta/âncora; opções incluem sites/landing pages; canais únicos; erros/sucesso/localização íntegros; contrato de aceitação preservado. Pré-seleção só se implementada sem comprometer o caminho básico.
- **Testes:** validação client/server, 422/429/502/503/rede, foco/preservação de dados, duplicação, honeypot/Origin/limites/XSS, sucesso somente após confirmação mock do provedor; CTAs de todas as páginas. Zero envio real sem autorização específica.
- **Paralelo:** backend e textos preparados após contratos; não editar `ContactForm` junto com SEO-009/014. **Fundador:** canais definitivos, privacidade, alterações de campos (se propostas), forma final do fechamento de Cases.

### SEO-009 — Internacionalização · P1

- **Objetivo/status:** PT raiz/EN prefixado sem duplicar UI; **pendente**, apenas dependência disponível.
- **Evidências/arquivos:** `next.config.ts`, `app/layout.tsx`, páginas, futuros `proxy.ts` e configuração mínima `i18n/`, mensagens/dados em `content/`, navegação, Header/Footer/NotFound, formulário e validações, `lib/seo` por Opus.
- **Dependências/agente:** 005a e contrato locale; conclusão exige 003/007/008/012 e 006. **Codex lidera, Sonnet traduz, Gemini mensagens de contato, Opus SEO**. **Complexidade:** alta. **Risco:** alto: layout HTML, SSR, matcher, aliases e links.
- **Aceite:** seis URLs completas, lang correto, seletor preserva equivalente e âncoras conhecidas; raiz não redirecionada por Accept-Language/cookie; APIs/arquivos intactos; nenhuma versão incompleta anunciada. Mesmas regras de autorização nos dois idiomas.
- **Testes:** matriz PT/EN, rotas inexistentes, aliases redundantes, SSR/hidratação, carregamento sem JS, 404 localizada, navegação/CTAs/validações/aviso, cookie/header sem redirect compulsório, regressão de fontes/layout.
- **Paralelo:** dividir **009a configuração/composição** e **009b tradução/revisão**; lib SEO em área separada. Não exigir 006/008 inteiras para iniciar configuração: só contratos; exigir tudo para concluir. **Fundador:** slugs EN, copy/CTA/traduções e condições reais de atendimento em inglês.

### SEO-010 — Sitemap, robots e hreflang · P0

- **Objetivo/status:** indexar somente versões públicas corretas; **parcial**, metadata routes antigas ainda desconectadas.
- **Evidências/arquivos:** `app/{sitemap,robots}.ts`, `lib/seo/{routes,metadata}.ts`, `next.config.ts`, `proxy.ts` futuro, testes SEO. Remoção de quote do sitemap já concluída.
- **Dependências/agente:** SEO-005/006/009 para aceite; contrato permite desenvolver antes; **Opus, Codex integra config/proxy**. **Complexidade:** média. **Risco:** alto por bloqueio/indexação de URLs erradas.
- **Aceite:** sitemap final seis URLs 200/autocanônicas; sem lastmod artificial; alternates recíprocos/autorreferentes somente entre completas; robots coerente e sitemap absoluto; previews protegidos; sem header Link contraditório do next-intl.
- **Testes:** XML/HTML/headers por idioma, pares e publicação parcial, robots e recursos, preview versus host final, fragmentos/redirects ausentes do sitemap.
- **Paralelo:** unitários/builders com 011; integração final espera estado real. **Fundador:** host, x-default proposto, política de bots em SEO-015 e aprovação de publicação.

### SEO-011 — Dados estruturados · P1

- **Objetivo/status:** emitir grafo factual por página; **parcial na infraestrutura, sem emissão integrada**.
- **Evidências/arquivos:** `lib/seo/{json-ld,JsonLd,routes,config,index}`, testes SEO; páginas compartilhadas; `content/{projects,cases-stage01,services,faq,selectors}` como fonte.
- **Dependências/agente:** SEO-003/006/007/009 e conteúdo de 012 para FAQ; **Opus**. **Complexidade:** média. **Risco:** médio, IDs duplicados ou afirmações sem prova.
- **Aceite:** Organization/WebSite/página coerentes; Services identificados individualmente sem subrotas; cases com natureza factual; FAQ opcional idêntico ao visível; idioma certo; sem Review/AggregateRating/endereço/Person inventados. Sem duplicação conflitante layout/página.
- **Testes:** unicidade de IDs, relações provider/publisher, serialização contra `</script>`, idioma, ausência de campos pendentes, paridade do HTML com JSON-LD; validação Schema Markup Validator e tipos suportados em Rich Results Test.
- **Paralelo:** após contratos com 010; emissão em app só pelo integrador. **Fundador:** fatos/perfis/logo/contatos e autorização de dados opcionais; não exigir endereço ou fundador para concluir grafo mínimo.

### SEO-012 — FAQ e conteúdo AEO · P1

- **Objetivo/status:** responder dúvidas de contratação de ambos os eixos; **parcial**, nove FAQs atuais com pendências residuais e sem presença digital/local.
- **Evidências/arquivos:** `content/faq.ts:20`, `homeFaqIds` em `home-sections.ts`, `services.ts`, seletores, `components/sections/FaqSection.tsx`, `components/ui/Accordion.tsx`, testes FAQ/conteúdo.
- **Dependências/agente:** SEO-007 e revisão PT; versão final depende SEO-009; **Sonnet, Opus apenas integração FAQPage**. **Complexidade:** média. **Risco:** médio, divergência de texto/markup ou garantia comercial indevida.
- **Aceite:** perguntas úteis para home/serviços sem repetição gratuita; local/contratação/sites/landing pages cobertos; PT/EN equivalentes; limpar pendingDecision vencida somente com decisão rastreável; manter texto no HTML e accordion acessível. Sem meta de palavras nem promessa de citação.
- **Testes:** fonte única perguntas/respostas, filtro editorial/locale, SSR, teclado/estado expandido/foco e paridade com FAQPage se usado.
- **Paralelo:** consolidar redação com 007/009b, reservando `faq.ts`; não ter Opus e Sonnet copiando FAQs em lugares diferentes. **Fundador:** respostas novas, suporte/PI/prazos/contratação e pendências reais.

### SEO-013 — Performance e acessibilidade · P1

- **Objetivo/status:** medir cenário atual e ajustar somente solução autorizada; **parcial**, fallbacks/lifecycle existem, sem aceite atual de budgets/CWV.
- **Evidências/arquivos:** `SystemaGenesis`, `genesis-config`, `HomeExperience`, `styles/systema-genesis.css`, `styles/mineral.css`, useMotionActivity, imagens/fontes, evidências históricas; logo compactada reportada em 110 px precisa conferência real.
- **Dependências/agente:** SEO-002 para build e SEO-009 para medição final, fundador para mudança visual; **Codex**. **Complexidade:** alta. **Risco:** alto, abertura/scroll/vidro fazem parte da identidade aprovada.
- **Aceite:** relatório de baseline separando duração de intro e LCP; JS/CSS/fontes/transferência dentro dos budgets; acesso a conteúdo/CTA e fallbacks íntegros; proposta concreta para conflitos demonstrados; nenhuma alteração de animação antes de aprovação. Resolver falha de budget antes do release sem simplesmente ampliar limite.
- **Testes:** build de produção, waterfall/trace desktop/mobile, long tasks atribuídas, 320–1920 px, reduced motion antes/depois de hidratar, teclado, sem JS/WebGL, Safari/Firefox e dispositivo real. Campo p75 somente quando houver dados.
- **Paralelo:** inspeção/medição inicial pode ocorrer após SEO-002; medições finais aguardam conteúdo/i18n; não editar Hero/layout durante migração. **Fundador:** adaptação de Genesis, controles/frequência/tempo e qualquer impacto visual comprovadamente necessário.

### SEO-014 — Baseline e mensuração · P1

- **Objetivo/status:** medir origem e conversões reais; **pendente**, GSC declarado configurado externamente, sem exportação fornecida ou analytics selecionado.
- **Evidências/arquivos:** Master §§24/25; ausência de instrumentação em `app/`/componentes; futuros pontos em ContactForm/submitContact, CTAs e seletor. Ferramenta/destino de exportações a definir, sem criar novos arquivos nesta etapa.
- **Dependências/agente:** SEO-004/008 e decisão de ferramenta; GSC baseline pode ser coletado antes da migração; **Gemini + fundador**. **Complexidade:** média. **Risco:** alto para privacidade/contagem incorreta, médio para código.
- **Aceite:** baseline com período/recortes reais; decisão por uma solução ou adiamento explícito; eventos sem PII; deduplicação; CTA/início não contados como lead; sucesso aceito por provider uma vez; triagem/contratos registrados por critério comercial. Bing é recomendação, acesso/disponibilidade V.
- **Testes:** inspeção de rede/eventos com fixtures, zero evento de lead em falha/honeypot/duplo clique; idioma/página/serviço por IDs; consentimento/retenção conforme decisão competente; nenhum teste real sem autorização.
- **Paralelo:** exportação/pesquisa com 003/007/006; edição de ContactForm só depois de 008/009 ou em sessão reservada. **Fundador:** ferramenta/custo, finalidade/tratamento, acesso GSC/Bing e eventual decisão de lançar sem instrumentação, documentada no gate de release.

### SEO-015 — Identidade local e política GEO · P1

- **Objetivo/status:** entidade coerente e controles de rastreamento deliberados; **parcial**, BR/FLUXO existem, narrativa Campinas e política granular pendentes.
- **Evidências/arquivos:** `lib/seo/config.ts`, `json-ld.ts`, `metadata.ts`, `app/robots.ts`, `content/{site,home-sections,services}`, perfis oficiais e ambientes externos.
- **Dependências/agente:** SEO-006/010/011 para conclusão; redação local com 007; **Opus técnico, Sonnet redação, fundador decisões**. **Complexidade:** média. **Risco:** médio, bots/host e informação institucional incorreta.
- **Aceite:** Campinas/SP e atendimento nacional factuais no texto, sem escritório próprio/endereço residencial inventados; perfis confirmados e coerentes; política de bots distingue pesquisa e treinamento; acesso efetivo V até checagem em hospedagem/WAF. GBP não é pré-requisito técnico para site e não deve ser criado sem elegibilidade demonstrada.
- **Testes:** consistência visível/schema/metadata; robots por agente conforme política aprovada; resposta HTTP real em ambiente autorizado; amostragem de descoberta não tratada como ranking.
- **Paralelo:** política/perfis com conteúdo; robots não editado simultaneamente por 010/015. **Fundador:** GPTBot e demais bots, perfis/canais, representação local e eventual GBP; não reabrir a base Campinas já A.

### SEO-016 — QA integrado e preparação de release · P0

- **Objetivo/status:** comprovar aceite das seis URLs e preparar publicação autorizada; **pendente**. Aprovações visuais históricas não fecham QA técnico atual.
- **Evidências/arquivos:** `tests/`, `content/__tests__`, `lib/seo/__tests__`, rotas/configuração/componentes afetados, `docs/{QA-CHECKLIST,SEO-IMPLEMENTATION,CONTENT-VALIDATION,CONTACT-INTEGRATION,AGENT-HANDOFF,README}.md` e estratégias antigas para reconciliação aprovada.
- **Dependências/agente:** SEO-002–013/015 concluídas no escopo de lançamento e decisão explícita para 014; **Codex integra, demais agentes revisam seus domínios**. **Complexidade:** alta. **Risco:** alto por regressão entre camadas.
- **Aceite:** checklist §18 evidenciado, zero bloqueador aberto sem tratamento aprovado, documentação técnica atualizada, arquivos/diff preservados, fundador aprova publicação em ação separada. Pós-deploy autorizado: confirmar rotas/contato, enviar sitemap e acompanhar GSC, sem presumir indexação.
- **Testes:** unidade, tipo/lint/build, HTTP/SSR/HTML/XML, acessibilidade, forms com mocks, visual/responsivo, budgets e ambientes; smoke real apenas com autorização específica.
- **Paralelo:** revisões read-only por domínio; um único responsável por merge de alterações compartilhadas e processo de build. **Fundador:** aceite técnico/artístico, pendências condicionais e autorização específica de commit/push/deploy quando aplicável.

### SEO-017 — Central editorial futura · P2

- **Objetivo/status:** avaliar central bilíngue depois do lançamento; **adiada e fora do escopo atual**, não bloqueia release.
- **Evidências/arquivos:** Master §§15/26/28 e ausência de infraestrutura editorial. **Nenhum arquivo de implementação envolvido agora**; futuros caminhos dependem de novo plano.
- **Dependências/agente:** dados pós-lançamento, capacidade e nova autorização; **fundador define, agentes a designar**. **Complexidade:** alta para a fase futura, estimativa preliminar. **Risco:** alto de expansão de escopo se antecipada.
- **Aceite:** neste ciclo, nenhum link, rota, CMS/MDX/feed/artigo/Article criado. Fase futura requer aprovação de arquitetura/autoria/processo e tradução.
- **Testes:** checar ausência da central no mapa público/sitemap/build atual; testes editoriais serão definidos na nova fase.
- **Paralelo:** nenhuma implementação paralela autorizada. **Fundador:** decisão futura de ativar, capacidade de quatro originais mensais com traduções e formato editorial.

### Consolidações para evitar retrabalho

| Lote sugerido | IDs mantidos para rastreio | Economia de retrabalho |
|---|---|---|
| Contratos e migração multilíngue | 005a + 009a + contrato de 006 | Uma estrutura de páginas e um mapa público, em vez de construir PT e mover tudo de novo |
| Oferta/FAQ/tradução | 007 + 012 + 009b | Uma revisão comercial, IDs estáveis e tradução do conteúdo final |
| Fatos dos projetos | 003 + conteúdo local de 015 | Compartilhar entidade/fatos entre órbita, vitrine, cases e schema, preservando apresentações |
| Fundação SEO | 006 + 010 + 011 + parte técnica de015 | Mesma evolução de registro/locale e testes, sem múltiplas fontes de URL |
| Conversão e dados | 004 + 008 + 014 | Uma definição de finalidade/canais/serviços antes de eventos; licença permanece gate próprio |
| Qualidade e entrega | 002 inicial + 013 + 016 final | Baseline primeiro, medição em build integrado depois; documentação reconciliada no fechamento |

Consolidação não apaga IDs nem autoriza agentes distintos a editar os mesmos arquivos simultaneamente.

## 9. Ordem de execução recomendada

1. **Gate G0 — fundador:** aprovar plano técnico, registrar escolhas necessárias e liberar somente os lotes pretendidos. Não autoriza deploy nem instalação implicitamente onde AGENTS exige ação explícita.
2. **Codex inicia SEO-002:** ambiente, uma asserção restante, lint global e build. Gemini auxilia na resolução da dependência existente sem redesenhar Resend.
3. **Gate G1 — contratos:** Codex coordena 005a/009a com Opus/Sonnet/Gemini: mapa de páginas/idiomas, IDs de serviços/âncoras, publicação, fatos dos projetos, payload de contato e ownership. Obter baseline GSC antes de decidir a migração final.
4. **Trilhas P0 em paralelo:** Sonnet 003/007/012 PT; Gemini 004 e desenho de 008; Opus evolução de 006/010/011; Codex estrutura compartilhada 005b/009a e composição. As áreas de escrita são reservadas antes de começar.
5. **Integração de conteúdo e contato:** aprovação da copy, dois eixos, projetos e privacidade; Codex integra app e Gemini fecha 008. Não ativar rotas incompletas para satisfazer sitemap.
6. **EN e SEO final:** Sonnet 009b, Codex navegação/lang/404, Gemini mensagens e Opus canonical/hreflang/sitemap/schema. Confirmar seis versões completas.
7. **Mensuração e identidade:** 014 após escolha/tratamento e 015 após política; pesquisas/extratos podem ter começado antes. Se analytics for adiada, registrar decisão e impacto antes do aceite.
8. **Performance e release:** Codex 013 com baseline e proposta artística se necessária; depois 016 integrado, documentação, checklist e aprovação explícita do fundador. Publicação e validação externa são etapas autorizadas separadamente.

SEO-001 já está entregue pelo presente plano. **Primeira tarefa de implementação: SEO-002; primeiro agente: Codex.** SEO-017 não entra na sequência.

## 10. Dependências entre tarefas

| Entrega | Pré-requisitos de início | Pré-requisitos de conclusão |
|---|---|---|
| 002 | 001 + autorização aplicável | Checks básicos executados e falhas tratadas |
| 003 / 004 | 001 + acesso a fatos/proveniência | Evidência do fundador, contrato e revisão competente |
| 005a / contrato009a | 001 + mapa estratégico | G1 entre os quatro agentes |
| 007 / 012 / 009b | G1, oferta e copy PT revisável | Aprovação factual/editorial e paridade PT/EN |
| 005b / 009a integração | 002 + G1 | Conteúdo final 003/007, contato008, locale e navegação |
| 006 | G1 + host proposto confirmado antes do aceite | 005b/009 + copy/assets/publicação aprovados |
| 008 | G1 + contratos/IDs007 + desenho004 | Privacidade004, integração005/009 e testes |
| 010 | Contrato006/009 | Seis versões reais e decisões de publicação/bots |
| 011 | Contratos003/006/007 | Conteúdo publicado por locale e FAQ012 se utilizado |
| 013 | 002 e janela exclusiva de medição | Build integrado e solução visual aprovada se houver alteração |
| 014 | GSC pode começar cedo; código depende004/008 | Escolha/tratamento, eventos e deduplicação comprovados |
| 015 | Identidade/perfis e desenho006 | 010/011 + política aprovada e checagem externa pertinente |
| 016 | Integração de lançamento disponível | 002–013/015, decisão014 e aceite do fundador |
| 017 | Nova autorização futura | Novo planejamento, fora deste ciclo |

Não há ciclo entre arquitetura, conteúdo e i18n: contratos são estabilizados antes; implementações podem começar em paralelo; conclusões são integradas no fim. Não interpretar a dependência original “009 depende de006” como proibição de desenhar o contrato locale antes de escrever metadata.

## 11. Divisão de responsabilidades entre agentes

| Agente | Responsabilidade principal | Arquivos com escrita prioritária | Revisão cruzada |
|---|---|---|---|
| Codex | Arquitetura, integração, rotas, UI compartilhada, i18n, performance e QA | `app/`, `next.config.ts`, `proxy.ts`, configuração mínima i18n, `lib/navigation.ts`, layout/componentes compartilhados, testes integrados | Opus SEO, Sonnet paridade editorial, Gemini contato |
| Claude Opus | Contratos/infra SEO, metadata, canonical/hreflang, sitemap/robots e schema | `lib/seo/` e testes SEO; `app/sitemap.ts`/`robots.ts` em janela combinada | Codex integração e matcher; Sonnet/Gemini fatos |
| Claude Sonnet | Conteúdo institucional/comercial, projetos, FAQ, traduções e seletores | `content/` e testes de conteúdo após freeze de tipos | Fundador aprova; Codex props; Opus paridade schema; Gemini serviços/erros |
| Gemini/Antigravity | Contato, Resend, segurança, requisitos de privacidade e mensuração aprovada | `lib/contact/`, `components/contact/`, testes API; instrumentação só após escolha | Codex composição/UI; Sonnet textos EN; fundador operação |

**Sobreposições que precisam de reserva explícita:** `content/types.ts`, `content/home-sections.ts`, `lib/seo/routes.ts`, `app/layout.tsx`, `next.config.ts`, Header/Footer, ContactForm, arquivos de teste compartilhados e documentos de handoff. `package*.json` ficam com Codex durante002; Gemini fornece diagnóstico. Sonnet edita catálogo; Gemini consome os IDs e não cria outro inventário.

Codex é integrador, não autor automático de todos os módulos. Opus fornece builders e testes; Codex faz integração em páginas enquanto preserva layout. Em sitemap/robots, transferir reserva de escrita expressamente. Cada agente informa mudanças de assinatura e consumidores antes de aplicar. Na mesma worktree não existem isolamento de arquivo nem merge automático seguro entre agentes.

## 12. Tarefas que podem ser executadas em paralelo

| Janela | Paralelo possível | O que precisa ser serializado |
|---|---|---|
| Após G0 | Diagnóstico002, levantamento003, pesquisa004, exportação GSC014 | Instalação, atualização de lockfile e build |
| Após G1 | Opus em lib/seo; Sonnet catálogo/FAQ; Gemini backend; Codex roteamento/composição | Tipos compartilhados primeiro; mudanças de IDs/assinaturas alinhadas |
| Copy PT aprovada | Traduções, testes de builders, análise de licenças e revisão de casos | Sonnet coordena todos os arquivos content; não dois editores no mesmo módulo |
| Contato estabilizado | Opus alternates/schema, Gemini eventos aprovados, revisão factual read-only | ContactForm/submitContact reservados; integração de app por Codex |
| Integração disponível | Revisão de conteúdo, inspeção SEO, cenários de API com mocks | Build, servidor de QA, medições e screenshots com um operador; handoff consolidado em uma escrita |

Este é um plano de coordenação futura. Nenhum agente externo/subagente foi despachado para implementar nesta etapa. Não disparar os quatro prompts ao mesmo tempo antes do G1.

## 13. Estratégia de testes

### 13.1. Testes unitários de domínio e contratos

Reusar o runner nativo e resolvers existentes. Manter os 42 testes SEO como base, ajustando expectativas da arquitetura rejeitada sem perder validação de URL/segurança. Adicionar cenários de locale, publicação parcial, seis URLs finais, fragmento de redirect, IDs de serviços no mesmo pathname, itens sem subpágina e ausência de R/V indevidamente publicados.

Conteúdo: IDs e relacionamentos, catálogo único, status por tradução, exclusão de depoimentos mock, classificação dos projetos, métricas com evidência, e paridade de FAQ. Home/cases continuam testadas por dados/composição; asserts de fonte não comprovam browser ou SSR final.

### 13.2. Contato e segurança

Executar os testes API existentes com senderFactory/env mock após restaurar Resend. Ampliar cenários somente para mudança real: opções estáveis PT/EN, limite de 16 KiB, honeypot, Origin, 422/429/502/503, rede, foco, preservação e sucesso contratual. Não usar credenciais reais na fixture; garantir interceptação de POST no browser antes de testar sucesso. Entrega/Reply-To real fica em homologação especificamente autorizada.

### 13.3. Typecheck, lint e build

Typecheck sem emit; lint global e direcionado sem autofix indiscriminado; build de produção após dependências e em janela reservada. Não tratar o aviso Baseline como obrigação de atualização de pacotes. Script `test:*` pode ser acrescentado no lote autorizado sem runner novo se trouxer valor operacional; não é requisito para executar o runner existente.

### 13.4. HTTP e renderização

Inspecionar as seis URLs, endpoints técnicos e inexistentes no build de produção: status, redirects, canonical, hreflang, lang, OG/Twitter, robots, JSON-LD e XML. Conferir corpo HTML inicial e DOM renderizado, contagem de H1, links reais e respostas de FAQ. Testar aceitação de headers/locale/cookies sem redirecionar a raiz compulsoriamente. Inspecionar header Link além de tags HTML para detectar alternates automáticos divergentes.

### 13.5. Acessibilidade e regressão visual

Navegação completa por teclado, skip link, foco do menu e formulário, accordion/listbox, erros/status, toque, contraste e landmarks. Viewports390×844,768×1024,1280×800,1440×900,1920×1080, com borda320px e telas baixas. Screenshots reais antes/depois de alterações visuais. Testar redução de movimento inicial e alterada durante uso, sem JS e sem WebGL; Safari/Firefox e dispositivo físico quando disponíveis, registrando ausência de acesso como pendência, sem declarar compatibilidade presumida.

### 13.6. Performance e campo

Medir build final com carga fria, rede/dispositivo declarados e waterfall; separar assets referenciados, bytes transferidos e gzip de fonte. Limites de AGENTS: JS ≤ 200 KiB comprimidos; CSS ≤ 30 KiB; fontes ≤ 80 KiB; imagens da primeira dobra mobile ≤ 200 KiB; transferência inicial mobile ≤ 600 KiB/desktop ≤ 800 KiB; nenhuma long task > 50 ms atribuível ao motion no cenário de aceite. Registrar loops/GPU/fallback e limitações.

LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1 são metas de campo p75; laboratório orienta diagnóstico e não comprova INP real nem CrUX. Não chamar ~6,4 s de Genesis de LCP medido. Sem dados suficientes, declarar ausência e definir acompanhamento posterior. Não ampliar budgets para acomodar efeitos.

### 13.7. Validação externa e pós-lançamento

Schema Markup Validator/Rich Results Test conforme tipo suportado, inspeção de URL e sitemap GSC, DNS/host/HTTPS e WAF após autorização. Revalidar regras vigentes de bots/recursos antes de configurar. Monitoramento30/60/90/180/365dias segue Master, sem inventar metas de tráfego, ranking ou receita orgânica. Não criar automação recorrente sem solicitação específica.

## 14. Critérios de aceite do plano e da implementação futura

**Aceite deste plano:** um documento novo; estratégia e código existentes preservados; todas as tarefas originais revisadas; conflitos e baseline atuais identificados; decisões A/R/V separadas; prompts prontos e nenhuma implementação iniciada.

**Aceite da implementação futura:** seis URLs finais completas; apenas três páginas conceituais; contato nas homes; metadados/idiomas/canonicals/alternates/sitemap/schema coerentes; projetos e oferta factuais; privacidade/licenças resolvidas; testes e budgets comprovados; documentação reconciliada; aprovação artística e técnica separadas.

Pontos condicionais precisam de decisão escrita antes do release: eventual adiamento de analytics, ausência de dados de campo e publicação de informação ainda V. Exceção não equivale a teste aprovado; uma alteração de budget ou escopo exige revisão explícita, não ajuste silencioso. Nenhum aceite autoriza automaticamente commit, push, merge ou deploy.

## 15. Riscos de regressão

| Risco | Gatilho concreto | Mitigação / responsável |
|---|---|---|
| Desindexar home/cases | Conectar `buildRouteMetadata` com status antigo | Reconciliar publicação antes; testes HTML e sitemap — Opus/Codex |
| Perder acesso antigo | Quote já removida e migração sem histórico | Baseline GSC, equivalência e Location com hash — Codex |
| Duplicar páginas/idiomas | `[locale]`/pathnames com aliases públicos indevidos | Matriz HTTP e normalização; raiz PT estável — Codex |
| Declarar tradução inexistente | next-intl gera Link automático | Filtrar pelo mesmo registro publicado ou desativar geração automática — Codex/Opus |
| Duplicar schema | Vários Service geram `/servicos#service` | IDs estáveis por oferta e testes de grafo — Opus |
| Corrigir um componente e quebrar vários | Header/Footer, conteúdo ou schema compartilhados | Ownership, consumidores e testes integrados — todos |
| Publicar alegação não medida | Aprovação de exibição interpretada como prova quantitativa | Fonte/método/período e tratamento aprovado — Sonnet/fundador |
| Publicar marca autorizada com vínculo errado | Campo relationship opcional no seletor atual | Natureza/papel explícitos, sem inferir cliente — Sonnet/Codex |
| Contato EN quebrado | Adicionar locale não aceito ou mostrar erro PT | Contrato revisado e mensagens localizadas por código — Gemini |
| Inflar conversões/PII | Evento em clique/retry e payload livre | Sucesso contratual, deduplicação e inspeção de rede — Gemini |
| Regressão artística/performance | Tradução longa, retirada de form ou ajuste de Genesis | Preservar composição, medir e aprovar alteração concreta — Codex/fundador |
| Licença insuficiente | Notices confundidos com permissão de uso | Proveniência verificável ou alternativa aprovada — Gemini/Codex |
| QA verde artificial | Ignorar marketing, apagar testes ou usar dev como produção | Checks completos, exceções explícitas e build final — Codex |
| Sobrescrever trabalho local | Agente partir de HEAD sem diff | Snapshot/diff por tarefa, reserva de arquivos, sem reset — todos |

## 16. Decisões pendentes do fundador

| Decisão | Classe atual / proposta | Momento e impacto |
|---|---|---|
| Aprovar este plano e lotes executáveis | R | G0; antes de qualquer implementação |
| Autorizar instalação conforme lockfile | V/autorização exigida por AGENTS | SEO-002; Resend ausente impede QA global |
| Confirmar `/en/services`, `/en/cases` e IDs de âncora | R | G1; sem reabrir arquitetura de três páginas |
| Host preferencial apex/www | V; código usa apex | Antes do aceite006/010; verificar DNS/Vercel/GSC |
| Migração `/quote` e `/about-us` | R/V; mapa§6.3 | Antes de ativar redirects; quote já removida não implica decisão definitiva de migração |
| Copy nova PT/EN, titles/descriptions, CTA EN e apoio do Hero | R | Antes de promoção por item; H1/CTA PT já A |
| Agrupamentos e escopo técnico/contratual detalhado | R/V em textos; dois eixos A | SEO-007/012; esclarecer SLA, código, mobile/IA/Cloud sem reabrir ofertas já aprovadas |
| Classificação/papel dos projetos e comprovação das métricas | V | SEO-003; manter aprovações de exibição registradas; confirmar fontes/períodos e eventual projeção anual |
| Alcance de autorização de cliente, logos, imagens e narrativas | V complementar | SEO-003/004; exibição interna aprovada não dispensa rastrear direitos pertinentes |
| Canais definitivos e texto/operação de privacidade | V | SEO-004/008; e-mail comercial continua condicional |
| Necessidade de rota legal | V, decisão separada | Só se demonstrada; nenhuma rota legal criada automaticamente |
| Licenças de Spotlight/Skew/Warp ou alternativa | V | Antes de publicar consumidores; aprovação visual se substituição alterar aparência |
| Alteração de Genesis/medidas visuais necessárias | R após medição | SEO-013; não remover/reduzir abertura nesta tarefa |
| Analytics, custo, tratamento e eventual adiamento | R/V | SEO-014; escolha explícita e impacto anotado no release |
| GPTBot/outros crawlers, perfis oficiais e GBP | R/V | SEO-015; bot de pesquisa e treinamento com decisões independentes; GBP depende elegibilidade |
| Aprovação de release e operações Git/publicação | V | Depois016, em autorização específica; plano não executa nenhuma dessas ações |

Já decidido, **não solicitar aprovação novamente como se estivesse em aberto:** `/cases`, contato na home, PT raiz/EN prefixado, três páginas, ausência de blog no lançamento, dois eixos equivalentes e base Campinas/Brasil. A central editorial exige nova decisão futura; não é bloqueador deste plano.

## 17. Prompts individuais para cada agente

Os prompts abaixo são entregáveis para uso posterior, **não despacho nem autorização de execução**. Inserir a aprovação do fundador e a reserva de arquivos antes de iniciar. Cada agente deve ler AGENTS, este plano, Master e diff atuais; o snapshot poderá ter mudado desde `c4a82b5`.

### 17.1. Codex — início, contratos, arquitetura e integração

> Execute somente o lote explicitamente aprovado do plano FLUXO SEO/AEO/GEO. Comece por SEO-002: confirmar branch/HEAD/status/diff/staged/worktrees e preservar as 23 alterações locais descritas no snapshot. Corrigir o bloqueio de Resend mediante autorização de instalação conforme lockfile, a asserção residual de contato e lint global sem excluir cobertura. Registre resultados atuais; não refaça trabalhos concluídos.
>
> Depois, coordene G1 e SEO-005a/009a: três IDs lógicos, seis URLs alvo, slugs EN validados, idioma/publicação, IDs de serviço e âncoras, destinos de contato e contrato dos builders. Alinhe previamente com Opus, Sonnet e Gemini. Reserve app/config/navegação; Opus fica com lib/seo, Sonnet com content, Gemini com lib/contact e componentes de contato. Não permita edições concorrentes em tipos/assinaturas compartilhadas.
>
> Escopo de implementação após contratos: SEO-005b/009, integração dos builders entregues por Opus, composição de serviços com conteúdo aprovado, navegação localizada, centralização de contato em conjunto com Gemini, 404, medições SEO-013 e QA SEO-016. Arquivos candidatos: app/layout e páginas, next.config.ts, proxy.ts e i18n mínimos se necessários, lib/navigation.ts, Header/MobileNavigation/Footer, HomeExperience/HomeSections, componentes/estilos de composição existentes, testes e documentação técnica aprovada. Package/lock só dentro do lote002.
>
> Dependências: aprovação G0, ambiente002, contratoG1, copy/fatos003/007/012, privacidade004, contato008 e SEO006/010/011. Preserve `/cases`, API/sitemap/robots e só implemente home/serviços/cases PT/EN. Nenhum Sobre, Contato, serviço/case individual, blog/CMS/MDX, llms.txt ou rota legal automática. Reuse SectionShell/SectionHeader, Button, ServiceCard, ProductCase, FaqSection e DS Mineral Glass; não duplique JSX por idioma. Preserve layout, animações e tokens. Meça Genesis antes de propor mudança; só altere visual/motion após aprovação específica. Sem credenciais, envio real, descarte de locais, branch/worktree nova ou commit/push/merge/deploy sem autorização própria.
>
> Aceite: seis páginas200/autocanônicas e completas, redirects aprovados com hash preservado, nenhuma URL comercial extra, contato só nas homes, idiomas/alternates corretos, checks completos, budgets demonstrados e documentação reconciliada. Entregue arquivos exatos, contratos/consumidores, componentes reaproveitados/modificados/novos, testes, riscos e pendências. Não declare produção ou campo homologados por testes locais.

### 17.2. Claude Opus — SEO, indexação e dados estruturados

> Após aprovação do plano e freeze G1 coordenado por Codex, execute SEO-006/010/011 e parte técnica015. Inspecione o working tree; lib/seo existe e seus testes são base a preservar. Não criar outra infraestrutura nem seguir as 12 rotas da estratégia antiga.
>
> Escopo/arquivos: lib/seo/{config,url,routes,metadata,json-ld,index}.ts, JsonLd.tsx e testes; app/sitemap.ts e app/robots.ts somente em janela reservada pelo integrador. App/layout/páginas/next.config/proxy ficam com Codex: forneça chamadas e contratos para integração, ou obtenha transferência explícita de ownership antes de editar.
>
> Dependências: mapa005a/009a, host confirmado, conteúdo e fatos003/007/012 aprovados, traduções completas e política de bots decidida. Estenda registro por ID/locale/publicação, metadata completa por página, canonical próprio, alternates filtrados, sitemap de publicadas e robots/preview coerentes. Não conectar registro antigo e gerar sitemap vazio/noindex na home. Preserve normalizePath/absoluteUrl/serialização segura; represente fragmentos de redirect sem deixá-los virar canonical. Coordene header Link do next-intl para evitar alternates divergentes.
>
> Adapte Service para IDs distintos na mesma página e ItemList para itens visíveis sem páginas individuais. Uma Organization estável, WebSite coerente, páginas/idiomas corretos e FAQ opcional idêntico ao HTML. Não inventar endereço, resultados, taxID, perfis, autoria, Reviews ou ratings; receber fatos confirmados da camada de conteúdo. Breadcrumb somente se fizer sentido; não criar componente visual por conveniência do schema. Nenhum Article/blog/llms.txt nesta fase.
>
> Restrições: preservar layout/motion, trabalho local, API/segredos e contratos compartilhados; sem dependências/Git/deploy não autorizados. Aceite: testes de URL/publicação/locale/alternates/fragmentos/IDs/segurança e inspeção HTML/XML das seis URLs na integração; sem keywords/OG antigo, datas artificiais ou idiomas ausentes. Validação externa quando ambiente autorizado disponível; não prometer rich result/citação. Atualize documentação técnica e handoff somente no lote aprovado e com reserva combinada.

### 17.3. Claude Sonnet — conteúdo, projetos, FAQs e traduções

> Após aprovação do plano e contrato G1, execute SEO-003/007/012, tradução009b e redação institucional015. Leia Master A/R/V, CONTENT-STRATEGY, CONTENT-VALIDATION e handoff mais recente; confira código, não trate os estados antigos como atuais. Alfa Tabelas e quatro marcas já têm aprovação interna de exibição registrada; rastreie separadamente alcance das autorizações e provas dos resultados.
>
> Escopo/arquivos: content/{types,services,site,home-sections,faq,projects,cases-stage01,company-experiences,selectors,index}.ts e testes de conteúdo, mais mensagens localizadas em estrutura acordada. Reserve types.ts e home-sections.ts antes de editar com Codex/Gemini. Não editar componentes/layout/motion, rotas, SEO ou backend. Proponha props e contratos ao integrador quando necessário.
>
> Dependências: IDs/âncoras/localesG1, evidências do fundador, textos de privacidade revisados por responsável competente e contrato de contato estável. Consolide fatos de serviço/projeto nos módulos existentes sem duplicar fonte comercial. Software e sites/landing pages têm relevância equivalente; seis agrupamentos são seções de /servicos, consultoria transversal, sem subpáginas. Preserve H1/CTA PT já aprovados e mantenha texto novo/tradução como proposto até revisão.
>
> Classifique natureza/papel de Korus, UNE, Alfa e Zions conforme evidência; não confundir startup/projeto acadêmico/experiência pessoal com cliente FLUXO. Métricas exigem fonte, período, escopo e método; destaque numérico sem prova exige tratamento aprovado pelo fundador. Não transformar horas anualizadas em resultado anual medido. Preserve gates de autorização, depoimentos placeholder fora da publicação e labels de demonstração quando necessários. Limpe pendingDecision residual somente após decisão rastreável.
>
> Traduza integralmente navegação/copy/FAQ/aviso/apoio e forneça mensagens de interface para Gemini/Codex. Não prometer suporte internacional, prazos/SLA/preços nem garantias não confirmadas. Sem contagem obrigatória de palavras, keyword stuffing ou promessa de citação. Sem blog/CMS/MDX/novas rotas, dependências, Git/deploy ou descarte de locais.
>
> Aceite: catálogo/IDs estáveis, dois eixos claros, classificação factual uniforme na órbita/vitrine/cases, FAQ útil e mesma fonte para schema/HTML, PT/EN equivalentes com status por idioma, nenhum item pendente autopublicado. Testes de seletores/referências/status e revisão editorial/factual documentados. Entregar lista de aprovações e dados ausentes ao fundador; documentação/handoff somente em escopo autorizado.

### 17.4. Gemini/Antigravity — contato, segurança, privacidade e conversões

> Após aprovação do plano e ownership acordado, apoie Codex em SEO-002 quanto ao pacote Resend existente; execute SEO-004/008 e SEO-014 somente depois da escolha de mensuração. Não reconstruir o backend já integrado nem tratar smoke histórico como teste atual.
>
> Escopo/arquivos: lib/contact/{types,validation,security,handler,email-service}.ts, app/api/contact/route.ts, components/contact/{ContactForm,ContactChannels,submit-contact}, testes/contact e testes de UI pertinentes. Mudanças em content/home-sections, IDs/opções, ContactSection, app/cases e navegação exigem reserva com Sonnet/Codex. Package/lock fica com Codex em002. Instrumentação/ferramenta só após decisão e tratamento de dados aprovados.
>
> Dependências: privacidade/canais/licenças do fundador, catálogo007/contratoG1, homes/âncoras005/009 e traduções de Sonnet. Reuse ContactForm/Dropdown/submitContact e API existente; form somente na homepage de cada idioma, CTAs de orçamento apontando para ela; canais centralizados e sites/landing pages nas opções. Não adicionar locale como chave de payload sem alinhar a whitelist; assegurar mensagens e validação EN completas, preferindo códigos/contrato compatível.
>
> Preserve limites, honeypot, Origin, antispam, anti-CRLF/XSS, logs sem PII e confirmação somente após accepted_by_provider. Diferencie aceitação de entrega final. Levante limitação de rate limiter em memória e necessidade operacional de proteção distribuída; não mude WAF/DNS/produção nesta etapa. Levante proveniência de Spotlight/Skew/Warp e aviso de privacidade; não inferir MIT nem certificar conformidade por ter adicionado um texto. Necessidade de rota legal/alternativa visual vai ao fundador separadamente.
>
> Se mensuração aprovada, uma solução enxuta e eventos por IDs; CTA/início não são lead, sucesso deduplicado, falha/honeypot/retry não contam conversão e nenhum campo pessoal/texto livre sai para analytics. Colete baseline GSC com período/recortes reais quando acesso autorizado; não inventar volumes/metas.
>
> Restrições: sem credenciais, envios reais, instalação/Git/deploy não autorizados, mudanças de layout/motion ou expansão de rotas/editorial. Aceite: testes existentes de API executáveis com mocks, estados422/429/502/503/rede/sucesso e teclado/foco PT/EN, dados preservados em erro, nenhuma regressão dos gates e conversão somente no sucesso contratual. Reportar configuração externa não verificada e dependências humanas. Atualizar documentação/handoff apenas no lote autorizado.

## 18. Checklist final de lançamento

Checklist para a execução futura. Nenhum item de release é marcado como concluído por este planejamento.

### Escopo e conteúdo

- [ ] Aprovação explícita do plano registrada e lotes/ownership definidos.
- [ ] Somente `/`, `/servicos`, `/cases`, `/en`, `/en/services`, `/en/cases` como páginas comerciais finais.
- [ ] Sem Sobre/Contato/metodologia/serviços ou cases individuais; `/cases` preservada.
- [ ] Central editorial, CMS/MDX, llms.txt e placeholders futuros ausentes.
- [ ] Dois eixos comerciais claros, serviços completos e copy PT/EN aprovada por item.
- [ ] H1 e CTA PT aprovados preservados; Campinas/Brasil descritos factualmente.
- [ ] Natureza/papel de cada projeto visíveis; métricas comprovadas ou tratamento alternativo aprovado; demos e direitos de uso resolvidos.
- [ ] Depoimentos mock/pending continuam excluídos da publicação.

### Conversão, privacidade e licenças

- [ ] Formulário exclusivamente nas homes; CTAs e idioma/âncoras corretos.
- [ ] Sites e landing pages nas opções; IDs/canais consistentes client/server.
- [ ] Falhas/sucesso e acessibilidade testados com fixtures; sem envio real acidental.
- [ ] Aviso e operação de dados revisados; eventual rota legal decidida separadamente.
- [ ] Licenças de componentes efetivamente publicados comprovadas ou alternativa aprovada.
- [ ] Analytics escolhida e validada ou adiamento explícito; eventos sem PII, deduplicados e sem falso lead.
- [ ] Resend/env/DNS/Reply-To/WAF verificados por responsável autorizado antes de homologação real; nenhum segredo registrado no repo.

### SEO e rastreamento

- [ ] Builders existentes integrados; nenhuma metadata antiga ativa.
- [ ] Host final confirmado; HTTPS/host/barra coerentes; seis URLs200 autocanônicas.
- [ ] Titles/descriptions e OG/Twitter completos por idioma; imagem aprovada e acessível.
- [ ] Lang correto e seletor funcional; hreflang recíproco/autorreferente e x-default conforme decisão.
- [ ] HTML e header Link não anunciam versões ausentes nem alternates conflitantes.
- [ ] Sitemap somente seis URLs finais, sem datas artificiais, fragmentos/legados/API/futuro.
- [ ] Redirects aprovados sem loops/cadeias, quote com fragmento testado; about-us com status decidido; inexistentes continuam404.
- [ ] Robots coerente, recursos públicos acessíveis e preview protegido; política de bots aprovada e testada.
- [ ] JSON-LD factual/paridade visível, IDs únicos e sem schemas de páginas inexistentes.

### Qualidade e operação

- [ ] Resend restaurado e ambiente/runtime documentados; testes unitários/API sem falhas.
- [ ] Typecheck, lint global e build final aprovados; nenhuma falha escondida por exclusões amplas.
- [ ] HTTP/SSR/DOM/XML e testes PT/EN completos, sem erros de hidratação/console pertinentes.
- [ ] Teclado, leitor de tela, mobile/desktop, redução de movimento e fallbacks verificados; limitações de hardware/browser explicitadas.
- [ ] Screenshots reais de mudanças visuais revisadas e layout/motion aprovados preservados.
- [ ] Budgets de bytes/execução comprovados; LCP/INP/CLS de laboratório e campo distinguidos; acompanhamento de campo definido se não houver amostra.
- [ ] Estratégias antigas/contratos/índice/handoff reconciliados no lote aprovado, sem apagar histórico.
- [ ] Diff final preserva trabalho alheio; nenhuma credencial ou operação Git não autorizada.
- [ ] Fundador aprovou release; commit/push/merge/deploy só quando explicitamente autorizados.
- [ ] Depois do deploy autorizado: smoke real autorizado, GSC inspeção/envio de sitemap e monitoramento de cobertura/conversões, sem presumir indexação imediata.

## Referências e passagem de bastão

Leituras centrais: AGENTS, Master Strategy, auditoria, SEO-AEO-STRATEGY, SEO-IMPLEMENTATION, CONTENT-STRATEGY, DESIGN-DIRECTION e AGENT-HANDOFF. Complementos relevantes: CONTENT-VALIDATION, THIRD-PARTY-NOTICES, CONTACT-INTEGRATION, HOME-IMPLEMENTATION, QA-CHECKLIST e handoffs de SEO, conteúdo, Genesis e evolução de cases descritos nos registros centrais. O código e os diffs atuais prevalecem como evidência de implementação; decisões comerciais seguem A/R/V e instrução explícita do fundador.

Revalidação técnica de fontes oficiais em 02/12/2026, usada para orientar recomendações e sujeita à compatibilidade das versões instaladas:

- [next-intl — routing configuration](https://next-intl.dev/docs/routing/configuration): prefixo condicional, detecção por URL e controle de alternate links; conferir comportamento na versão 4.5.7 antes de implementar.
- [Next.js — Proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy): convenção renomeada na série 16; referência online evolui além da 16.1.5 instalada.
- [Google — versões localizadas](https://developers.google.com/search/docs/specialty/international/localized-versions): relações de idioma precisam apontar de volta para as versões correspondentes.

**Passagem de bastão desta etapa:** somente este plano criado; nenhum componente, token, animação, rota, configuração, dependência ou documento existente alterado. Sem commit/push/merge/deploy. Baseline atual: 141/142 testes TS; API bloqueada no import de Resend; typecheck TS2307; lint com 14 erros/1 aviso em marketing; build/runtime/produção não homologados nesta rodada. Próximo agente recomendado: **Codex em SEO-002, somente após aprovação explícita do fundador**. SEO-017 permanece fora do escopo.


## 14. Execução autorizada — Codex — 02/12/2026

Esta seção prevalece sobre o snapshot histórico de execução/atribuição anterior; não altera a Master Strategy nem aprova o restante do backlog. Codex executou sozinho as responsabilidades técnicas do lote, preservando a autoria histórica dos trabalhos existentes.

| Etapa | Classificação atual | Evidência / critério restante |
|---|---|---|
| SEO-002 | Concluída | Resend 6.9.1 já instalado neste Linux; 143/143 testes da baseline, 17/17 API mocks, typecheck e lint limpos, build Webpack na baseline e Turbopack no fechamento. Nenhuma instalação/manifest alterado. |
| G1 | Concluída | [Contratos de arquitetura](SEO-ARCHITECTURE-CONTRACTS.md), registro existente reconciliado, fronteiras de locale/conteúdo/SEO/contato preservadas. |
| SEO-005 | Parcialmente concluída | Três páginas e URLs por idioma estruturadas; placeholders removidos; quote permanece 404; serviços 200/noindex, incompleto. Copy integral, revisão da composição e mapa de migração dependem de aprovação; nenhum redirect permanente de migração ativo. |
| SEO-009a | Concluída no escopo técnico | next-intl 4.5.7 existente; PT raiz/EN reservado, URL sem detecção por navegador/cookie, layout estático com lang, mensagens e navegação por locale, EN bloqueado por publicação, sem alternates automáticos. |
| SEO-009b / SEO-009 integral | Pendente de aprovação / parcialmente concluída | Tradução e revisão integral de conteúdo, footer, form, 404 e metadata não executadas. Nenhuma página inglesa incompleta publicada. |

**Estado verificado:** `feat/fluxo-2.0-homepage`, HEAD `76705d5`, working tree inicial limpo — os 23 caminhos do plano foram incorporados por commits posteriores. Não repetir nem reverter esse trabalho. Metadados existentes PT movidos intactos; únicas exceções mínimas: noindex de Serviços e documento 404 global. SEO-006/010/011 não concluídas. Fonte de URLs continua `lib/seo/routes.ts`; não existe segundo registro independente.

**Validação final:** typecheck PASS; lint global PASS (0 erros/0 avisos ESLint, aviso informativo Baseline antigo); conteúdo/SEO/home/cases/componentes/locale PASS (149/149); API mocks PASS (17/17); build padrão Turbopack PASS; HTTP local PASS (4/4 grupos); Chrome responsivo 320/390/768/1440, navegação e smoke Genesis PASS. Budgets/CWV, Safari/Firefox, dispositivos reais e produção: NOT RUN. Detalhes, causas, comandos, riscos e inventário exato em [handoff do lote](handoffs/seo-foundation.md); logs/capturas em `docs/evidence/seo-foundation/`.

**Limitações materiais:** `globalNotFound` experimental do Next 16.1.5 usado para preservar HTML/status do 404 sob raiz por locale; QA executado com `--hostname localhost` por divergência de origem interna quando iniciado em 127.0.0.1. Confirmar proxy/host real antes de deploy. O build lista caminhos internos de SSG, incluindo artefatos 404 de EN; eles não representam páginas comerciais publicadas. Sitemap permanece com `/` e `/cases`.

**Próxima dependência recomendada, sem iniciar:** SEO-007 para copy de Serviços após nova autorização; fundador valida composição, slugs EN e mapa de migração. SEO-003/004 seguem P0 do lançamento. Nenhum commit, push, merge ou deploy; nenhum e-mail real. Execução encerrada no limite autorizado.


## 15. Lote 02 — Conteúdo comercial, AEO, autoridade e tradução — 02/12/2026

Autorização posterior do fundador: SEO-007, SEO-012, SEO-003 somente auditoria/preparação e SEO-009b preliminar. Codex executor único, assumindo as responsabilidades editoriais anteriormente distribuídas, sem alterar autoria histórica. A aceitação técnica de SEO-002/G1/SEO-009a não é aprovação comercial. SEO-005 continua parcial.

| ID | Técnica/conteúdo preparado | Aceites pendentes | Estado |
|---|---|---|---|
| SEO-007 | Seis grupos/IDs em catálogo único; copy PT/EN; composição de Serviços no preview; home proposta em dados | Revisão PT/EN, aprovação artística, condições contratuais e publicação própria | Parcialmente concluída |
| SEO-012 | 24 FAQs com traduções propostas; seleção candidata 4 home/11 serviços; 10 itens no HTML de Serviços; Accordion existente | Seleção/redação, tradução revisada e decisão de IP (pending). Nove FAQs públicas da home preservadas | Parcialmente concluída |
| SEO-003 | Auditoria dos quatro nomes, três demos, 12 KPIs de cases, três totais da home e métricas das capturas; alternativas factuais PT/EN | Natureza/papel/escopo, fontes/método/período, autorização externa e tratamento final dos números | Parcialmente concluída |
| SEO-009b | Tradução preliminar de institucional, serviços, FAQ, cases, navegação, headings, CTAs, footer, 404 e interfaces; contato separado para SEO-008 | Revisão editorial/factual, ativos em imagem EN, citações reais/autorizadas, integração e QA próprios antes da publicação | Parcialmente concluída |

**Única interface de revisão:** [FLUXO-CONTENT-APPROVAL.md](FLUXO-CONTENT-APPROVAL.md), com atual/proposto PT/EN, IDs, justificativa, estado e aprovação. Não registrar decisões de copy em handoffs paralelos. [Relatório técnico e inventário](handoffs/seo-content.md).

**Gates preservados:** sem novos textos públicos; home/Cases mantêm cópia, métricas e movimento. Serviços noindex, EN 404/sem sitemap/hreflang/seletor, nenhum redirect ativado nem rota adicionada. API/backend e sete opções atuais de contato intactos. O ajuste server→client de ContactForm elimina importação de catálogos/drafts nos chunks, sem alterar seu comportamento.

**Verificações locais:** typecheck/lint, 157 testes de conteúdo/SEO/i18n/home/cases/componentes, 17 API com mocks, build e teste de chunks, sete grupos HTTP produção/três preview e navegação/capturas Chrome 320/390/768/1440. Resultados e limitações evidenciados no handoff. Budgets/CWV, Safari/Firefox, dispositivos reais, revisão nativa EN, medição externa e produção não homologados.

**Estado inicial:** mesma branch/HEAD 76705d5, 84 caminhos locais do Lote 01 preservados, índice vazio. Nenhum commit/push/merge/deploy/instalação ou nova worktree/branch. Não executar SEO-006/010/011/015, SEO-008, publicação ou qualquer outro ID neste lote. Próximo passo é a revisão por ID do fundador e as evidências, sem presumir aprovação por ausência de resposta.


## Lote 03 — integração autorizada e decisões supervenientes — 04/12/2026

Codex assumiu as responsabilidades dos quatro agentes, sem delegação. Aprovados textos PT/EN, composição de Serviços, seis cards, FAQ 4/14, resposta de propriedade intelectual, preservação das métricas, slugs, migrações, GA4 e GSC. Implementados conteúdo → contato/idiomas → SEO/GEO → eventos desativados → arquitetura/QA local, conforme dependências.

A classificação vigente das 17 issues e critérios atendidos/pendentes está no [handoff de integração](handoffs/seo-integration.md), sem duplicar decisões editoriais do [documento central](FLUXO-CONTENT-APPROVAL.md). SEO-003 permanece parcial por classificações/autorizações/documentação, com confirmação do fundador preservando indicadores. SEO-004/013/016 continuam reservadas; SEO-017 adiada. Host externo, propriedade GSC, política de treinamento e ativação de GA4 não foram presumidos nem alterados. Nenhuma autorização deste lote permite publicação externa.


## 19. Encerramento técnico de SEO, AEO e GEO — 05/12/2026

### 19.1. Escopo e base do aceite

Encerramento solicitado pelo fundador após os Lotes 01–04, limitado à implementação de SEO, AEO e GEO. Referências: Master Strategy §§10–14, 17–22, 24 e 29; critérios das issues SEO-005–012, 014 e 015 e requisitos de SEO do §18 deste plano. Aprovações posteriores de textos, slugs, migrações e métricas no Lote 03 prevalecem sobre propostas e diagnósticos anteriores. Não foram reabertas decisões editoriais ou investigações de outras áreas.

**Classificações:** “Concluído localmente” indica comportamento implementado e evidenciado no projeto; “Parcialmente concluído” separa infraestrutura pronta de requisitos externos ainda pendentes; “Dependente de validação externa” exige conta, hospedagem, publicação ou observação fora do checkout. Nenhuma classificação presume indexação, ranking, rich result, citação por IA ou coleta real.

### 19.2. Resultado individual dos critérios

| Requisito | Critério de aceite aplicado | Resultado | Implementação / evidência existente |
|---|---|---|---|
| SEO on-page | Três páginas conceituais, seis URLs completas; conteúdo principal e links no HTML, oferta factual, sem páginas extras ou placeholders indexáveis. | **Concluído localmente** | `/`, `/servicos`, `/cases`, `/en`, `/en/services`, `/en/cases`; registro único em `lib/seo/routes.ts`. HTML/FAQ/404 e navegação aprovados em [HTTP final](evidence/seo-release-readiness/http-chunks.txt) e [Chrome integrado](evidence/seo-release-readiness/browser.json). |
| Titles e descriptions | Campos próprios por página/idioma, marca FLUXO, builders efetivamente integrados, sem metadata legada ou keywords artificiais. | **Concluído localmente** | `content/page-editorial.ts` aprovado e `lib/seo/metadata.ts` consumidos nas páginas. Seis respostas HTML verificadas no HTTP final. |
| Headings | Um H1 por página, H1 aprovado da home preservado; seções/serviços com headings e conteúdo equivalente PT/EN. | **Concluído localmente** | Home “Software sob medida. Negócios em evolução.”; hierarquia das composições existentes, seis grupos comerciais. Matriz Chrome de seis rotas × quatro larguras e [validação de conteúdo](CONTENT-VALIDATION.md). |
| Canonical | Cada URL final autocanônica, absoluta e limpa, sem query ou fragmento; nenhuma canonical de idioma apontando indiscriminadamente à raiz. | **Concluído localmente** | Origem configurada `https://sejafluxo.com`; builders/normalização e HTTP das seis versões. Confirmação operacional apex/www na hospedagem permanece externa, sem mudar o código aprovado neste encerramento. |
| Hreflang | Alternates autorreferentes/recíprocos apenas para equivalentes completos, pt-BR/en e x-default coerente; sem header Link conflitante. | **Concluído localmente** | `getRouteLanguages`, x-default na versão PT correspondente; `alternateLinks:false` em `i18n/routing.ts`. HTML/XML e testes existentes de metadata/idiomas. |
| Sitemap | Somente seis URLs canônicas publicadas; sem fragmentos, legados, API, futuros ou datas artificiais; equivalentes de idioma. | **Concluído localmente** | `app/sitemap.ts` → builder; seis entradas no build de produção, sitemap vazio em preview. [HTTP final](evidence/seo-release-readiness/http-chunks.txt) e [preview](evidence/seo-release-readiness/preview-http.json). |
| Robots.txt / indexabilidade | Páginas públicas rastreáveis; robots com sitemap absoluto, sem bloqueio que impeça ler noindex; preview não indexável. | **Concluído localmente** | `app/robots.ts`, regras genéricas preservadas; exclusões técnicas `/api/` e `/prototype/`; noindex HTML/header e ausência de sitemap em preview. Proteção/acesso efetivo na hospedagem e política específica de bots são dependências externas, descritas abaixo. |
| Open Graph / Twitter | Campos completos por página/idioma, URL e imagem oficial acessível; sem perda por merge do layout. | **Concluído localmente** | `/og`, PNG 1200×630 com ativo oficial, alt e `summary_large_image`; locale pt_BR/en_US. HTTP e [imagem social já registrada](evidence/seo-integration/og.png). |
| JSON-LD | Grafo factual e sem duplicação conflitante; IDs estáveis, idiomas e relações corretos; serviços apenas em URLs/âncoras reais. | **Concluído localmente** | Uma Organization/WebSite e página por documento; Cases CollectionPage; Serviços OfferCatalog + seis Service relacionados à Organization. Sem endereço, Person, Review/ratings ou BreadcrumbList sem correspondência visual. Testes e HTML final; validadores hospedados permanecem externos. |
| SEO local e nacional | Campinas/SP como base e Brasil como atendimento, com coerência entre conteúdo e entidade, sem páginas geográficas/endereço/atuação internacional inventados. | **Concluído localmente** | Conteúdo aprovado, footer PT/EN e `siteConfig`/`areaServed:BR`; dois eixos comerciais e seis grupos integrados. GBP não é requisito técnico desta implementação e não foi criado. |
| Internacionalização | PT na raiz e EN em `/en`; traduções aprovadas, lang e rotas equivalentes corretos; seletor preserva âncoras conhecidas e descarta dados privados da URL. | **Concluído localmente** | next-intl e registro único; seis URLs e 404 localizado; detecção por idioma/cookie desativada. [Fluxos integrados](evidence/seo-release-readiness/final-interactions.txt). Capturas originais dos produtos preservadas conforme aprovação. |
| Redirecionamentos / ausentes | Migrações equivalentes aprovadas, sem loops/cadeias locais; destino válido; URLs sem equivalente retornam 404 real. | **Concluído localmente** | `/services` → `/servicos` e `/quote` → `/#contato`, ambos 308; `/about-us` e rotas não autorizadas 404; `/cases` preservada. HTTP final verifica Location/status e fragmento; navegação redundante `/pt-BR` normalizada conforme contrato. |
| FAQs e AEO | Respostas úteis e aprovadas no HTML, sem texto exclusivo para crawler; accordion acessível e equivalência PT/EN. | **Concluído localmente** | Quatro FAQs na home + quatorze em Serviços por idioma. Texto SSR e teclado verificados. FAQPage é opcional na Master; sua ausência no grafo comercial é deliberada, não falha de implementação. Nenhuma promessa de resposta/rich result. |
| Identificação da entidade e GEO | Nome, domínio, categoria, localização, área atendida, logo/perfil aprovado e relações consistentes; distinguir pesquisa de treinamento e validar acesso externo. | **Parcialmente concluído** | **Base local concluída:** Organization de ID estável, conteúdo factual, logo oficial e Instagram aprovado; sem llms.txt/schema artificial. [Registro GEO existente](handoffs/seo-integration.md#dados-estruturados-e-identidade-geo). Decisões específicas sobre treinamento, acesso efetivo dos crawlers e sinais/citações externos não são homologados localmente. |
| Infraestrutura GA4 | Dez eventos permitidos, deduplicação, lead apenas após sucesso contratual, ausência de PII, consentimento e preview sem coleta. | **Parcialmente concluído** | **Infraestrutura local concluída:** `Analytics.tsx`, `events.ts`, transporte e consentimento; [payload transportado com mocks](evidence/seo-release-readiness/transport.json). Measurement ID/configuração da propriedade e aprovação de ativação pendentes. GA4 permanece desativado. |
| Preparação para Google Search Console | Site tecnicamente inspecionável, URLs/sitemap/canonical coerentes e procedimento de inspeção/envio/monitoramento definido; validar propriedade e dados reais na conta existente. | **Dependente de validação externa** | **Preparação local concluída:** endpoints e sinais já entregues; GSC existente informado pelo fundador. Não se criou propriedade ou token fictício. Acesso, propriedade correspondente ao host, exportação de baseline, inspeção e submissão de sitemap exigem a conta e publicação autorizada. |

Os requisitos agregados de autoridade/cases da Master §29 continuam com as ressalvas documentais já registradas: o fundador confirmou os indicadores, preservados integralmente; as pendências externas de classificação/autorizações/evidências não foram investigadas nem transformadas em alterações de conteúdo neste encerramento.

### 19.3. Funcionalidades entregues e correções deste encerramento

Estão efetivamente integrados: registro das seis URLs; builders de metadata/descoberta; links/âncoras e migrações; conteúdo aprovado e FAQs no HTML; localização PT/EN; imagem social oficial; grafo da entidade e catálogo de serviços; contato somente nas homes e infraestrutura de eventos/consentimento com coleta inativa. As evidências dos Lotes 01/02 registram a preparação, e as dos Lotes 03/04 comprovam a integração final.

**Não foi identificada falha diretamente relacionada à implementação ativa de SEO, AEO ou GEO que exigisse correção de código.** Nenhum componente, token, conteúdo, métrica, imagem, design, animação, dependência ou configuração de analytics foi alterado nesta etapa. A correção estritamente necessária é documental: atualizar o estado vigente do plano, separando implementação local de validação externa e de aceite geral de produção. Os checklists anteriores de lançamento permanecem históricos, sem marcar pendências como resolvidas.

Arquivos alterados neste encerramento: este plano e `docs/AGENT-HANDOFF.md` (registro obrigatório de passagem de estado). Nenhum documento novo de planejamento foi criado.

### 19.4. Validação reutilizada

Reutilizadas as evidências locais existentes de integração e release: HTML/HTTP/XML das seis rotas; 308/404; sitemap/robots/preview; captura OG; matriz Chrome com um H1, navegação e FAQs; testes de metadata/JSON-LD/i18n e transporte de analytics com interceptações. O Lote 04 registrou 169 testes unitários, 19 de API, 11 grupos de HTTP/chunks e as verificações de navegador/preview. Esses são **resultados anteriores**, não novas execuções neste encerramento.

Como não houve correção de código, não foram repetidos build, testes de aplicação, auditorias, navegação ou medições de performance. A conferência atual limita-se à leitura dos critérios, evidências e pontos ativos do código, preservação dos arquivos e consistência documental (`git diff --check` e links locais dos trechos adicionados). Nenhum servidor de QA foi iniciado.

### 19.5. Configurações e validações externas pendentes

1. **Host canônico e hospedagem:** confirmar apex/www e normalização HTTPS contra o domínio canônico aprovado. A consulta pública do Lote 04 registrou redirecionamento para www; isso é evidência daquele site publicado, não validação do build local. Não foi repetida consulta nem alterado DNS/Vercel.
2. **Search Console existente:** confirmar acesso/propriedade para o domínio final, exportar baseline com período e recortes declarados e, após publicação autorizada, inspecionar as seis URLs e enviar o sitemap. Não presumir indexação ou transportar resultados do site antigo como resultados da nova versão.
3. **GA4:** fornecer Measurement ID e revisar a propriedade/stream, consentimento e configuração de eventos automáticos/manuais. Manter `NEXT_PUBLIC_GA4_MEASUREMENT_ID`, `NEXT_PUBLIC_ANALYTICS_PRIVACY_APPROVED` e `NEXT_PUBLIC_GA4_MANUAL_EVENTS_CONFIRMED` sem ativação neste encerramento. A coleta real depende de autorização própria e das pendências anteriormente registradas; mocks não homologam a propriedade Google.
4. **Rastreamento e GEO:** confirmar acesso efetivo por hospedagem/CDN/WAF e decisões específicas do fundador sobre bots de pesquisa/treinamento. Regras genéricas atuais preservadas; nenhuma política de treinamento foi alterada. Sinais de autoridade e citações reais continuam observações externas, sem garantia.
5. **Validadores externos:** conferir o JSON-LD e a apresentação social do deployment final nos validadores aplicáveis, sem inventar resultado de ferramenta não executada. GBP/Bing e outras contas citadas como recomendações na Master não foram criadas e não constituem código local faltante neste encerramento.

As pendências preexistentes de produção permanecem registradas no [handoff do Lote 04](handoffs/seo-release-readiness.md). Não foram reavaliadas ou resolvidas aqui; seu estado não impede registrar a conclusão da implementação local de SEO/AEO/GEO, nem é apagado por esse registro.

### 19.6. Checklist de SEO pós-deploy

Aplicável somente após publicação expressamente autorizada; nenhuma ação abaixo foi executada neste encerramento.

- [ ] Confirmar HTTPS/host final, seis respostas 200 autocanônicas e ausência de noindex acidental em produção; preservar a não indexação dos previews.
- [ ] Conferir HTML efetivamente servido: title, description, um H1, lang, canonical, hreflang recíproco/x-default, OG/Twitter e imagem `/og`.
- [ ] Conferir sitemap com seis URLs finais, robots e acesso de crawlers; verificar as duas migrações 308, fragmento de contato e 404 reais sem loops/cadeias.
- [ ] Conferir grafo JSON-LD, entidade, seis Service e correspondência com conteúdo/FAQs visíveis; usar validadores aplicáveis e registrar seus resultados reais.
- [ ] Na propriedade GSC correspondente, inspecionar URLs, enviar o sitemap autorizado e acompanhar descoberta, canonical selecionada e cobertura/indexação; registrar período/consultas/páginas/país/dispositivo, sem prometer indexação imediata.
- [ ] Manter GA4 desligado até autorização própria; quando houver ativação autorizada, validar consentimento, dez eventos, ausência de duplicação/PII e lead contratual na propriedade real. Não ativar para cumprir este checklist.

### 19.7. Encerramento

**A implementação local de SEO, AEO e GEO está encerrada no escopo autorizado.** As bases técnicas locais de GEO, GA4 e preparação GSC foram entregues; seus aceites externos permanecem identificados acima. Nenhum desenvolvimento adicional é iniciado ou proposto por este registro. Não houve commit, push, deploy, ativação de GA4 ou alteração externa. O encerramento não representa homologação integral para produção nem elimina pendências anteriores.
