> **Encerramento local de SEO, AEO e GEO — 05/12/2026:** implementação local encerrada conforme solicitação do fundador. Critérios e resultados individuais na [seção 19 do plano existente](FLUXO-SEO-AEO-GEO-IMPLEMENTATION-PLAN.md#19-encerramento-técnico-de-seo-aeo-e-geo--05122026). Sem correção de código necessária; somente este handoff e o plano foram atualizados. Evidências anteriores reutilizadas, sem novas auditorias/testes de aplicação/medições, servidor, Git controlado ou deploy. GA4 continua desligado. Dependências externas e pendências gerais de produção preservadas; não iniciar novas atividades.

> **Lote 04 — 04/12/2026:** preferências PT/EN, proposta jurídica local, auditoria de licenças/segurança, medições antes/depois e QA consolidados em [seo-release-readiness](handoffs/seo-release-readiness.md). Produção **BLOCKED** por dependências vulneráveis, direitos/privacidade e budgets/motion. GA4 permanece desativado; sem Git/deploy. Registros anteriores são históricos.

> **Lote 03 fechado localmente — 04/12/2026:** conteúdo aprovado, seis versões integradas e checks locais concluídos; redirects, metadata, sitemap, JSON-LD e instrumentação com coleta desativada. Relatório vigente: [seo-integration](handoffs/seo-integration.md). Métricas e narrativas PT preservadas. Não executar Git/deploy nem ativar coleta real. Os estados anteriores abaixo são históricos.

> **Estado vigente — Lote 02 — fechamento em 03/12/2026:** conteúdo e tradução preliminar preparados por Codex, sem publicação. SEO-007/012/003/009b permanecem parciais por aprovação/evidências pendentes. Revisar exclusivamente em [FLUXO-CONTENT-APPROVAL.md](FLUXO-CONTENT-APPROVAL.md). Serviços rico apenas no preview local; PT público e cases preservados; EN 404. Ver §36 e [handoff do Lote 02](handoffs/seo-content.md), com inventário exato e verificação de preservação. Nenhuma decisão editorial foi aprovada automaticamente.

> **Estado vigente — 02/12/2026 — SEO:** lote Codex SEO-002/G1/SEO-005/SEO-009a executado localmente, sem commit/deploy. SEO-002/G1/009a concluídos em seu escopo; SEO-005 parcial (Serviços rascunho noindex, copy/migração pendentes). PT `/` e `/cases` preservados, formulário somente na home, EN bloqueado em 404. Ver §35, [contratos](SEO-ARCHITECTURE-CONTRACTS.md) e [relatório detalhado](handoffs/seo-foundation.md). Os registros anteriores abaixo são históricos.

> **Estado vigente — 30/11/2026:** Refatoração da seção `#contato` (`FLX-HOME-09 | Contact With Globe`) com `GlobeWireframe` ortográfico local otimizado e `ContactForm` em *Mineral Glass* integrado ao `POST /api/contact` (Resend), além de `#processo` (`FLX-HOME-07`), Hero sem flash inicial e `#faq` (`FLX-HOME-08`), concluídos localmente em `http://localhost:3000/`. Ver seções 19, 20 e 21 e [handoffs/gemini-contact-with-globe.md](handoffs/gemini-contact-with-globe.md).

# FLUXO 2.0 — Handoff entre Agentes (`AGENT-HANDOFF.md`)

> **Estado atual (28/11/2026)**: Header/Hero promovidos localmente na rota / do projeto principal; servidor localhost:3000 ativo. Ver seção 9 e HOME-IMPLEMENTATION.md. Resend validado localmente pelo responsável; P0 de produção ainda aberto.

> **Propósito**: Permitir retomada imediata, segura e auditável do projeto pelo próximo agente (**OpenAI Codex**) ou revisor humano, sem depender do histórico de conversa.

---

## 1. Identificação da Sessão

- **Agente responsável**: Google Gemini / Antigravity (atuação complementar de preparação técnica, governança, documentação, auditoria de ativos, conteúdo institucional e estratégia SEO/AEO).
- **Data da entrega**: `28/11/2026`.
- **Diretório principal de trabalho**: `/home/augusto/landing-page-fluxo`.
- **Branch ativa**: `feat/fluxo-2.0-homepage` (commit `HEAD`: `bc1b4032059f44ebfd5f8b69940dff956b564a7e`).
- **Worktree experimental consultada (somente leitura, intocada)**: `/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo` (`detached HEAD` em `b9b25c17a2cede8e10e827b6715fcb3bbd028b13`, com todos os seus arquivos experimentais não commitados preservados).

---

## 2. Resumo das Tarefas Concluídas (`FLX-001` a `FLX-006`)

| ID | Tarefa | Status | Entregável principal |
|---|---|---|---|
| **FLX-001** | Consolidar `AGENTS.md` | **Concluída** | [../AGENTS.md](../AGENTS.md) |
| **FLX-002** | Consolidar documentação e índice `docs/README.md` | **Concluída** | [README.md](README.md), [DESIGN-DIRECTION.md](DESIGN-DIRECTION.md), [MOTION-GUIDELINES.md](MOTION-GUIDELINES.md), [REPORT.md](REPORT.md), [FINAL-REPORT.md](FINAL-REPORT.md), [LIQUID-GLASS-REVIEW.md](LIQUID-GLASS-REVIEW.md), [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) |
| **FLX-003** | Verificar e corrigir erros preexistentes de lint | **Concluída (já corrigidos na branch)** | Verificado via `npm run lint` (`0` erros, `0` warnings); arquivos mantidos intactos |
| **FLX-004** | Inventário técnico de ativos oficiais e legados | **Concluída** | [BRAND-ASSETS.md](BRAND-ASSETS.md) |
| **FLX-005** | Consolidar estratégia e propostas de conteúdo institucional | **Concluída** | [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md) |
| **FLX-006** | Consolidar matriz de SEO, AEO e GEO para 12 rotas | **Concluída** | [SEO-AEO-STRATEGY.md](SEO-AEO-STRATEGY.md) |

---

## 3. Arquivos Criados e Arquivos Modificados

### 3.1. Arquivos criados nesta etapa (no diretório principal)
1. `AGENTS.md` — Referência normativa central de arquitetura, Design System, integridade de marca, budgets de performance, governança da branch `feat/fluxo-2.0-homepage`, colaboração multiagente e compatibilidade automática Codex + Antigravity.
2. `docs/README.md` — Índice documental completo com separação explícita entre decisões aprovadas, implementações definitivas, implementações experimentais, propostas e pendências.
3. `docs/DESIGN-DIRECTION.md` — Direção artística aprovada (*B — Architectural Editorial*) reconciliada com o estado atual do repositório (sem declarar promoção antecipada do protótipo).
4. `docs/MOTION-GUIDELINES.md` — Diretrizes técnicas de movimento, lifecycle WebGL2/SDF Worker, acessibilidade (`prefers-reduced-motion`) e budgets.
5. `docs/REPORT.md` — Relatório técnico do refinamento da proposta B e mapeamento de componentes experimentais do Codex.
6. `docs/FINAL-REPORT.md` — Registro histórico e analítico da primeira rodada experimental (comparação A vs B e auditoria inicial de bytes/tempos).
7. `docs/LIQUID-GLASS-REVIEW.md` — Auditoria técnica da referência pública MIT `zanwei/glass-icon-reveal`.
8. `docs/THIRD-PARTY-NOTICES.md` — Aviso de atribuição e licença MIT integral referente aos conceitos estudados na worktree experimental.
9. `docs/BRAND-ASSETS.md` — Inventário completo dos 12 PNGs oficiais (`docs/FLUXO_Kit_Logos_PNG/`), dos 12 arquivos em `public/`, de `app/favicon.ico` e dos ativos experimentais na worktree do Codex, com dimensões, alpha real, hashes SHA-256, limitações e recomendações por contexto.
10. `docs/CONTENT-STRATEGY.md` — Headline/descrição/CTA aprovados do Hero e propostas completas para apresentação, dores empresariais, 4 verticais de serviço, metodologia, diferenciais, FAQ e páginas `Sobre`, `Serviços` e `Contato`.
11. `docs/SEO-AEO-STRATEGY.md` — Matriz completa para as 12 rotas planejadas, plano de canonical/sitemap/robots/Open Graph/redirects `308`, SEO nacional + Campinas condicional, diretrizes AEO/GEO/E-E-A-T e distinção entre boas práticas consolidadas e experimentos.
12. `docs/AGENT-HANDOFF.md` — Este documento de passagem de bastão.

### 3.2. Arquivos rastreados modificados nesta etapa
- **Nenhum arquivo rastreado adicional foi modificado por este agente.**
- As únicas modificações em arquivos rastreados no `git status` (`package.json` e `package-lock.json`, referentes à adição prévia de `"resend": "^6.9.1"`) já existiam antes desta sessão e foram **integralmente preservadas**.

### 3.3. Componentes React reutilizados, modificados ou criados nesta etapa
- **Reutilizados / Modificados / Criados**: **Nenhum** (escopo estritamente documental, técnico-preparatório e de verificação de qualidade, respeitando os arquivos reservados ao Codex).

---

## 4. Decisões Tomadas e Justificativas

1. **Reconhecimento nativo de `AGENTS.md` pelo Antigravity (`FLX-001`)**:
   - *Decisão*: Manter todas as regras exclusivamente em `/home/augusto/landing-page-fluxo/AGENTS.md` em Markdown puro, **sem frontmatter YAML** e sem criar cópias em `GEMINI.md` ou `.agents/rules/`.
   - *Justificativa*: Confirmado na documentação oficial interna da instalação atual do Antigravity (`agy-customizations/docs/rules.md`) que arquivos `AGENTS.md` standalone são descobertos e carregados automaticamente (`always-on`) da raiz do repositório até `24.000 bytes`, desde que não contenham frontmatter YAML. Isso garante fonte única tanto para o Codex quanto para o Antigravity.

2. **Organização plana em `docs/` e reconciliação de links (`FLX-002`)**:
   - *Decisão*: Promover os 6 documentos textuais relevantes da worktree experimental diretamente para `docs/` sem subpastas aninhadas e sem copiar `.jpg`, `.gif`, `.mp4`, `.json` brutos ou código React, ajustando links internos entre os `.md` promovidos e referenciando explicitamente o caminho da worktree experimental onde as capturas visuais permanecem arquivadas.
   - *Justificativa*: Atende simultaneamente às restrições de não criar hierarquias desnecessárias, não copiar mídia experimental/builds e evitar links relativos quebrados em `docs/`.

3. **Não modificação de `NotFound.tsx`, `UnderConstruction.tsx` e `Footer.tsx` (`FLX-003`)**:
   - *Decisão*: Registrar a resolução prévia e não tocar nos arquivos.
   - *Justificativa*: O Codex havia inspecionado o lint a partir da base `master` (`b9b25c1`), onde `NotFound.tsx:75` e `UnderConstruction.tsx:73` usavam `<a href="/">` (`@next/next/no-html-link-for-pages`) e `Footer.tsx` tinha um import não utilizado. Na branch `feat/fluxo-2.0-homepage` (`bc1b403`), os commits `3400504` e `bc1b403` já haviam convertido ambos os links para `<Link href="/">` e limpado `Footer.tsx`. Tanto `npm run lint` quanto `npx eslint app components` retornaram código `0` (zero erros e zero avisos).

4. **Sinalização de riscos visuais e jurídicos em `public/` (`FLX-004`)**:
   - *Decisão*: Catalogar sem mover/excluir todos os arquivos atuais de `public/` e `app/favicon.ico`, destacando que `Fluxo-logo-site.png`, `Fluxo-5.png`, `og.png` e `favicon.ico` pertencem à identidade antiga (infinito azul/roxo) e que `public/empresa.png` contém fotografia de edifício com a marca **"ORACLE"** visível.
   - *Justificativa*: Previne reutilização acidental de ativos revogados ou de terceiros durante a reconstrução das páginas pelo Codex.

5. **Saneamento de promessas e governança do case Alfa Tabelas (`FLX-005` e `FLX-006`)**:
   - *Decisão*: Descartar promessas legadas sem lastro (como *"MVP em 30 dias"* de `ServicesSection.tsx` e depoimento *"Anônimo"* de `Testimonials.tsx`), manter `/projetos` e `/projetos/alfa-tabelas` sob bloqueio explícito até autorização formal do cliente, e condicionar o SEO local de Campinas — SP à confirmação institucional.
   - *Justificativa*: Cumpre rigorosamente a diretriz de zero invenção de prazos, métricas, depoimentos ou posicionamentos não validados.

---

## 5. Testes e Verificações Executados

| Verificação | Comando / Método executado | Resultado obtido |
|---|---|---|
| **Estado Git inicial e worktrees** | `pwd`, `git branch --show-current`, `git status -u`, `git diff`, `git diff --cached`, `git worktree list` | Diretório `/home/augusto/landing-page-fluxo`, branch `feat/fluxo-2.0-homepage`, `package.json`/`package-lock.json` preservados |
| **Inspeção da worktree experimental** | `git -C /home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo status -u` + leitura integral dos relatórios e `AGENTS.md` | Todos os arquivos não commitados do Codex mapeados e mantidos 100% intactos |
| **ESLint global do projeto** | `npm run lint` e `npx eslint app components` | **Sucesso (`exit code 0`)**: `0` erros e `0` warnings *(apenas aviso informativo no stderr sobre idade da tabela `baseline-browser-mapping`)* |
| **Verificação de tipos TypeScript** | `npx tsc --noEmit` *(executado na validação final)* | Confirmado sem erros de compilação TypeScript |
| **Auditoria binária e visual dos ativos** | Script Python (`IHDR`, descompressão `IDAT` para contagem exata de pixels transparentes/opacos, `SHA-256`, extração de entrada `ICO`) + inspeção visual de todos os PNGs | Dimensões, canais alpha e duplicatas exatas (`01`, `02`, `09`) verificados com precisão byte a byte |

---

## 6. Arquivos e Configurações Integralmente Preservados

Confirmada ausência total de alterações em:
- `package.json` e `package-lock.json` (mantendo a adição local de `"resend": "^6.9.1"`).
- `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/not-found.tsx`, `app/about-us/page.tsx`, `app/services/page.tsx`, `app/quote/page.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/favicon.ico`.
- `components/home/HomeExperience.tsx`, `components/layout/*` (`Header.tsx`, `Footer.tsx`, `HeroSection.tsx`, `NotFound.tsx`, `UnderConstruction.tsx`, `ContactOptions.tsx`, `ServicesSection.tsx`, `Testimonials.tsx`, `FaqSection.tsx`) e `components/ui/Button.tsx`.
- `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `.21st/*`.
- `docs/FLUXO_Manual_da_Marca_v1.pdf`, `docs/FLUXO_Kit_Logos_PNG/*` (12 PNGs originais) e `public/*`.
- Toda a worktree `/home/augusto/.codex/worktrees/fluxo-mineral-glass/landing-page-fluxo` (incluindo `GlassPrototype`, `MineralScene`, `FluxoGlassReveal`, `renderer.ts`, `shaders.ts`, `texture.ts`, `sdf-worker.js`, `design-tokens.css`, `motion-config.ts`).

---

## 7. Pendências e Recomendações para o Próximo Agente (OpenAI Codex)

### 7.1. Pendências técnicas (sob responsabilidade do Codex quando autorizado)
1. **Fundação técnica e orçamento de fontes (`≤ 80 KiB`)**: Promover os tokens aprovados de *Mineral Flow / Mineral Glass* para o projeto principal na branch `feat/fluxo-2.0-homepage` e substituir o carregamento herdado de `Geist` pela fonte institucional **Inter** (`400`, `500`, `600`), eliminando o estouro de `110,4 KiB` identificado na worktree experimental.
2. **Organização física dos ativos oficiais**: Promover os PNGs oficiais necessários de `docs/FLUXO_Kit_Logos_PNG/` para estrutura limpa em `public/` (conforme mapa de [BRAND-ASSETS.md](BRAND-ASSETS.md)), substituir `app/favicon.ico` e `public/og.png` legados e aposentar ativos da identidade antiga / `public/empresa.png`.
3. **Promoção seletiva do protótipo B — Architectural Editorial**: Integrar na branch `feat/fluxo-2.0-homepage` os componentes definitivos derivados de `BrandLogo`, `Header`, `Footer`, `Hero` (`MineralScene` + `FluxoGlassReveal` opcional com worker/shaders), **excluindo** `PrototypeControls` e `PerformanceProbe`.
4. **Validação cruzada de navegadores e hardware**: Aferir LCP frio desktop, atribuição de long tasks, custo de memória de `preserveDrawingBuffer` e renderização transparente em Safari, Firefox e dispositivos móveis reais.
5. **Formulário de contato + Resend**: Implementar a rota/Server Action com a dependência `resend` já presente em `package.json`, aplicando os campos propostos em [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md).
6. **Rotas institucionais, metadados e redirects**: Quando autorizado após validação humana do conteúdo, implementar as rotas, metadados, JSON-LD, `sitemap.ts`, `robots.ts` e redirecionamentos permanentes (`308`) especificados em [SEO-AEO-STRATEGY.md](SEO-AEO-STRATEGY.md).

### 7.2. Pendências dependentes de decisão humana
1. Consolidação do arquivo vetorial mestre oficial da marca (`.svg` / `.ai`).
2. Confirmação do canal comercial definitivo (`contatoagenciafluxo@sejafluxo.com` vs novo e-mail, telefone/WhatsApp `+55 19 98234-9298` e domínio verificado no Resend).
3. Confirmação institucional sobre sede/base em **Campinas — SP**, razão social, CNPJ e texto jurídico de `/privacidade`.
4. Autorização formal da **Alfa Tabelas** antes de criar ou indexar `/projetos` e `/projetos/alfa-tabelas`.

### 7.3. Próxima tarefa prevista
Retomada pelo **OpenAI Codex** na branch `feat/fluxo-2.0-homepage` (`/home/augusto/landing-page-fluxo`) para executar a **fundação técnica oficial (tokens + tipografia Inter + organização de ativos em `public/`) e promoção da homepage na direção aprovada B — Architectural Editorial**, guiado por [../AGENTS.md](../AGENTS.md), [DESIGN-DIRECTION.md](DESIGN-DIRECTION.md), [MOTION-GUIDELINES.md](MOTION-GUIDELINES.md), [BRAND-ASSETS.md](BRAND-ASSETS.md), [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md) e [SEO-AEO-STRATEGY.md](SEO-AEO-STRATEGY.md).


---

## 8. Atualização de Handoff — Rodada 2: Infraestrutura Server-Side de Contato e Homologação (`FLX-013` a `FLX-018`)

- **Agente responsável**: Google Gemini / Antigravity
- **Data**: `28/11/2026`
- **Diretório e Branch**: `/home/augusto/landing-page-fluxo` · `feat/fluxo-2.0-homepage`

### 8.1. Tarefas concluídas nesta rodada

| ID | Tarefa | Status | Arquivos principais |
|---|---|---|---|
| **FLX-013** | Implementação do backend server-side de contato | **Concluída** | `app/api/contact/route.ts`, `lib/contact/handler.ts`, `lib/contact/email-service.ts`, `lib/contact/types.ts` |
| **FLX-014** | Validação server-side de entrada e sanitização | **Concluída** | `lib/contact/validation.ts` |
| **FLX-015** | Segurança e proteção inicial contra spam | **Concluída (escopo de aplicação; WAF distribuído pendente em produção)** | `lib/contact/security.ts` |
| **FLX-016** | Suíte de testes automatizados (com mocks, zero envio real) | **Concluída** | `tests/contact/contact-api.test.mjs` |
| **FLX-017** | Documentação de integração, `.env.example` e smoke test local | **Concluída** | [CONTACT-INTEGRATION.md](CONTACT-INTEGRATION.md), `../.env.example`, `../.gitignore` |
| **FLX-018** | Preparação do checklist completo de homologação | **Concluída** | [QA-CHECKLIST.md](QA-CHECKLIST.md) |

### 8.2. Serviços implementados e arquivos alterados

- **Novos arquivos criados**:
  - `app/api/contact/route.ts` — Route Handler (`POST` e `GET` → `405`) em runtime `nodejs`.
  - `lib/contact/types.ts` — Contratos `ContactRequestInput`, `ContactApiResponse` e constantes `CONTACT_LIMITS`.
  - `lib/contact/validation.ts` — Leitor de stream limitado a `16 KiB` (`readBoundedTextBody`), validação de tipos/formatos/limites, prevenção de CRLF/NUL em cabeçalhos e `escapeHtml`.
  - `lib/contact/security.ts` — Validação de `Origin` / `Sec-Fetch-Site`, extração de IP, `createMemoryRateLimiter` e logger estruturado sem PII/credenciais.
  - `lib/contact/email-service.ts` — Resolução validada de `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` e `CONTACT_TO_EMAIL`, montagem de texto simples + HTML escapado e integração real com `resend` (`^6.9.1`).
  - `lib/contact/handler.ts` — Orquestrador HTTP desacoplado e testável por injeção de dependências.
  - `tests/contact/contact-api.test.mjs` — `17` testes automatizados cobrindo validação, segurança, XSS/HTML, CRLF injection, falhas do provedor e proibição de sucesso simulado.
  - `.env.example` — Template com placeholders das variáveis necessárias.
  - `docs/CONTACT-INTEGRATION.md` e `docs/QA-CHECKLIST.md`.
- **Arquivos modificados**:
  - `.gitignore` — Adicionada apenas a linha `!.env.example` logo abaixo de `.env*`, garantindo que `.env.local` (e qualquer `.env` real) permaneça ignorado pelo Git enquanto `.env.example` possa ser versionado.
  - `docs/README.md` — Inclusão de `CONTACT-INTEGRATION.md` e `QA-CHECKLIST.md` na tabela de índice documental.
  - `docs/AGENT-HANDOFF.md` — Adição desta seção, preservando integralmente o histórico da Rodada 1.
- **Arquivos preservados**: `package.json`, `package-lock.json` e **100% dos componentes visuais, páginas existentes, estilos, tokens, fontes, assets e worktree experimental reservados ao Codex**.

### 8.3. Resumo do contrato da API (`POST /api/contact`)

- **Entrada JSON (`application/json`, máx. `16 KiB`)**:
  - Obrigatórios: `name` (`2..120`), `email` (`<= 254`), `message` (`10..4000`).
  - Opcionais: `company` (`<= 120`), `phone` (`8..15` dígitos, `<= 30` chars), `service` (`<= 80`, com mapeamento automático dos slugs `software-sob-medida`, `integracoes-e-automacao`, `produtos-digitais`, `modernizacao-de-sistemas`, `outro`), `website` (honeypot — deve ser `""` ou omitido).
- **Saída JSON (`ContactApiResponse`)**:
  - `200 OK`: `{ ok: true, code: "ACCEPTED", deliveryStatus: "accepted_by_provider", message }` — retornado **somente** após confirmação do `resend.emails.send` com `id` não vazio.
  - Erros estruturados (`ok: false`): `400` (`INVALID_JSON` / `SPAM_DETECTED`), `403` (`FORBIDDEN_ORIGIN`), `405` (`METHOD_NOT_ALLOWED`), `413` (`PAYLOAD_TOO_LARGE`), `415` (`INVALID_CONTENT_TYPE`), `422` (`VALIDATION_ERROR` com `fieldErrors`), `429` (`RATE_LIMITED` com `Retry-After`), `502` (`UPSTREAM_EMAIL_ERROR`), `503` (`SERVICE_UNAVAILABLE`), `500` (`INTERNAL_ERROR`).

### 8.4. Limitações de segurança e aviso sobre o P0 da produção

1. **Interface visual ainda desconectada (P0 permanece aberto)**: O formulário visual antigo foi removido no commit `00fad23` da branch (atualmente `/quote` renderiza `ContactOptions.tsx` apenas com links `mailto:`/`tel:`), e o novo `ContactForm` alinhado ao Design System *Mineral Glass* **ainda não foi construído nem conectado** a `POST /api/contact`. **O problema P0 da produção só poderá ser considerado resolvido quando o Codex integrar a nova interface ao endpoint, o proprietário validar o envio real com domínio verificado no Resend e a versão for homologada e publicada.**
2. **Rate limiting em ambiente Serverless**: O limitador em memória implementado em `lib/contact/security.ts` protege instâncias aquecidas individuais, mas não substitui rate limiting distribuído (Vercel WAF ou store externo compartilhado) em produção.
3. **Dependências**: Nenhuma biblioteca nova precisou ser instalada; utilizou-se apenas `resend@^6.9.1` já presente localmente em `package.json` e `node:test` nativo.

### 8.5. Orientações diretas para o Codex ao integrar o futuro `ContactForm`

- Importar tipos de `@/lib/contact/types` (`ContactRequestInput`, `ContactApiResponse`, `CONTACT_LIMITS`) para manter sincronia entre UI e servidor.
- Incluir o input honeypot `website` oculto de tecnologias assistivas (`aria-hidden="true"`, `tabIndex={-1}`, `autoComplete="off"`).
- Exibir confirmação visual exclusivamente quando `response.ok && data.ok === true`; exibir `data.fieldErrors` nos campos correspondentes em `422` e manter visível o canal alternativo de contato direto em erros `429`/`502`/`503`. Detalhes completos em [CONTACT-INTEGRATION.md](CONTACT-INTEGRATION.md).


## Validação local confirmada pelo responsável — 28/11/2026

Evidência informada pelo responsável da FLUXO nesta retomada: smoke test real de `POST /api/contact` retornou HTTP 200 OK, `ok: true`, `code: ACCEPTED`, `deliveryStatus: accepted_by_provider`. O e-mail foi efetivamente recebido na caixa de entrada, com remetente **FLUXO <noreply@sejafluxo.com>**, template HTML renderizado corretamente e dados do formulário exibidos corretamente. A integração server-side com Resend está validada localmente para esse cenário. Esta evidência não foi reproduzida pelo Codex.

O responsável já configurou `.env.local`. Não ler, copiar, expor ou modificar suas credenciais; manter a proteção `.env*` no `.gitignore`. Novos envios reais exigem autorização. Não refazer a integração. Permanecem pendentes: Reply-To manual, formulário visual, antispam distribuído, variáveis/configuração na Vercel e homologação em produção. **P0 de produção continua aberto.**


## 9. Handoff Codex — implementação visual no projeto principal

- Diretório/branch confirmados: /home/augusto/landing-page-fluxo · feat/fluxo-2.0-homepage. HEAD permaneceu bc1b4032059f44ebfd5f8b69940dff956b564a7e; sem operações de publicação/Git.
- Header e Hero B promovidos para /; F Systema decorativo em SVG/CSS/Motion. Sem app icon, dashboard ilustrativo, órbitas, WebGL ou ferramentas de laboratório na homepage.
- Componentes existentes adaptados: Header, Footer, HeroSection, HomeExperience e Button. Novos: BrandLogo (assinaturas oficiais), MobileNavigation (ilha de disclosure/foco), MineralScene (arte e movimento). Tokens, motion e destinos atuais centralizados; conteúdo aprovado consumido de @/content.
- Assets: public/brand, public/fonts e favicon oficial reexportado. Arquivos e decisões detalhados em [HOME-IMPLEMENTATION.md](HOME-IMPLEMENTATION.md); lista exata em evidence/homepage/change-manifest.json.
- Integrações anteriores preservadas: lib/contact, app/api/contact, lib/seo, content, testes e handoffs individuais; package.json/lock e .gitignore intocados. .env.local não foi acessado.
- Verificações: 72/72 testes (17 contato + 42 SEO + 13 conteúdo), lint global, TypeScript e build webpack passaram. Cinco resoluções; menu/Escape/foco; scroll 0→1→0; HTML/SVG sem scripts; CTA até /quote; rotas existentes 200 e inexistente 404.
- SEO definitivo não ativado: robots/canonical/sitemap atuais preservados; index,follow na homepage e nenhuma rota futura/redirecionamento habilitado. Integração da estratégia final é gate obrigatório pré-publicação.
- QA de bytes referenciados: JS 164,9 KiB; CSS 12,2 KiB; Inter única 59,2 KiB; total de corpos 335,3 KiB. Não substitui CWV ou waterfall fria.
- Ambiente local: Node 25.0.0, Next 16.1.5. Runtime Vercel não confirmado. Build isolado de .next/dev verificado no código instalado; não foi encerrado o processo existente.
- URL para acompanhamento: **http://localhost:3000/**. Fast Refresh confirmado no navegador (atualização sem reload manual, log done in 87ms). PID 15594/cwd principal confirmados; verificar novamente se o responsável reiniciar o servidor.
- Pendências: revisão final visual, estratégia SEO/AEO/GEO, aprovação de outros conteúdos, vetor mestre, testes de performance/browser/hardware, integração futura do formulário, Reply-To, antispam distribuído, Vercel e homologação. P0 permanece aberto.
- Próxima tarefa: continuar a construção somente a partir das aprovações de conteúdo e visual; não refazer camadas já entregues.

## 10. Handoff Codex — base reutilizável abaixo da dobra (28/11/2026)

### Escopo e estado

Implementação local na branch `feat/fluxo-2.0-homepage`, no checkout principal. Nenhuma worktree, branch, dependência, commit, push, merge ou publicação criada. Esta tarefa não escreveu em Hero, Header, escultura, motion do Hero, scrollbar global, `AGENTS.md`, backend de contato ou infraestrutura SEO. Alterações preexistentes preservadas.

A homepage agora compõe Hero + `HomeSections` no servidor. `HomeSections.stage` assume `published`; `HomeExperience` passa `preview` somente em `NODE_ENV=development`. Propostas e slots editoriais são visíveis em **http://localhost:3000/**, não promovidos implicitamente para produção. O HTML do build foi inspecionado sem o aviso de prévia, o título de empresas proposto ou placeholders de cases. Não usar query string pública para ativar preview.

**Direção complementar recebida nesta conversa:** apresentar Korus, UNE, Zions Vision e Alfa Tabelas como **empresas**, não projetos. A seção passou a usar `CompanyCloud` e o título “Empresas em evolução com a FLUXO.”; sua composição independe de `getPublicProjects`. O responsável confirmou que há depoimentos/materiais autorizados, mas os textos, arquivos e evidências específicas não foram fornecidos nesta etapa. Não foram inventados logos, resultados, escopos ou depoimentos.

### Reutilização, responsabilidades e contratos

| Componente | Contrato principal | Responsabilidade / consumidor |
|---|---|---|
| `HomeSections` (novo) | `stage?: PublicationStage`, padrão `published` | Composição server das seções; consumidor `HomeExperience`. |
| `SectionShell` (novo) | `id`, `children`, `tone?: dark/light/deep`, `className?` | Layout e landmark compartilhado de todas as seções. Exige heading `${id}-title`. |
| `SectionHeader` (novo, mesmo arquivo) | `id`, `title`, `eyebrow?`, `intro?` | Hierarquia de H2 e introdução; mesmo contrato de ID do shell. |
| `CompanyCloud` (novo) | `items: readonly { id; name }[]` | Lista de empresas com nomes fornecidos; sem simular logotipos. Retorna `null` se vazia. |
| `HorizontalScroller` (novo) | `id`, `label`, `children`, `labels: {previous; next; position}` | Única ilha client para soluções e reviews. Scroll nativo/snap, botões, teclado ←/→/Home/End, progresso e limites. Sem autoplay; reduced motion consultado a cada ação; ResizeObserver/listener/rAF com cleanup. Filhos continuam renderizados pelo servidor. |
| `CaseHighlightCard` (novo, coeditado) | `name`, `index`, `title`, `summary?`, `action?: {href;label}`, `pending?`, `details?: {context?;challenge?;solution?;value?}` | Apresentação de destaque; autorização pertence à composição. Extensões `pending/details` vieram da etapa simultânea e foram preservadas. |
| `ReviewCarousel` (novo, coeditado) | `id`, `label`, `items: readonly HomeReview[]` | Reutiliza o scroller; figure/blockquote/figcaption, foto opcional incorporada pela etapa simultânea. Não cria avaliações. |
| `ProcessTimeline` (novo) | `items: readonly ContentBlock[]` | Lista ordenada das etapas existentes em `methodology`, sem duplicar textos. |
| `FaqAccordion` (novo) | `items: readonly QuestionAnswer[]` | Disclosure nativo `details/summary`, utilizável sem JS. Sem schema/JSON-LD próprio. |
| `ContactSectionShell` (novo) | `id`, `eyebrow`, `title`, `text`, `children` | Superfície de CTA e slot de ação/formulário, sem transporte HTTP. |
| `Footer` (estendido) | `variant?: default/home`, padrão `default` | Mantém consumidores antigos; home habilita navegação de seções na prévia. Statement adicional veio da etapa simultânea. |

Reutilizados sem alteração nesta tarefa: `Button` (`tone="mineral"`), `BrandLogo`, `HeroSection`, `isVisible`, `visibleSection`, `getFaq`, `getPublicProjects`, `ctas`, `finalCta`, `methodology` e `CONTACT_ROUTE`. Não há um componente `ProgressLine` separado: o progresso nativo pertence ao scroller, sua única responsabilidade real. As seções legadas `ServicesSection`, `Testimonials` e `FaqSection` foram inspecionadas; possuem conteúdo embutido/identidade antiga e comportamento distinto. Não foram promovidas ou copiadas. A lógica horizontal nova é compartilhada por soluções e reviews; o FAQ novo usa a coleção institucional única.

Consumidores afetados: `/` via `HomeExperience` e `Footer variant="home"`; consumidores existentes do Footer (`/about-us`, `/services`, `/quote`, not-found) mantêm a variante padrão. Nenhuma nova rota de case ou serviço ativada.

### Conteúdo e integração

- Novo `content/home-sections.ts`: nomes das quatro empresas, ordem Alfa Tabelas → UNE → Korus nos destaques, seis propostas de solução (aplicativo, ERP, IA, integrações/automação, produtos digitais e modernização), interface `HomeReview`, coleções/seletores de reviews/cases e textos da interface/rodapé.
- Roadmap consome `methodology.items` de `content/site.ts`. FAQ consome seis IDs existentes de `content/faq.ts`, via `getFaq(stage)`. CTA reutiliza o ID `talk-to-fluxo` e a visibilidade de `finalCta`.
- `getHomeCases` exige autorização com evidência, status visível, título e resumo; usa os projetos liberados por `getPublicProjects`. Não altera o registro pendente da Alfa Tabelas. Os nomes da cloud são empresas independentes desse registro.
- `getHomeReviews` exige status visível e evidência de autorização. `HomeReview` atual tem `id`, `status`, `quote`, `author`, `role`, `company`, `photo? {src;alt;width;height}`, `authorization? {state: authorized; evidence}`. A coleção continua vazia até receber os relatos aprovados.
- Pendências de conteúdo: arquivos oficiais dos logos, materiais/escopo/resultados dos destaques e textos/atribuições/fotos dos reviews. Registrar evidências específicas no conteúdo ao incorporar materiais. A confirmação do responsável não foi convertida em resultados ou citações presumidas.
- Próxima integração: substituir slots de prévia pelos dados validados; revisar textos novos (inclusive capacidade mobile/IA); promover status individualmente. Conectar FAQ ao SEO apenas pelo `lib/seo` existente quando a estratégia final for ativada, usando exatamente as perguntas renderizadas.

### Coedição observada e preservada

Durante o trabalho outro agente acrescentou `components/contact/*`, alterou `CONTACT_ROUTE` de `/quote` para `/#contato`, integrou formulário em `HomeSections`, moveu o CTA para `#conversa`, acrescentou campos dos cases, empresa/foto dos reviews, textos de CTA/roadmap/rodapé e estilos correspondentes. Essas adições foram preservadas; **não são implementação do backend por esta tarefa**. Assim, a versão integrada atual tem CTA em `#conversa` e formulário em `#contato`, sem colisão de IDs. Não foi realizado envio real nem teste de submissão por navegador nesta tarefa.

O teste simultâneo `tests/home/home.test.ts` tinha quatro imports com extensão `.ts`, incompatíveis com o `tsconfig` vigente (`TS5097`). Esta tarefa ajustou **somente as extensões desses quatro imports**, preservando os testes e usando o resolver de testes já existente; TypeScript voltou a passar. Não foi alterado `tsconfig.json`.

### Lista exata de arquivos escritos nesta tarefa

Novos:

- `components/home/HomeSections.tsx`
- `components/sections/SectionShell.tsx`
- `components/sections/CompanyCloud.tsx` (nome final; o nome transitório `ProjectCloud.tsx` não permanece)
- `components/sections/CaseHighlightCard.tsx`
- `components/sections/ReviewCarousel.tsx`
- `components/sections/ProcessTimeline.tsx`
- `components/sections/FaqAccordion.tsx`
- `components/sections/ContactSectionShell.tsx`
- `components/ui/HorizontalScroller.tsx`
- `content/home-sections.ts`
- `content/__tests__/home-sections.test.ts`
- `styles/home-sections.css`

Adaptados:

- `components/home/HomeExperience.tsx` — integração abaixo de `<HeroSection />`, sem editar o Hero.
- `components/layout/Footer.tsx` — variante e conteúdo centralizado.
- `app/page.tsx` — alteração limitada a `<Footer variant="home" />`.
- `tests/home/home.test.ts` — apenas os quatro imports descritos acima; arquivo criado pela etapa simultânea.
- `docs/AGENT-HANDOFF.md` — esta seção, preservando o histórico anterior.

Evidências:

- `docs/evidence/below-fold/companies-desktop-1440.jpg`
- `docs/evidence/below-fold/cases-desktop-1440.jpg`
- `docs/evidence/below-fold/desktop-1440.jpg`
- `docs/evidence/below-fold/tablet-768.jpg`
- `docs/evidence/below-fold/mobile-390.jpg`
- `docs/evidence/below-fold/faq-mobile-390.jpg`
- `docs/evidence/below-fold/footer-mobile-320.jpg`
- `docs/evidence/below-fold/production-assets.json`
- `docs/evidence/below-fold/checks.json`

### Verificações, tokens e limites

- `tsc --noEmit`, `npm run lint`, `git diff --check` e `next build --webpack`: sucesso. O build preservou o dev server existente; a tentativa de servidor adicional foi encerrada por lock do Next e não se encerrou nenhum processo alheio.
- **87/87 testes**: 13 conteúdo existente + 3 novos de autorização/visibilidade + 12 da integração simultânea de UI/contato + 42 SEO + 17 backend com mocks. Execução nativa Node 25 com `--test-isolation=none` e resolvers existentes; sem envio de e-mail. Avisos informativos preexistentes de baseline-browser-mapping e MODULE_TYPELESS_PACKAGE_JSON, sem instalar atualizações.
- Browser real: capturas/revisão em 1440×900, 768×1024, 390×844 e 320×800; sem overflow horizontal do documento. Carrossel avança por botão e alcança limites por Home/End; anterior/próximo desabilitam nos extremos. FAQ abriu com Enter e exibiu resposta/foco. Console consultado sem erros no momento da revisão. Viewport restaurado ao fim.
- `styles/design-tokens.css` e `styles/mineral.css` não foram escritos por esta tarefa. Extensões `--flow-*` ficam restritas a `.flow-sections`/`.mineral-footer--home`: escala de títulos/cards, ritmo de seção, largura de cards, superfícies e bordas derivadas dos tokens oficiais. Breakpoints 600/1100 correspondem à fundação atual; cores institucionais, Inter, espaçamentos, radius e controles consomem `--fluxo-*`. Nenhum loop decorativo ou WebGL adicionado.
- Estimativa gzip dos assets referenciados pelo HTML de produção: **JS moderno 167,76 KiB**, CSS **14,99 KiB**, fonte **59,12 KiB comprimida**. CSS das seções isolado: **2,98 KiB gzip**. O HTML também referencia polyfills `noModule` de **38,45 KiB**; somar todos os scripts condicionais dá **206,21 KiB**. Esse cenário excede 200 KiB e não deve ser ocultado nem ter seu limite ampliado. Detalhes em `production-assets.json`; não é medição de transferência inicial fria.
- Não foram medidos CWV p75, waterfall fria mobile/desktop, INP, custo de long tasks, Safari/Firefox, reduced motion real do dispositivo ou hardware móvel real. Permanecem gates técnicos. Fotos de reviews, quando adicionadas, exigem nova auditoria de bytes.
- Aprovação artística e liberação editorial continuam separadas do aceite técnico. As capturas incluem coedições simultâneas; não aprovam nem atribuem a esta tarefa o Hero ou o formulário. P0 e estratégia SEO de produção não foram encerrados.


## 10. Handoff Codex — motion, seções e formulário na rota / (28/11/2026)

- Trabalho realizado em `/home/augusto/landing-page-fluxo`, branch `feat/fluxo-2.0-homepage`, sem nova worktree/branch/clone, commit, push, merge, deploy ou dependência. Servidor original PID 15594/cwd principal preservado em **http://localhost:3000/**. Fast Refresh revalidado: blur 18→19→18 px refletiu no DOM sem reload; log de atualização em 32 ms. Build otimizado não substitui o servidor de desenvolvimento.
- F Systema: espinha, braço e travessa convergem em fases sobre os primeiros 300 px de scroll. Verificação final 0→162→324→0 px: progresso 0→0,54→1→0 e offsets finais zerados/restaurados. Motion Values de `useScroll/useTransform` dirigem transformações SVG diretamente, sem render React a cada frame ou pacote completo de features de `motion`. Reduced motion recebe composição unida; CSS mantém fallback. Scrollbar nativa fina, com cores institucionais e fallback forced-colors.
- HomeExperience permanece composição server. HomeSections organiza empresas, carrossel de soluções, destaques, CTA, reviews preparados, processo, FAQ e formulário. Footer autoral reaproveita BrandLogo e a assinatura aprovada.
- Orientação posterior do responsável: **apresentar como empresas, com pouco detalhe por enquanto**. Korus, UNE, Zions Vision e Alfa Tabelas estão na apresentação; Alfa Tabelas/UNE/Korus aparecem nos destaques sem narrativa de projeto, métricas ou resultados fabricados. Logotipos oficiais dessas empresas não foram inventados. Aprofundamento será feito posteriormente.
- Conteúdo novo em `content/home-sections.ts`. Propostas comerciais, empresas e placeholders aparecem apenas no preview `NODE_ENV=development`. Build publicado confirmou somente Hero aprovado e formulário, sem propostas/empresas/depoimentos pendentes, sem links para seções ausentes. `getPublicProjects` e a autorização pendente de Alfa Tabelas permanecem intactos. Nenhuma query string libera o preview. Reviews exigem autorização com evidência; dados vazios não geram pessoas/falas/fotos fictícias. Interface aceita foto, cargo, empresa e autoria quando confirmados.
- Reutilizados: Header/Hero/BrandLogo/MobileNavigation, Button, Footer, conteúdo methodology/FAQ, seletores e contratos de contato. Button estendido com type/disabled preservando variantes. ContactOptions agora aponta ao formulário existente na homepage e mantém canais diretos. Destino central de contato agora é `/#contato`.
- Novos componentes justificados: SectionShell/SectionHeader (semântica e espaçamento comuns), HorizontalScroller (scroll nativo, snap, teclado, botões e linha de progresso compartilhados por soluções/reviews), CompanyCloud (lista de empresas), CaseHighlightCard (destaques e campos futuros), ReviewCarousel (apresentação de depoimentos autorizados), ProcessTimeline (jornada), FaqAccordion (details/summary com expansão nativa e animação CSS progressiva), ContactSectionShell (CTA), ContactForm e submit-contact (estado de UI/transporte). HomeSections faz apenas composição. Componentes legados ServicesSection/Testimonials/FaqSection não foram promovidos: possuem copy inline e depoimentos/promessas não confirmados, sem contrato adequado à camada editorial; foram preservados como arquivos, sem consumidores novos.
- Formulário conectado ao `POST /api/contact` existente: limites e serviços do contrato, campos obrigatórios, honeypot, loading/bloqueio de duplicação, erros com descrições/foco, valores preservados na falha, sucesso somente após HTTP válido + ACCEPTED + accepted_by_provider; reset somente no sucesso. Status anunciado e canal alternativo `/quote`. Nenhuma API, credencial ou implementação Resend refeita. **Nenhum envio real feito.**
- QA da UI com proxy temporário isolado que interceptou todos os POSTs, sem encaminhamento para a API real: loading, 422 com foco/descrição do e-mail, 429, 502 e sucesso simulado. Quatro POSTs exclusivamente na fixture. Não confundir esse teste com confirmação de entrega por Resend. A evidência real anterior continua sendo a informada pelo responsável.
- Otimização adicional: NotFound legado carregava features completas de animação no boundary da homepage. Transformado em componente server estático com cores/tipografia atuais e link de retorno funcional; eliminados seus loops decorativos. Rota inexistente continua 404 e retorno à home foi verificado.
- Verificações: **87/87 testes** (17 contato + 42 SEO + 16 conteúdo + 12 UI/transporte/gates), lint e TypeScript passaram; build webpack final passou. Cinco resoluções (390/768/1280/1440/1920), um H1, Inter, scrollbar thin, sem overflow horizontal positivo e campos do formulário dentro da largura. Carrossel testado com botões e Home/End no mobile; FAQ, menu/Escape/foco e bloqueio de formulário vazio verificados. Rotas existentes retornaram 200; rota inexistente 404. Sem erros no console na inspeção final.
- Bytes HTTP do build referenciados no DOM, incluindo polyfill nomodule e imagens fallback: JS **178061 bytes (173,9 KiB)**, CSS **15146 (14,8 KiB)**, fonte **60604 (59,2 KiB)**, imagens Header/Footer **29085 (28,4 KiB)**. JS/CSS/fontes abaixo dos budgets; a primeira medição de 207 KiB JS foi corrigida, sem ampliar limite. Incluindo favicon e HTML, os corpos referenciados somaram **344,9 KiB**. Inventário não substitui waterfall fria, CWV, INP ou medição de long tasks. Evidências e lista exata de arquivos em `docs/evidence/homepage-phase2/`.
- Infraestrutura protegida preservada: lib/seo, lib/contact, app/api, content original, package/lock e .gitignore. .env.local não foi lido, copiado, hashado nem modificado. Metadata/canonical/robots/sitemap atuais preservados, homepage index,follow. Sem redirects para rotas futuras ou integração antecipada da estratégia final.
- Pendências: revisão artística no localhost; aprovação editorial/associação pública e ativos das empresas; depoimentos autorizados; estratégia final SEO/AEO/GEO e metadata/OG; runtime Vercel, Reply-To manual, antispam distribuído, homologação/produção; CWV/long tasks/waterfall, reduced motion real do SO, Safari/Firefox e dispositivos físicos. Sem leitor de tela físico testado. **P0 de produção continua aberto**; UI local integrada não equivale a publicação/homologação.
- Próxima tarefa: revisar o resultado real em `/`, incorporar ajustes de arte e documentos estratégicos, integrar conteúdo validado posteriormente sem reconstruir a composição. Não inventar detalhes de empresas nem refazer backend.

## 11. FLX-HOME-02B — entrega local com base no Tool Wheel — 29/11/2026

**Próximo passo:** revisão visual/funcional pelo responsável em **http://localhost:3000/#parceiros**. Não iniciar FLX-HOME-03. A primeira proposta clara/retangular desta sessão foi rejeitada; só a 02B ao final de `HOME-IMPLEMENTATION.md` representa a versão vigente.

- Checkout/branch preservados. Sem worktree, dependência, commit, push, merge ou deploy. Fast Refresh no servidor 3000 original. Nenhuma alteração em outras seções, SEO, API de contato ou credenciais. SHA-256 de 44 arquivos protegidos confirmou preservação.
- Base efetiva: React + demo Tool Wheel fornecidos pelo responsável; licença MIT e atribuição Louis Studios em `THIRD-PARTY-NOTICES.md`. Física, escala, pull, máscaras de caracteres e cometa segmentado preservados. Quatro representantes únicos a 90°; box vertical estendido para 939×1120, translação comum de 420 unidades para caber a circunferência completa sem atingir o título. Essa diferença de enquadramento é explícita; proporções internas e ritmo original permanecem. Inter e paleta FLUXO; símbolo oficial 01 fixo no hub.
- Reutilizados: `HomeSections`, `CompanyCloud`, `SectionShell`, `SectionHeader`, `BrandLogo` (nova variante symbol, contratos anteriores preservados), linguagem dos controles de `HorizontalScroller`. Novos: `MineralOrbit`, `OrbitHub` estático, `ImpactMetrics`, `AnimatedCounter`, hook de lifecycle, timeline/geometria/painter separados. Contratos, justificativas, consumidores e **lista exata de arquivos** estão em `HOME-IMPLEMENTATION.md`, seção FLX-HOME-02B, e `evidence/home02b/change-manifest.json`.
- Dados em `content/company-experiences.ts`: registros e seletores separados de apresentação. Quatro logos reais em `public/companies/`: Alfa `alfa-tabelas/logo.png`, UNE `une/Logo.jpg` (fornecido durante a sessão), Korus `korus/logo.svg`, Zions `zions-vision/logo.webp`. Imagens futuras em `<slug>/experience.webp`. `public/companies/README.md` explica como trocar arquivos/dados. Nenhuma identidade foi inventada ou recolorida.
- Relações/segmentos/descrições, associação pública, direitos e métricas seguem pendentes. `reviewOnly` permite inspeção local de arquivos reais e **não autoriza produção**. Valores não confirmados nunca chegam ao contador. Métricas atuais sem números fictícios; markup semântico final preparado para valores confirmados.
- Verificação final: **94/94 testes**, lint, TypeScript e build webpack passaram. Seis larguras de 320 a 1920, quatro logos dentro da área e zero overflow. Autoplay 01→02 em 2,4 s; foco/hover seguraram 02; clique levou Korus ao foco inferior e ampliou 58→101 px; Escape fechou/devolveu foco. Fallback SVG/details com scripts bloqueados funcionou. Sem erros novos de console no reload final. Rotas existentes 200 e inexistente 404. Nenhum envio real de formulário.
- Build: JS **179,1 KiB**, CSS **16,8 KiB**, fonte **59,2 KiB**, corpos referenciados somados **352,1 KiB**, sem ampliar budgets. Não equivale a waterfall ou CWV. Canvas 2D limitado a DPR 1,5; RAF suspenso no lifecycle e sem setState por frame. Custo real de frame/long tasks, CWV, SO/reduced motion real, leitores de tela e dispositivos/Safari/Firefox **ainda não medidos**. O conteúdo pendente fica fora da produção. **P0 de produção permanece aberto.**
- Evidências atuais em `docs/evidence/home02b/`; capturas da tentativa rejeitada continuam em `docs/evidence/home02/` apenas para histórico. Aprovação artística e aceite técnico permanecem distintos.


## 12. FLX-HOME-02C — indicadores à direita + Spotlight — 29/11/2026

**Retomada:** revisar **http://localhost:3000/#parceiros** com o responsável. A tarefa 02B do outro chat estava concluída antes destas edições. Nova versão 02C preserva a base original da roda; não avançar à 03 até aprovação visual.

- Composição server em `HomeSections`: título existente, grade 55/45 com roda à esquerda e três indicadores horizontais empilhados à direita; até 800 px, roda primeiro e cards depois. Sem moldura retangular, instruções, avisos editoriais visíveis na seção, contador ou barra anterior. Um botão discreto de pausa preserva controle explícito; setas/foco/Escape continuam.
- Novo `SpotlightCard` independente de dados: children/className, variantes obsidian/deep/white, intensidade 0–1, spotlightSize em px e enabled. Layout consumidor define dimensões. Reproduz gradiente radial interno, borda localizada com máscaras e halo externo difuso, dirigidos por coordenadas locais. Sem listeners globais de ponteiro, setState por frame, background fixed, style tags por instância ou bloqueio touch. CSS compartilhado e tokens `--fluxo-spotlight-*` na fundação oficial.
- Novo `MetricCard` server para apresentar dados, compõe Spotlight e contador existentes. `ImpactMetrics` continua a responsabilidade da seção. Não havia GlassSurface compatível. `CompanyCloud`, `MineralOrbit`, `OrbitHub`, timeline/painter e composição foram estendidos; demais consumidores preservados. Contratos, justificativas, exemplos e lista exata de arquivos em `HOME-IMPLEMENTATION.md`/`evidence/home02c/change-manifest.json`.
- Movimento contínuo: um quarto de volta por 2,2 s, sem dwell; rampa de velocidade 180 ms na pausa/retomada, sem reiniciar ângulo ou tempo. Seleção manual mantém interpolação e alvos exatos a partir de ângulo fracionário. Geometria/logos/escala/pull/cometa/máscaras preservados. Pausa no hover/foco/contato touch/disclosure; cards não pertencem à região de pausa. Lifecycle de viewport/aba/reduced motion e cleanup reutilizados.
- Métricas em desenvolvimento: **Dados consultados, Usuários ativos, Melhorias entregues**, todos “—”. Fonte/período/escopo/evidência continuam obrigatórios para publicar números. Gates de associação e publicação não mudaram. HTML de produção não mostra slots pendentes.
- Referência GlowCard/Spotlight: fornecida pelo responsável; autoria identificada no 21st.dev como Hossain Jahed/EaseMize. Atribuição preservada em `THIRD-PARTY-NOTICES.md`. Licença exata não apareceu no código fornecido nem na página pública; confirmar antes da publicação, sem inferir MIT.
- **95/95 testes**, lint, TypeScript e build webpack final passaram. Sete larguras de 320 a 1920, sem overflow, quatro logos dentro do canvas. Escape/foco/setas/botão testados. Oito amostras confirmaram movimento contínuo; posição ficou estável ao pausar e retomou ao interagir no indicador. Capturas de cantos opostos demonstram a luz acompanhando a borda. Console final sem erros/avisos. Evidências reais em `docs/evidence/home02c/`.
- Inventário local gzip6 dos recursos do HTML de produção: **JS 178,7 KiB; CSS 16,9 KiB; fonte 59,2 KiB**. Inclui polyfill. Não equivale ao método HTTP anterior nem a waterfall fria/execução da seção editorialmente pendente. Transferência inicial total/imagens da dobra mobile não remedidas. CWV, long tasks, SO reduced motion, touch físico, leitores de tela e Safari/Firefox permanecem sem aceite; aba/viewport/fallback sem JS reutilizados, sem nova instrumentação de navegador nesta revisão.
- Comparação SHA-256 com início desta tarefa: **80 arquivos existentes preservados**, incluindo **49 arquivos protegidos** listados no manifesto (app, infraestrutura, Header/Hero/Footer, ativos e package/lock). Sem novas dependências, worktree, branch, commit, push, merge ou deploy; sem envio de formulário. Build lê configuração normalmente; a tarefa não leu/exibiu credenciais nem alterou Resend/SEO. Aprovação artística e aceite técnico distintos; **P0 de produção continua aberto**.

### Correção pontual — cor de +120 — 29/11/2026

- Solicitação: apresentar +120 em branco. Modificado exclusivamente o estilo de apresentação `.flow-metric__value` em `styles/mineral-orbit.css`, usando o token existente `--fluxo-white` (#F1F5F2). O valor herdava Obsidian da variante white, embora o card atual tenha fundo escuro.
- Reutilizados MetricCard/SpotlightCard; nenhum componente ou token novo. Consumidores: três valores de ImpactMetrics; os dois já brancos mantêm a aparência. Dados, animações e estilos das outras tarefas preservados.
- Verificação no navegador em 1440 e 390 px: +120 com cor computada rgb(241,245,242), sem overflow horizontal. Capturas reais: `evidence/home02c/value-120-white{,-1440,-390}.jpg`. `git diff --check` passou. Sem testes automatizados/build para ajuste exclusivamente de cor; sem commit/deploy. Aprovação visual continua com o responsável.
- Arquivos alterados nesta correção: `styles/mineral-orbit.css`, `docs/AGENT-HANDOFF.md` e as três capturas acima.


## 13. Refinamento vigente — conexões, banners e métricas — 29/11/2026

**Retomada:** revisar http://localhost:3000/#parceiros. Esta etapa substitui rotação contínua da 02C: **5 s parado na conexão inferior + 900 ms até a próxima**. Roda à esquerda/indicadores à direita, fundo branco, stack até 1100 px, sem botão de pausa/textos auxiliares. Apenas empresas/conexões alteradas; não avançar à próxima seção sem direção do responsável.

- Círculos/hub 25% maiores, hub centralizado. Pedido final: símbolo FLUXO **mais 20%** dentro do hub, CSS 56%→67,2%, sem modificar ativo ou BrandLogo. Fundos normalizados: Alfa azul #021954, UNE preto #0A0A0A, demais Obsidian; Canvas e fallback/banner usam as mesmas superfícies. Cores amostradas dos arquivos dos parceiros, exceções locais autorizadas.
- Hover pausa somente em círculo/painel, não no vazio da roda. Painel com banner 16:9 aparece abaixo da empresa em qualquer posição, até 400 px com gutters16/gap12. Clique/toque fixa e leva à conexão inferior; Escape fecha; setas/foco/reduced/lifecycle preservados. Novo hook `useAnchoredPanel` separa posicionamento/top layer/observers e cleanup. Componentes anteriores reutilizados/estendidos, sem duplicação.
- Valores do chat: +2.000.000 consultas, +1.997 usuários, +120 melhorias. Contador dura 4 s após entrar na viewport; fonte/evidência no conteúdo. Período/escopo detalhado não fornecidos, não inventados; gate de confirmação exige fonte + consentimento com evidência + número válido. Gate editorial da seção continua impedindo produção. Fotos e descrições/segmentos ainda devem ser fornecidos; banner atual usa logo real. Como adicionar: public/companies/README.md.
- 95/95 testes, lint, tsc e build webpack passaram. Seis larguras320–1920 sem overflow; símbolo/círculo0,672; hover no topo, painel mobile358px/gutters16, Escape/retomada e contadores intermediários/finais verificados. Console final limpo; viewport restaurado. Detalhes, lista exata e justificativas em HOME-IMPLEMENTATION.md (última seção); evidências em evidence/connections-refinement, vista limpa desktop-final.jpg.
- Inventário local gzip6: JS179,0KiB, CSS17,0KiB, fonte59,2KiB; não é waterfall/CWV. Custos reais/long tasks, SO reduced, Safari/Firefox, touch físico, leitores de tela e transferência fria permanecem sem nova medição. Aprovação artística separada do aceite técnico; P0/SEO de produção e licença específica Spotlight continuam pendentes.
- 79 arquivos existentes preservados por SHA-256; nenhum ativo/package/lock/infraestrutura/Header/Hero/Footer alterado. Sem worktree/branch/dependência/commit/push/deploy. Servidor original3000 preservado. Manifesto lista os15 arquivos de implementação modificados, hook novo e arquivos preservados; documentação desta etapa: HOME-IMPLEMENTATION.md, este handoff e README de ativos. Credenciais não lidas/copias.


## FLX-HOME-03 — estado vigente das soluções — 29/11/2026

**Retomada:** revisar **http://localhost:3000/#solucoes**. Implementação local no checkout/branch oficiais. O pedido explícito FLX-HOME-03 autorizou esta etapa após os registros históricos da 02. Não avançar à 04 até aprovação visual/funcional.

- Seis propostas comerciais em `content/home-sections.ts`, todas proposed, ordem/texto do briefing. Nenhuma promoção de IA/mobile ou rota definitiva. CTAs usam formulário existente, sem pré-seleção que ele ainda não suporta.
- SkewCards completo fornecido pelo responsável durante o chat e adaptado em `SkewGlassCard`: planos a15°, expansão50%→71,875%, translação frontal−25px, conteúdo+40px, difusão30px, backdrop10px, duração500ms e dois blocos. Principal gatilho passou a ser **foco por scroll** por pedido posterior; blob executa um ciclo finito visível. Retângulos amplos e paleta oficial. Licença exata não veio no código nem na página pública: atribuição preservada, confirmação antes de publicar; não inferir MIT.
- `HorizontalScrollSection` genérico: useScroll/useTransform/Motion Values, distância real offsetWidth−viewport, sticky100svh+distância, origem reavaliada no resize/body. Sem wheel hijack ou setState por frame. `ScrollConnectionLine` usa exatamente o mesmo progresso para traço e ponto; trajeto alternado externo sob/sobre cards, cantos arredondados. Mobile/reduced/sem JS e alturas insuficientes usam native overflow. Layout compacto desktop em altura≤800.
- Reutilizados SectionHeader/Button/useMotionActivity/seletores/CONTACT_ROUTE. HorizontalScroller/reviews preservados. Novos apresentadores server ServicesSection/ServiceCard e superfície server/CSS SkewGlassCard; ilhas client limitadas ao mecanismo/linha. Contratos, exemplos, tokens, lista exata e evidências em **HOME-IMPLEMENTATION.md, seção FLX-HOME-03**.
- 98/98 testes no primeiro fechamento, lint/tsc/build passaram; resultados finais em evidence/home03/checks.json. Browser início/meio/fim/retorno, último inteiro, Tab nos seis CTAs, resize320–1920, reduced externo (restaurado) e CSP sem scripts com último CTA por Tab. Touch físico/SO reduced/Safari/Firefox/leitor de tela/long tasks/CWV não medidos. Inventário do build ~181KiB JS/~19KiB CSS/59,2KiB fonte; números exatos e método no JSON. Gate editorial confirmado no HTML de produção. Não equivale a waterfall fria nem aprovação técnica integral.
- **Coedição externa do Hero detectada/preservada:** HeroSection, MineralScene, HeroScrollScene, systema-assembly e estilos/testes associados não são autoria desta tarefa. Aviso de Framer sobre container estático é originado no novo useScroll(target) do Hero. Erro transitório de HMR em MineralScene não reproduziu em carga nova. Não corrigir fora do escopo automaticamente. Manifesto separa coedição de mudanças desta tarefa.
- API/SEO, empresas/roda/indicadores, Spotlight, cases, reviews, processo, FAQ, formulário/Footer, package/lock e ativos não foram editados por esta tarefa. Credenciais não foram lidas/copiadas. Servidor3000 original preservado; proxy QA encerrado. Sem branch/worktree/dependência/commit/push/merge/deploy. P0 de produção e revisão artística/editorial/licença seguem pendentes.

**Fechamento FLX-HOME-03:** suíte integrada final **107/107** (inclui 9 testes da coedição do Hero); lint/tsc/build webpack e diff-check passaram. JS gzip6 **182.11KiB**, CSS **19.05KiB**, fonte raw **59.18KiB**. Em 1280×720, modo sticky confirmado, último card inteiro, linha/ponto100%. Manifesto: 108 arquivos existentes preservados; modificações externas do Hero separadas. Capturas desktop/mobile finais revisadas. Aprovação artística/funcional pendente.

## FLX-HOME-04 — Showcase interativo vigente — 29/11/2026

**Retomada:** revisar **http://localhost:3000/#cases**. Solicitação explícita do responsável autorizou a seção 04 e os refinamentos subsequentes. Não avançar à 05 sem aprovação visual. Handoff completo: [handoffs/codex-project-showcase.md](handoffs/codex-project-showcase.md).

- Grade de cases substituída por MacBook SVG do código fornecido, tela HTML com texto à esquerda/demonstração à direita, abas data-driven UNE/Korus, pílulas e seleção por scroll nativo reversível. iPhone no mobile; natural em tablets/alturas insuficientes/reduced/sem JS. HomeSections continua server, alterada somente a composição de cases.
- Pedidos posteriores incorporados: moldura 5 px mais grossa; abertura desde fechado; controles vermelho/amarelo/verde e abas alinhadas à esquerda. Primeira perspectiva negativa corrigida para **+90°→0°** com perspectiva centrada na dobradiça; escala horizontal fecha a tampa na largura da base (611,92 unidades), sem projetá-la para a frente. Borda fechada coincide com base.
- Novas capturas fornecidas pelo responsável orientam as demonstrações: UNE escura/lima, mapa/agenda/cardápio; Korus especializado em lojas de celulares, catálogo/caixa/OS e identidade própria. Interfaces HTML/SVG ilustrativas, sem produção/APIs/iframes. Vínculo institucional e autoria continuam em validação; sem métricas/resultados comerciais inventados. Coleção proposed/reviewOnly/autorização pending só em desenvolvimento; publicação exige approved + consentimento com evidência + reviewOnly false. Alfa e seletores públicos existentes preservados.
- Reutilizados SectionHeader/useMotionActivity/Framer/logos e estágios editoriais. Novos dispositivos/navegador genéricos em components/ui; composição/mecanismo/apresentadores em components/projects; timeline pura em components/motion/project-showcase.ts; estilos isolados. Nenhum token definitivo foi alterado. Materiais/controles e cores das demos são exceções locais de dispositivo/produto, sem nova paleta FLUXO.
- **117/117 testes**, lint e TypeScript passaram. Build webpack passou; inventário final e logs em evidence/home04. Zero/um/dois/cinco/vinte cobertos na timeline/seletores, experiência real com dois projetos. Desktop, compacto, amplo, tablet, mobile/altura baixa, scroll inicial/meio/fim/reverso, seleção direta/Home/End, resize, CSP sem scripts e redução externa verificados. Console da seção sem erros no fechamento. Capturas e dados em evidence/home04; limitações e contratos no handoff individual.
- Manifesto SHA-256: só três arquivos existentes de implementação mudaram (HomeSections, content/projects.ts, content/types.ts); **126 arquivos iniciais preservados**. Header/Hero/Systema, empresas/roda/indicadores, soluções, CTA, reviews, processo, FAQ, formulário/Footer, SEO/Resend, package/lock, manual e ativos intactos. Lista exata de novos arquivos/documentação/evidências no manifesto. Sem credenciais lidas/copias nem envio de contato.
- CWV de campo, waterfall fria, long tasks, Safari/Firefox, touch/leitor de tela físicos e preferência real do SO não medidos. Aprovação artística/editorial e P0 de produção/SEO continuam pendentes. Sem branch/worktree/dependência/commit/push/merge/deploy; servidor original3000 preservado, proxy QA GET-only encerrado ao final.

**Verificação final 04:** JS 184.98 KiB / CSS 23.3 KiB gzip6, fonte 59.18 KiB. HTML de produção sem UNE/Korus demonstrativos. Manifesto e logs em evidence/home04. Todos os refinamentos do chat incorporados; aprovação visual permanece com o responsável.

## Fechamento da rodada de commits — 29/11/2026

O responsável autorizou dividir e commitar todo o trabalho local, sem push. Na branch `feat/fluxo-2.0-homepage`, os blocos foram registrados nesta ordem:

- `b44525a` — `feat: establish mineral visual foundation`
- `daf354f` — `feat: compose interactive homepage sections`
- `d3b143a` — `feat: add interactive project showcase`
- `fa86c16` — `feat: implement secure contact flow`
- `f4f9f1f` — `feat: integrate route metadata and SEO infrastructure`
- `ac220f6` — `docs: record homepage implementation and QA evidence`

Esta atualização do handoff será registrada em commit documental separado. `git diff --check` passou para os commits de implementação; no lote de evidências apontou whitespace já existente em `docs/evidence/home04/build.log`, preservado sem reescrita por ser log arquivado. Varredura de nomes de arquivos por padrões comuns de credenciais não encontrou ocorrências. Nenhum teste foi executado nesta rodada; os logs e relatórios históricos de QA foram incluídos junto das evidências. Nenhum push, merge, deploy ou alteração de branch/worktree foi realizado.

## 16. FLX-HOME-04B/04C — Project Showcase + Header Fixo Adaptativo (Gemini) — 29/11/2026

**Retomada:** revisar **http://localhost:3000/**. Handoff técnico detalhado em [handoffs/gemini-project-showcase-refinement.md](handoffs/gemini-project-showcase-refinement.md).

- **Header fixo e `BrandLogo` adaptativa**: `.mineral-header--overlay` agora permanece fixo durante toda a rolagem (compactando suavemente ao descer e respeitando folga superior nas seções sticky) e `.mineral-header--flow` permanece sticky nas rotas internas. `HeaderSurfaceObserver` detecta a luminância da seção ativa (`dark` em `#inicio`, `#solucoes`, `#conversa`, `#reviews`, `#faq`, `#contato`; `light` em `#parceiros`, `#cases`, `#processo`, `footer`) sem `setState` React, alternando entre vidro escuro + escrita `FLUXO` branca (`09-Logo-horizontal-fundos-escuros.png`) e vidro claro + escrita `FLUXO` escura (`02-Logo-horizontal-colorida.png`) com o símbolo *Systema* alinhado.
- **Consistência com “Como aceleramos o seu negócio” e fundo Obsidian no MacBook**: removido integralmente `"Sobre esta demonstração"` (e os textos auxiliares `"PROJETOS / 02"`, `"Role para explorar..."`, `"Demonstrações conceituais..."`). O interior do site no MacBook (`.project-browser__body`) passou a usar `var(--fluxo-obsidian)` (`#0B141B`) mantendo as guias/barra superior claras, e a coluna esquerda passou a reutilizar `SkewGlassCard` (`size="compact"`, `variant="mineral" | "mint"`) combinado ao `SpotlightCard` compacto.
- **Logo do Korus, `GlassPill` e estabilidade sem scrollbar**: incluído `viewBox="0 0 1500 1500"` em `public/companies/korus/logo.svg` (sem alterar paths/cores) com enquadramento óptico `.project-brand` nas abas e na apresentação; criado `components/ui/GlassPill.tsx` (`light`/`dark`); eliminada na origem a scrollbar interna piscante e removida toda a animação 3D de abertura do MacBook.
- **Atualização do fragmento 03 no CTA (`#conversa`)**: em `components/sections/conversation-cta-media.ts`, o slot `fold` passou a apontar diretamente para `/home/cta-converse-especialista/fragmento-03.jpeg` (`91,1 KiB < 150 KiB`, invalidando o cache anterior de `fragmento-03.webp` no Next/navegador) com `objectPosition: "58% 14%"` calibrado para o novo enquadramento; cache `.next/dev/cache/images` limpo e `tests/home/logo-fragments.test.ts` (`6/6`) validado.
- **Verificações**: `npm run lint` (`0` erros/warnings), `102/102` testes automatizados passando e validação real no navegador em `localhost:3000` (`1440×900`, `1280×720`, `768×1024`, `390×844` e `320×740`, `0` erros de console). Sem commits, pushes, merges, deploys, worktrees ou novas dependências.

## 17. FLX-HOME-05 — CTA 'Converse com um especialista' (Antigravity) — 29/11/2026

**Retomada:** revisar http://localhost:3000/#conversa (a seção continua sob o gate editorial de `finalCta` — status `proposed` — e só aparece em desenvolvimento/preview). Sem worktree, dependência, commit, push ou deploy.

- **Substitui** o CTA anterior (`ContactSectionShell`, arquivo preservado, sem consumidores). Textos obrigatórios em `content/home-sections.ts` (`homeSectionCopy.contact`; novo campo `cta`).
- **Novos:** `components/brand/logo-fragments.ts` (4 fragmentos derivados dos caminhos de `systema-assembly.ts`: wing = spine+ramp, fold, arm = upper-arm, crossbar; `pathBounds`), `components/brand/LogoOutline.tsx` (contorno fino central), `components/ui/LogoFragmentFrame.tsx` (foto mascarada por clipPath objectBoundingBox + filete), `components/sections/ConversationCtaMediaCluster.tsx`, `ConversationCtaSection.tsx`, `conversation-cta-media.ts` (mapa fragmento→foto/enquadramento), `styles/logo-fragment.css`, `styles/conversation-cta.css`, `tests/home/logo-fragments.test.ts`.
- **Reutilizados:** `SectionShell`/`SectionHeader`, `Button` (mineral/arrow), tokens `--fluxo-*`, `CONTACT_ROUTE`, geometria Systema. Tokens oficiais não alterados.
- **Modificados:** `components/home/HomeSections.tsx` (somente a seção #conversa), `content/home-sections.ts` (campo `cta`).
- **Imagens:** originais (fragmento-01.jpeg, -02.png, -03.heic, -04.jpeg; 1–16 MB; o 02 é PNG e o 03 HEIC, não renderizável em navegadores) preservados. Derivados WebP (1000×1200 máx., 33–89 KiB) `fragmento-0N.webp` na mesma pasta, gerados com sharp (HEIC via decodificador do Windows). Servidos por `next/image`. Alt vazio (decorativas) até haver legenda editorial.
- **Movimento:** 100% CSS, sem JS/island: revelação, deriva (parallax) e traçado do contorno via `animation-timeline: view()` sob `@supports` + `prefers-reduced-motion: no-preference`; hover (lift/zoom) em `(hover:hover)`.
- **Verificações:** 5 novos testes; 65/66 da suíte passam. A falha (`tests/contact/contact-api.test.mjs`) e o erro `tsc` TS2307 são pré-existentes: pacote `resend` ausente em `node_modules` (não instalado, por regra). ESLint em components/content/tests/app sem erros. Revisão em navegador real em 1440, 768 e 390: sem sobreposição com texto, sem overflow horizontal, 0 erros de console. Hover das fotos não confirmado no webview automatizado.
- **Pendências:** aprovação artística; promoção editorial do `finalCta` para publicar; remover/mover originais pesados de `public/`; alt das fotos; Safari/Firefox (sem `animation-timeline` os elementos ficam estáticos, por design); CWV/long tasks não medidos.


## 18. FLX-HOME-06 — Testimonials "QUEM CAMINHA COM A GENTE" (Antigravity) — 29/11/2026

**Retomada:** revisar `http://localhost:3000/#reviews` (visível em `preview` / `NODE_ENV=development`; protegido contra vazamento de mocks/placeholders em `published`). Sem nova worktree, branch, dependência, commit, push, merge ou deploy.

- **Substitui** na composição de `HomeSections.tsx` o bloco provisório de `#reviews` (`ReviewCarousel` preservado em `components/sections/ReviewCarousel.tsx`, sem consumidores ativos), mantendo todas as demais seções intactas e fundo escuro contínuo em `--fluxo-obsidian` (`#0B141B`).
- **Novos arquivos:**
  - `content/testimonials.ts` — contratos `TestimonialItem`, `TestimonialPhoto` (`1000 × 1500`), `testimonialSectionCopy`, seletor `getTestimonials(stage)` com gate editorial estrito (`isPublishedTestimonial`) e 3 depoimentos iniciais (Matheus Pereira da Silva + 2 placeholders claramente sinalizados no código para substituição futura).
  - `components/home/TestimonialSection.tsx` — Server Component reutilizando `SectionShell` (`tone="dark"`) e `SectionHeader`.
  - `components/home/TestimonialCard.tsx` — card reutilizável *Mineral Glass* com citação/autoria à esquerda, retrato `1000 × 1500` aplicado diretamente na base do card (sem sub-container) e máscara SVG negativa do símbolo *Systema* no canto superior direito.
  - `components/home/TestimonialCarousel.tsx` — ilha client com setas laterais `←`/`→`, paginação `01`/`02`/`03`, teclado (`ArrowLeft`/`ArrowRight`/`Home`/`End`), swipe mobile, `aria-live="polite"` e rotação automática a cada `15s` (`useMotionActivity`, pausando em hover/foco, fora da viewport, aba oculta ou `prefers-reduced-motion`).
  - `components/home/TestimonialWarpStage.tsx`, `components/home/testimonial-card-painter.ts` e `components/home/testimonial-carousel-state.ts` — palco WebGL2 + fallback Canvas 2D adaptado de `WarpCarousel` (Louis Studios), com lente grande-angular contínua (`lensH`/`lensS` monotônica sem costura vertical e com fade vertical suave), malhas B-spline na paleta oficial *Mineral Flow*, retrato `1000 × 1500` direto no container e recorte negativo ("mordida") sem linha interna gerado por flood-fill exterior (`buildSolidSymbolMask`) a partir de `public/brand/01-Simbolo-colorido.png`.
  - `styles/testimonials.css` e `tests/home/testimonials.test.ts`.
- **Modificados:** `components/home/HomeSections.tsx` (apenas `#reviews`), `docs/THIRD-PARTY-NOTICES.md` (atribuição `WarpCarousel` — Louis Studios; licença específica a confirmar antes de produção) e `docs/AGENT-HANDOFF.md`.
- **Reutilizados:** `SectionShell`/`SectionHeader`, `logoFragments` (`systema-assembly.ts`), `useMotionActivity`, `isVisible` e tokens `--fluxo-*`. Nenhum token global alterado; `public/home/testimonial/matheus-silva.png` (`1000 × 1500`) preservado integralmente.
- **Verificações:** `111/111` testes automatizados passando (`content`, `lib/seo` e `tests/home`, incluindo `tests/home/testimonials.test.ts`), `npm run lint` com `0` erros/warnings e validação visual real em `http://localhost:3000/#reviews` (`1440×900` e `390×844`, `0` erros de console, `0` overflow horizontal). Erro `tsc` pré-existente restrito a `lib/contact/email-service.ts` (`TS2307: Cannot find module 'resend'`).


## 19. FLX-HOME-07 — Refinamento da Seção de Metodologia "#processo" (Antigravity) — 30/11/2026

**Retomada:** revisar `http://localhost:3000/#processo` (visível em `preview` / `NODE_ENV=development`; mantido sob gate editorial `proposed` em `published`). Handoff técnico detalhado em [handoffs/antigravity-process-methodology-refinement.md](handoffs/antigravity-process-methodology-refinement.md). Sem nova worktree, branch, dependência, commit, push, merge ou deploy; coedições paralelas no Hero e em `#faq` integralmente preservadas.

- **Identidade escura contínua e refatoração in-place**: refatorada a seção existente `#processo` (*"UM CAMINHO COMPARTILHADO" / "Código é só uma parte do trabalho."*) para `tone="dark"` (`Obsidian` `#0B141B`), mantendo toda a sequência do CTA de 30 minutos (`#conversa`) até `#contato` na identidade escura *Mineral Glass* (com `Header` fixo permanecendo em `data-surface="dark"`).
- **Conteúdo orientado a dados (`content/`)**: adicionados `MethodologyIcon` e `MethodologyStep` em `content/types.ts` e atualizadas as 5 etapas `proposed` em `content/site.ts` (`01` `Search` — *Imersão e descoberta*, `02` `PenTool` — *Estratégia e design*, `03` `Code2` — *Desenvolvimento*, `04` `Rocket` — *Validação e implantação*, `05` `TrendingUp` — *Evolução contínua*), sem promessas de SLA, garantia ou prazos comerciais.
- **Reutilização obrigatória e linha luminosa compartilhada**:
  - `SpotlightCard` estendido com `active?: boolean` opcional (zero impacto em `MetricCard` e `ProjectDescription`) e reutilizado por `ProcessStepCard` (Server Component).
  - `ScrollConnectionLine` + `styles/scroll-connection.css` + `components/motion/scroll-connection.ts` compartilhados entre `#solucoes` e `#processo`, adicionando `processConnectionGeometry` e `resolveProcessProgress` para gerar um único `<path>` SVG contínuo que contorna externamente os cards inclinados sem cruzar textos, ícones ou faces.
  - `ProcessSection` (Server Component, mantendo ícones `lucide-react` fora do bundle client) + `ProcessTimeline` (Client Component com `<ol>` semântico, `ResizeObserver` coalescido em `rAF`, scroll nativo reversível via `MotionValue` e zero `setState` por frame, além de suporte a `prefers-reduced-motion` e fallback estático sem JS).
- **Verificações**: `119/119` testes automatizados passando, `npm run lint` com `0` erros/warnings, `git diff --check` limpo e validação em navegador real em `http://localhost:3000/#processo` (`1440×900`, `768×1024`, `390×844` e `320×800`, `0` erros de console, `0` overflow horizontal, avanço `0% → 100%` e retração reversível no scroll, além de teste dinâmico temporário com `3` e `6` etapas restaurado para as `5` oficiais).


## 20. FLX-HOME-08 — Correção da Animação Inicial do Hero e Refatoração Editorial do FAQ (Antigravity) — 30/11/2026

**Retomada:** revisar `http://localhost:3000/` (Hero no topo e durante o scroll) e `http://localhost:3000/#faq`. Handoff técnico completo em [handoffs/antigravity-hero-fix-and-faq-refactor.md](handoffs/antigravity-hero-fix-and-faq-refactor.md). Sem nova worktree, branch, dependência, commit, push, merge ou deploy; todas as seções anteriores e a entrega paralela de `#processo` (`FLX-HOME-07`) foram integralmente preservadas.

- **Hero sem flash da logo completa no topo (`HeroScrollScene.tsx`, `MineralScene.tsx`, `styles/systema-assembly.css`)**:
  - Identificado que o flash ocorria porque o SSR/pré-hidratação (`data-layout="false"`) renderizava os 5 paths unidos em `428×300` e o JSX pós-medição gravava `fragmentPose(..., 1, layout)` antes da execução pós-paint do `useEffect`.
  - Adicionadas transformações CSS pré-hidratação para `.systema-art[data-layout=false]` (desktop, tablet e mobile) sob `@media (scripting: enabled) and (prefers-reduced-motion: no-preference) and (min-height: 680px)` com `systema-ambient` ativo desde o primeiro paint, sincronização imediata via `useLayoutEffect` + `progress.jump(...)` (incluindo restauração de scroll em reload) e renderização JSX coerente com `progress.get()`, preservando integralmente o fallback estático sem JS / reduced motion.
- **Componentes reutilizáveis `BrandImageMask`, `Accordion` e `FaqSection`**:
  - `components/brand/logo-fragments.ts` estendido com `logoSymbolBounds` derivado das faces oficiais de `systema-assembly.ts`.
  - Criados `components/ui/BrandImageMask.tsx` (fotografia única recortada no símbolo completo *Systema*, IDs SVG únicos via `useId()`, contorno mineral discreto opcional e fallback neutro), `components/ui/Accordion.tsx` (`Accordion` + `AccordionItem` com `<button type="button">`, `aria-expanded`/`aria-controls`, navegação por teclado, ícones `Plus`/`Minus` da Lucide, abertura única com fechamento total e CSS Grid `0fr → 1fr` mantendo 100% das respostas no HTML SSR), `components/sections/FaqSection.tsx`, `components/sections/faq-media.ts` e `styles/faq-section.css`.
  - Reservado o caminho definitivo `public/images/faq/faq-portrait.webp` (`/images/faq/faq-portrait.webp`), com fallback automático temporário para `/home/cta-converse-especialista/fragmento-03.webp` (`33,8 KiB`, `0` erros 404).
- **Conteúdo do FAQ e preparação SEO/AEO/GEO (`content/faq.ts`, `content/home-sections.ts`)**:
  - Consolidadas as 9 perguntas e respostas na camada `content/faq.ts` sem duplicação e sem travessões, com seletor ordenado `getHomeFaq(stage)` mantendo itens `proposed` restritos à prévia (`getHomeFaq("published")` retorna `[]`) e prontos para `toQuestionAnswers` + `lib/seo/json-ld.ts` sem JSON-LD duplicado inline.
- **Verificações**: `119/119` testes automatizados passando, `npm.cmd run lint` com `0` erros/warnings, `git diff --check` limpo e validação em navegador real em `http://localhost:3000/` e `/#faq` (`1440×900`, `768×1024` em duas colunas e `390×844` empilhado proporcional, `0` erros de console, `0` overflow horizontal e `0px` de deslocamento da fotografia ao expandir/recolher perguntas).


## 21. FLX-HOME-09 — Seção de Contato "Contact With Globe" (`#contato`) (Antigravity) — 30/11/2026

**Retomada:** revisar `http://localhost:3000/#contato` e realizar o teste manual autorizado pelo responsável. Handoff técnico detalhado em [handoffs/gemini-contact-with-globe.md](handoffs/gemini-contact-with-globe.md). Sem nova worktree, branch, dependência npm, commit, push, merge, deploy ou envio real pelo Resend; todas as demais seções e coedições preservadas integralmente.

- **Composição editorial escura e fidelidade à referência**: refatorada exclusivamente a seção `#contato` em `ContactSection.tsx` (Server Component reutilizando `SectionShell` `tone="dark"`, `GlassPill` `variant="dark"`, `SpotlightCard` `variant="form"`, `ContactChannels` e `Button`), preservando a âncora `/#contato`, o fundo contínuo `Obsidian` (`#0B141B`), proporção ~45%/55% em desktop/tablet e empilhamento mobile orientado à conversão (`Headline → Canais → Formulário → Globo`).
- **Globo ortográfico reutilizável sem novas dependências (`GlobeWireframe.tsx` + `globe-projection.ts`)**:
  - Dados geográficos armazenados localmente em `public/data/geography/countries-110m.json` (*Natural Earth* em Domínio Público + `world-atlas@2` sob licença ISC registrada em `docs/THIRD-PARTY-NOTICES.md`), carregados sob demanda via `IntersectionObserver` (`rootMargin: "600px"`) com cache em módulo e fallback geográfico estático das Américas/Brasil para SSR, ausência de JS ou falha de carregamento.
  - Projeção ortográfica esférica 3D em `Float32Array` (`< 0,5 ms`/frame) atualizando `<path>` SVG persistentes via `ref` (zero `setState` por frame, zero recriação de nós SVG, rotação delta-time independente de refresh rate, perspectiva inicial `[56, 22]` destacando Américas e Brasil em Flow Mint + Silver Mist, `touch-action: pan-y`, sem botão de pausa conforme solicitação do responsável e suspensão automática via `useMotionActivity` fora da viewport, aba oculta ou `prefers-reduced-motion`).
- **Canais comerciais, soluções e integração `POST /api/contact`**:
  - Canal de WhatsApp `(19) 92003-6598` (`https://wa.me/5519920036598`) centralizado em `conversationWhatsApp` + `WhatsAppIcon`; e-mail comercial mantido em `conditional` (oculto até confirmação do endereço definitivo, sem expor `noreply`).
  - `ContactForm.tsx` e `submit-contact.ts` conectados ao contrato existente `POST /api/contact` (6 campos + honeypot `website`, opções de solução via `getContactSolutions(stage)` sem autopublicar itens `proposed` em produção, validação client/server sincronizada com `CONTACT_LIMITS`, bloqueio de duplo envio, preservação dos dados em erro e sucesso somente após `ACCEPTED` + `accepted_by_provider`).
- **Verificações**: `125/125` testes automatizados passando (`0` falhas), `npm.cmd run lint` com `0` erros/warnings, `git diff --check` limpo e validação visual/responsiva em `http://localhost:3000/#contato` (`1440×900`, `768×1024`, `390×844` e `320×800`, `0` erros de console, `0` overflow horizontal).

## 22. Ajustes de conexões e footer — 30/11/2026

- **Escopo:** incluídas descrições curtas das quatro empresas em `content/company-experiences.ts`, exibidas pelo painel já existente de `CompanyCloud`/`MineralOrbit`. Mantidos os gates editoriais existentes da seção.
- **Footer:** `SystemaDivider` redesenhado com curvas amplas e duas dobras translúcidas na paleta oficial; estilos responsivos em `styles/systema-divider.css`. Instagram confirmado pelo responsável como `@sejafluxo`, ativado em prévia e publicação por `content/home-sections.ts`. O botão “Converse com um especialista” permanece no WhatsApp e usa a seta existente como indicador; removido o glifo redundante do WhatsApp do botão em `components/layout/Footer.tsx`.
- **Arquivos alterados nesta tarefa:** `content/company-experiences.ts`, `content/home-sections.ts`, `components/layout/Footer.tsx`, `components/ui/SystemaDivider.tsx`, `styles/systema-divider.css`, `tests/home/mineral-glass-footer.test.ts`, `docs/AGENT-HANDOFF.md`. Nenhum componente novo, token global, dependência, commit ou deploy.
- **Verificações:** testes focados `9/9`, ESLint e `21st review` sem achados; revisão visual real no navegador local em desktop e 390 px. O painel da Korus mostrou o novo texto; as quatro descrições estavam no DOM, o link Instagram estava correto e a largura do documento em 390 px foi 380 px, sem overflow horizontal. `tsc --noEmit` falha na dependência `resend` ausente em `node_modules` (pendência preexistente). `next build` permaneceu em “Creating an optimized production build” sem novo resultado e foi interrompido; não há aceite de build nesta tarefa.

## 22. FLX-CASES — Descoberta estratégica inicial — 30/11/2026

Sem implementação nesta rodada, conforme a instrução final do briefing. Auditoria, conflitos de rota e posicionamento, ativos, riscos editoriais e perguntas pendentes estão em [handoffs/cases-discovery-2026-11-30.md](handoffs/cases-discovery-2026-11-30.md). Nenhum código, rota, dependência, branch, commit, push ou deploy foi alterado por esta rodada; alterações locais preexistentes foram preservadas.

## 23. FLX-CASES-01 — Implementação e refinamentos autorizados — 30/11/2026

Aprovação posterior autorizou implementação local em `/cases`, que substitui a pausa da seção 22. Hero com marcas flutuantes, BrowserFrame reaproveitado, Korus com screenshot sanitizado ampliado, grifos por scroll, indicadores reversíveis integrados e marcador de entrada no título. Removidos os textos de equipe/laboratório/legenda local conforme refinamentos do responsável. Gates comerciais preservados, preview só em development. **134/134 testes content/home/SEO**, lint e revisão 21st passaram; typecheck bloqueado por resend ausente e build por EPERM em `.next/types/app/api`. Inventário completo, evidências, contratos e limitações em [handoffs/cases-stage01.md](handoffs/cases-stage01.md). Sem deploy, commit, push, merge, dependências, branch ou worktree nova.

## 23. Remoção da barra decorativa no footer — 30/11/2026

- Pedido visual do responsável: remover a placa horizontal em perspectiva acima dos direitos autorais. `MineralGlassFloor.tsx` agora renderiza somente créditos e navegação legal; `styles/mineral-footer.css` teve os estilos exclusivos da placa removidos. Comentários de composição em `Footer.tsx` atualizados. Sem novos componentes, tokens ou dependências.
- Arquivos alterados nesta tarefa: `components/layout/MineralGlassFloor.tsx`, `styles/mineral-footer.css`, `components/layout/Footer.tsx`, `docs/AGENT-HANDOFF.md`. Trabalho preexistente nos mesmos arquivos foi preservado.
- Revisão visual real no navegador local em desktop e 390 px: placa ausente, créditos e contato visíveis, largura do documento 380 px em viewport 390 px. Revisão `21st` apontou apenas cores hardcoded preexistentes no CSS restante; nenhuma correção automática aplicada.

## 24. Instagram institucional — 30/11/2026

Campanha isolada em [marketing/instagram](../marketing/instagram/README.md). O README contém a lista dos cinco PNGs de publicação, a prévia, a legenda e as instruções para regenerar. Os novos arquivos de implementação são `src/pieces.jsx`, `src/print.css` e `scripts/export.cjs` nessa pasta. Este registro foi acrescentado à documentação compartilhada.

As peças consomem BrandLogo, MineralScene, SectionHeader, BrowserFrame, os tokens e a Inter local. Os novos componentes locais tratam dos formatos estáticos, do diagrama e da paginação. O único consumidor é o exportador. Foram validados dimensões, perfil ICC sRGB, fontes, leitura a 360 px e recortes circulares a 96 e 32 px. Duas exportações sucessivas com rasterização por software produziram hashes SHA-256 idênticos para as cinco peças e a prévia. A aprovação artística cabe ao responsável pela marca.
Atualização no fechamento: lint direcionado de Cases passou; lint global agora encontra 14 erros/1 aviso em marketing/instagram de outra frente. Arquivos de marketing preservados. Grifo de entrada confirmado no navegador em progresso intermediário de 17,56%.

## 25. Auditoria da landing page móvel — 01/12/2026

Auditoria sem alterações de implementação. No site publicado, desktop 1280×720 e mobile 390×844/320×568 contêm somente `#inicio` e `#contato`, além do rodapé. Causa confirmada: `HomeExperience` seleciona `preview` apenas em desenvolvimento; produção usa `published`, filtrando as seções/dados ainda `proposed`. Não foi confirmado corte exclusivo do mobile; em 390 px, rolagem até créditos/link final e ausência de overflow horizontal foram verificadas. Revisão 21st: 174 arquivos, zero erros, 11 avisos, 287 sugestões, sem autofix. Evidências, limitações e encaminhamento em [handoffs/mobile-audit-2026-12-01.md](handoffs/mobile-audit-2026-12-01.md). Somente esses dois documentos alterados; nenhum componente/token/dependência/deploy modificado. Próximo passo: aprovação editorial individual e autorizações de cases/depoimentos antes de promover conteúdo e publicar.

## 26. Aprovação editorial da homepage e rodapé — 01/12/2026

O responsável aprovou empresas/experiências, soluções, CTA de conversa, seção de depoimentos, metodologia, FAQ, footer e demais textos da home; excluiu explicitamente os cases. Foram promovidos para `approved` o bloco de soluções e seus seis itens, metodologia e cinco etapas, CTA de conversa, as nove perguntas da home, título da seção de empresas e título da seção de depoimentos. Cards de soluções não exibem mais os rótulos numerados (como `02 / OPERAÇÃO`). A seção de empresas mostra métricas já confirmadas; o círculo de empresas permanece fora de `published` porque cada empresa/logotipo ainda carece de vínculo, segmento e autorização documentada. A seção de depoimentos continua sem itens públicos porque os três existentes são placeholders. Cases continuam restritos a preview. Nenhum filtro de autorização de empresas, cases ou depoimentos foi enfraquecido.

O rodapé deixou de repetir o link `Contato` na linha legal; o copyright foi centralizado e ganhou `CNPJ 66.086.348/0001-51` em linha discreta, conforme número fornecido pelo responsável. O link de política de privacidade segue condicional à existência da rota. Testes direcionados: 50/50 passaram; ESLint dos arquivos alterados passou; `git diff --check` sem erros. Typecheck global segue bloqueado por dependência preexistente `resend` ausente (`lib/contact/email-service.ts`). Não houve build, deploy, commit, push ou instalação. Uma alteração simultânea alheia em `components/motion/systema-assembly.ts` foi observada e preservada. Arquivos desta etapa: `components/home/HomeSections.tsx`, `components/layout/MineralGlassFloor.tsx`, `components/sections/ServiceCard.tsx`, `components/sections/ServicesSection.tsx`, `content/home-sections.ts`, `content/site.ts`, `content/faq.ts`, `content/testimonials.ts`, `styles/mineral-footer.css`, `styles/mineral-orbit.css`, `styles/services-section.css`, testes correspondentes e este handoff. Nenhum token ou componente novo.

Revisão visual adicional no localhost em viewport 390×844: rodapé com copyright/CNPJ centralizados, sem link legal redundante e sem overflow horizontal positivo (documento 380 px). A prévia de desenvolvimento continua mostrando cases e marcas para revisão; os seletores de produção mantêm esses itens fora do HTML público. A imagem foi conferida no navegador, sem gravação de captura no repositório.

## 27. Cases — UNE e apresentação como empresas — 01/12/2026

UNE adicionada abaixo do Korus em /cases, reutilizando a mesma composição existente, renomeada de KorusCase para ProductCase e orientada por dados. Removidos os rótulos 01 / GESTÃO e PROJETO EM FOCO; página e metadados agora tratam Korus/UNE como empresas reais, conforme confirmação do responsável. Texto da UNE reduzido a quatro blocos. Screenshot original recortado para remover a identificação da conta; indicadores animados mantidos como cenário de referência. Gates de publicação intactos. Cases 5/5 testes; suíte content/home/SEO 141/142 (falha alheia nas opções publicadas do formulário); ESLint direcionado passou; typecheck global segue bloqueado por resend ausente. Capturas desktop/mobile e lista exata de arquivos em [handoffs/cases-une.md](handoffs/cases-une.md). Nenhum deploy, commit, push, merge, dependência, branch ou worktree nova; alterações locais de Genesis/Hero preservadas.

## 28. Cases — fechamento, divisória e depoimentos unificados — 01/12/2026

Removida a assinatura da UNE. Acrescentados TestimonialSection, ContactSection e Footer autoral existentes. SystemaDivider ganhou variante mineral, com planos abstratos e traços derivados da geometria Systema, para a transição dos cases brancos aos depoimentos escuros. Após correção explícita do responsável, TestimonialSection deixou de aceitar items por página: Home e Cases usam a mesma coleção de Matheus, Parceiro convidado e Cliente parceiro, via getTestimonials(stage). Sem duplicação de conteúdo ou nova versão do componente. Conferida a página completa em oito tamanhos de 320×568 a 1920×1080 e orientação 844×390; sem overflow. 14/14 testes direcionados e ESLint passaram. Capturas, lista exata de arquivos, pendências de publicação e interferência de compilação da edição simultânea de Genesis estão em [handoffs/cases-closing.md](handoffs/cases-closing.md). Essa edição alheia foi preservada; sem deploy, commit, push ou instalação. Gates editoriais permanecem ativos.
Fechamento da seção 28: a compilação da edição simultânea de Genesis se recuperou sem intervenção desta tarefa. Confirmados no navegador os cards Parceiro convidado e Cliente parceiro e o retorno ao Matheus; a coleção de três depoimentos é compartilhada por Home/Cases e não pode ser sobrescrita via props da seção.

## 29. Aprovação de Cases para produção — 01/12/2026

O responsável aprovou os cases Korus e UNE para publicação. Ambos foram promovidos no registro público, `/cases` agora usa o estágio `published`, a rota entrou na navegação principal e no sitemap, e os metadados permitem indexação. As imagens foram copiadas para `public/cases` e servidas como arquivos estáticos; o endpoint de preview restrito a development foi removido. Os textos seguem identificando os indicadores Korus/UNE como metas/cenário de referência, não como resultados medidos.

**Verificação:** testes focados 14/14 e ESLint direcionado sem erros/avisos (apenas aviso de dados antigos do Baseline). `git diff --check` passou. `next build` foi tentado e bloqueado por `resend` ausente em `node_modules` (`lib/contact/email-service.ts`), dependência já declarada no `package.json`; não foi instalada nesta rodada. A página já havia sido revisada responsivamente de 320 px a 1920 px na etapa 28; esta etapa não alterou o layout responsivo.

Os três depoimentos permanecem na coleção única compartilhada Home/Cases; o seletor `published` ainda os omite porque são placeholders/proposed, incluindo dois registros com autorização pendente. Não foram publicados textos fictícios como declarações reais. Nenhum deploy de hospedagem foi executado: não existe `.openai/hosting.json` nem workflow de CI no checkout; foi autorizado o push da branch atual. Coedição Genesis e seu registro de licença permanecem fora do commit de Cases.

## 30. FLX-HOME-00 — Systema Genesis (Particle Intro & Hero Transition) (Antigravity) — 01/12/2026

**Retomada:** revisar **`http://localhost:3000/`**. Handoff técnico completo em [handoffs/gemini-systema-genesis.md](handoffs/gemini-systema-genesis.md). Sem nova worktree, branch, dependência npm, commit, push, merge ou deploy; todas as coedições paralelas (publicação editorial da home e `/cases`) preservadas integralmente.

- **Narrativa contínua e tela de abertura com gate real de ativos**: implementada a sequência *Systema Genesis* (`Dispersão → Organização → Ideia → Transformação → Estrutura → Conexão`) adaptando o motor Canvas 2D `ParticleTitle` (**saki**, `21st.dev`, **MIT License** registrada em `docs/THIRD-PARTY-NOTICES.md`) à paleta *Mineral Flow* e tipografia `Inter` local. Conforme refinamentos em tempo real do responsável:
  1. `styles/systema-genesis.css` oculta `.mineral-home > .mineral-header` desde o byte `0` do CSS até `revealingHero`, impedindo que o `Header` apareça antes ou durante `"Tudo começa com uma ideia."`.
  2. Removido o botão visual `"Acessar o site"`, preservando moldura limpa e interrupção acessível por `Escape`, `.mineral-skip` e rolagem intencional.
  3. Eliminado qualquer patamar estático inicial (`textGather` contínuo desde `0 ms` com curvas `bowAt` amplas, tabelas de cor LUT pré-computadas sem alocações por frame e decodificação de imagens adiada para a fase `message`).
  4. A frase `"Tudo começa com uma ideia."` (centralizada em `content/site.ts` → `systemaGenesis`) permanece nítida por no mínimo `2400 ms` e atua como gate real de prontidão (`createSystemReadinessMonitor`), aguardando `window load`, `document.fonts.ready` e a decodificação de todas as imagens `<img>` da homepage antes de dissolver nos 5 planos separados *Systema*.
- **Fonte única da geometria e handoff Canvas → SVG sem salto**: `components/motion/systema-assembly.ts` centraliza `systemaMaterials` e `poseMatrix`, compartilhados entre `MineralScene.tsx` (SVG) e `systema-particle-targets.ts` (Canvas). As partículas convergem em microfacetas orientadas sobre as coordenadas exatas das 5 faces separadas (`progress = 0`) e transferem a cena via `alphaConservedCanvasAlpha` sem alterar o *Macroassembly* reversível por scroll nativo do Hero. Componente reutilizável `ParticleTitle` disponibilizado em `components/ui/particle-title.tsx`.
- **Verificações**: ESLint com `0` erros/warnings nos arquivos criados/modificados, `24/24` testes unitários de abertura e geometria passando (`tests/home/systema-genesis.test.ts`, `systema-assembly.test.ts`, `logo-fragments.test.ts`), `git diff --check` limpo e validação em navegador real em `http://localhost:3000/` (`1440×900`, `390×844` em 2 linhas e viewports `320–1920 px`, `0` erros de console, `0` avisos de hidratação, `17/17` requisições de imagem concluídas durante a abertura e salto imediato em `/cases` → `Início` e `/#contato`).

## 31. Divisores da home — 01/12/2026

Reutilizado `SystemaDivider` em quatro transições da home: Hero → Conexões (fold), Conexões → Como aceleramos (mineral), Como aceleramos → Soluções (fold) e Soluções → Conversa (fold). Os dois últimos acompanham a visibilidade dos cases, atualmente restritos à prévia. Removido o rótulo visual “EMPRESAS E EXPERIÊNCIAS”. Arquivos desta etapa: `components/home/HomeSections.tsx`, `content/home-sections.ts`, `styles/home-sections.css` e este handoff. Nenhum componente ou token novo. Alterações locais anteriores preservadas. `git diff --check` e ESLint direcionado passaram. Conferidas visualmente na prévia local as transições em viewport desktop de 1270 px; viewport móvel não disponível na sessão do navegador. Nenhuma captura foi salva no repositório.

## 32. Superfícies dos divisores e dropdown — 01/12/2026

`SystemaDivider` aceita `surfaceAbove` e `surfaceBelow` com `paper`, `mineral` e `obsidian`; a home usa as cores exatas das seções adjacentes. Bordas superiores entre seções da home removidas para continuidade escura. O `Dropdown` reutilizável deixou de usar a lista nativa do navegador: botão, listbox Mineral Glass, estados ativo/selecionado, teclado, clique externo, posicionamento acima/abaixo e campo oculto preservam o envio de `service`. O formulário foca o botão ao apresentar erro. Referências de testes a dois rótulos já removidos foram alinhadas. Arquivos desta etapa: `components/ui/SystemaDivider.tsx`, `components/home/HomeSections.tsx`, `styles/systema-divider.css`, `styles/home-sections.css`, `components/ui/Dropdown.tsx`, `components/contact/ContactForm.tsx`, `styles/dropdown.css`, `tests/home/contact-with-globe.test.ts`, `tests/home/testimonials.test.ts` e este handoff. ESLint direcionado e 21st review do dropdown sem apontamentos; `git diff --check` limpo. Typecheck global bloqueado apenas por `resend` ausente no checkout (`lib/contact/email-service.ts`). Busca remota no 21st.dev falhou por conexão. Sem captura visual nesta etapa.

## 33. Linha vertical das soluções — 01/12/2026

`HorizontalScrollSection`, usado por `ServicesSection`, agora calcula a linha com `processConnectionGeometry` em viewports até 899 px, reutilizando o traçado da seção de processo. O preenchimento acompanha a rolagem vertical; a linha estática permanece como fallback antes da hidratação. Cards seguem empilhados, com espaçamento suficiente para a curva e sem deslocamento frontal que invada o traçado. Setas acima/abaixo e foco acompanham o layout vertical. Arquivos desta etapa: `components/ui/HorizontalScrollSection.tsx`, `styles/horizontal-scroll-section.css` e este handoff. ESLint, 21st review e `git diff --check` passaram. Typecheck global bloqueado somente por `resend` ausente. Prévia visual não concluída: porta 3000 ocupada por outro processo no ambiente; nenhuma instalação, commit, push ou deploy.


## 34. Remoção de `/quote`, aprovação das empresas na Home e case Alfa Tabelas — 02/12/2026

- **Rota `/quote` removida**: excluído `app/quote/page.tsx` (retornando `404` em `/quote`), removida a entrada `${baseUrl}/quote` de `app/sitemap.ts` (convertido import para `import type { MetadataRoute }`) e regenerados os tipos de rota do Next (`npx.cmd next typegen`).
- **Exibição das empresas aprovada para produção na Home**: em `content/company-experiences.ts`, promovidas as quatro empresas (`alfa-tabelas`, `une`, `korus`, `zions-vision`) e seus respectivos logotipos (`reviewOnly: false`) para `approved` + `authorized` com evidência registrada, permitindo que `CompanyCloud` (`MineralOrbit`) apareça em `published` ao lado de `ImpactMetrics`, sem inventar rótulos de vínculo comercial ou segmento não fornecidos.
- **Case Alfa Tabelas criado na Home (MacBook) e em `/cases`**:
  - Promovido `alfa-tabelas` em `content/projects.ts` (`status: "approved"`, `reviewOnly: false`, `demo: "alfa-tabelas"`) com título, resumo e vitrine oficial fornecidos pelo responsável; removida também a observação interna `"conforme a referência visual fornecida"` das vitrines de UNE e Korus.
  - Adicionado `AlfaTabelasPreview` em `components/projects/ProjectPreviews.tsx` (sem barra de rodapé textual `Plataforma imobiliária com IA · interface ilustrativa`, conforme pedido do responsável) + estilos dedicados em `styles/project-showcase.css`, reaproveitado por `ProductCase.tsx` em `/cases` e integrado ao ecossistema de marcas flutuantes de `CasesHero.tsx` / `BrandMotion.tsx`.
  - Adicionado `alfaTabelasCase` como primeiro item de `caseStudies` em `content/cases-stage01.ts` (`[alfaTabelasCase, korusCase, uneCase]`) com narrativa enxuta em 4 blocos (`O contexto`, `O desafio`, `A solução`, `O resultado`, na mesma extensão editorial de Korus e UNE, após refinamento solicitado pelo responsável) e os 4 indicadores fornecidos (`80% Menos tempo operacional`, `5x Mais produtividade`, `120h Economia mensal`, `1.440h Economia anual`).
- **Remoção de rótulos de referência e revisão das métricas de cases**: retirados `METAS DE REFERÊNCIA` e `CENÁRIO DE REFERÊNCIA` (`benefitsLabel` omitido em todos os cases e renderização condicional em `ProductCase.tsx`) e reescritos os títulos e descrições dos indicadores de Korus e UNE para leitura direta e sem ambiguidade direcional (eliminando construções como `−50% Agilidade no atendimento` ou `−40% Controle de estoque`).
- **CTA para `/cases` na vitrine do MacBook**: estendido `ScrollProjectShowcase.tsx` com slot opcional `action` e composto em `ProjectShowcaseSection.tsx` o botão compartilhado `Button` (`tone="mineral" variant="glass" trailingArrow`, `href="/cases"`, texto `"Explorar mais cases"` centralizado em `content/home-sections.ts`).
- **Componentes reutilizados / modificados / novos**:
  - *Reutilizados sem alteração*: `Button`, `BrowserFrame`, `MetricCard`, `AnimatedCounter`, `GlassPill`, `ScrollHighlight`, `SkewGlassCard`, `SpotlightCard`, `CompanyCloud`, `MineralOrbit`, `HomeSections`, `SectionHeader`.
  - *Modificados*: `app/sitemap.ts`, `app/cases/page.tsx`, `components/cases/BrandMotion.tsx`, `components/cases/CasesHero.tsx`, `components/cases/ProductCase.tsx`, `components/projects/ProjectDescription.tsx`, `components/projects/ProjectPreviews.tsx`, `components/projects/ProjectShowcaseSection.tsx`, `components/projects/ScrollProjectShowcase.tsx`, `content/cases-stage01.ts`, `content/company-experiences.ts`, `content/home-sections.ts`, `content/projects.ts`, `styles/cases.css`, `styles/project-showcase.css`, além dos testes `content/__tests__/content.test.ts`, `content/__tests__/home-sections.test.ts`, `tests/home/cases.test.ts`, `tests/home/company-experiences.test.ts`, `tests/home/home.test.ts`, `tests/home/project-showcase.test.ts`.
  - *Novos componentes de arquivo*: nenhum (apenas a função de preview `AlfaTabelasPreview` registrada no módulo existente `ProjectPreviews.tsx`).
  - *Tokens globais*: nenhum token global criado ou alterado (`styles/design-tokens.css` intacto).
- **Verificações**: `86/86` testes automatizados das suítes de conteúdo, SEO, empresas, vitrine e cases passando (`0` falhas), `npx.cmd eslint app components content lib tests` com `0` erros/warnings, `git diff --check` limpo e revisão visual/responsiva real em `http://localhost:3000` (`1440×900` e `390×844` em `/#parceiros`, `/#cases`, `/cases` e `404` em `/quote`, com `0` erros de console e `0` overflow horizontal). Únicas pendências preexistentes mantidas fora do escopo: `TS2307` de `resend` ausente em `node_modules` e o asserto antigo em `tests/home/contact-with-globe.test.ts` após a promoção de `acceleration` na etapa 26. Sem commit, push, merge, deploy ou instalação de dependências.


## 35. SEO-002 → G1 → SEO-005 → SEO-009a — Codex — 02/12/2026

- **Autorização:** dois textos posteriores do fundador, limitando este lote sequencial e excluindo SEO-009b e demais IDs. Executor único Codex, sem aguardar outros agentes.
- **Git inicial:** branch `feat/fluxo-2.0-homepage`, HEAD `76705d5435dbc4ef1996adefff26c4bde6cc0552`, índice/working tree limpos. As alterações locais descritas no plano já estavam em commits posteriores; preservadas. Mesma branch/HEAD ao final, alterações não staged, sem nova worktree/branch/commit/push/merge/deploy.
- **SEO-002 concluída:** Resend 6.9.1 já estava instalado no Linux; manifests intocados. Corrigido teste editorial com base no §26, acrescentado negativo de publicação; override ESLint localizado para exportador CommonJS e exceção de imagem estática na impressão. Tipos gerados de quote obsoletos foram regenerados. Baseline 143/143, API mocks 17/17, typecheck/lint/build passaram.
- **G1 concluído:** [contratos](SEO-ARCHITECTURE-CONTRACTS.md), registro único existente reconciliado para três IDs/seis versões, locale/publicação, serviços estáveis, CTAs e fronteiras de módulos.
- **SEO-005 parcial:** `/servicos` rascunho 200/noindex, reaproveitando componentes e textos aprovados; seis grupos numa URL, sem copy inventada para sites/landing pages. Placeholders `/services` e `/about-us` removidos; `/quote` permanece 404. Mapa legado proposto e desativado, aguardando fundador/destinos completos. Home/Cases/dados/métricas/motion preservados; formulário retirado dos Cases por exigência de contato exclusivo na home, substituído por CTA com copy/SectionShell/Button existentes.
- **SEO-009a concluída no escopo de fundação:** next-intl 4.5.7 existente, PT raiz/EN prefixado reservado, `as-needed`, URL somente, sem cookie/detecção ou alternateLinks; lang por parâmetro e SSG. Conteúdo permanece em content, traduções tipadas sem fallback comercial. EN retorna 404 até SEO-009b e aprovação de publicação; seletor público ausente, sitemap mantém duas URLs PT. Metadata literal PT foi movida; nenhuma integração completa SEO realizada.
- **Reutilização:** HomeExperience/HomeSections/Genesis e cases/vitrine intactos; Header/MobileNavigation/Footer adaptados por locale; SectionHeader ganha `as=h1` com consumidor real; Services usa SectionShell/SectionHeader/ServiceCard/Button; 404 existente movido para NotFoundPage e reutilizado pelo global. Nenhum novo componente visual, ativo ou token. CSS somente estende os mesmos tokens do H2 ao H1 do cabeçalho de seção.
- **Verificação final:** typecheck PASS; ESLint 0 erros/avisos PASS (informativo Baseline antigo); conteúdo/SEO/home/cases/componentes/i18n 149/149 PASS; API 17/17 PASS com mocks; produção Turbopack PASS; HTTP 4/4 grupos PASS; Chrome real 320/390/768/1440, navegação/menu/Escape/foco/overflow e smoke Genesis PASS. Logs/capturas e inventário exato em [relatório do lote](handoffs/seo-foundation.md), `docs/evidence/seo-foundation/`. Zero envios reais.
- **Retomada:** usar `npm run start -- --hostname localhost --port 3000` após build para QA; `127.0.0.1` como hostname do servidor causou loop de origem interna. O servidor de QA desta sessão foi encerrado. O Proxy final usa o alvo gerado `/_not-found`; a tentativa com locale inexistente, apesar de HTTP correto, gerava NoFallbackError e foi corrigida. Logs finais em `final-server.txt`. Build no sandbox Turbopack travou; fora do sandbox passou. `globalNotFound` experimental necessário ao documento 404 sob raiz por locale: revisar compatibilidade em upgrades e host real antes de publicar.
- **Pendências:** Serviços copy/aprovação de composição (SEO-007), slugs EN e migração pelo fundador, tradução integral SEO-009b, integração metadata/sitemap/JSON-LD nos IDs próprios, contato completo SEO-008. Budgets/CWV/produção/Safari/Firefox/dispositivos reais NOT RUN. SEO-003/004 continuam P0. Não iniciar novos IDs sem autorização; ver plano atualizado e relatório para arquivos exatos/riscos.


## 36. Lote 02 — Conteúdo comercial, AEO, auditoria factual e tradução preliminar — Codex — 02/12/2026

- **Autorização e executor:** fundador aceitou tecnicamente SEO-002/G1/SEO-009a e autorizou SEO-007/012/003 (auditoria/preparação apenas) e SEO-009b preliminar. Codex executor único, sem aguardar agentes. Não executadas SEO-006/010/011/015, SEO-008 completa, redirects, analytics, publicação ou novos IDs.
- **Base preservada:** branch `feat/fluxo-2.0-homepage`, HEAD `76705d5`, 84 caminhos locais do Lote 01 herdados e índice vazio. Snapshot/hash de 523 arquivos e conteúdo anterior em `docs/evidence/seo-content/`. Nada descartado, staged ou commitado; sem instalação/worktree/branch/push/merge/deploy/envio real.
- **SEO-007 — parcial:** seis grupos com os mesmos IDs/slugs/mapeamento dos cards atuais, copy PT/EN proposta e composição em `/servicos` somente no development. Duas frentes com hierarquia equivalente; auditoria/segurança/Cloud/DevOps/consultoria agrupadas, sem serviços/rotas novos. Home recebe apenas proposta em dados; H1, CTA, descrição, cards, FAQ, Genesis e layout atuais permanecem iguais. Aprovação de texto e composição pendentes.
- **SEO-012 — parcial:** 24 FAQs com traduções propostas; distribuição candidata 4 home/11 serviços, dez exibidas no preview (titularidade pending). Root aprovado e revisão candidata separados; perguntas/respostas no HTML, Accordion existente e teclado. Home pública mantém nove itens originais. Sem FAQPage JSON-LD.
- **SEO-003 — parcial:** matriz de Alfa/Zions/Korus/UNE, demos, 12 KPIs de cases, três métricas agregadas e valores das capturas; papéis, natureza, autorizações externas, fonte/período/método pendentes. Nenhum dado, narrativa, métrica, imagem ou apresentação pública dos cases foi modificado. Alternativas factuais apenas no documento central.
- **SEO-009b — parcial:** propostas EN de institucional, serviços, FAQ, cases/vitrine, navegação, headings, CTAs, footer, 404 e interface. Valores/autorizações/stack não duplicados na tradução. EN continua 404, sem sitemap/hreflang/seletor. Contato traduzido somente como preparação; integração/contratos SEO-008 pendentes, assim como imagens EN e depoimentos reais/autorizados.
- **Proteção dos drafts:** provider client projeta somente navigation. ContactForm recebia defaults que importavam o catálogo completo no browser; passa a receber cópia/opções/WhatsApp já filtrados por ContactSection. Único consumidor, mesmas mensagens/campos/validação/valores/envio; backend intocado. Teste de chunks confirma ausência de novos resumos PT/EN e sentinelas não aprovados. Não constitui implementação completa da SEO-008.
- **Reutilização:** Header/Footer, SectionShell/SectionHeader (extensão H3), SpotlightCard, Button, FaqSection/Accordion, catálogo e seletores, next-intl, ContactSection/ContactForm. Sem novo componente visual. CSS novo restrito à proposta de Serviços, com tokens existentes; nenhum token/ativo/motion global alterado. Documento da página compartilhado entre estágios; nenhuma árvore JSX duplicada por idioma.
- **Validação local:** 157/157 conteúdo/SEO/i18n/home/cases/componentes, 17/17 API mocks, typecheck/lint, build Turbopack e 1/1 teste de chunks; HTTP 7 grupos produção/3 preview; Chrome produção (home/cases/serviços 390/1440), preview Serviços 320/390/768/1440, FAQ teclado, menu e CTAs para Cases/contato. Evidências e resultados finais no relatório. CWV/budgets, Safari/Firefox/dispositivos reais, revisão nativa EN, produção e comprovação externa não homologados.
- **Única interface de revisão:** [FLUXO-CONTENT-APPROVAL.md](FLUXO-CONTENT-APPROVAL.md). Aguardar decisão por ID/idioma/fato; não registrar aprovações em handoffs diferentes. [Relatório, comandos, inventário e limites](handoffs/seo-content.md). Próxima dependência é revisão/evidência do fundador; publicar/integrar ou iniciar outros IDs exige nova autorização. Servidores de QA encerrados ao final do lote.


## 37. Lote 03 — Integração completa local — Codex — 04/12/2026

- Fundador aprovou textos PT/EN e composição de Serviços, seis cards, FAQ 4/14, resposta de IP, slugs/migrações e GA4/GSC; confiabilidade das métricas confirmada, preservação obrigatória. Aprovação registrada por ID/campo no documento central, sem promover pendências contratuais/depoimentos/autorizações externas.
- Seis rotas 200 locais, contato somente nas homes; Header/Footer/seletor/404, traduções, metadata/OG/canonical, hreflang/sitemap e JSON-LD integrados. Migrações 308 `/services`→`/servicos` e `/quote`→`/#contato`; `/about-us` 404. Previews noindex por HTML/header, sitemap vazio e robots que permite ler a diretiva.
- Catálogo, IDs e facts canônicos preservados. Home deriva seis cards; Hero/apoio/footer aprovados aplicados. Quatro FAQs na home e quatorze em Serviços. Nove opções de contato com valores legados; inglês não recorre a PT. Capturas reais de cases PT permanecem intactas, com descrição EN.
- Métricas, narrativas PT, imagens, permissões e dados públicos de cases/empresas iguais ao snapshot. Nenhuma classificação externa nova. Master, tokens, fontes, ativos, dependências e configurações do Resend preservados.
- Componentes reutilizados. Novos: LanguageSwitcher e Analytics; ProjectLogo extraído do módulo existente para manter conteúdo server fora da ilha client. Button tem `reloadDocument` com consumidores nos CTAs de pré-seleção; foco por ponteiro não desloca cards durante o clique. Genesis recebe o caminho da home por locale, sem alterar tempos/engine/geometrias.
- Mensuração: dez eventos com IDs/URLs controlados e deduplicação; lead somente após aceitação do provedor. Carregamento condicionado a ambiente/ID/privacidade/configuração/consentimento; **coleta real desativada**, Measurement ID ausente. GSC não acessado; TXT público de verificação observado, sem declarar propriedade validada. HTTP externo www/apex não conectou neste ambiente.
- Validação final: typecheck/lint/build PASS; 164 testes unitários, 17 API mocks, 8 grupos HTTP, 1 chunks, 5 checks preview e 24 cenários Chrome PASS. Menu/teclado/FAQ/idiomas/pré-seleção, contato PT/EN com interceptação, Genesis EN/reduced-motion e fallback sem JS PASS. Zero e-mails e requisições externas de analytics. Safari/Firefox/dispositivos, budgets/CWV, Google e validadores externos não homologados.
- Relatório vigente com as **17 issues**, metadata por versão, grafos, comandos, capturas, bloqueadores, riscos e inventário exato: [seo-integration](handoffs/seo-integration.md), evidências em `docs/evidence/seo-integration/`. SEO-003/004/013/016 e pendências externas mantidas conforme tabela; SEO-017 adiada. Não iniciar novas tarefas ou executar deploy/coleta/Git automaticamente. Servidores locais encerrados.


## Lote 04 — encerramento em 05/12/2026

Responsável único Codex. Relatório atual e ponto de retomada: [seo-release-readiness](handoffs/seo-release-readiness.md). Preferências PT/EN e proposta local de aviso implementadas; revogação/transporte com mocks; headers/logs/imagens externas endurecidos; performance medida em produção antes/depois (72 cargas); a11y Chrome e correções de contraste; inventários de licenças, preservação, segredos e estratégia de release. 169 unitários e 19 API com mocks, build/lint/types/HTTP/preview/browser preservados. Matriz exata, arquivos e pendências no relatório/evidências.

Produção permanece BLOCKED: dependências vulneráveis (24 entradas audit, 2 críticas), licenças/direitos/aviso/operação pendentes, JS/CSS Home/Cases e requisitos de motion sem aceite. Não houve troca de métricas/narrativas/imagens, instalação, Git controlado, deploy, Google real ou e-mail real. Nenhum servidor de QA fica ativo ao final; ver `docs/evidence/seo-release-readiness/servers-stopped.json`. Retomar apenas conforme próxima autorização; não ativar flags GA nem publicar aviso pendente.

## Refinamento UI/UX — 07/12/2026

Implementado o briefing específico do fundador, sem reabrir SEO/AEO/GEO. [Relatório e inventário exato](handoffs/ui-refinement.md); [evidências](evidence/ui-refinement/). FAQ pública com “página inicial”/“home page”; aviso PT/EN após conclusão real e remoção do overlay Genesis, ou inicialização das internas; mesmo painel/controles existentes. Cookie de preferência de 180 dias (`fluxo_privacy`, versão 2, Max-Age 15552000, Path=/, SameSite=Lax, Secure em HTTPS), sem renovação por visita ou migração automática do LocalStorage. Aceitação, recusa e revogação preservam gates e limpeza seletiva de analytics; GA4 não ativado. Proposta jurídica mantida como proposta de revisão, sem preencher dados pendentes.

Faixa branca de Serviços reproduzida: margem superior do Header colapsava para fora do contêiner e expunha o body legado (16/28 px). `display:flow-root` na origem contém a margem, sem máscara. Serviços PT/EN reorganizados em Hero de dois eixos, bento/diagramas, detalhes nativos com todo o conteúdo no HTML, contratação e CTA. IDs, âncoras, seis CTAs, 14 FAQs, metadados e JSON-LD preservados (exceto a linguagem autorizada na FAQ). Homepage, Cases e SystemaGenesis não foram editados nesta tarefa.

Reutilizados componentes de layout/UI/FAQ/privacidade; novo `ServiceIllustration` server tem responsabilidade de diagramas abstratos, compartilhado por Hero/ofertas. Dois tokens tipográficos de Serviços adicionados à fonte compartilhada; paleta/fontes/superfícies/motion existentes preservados. Typecheck/lint/diff-check PASS, 27 testes PASS, 37 cenários Chrome PASS (seis URLs × quatro larguras e consentimento/Genesis/HTML sem JS), zero overflow/erros de página/requisições analytics. Capturas antes/depois e aviso desktop/mobile disponíveis. Aprovação artística pelo fundador; sem nova auditoria, build/produção/CWV ou navegadores/dispositivos adicionais. Sem dependências/Git controlado/deploy. Servidor preexistente em localhost:3000 reutilizado e preservado; revisar com `npm run dev` quando não houver servidor ativo.

## Complementação da política de privacidade — 07/12/2026

Dados institucionais oficiais e texto do fundador integrados integralmente em `content/privacy.ts`, com doze seções PT/EN e política disponível na notificação, footer e formulário pelos componentes existentes. Removidos placeholders e rótulos de proposta da interface; inventário complementar, contratos/transferências, hipóteses legais e execução operacional da retenção permanecem documentados internamente em [privacy-completion](handoffs/privacy-completion.md), sem presumir homologação ou liberar gates de analytics.

Contatos: prazo geral 180 dias, proposta de início no recebimento e exceções para negociações/contratos/obrigações/direitos; texto explícito de que não há exclusão automática implementada no Resend/Gmail. Cookie: 180 dias independentes, mesmos atributos, versão elevada a 3 por mudança relevante da política, exigindo nova escolha para preferências anteriores. GA4 continua desativado e sua configuração/flags não foram alteradas. Genesis, métricas, rotas, metadados e arquitetura comercial preservados.

Painel existente centralizado, leitura abre na política, parágrafos/títulos, rolagem interna, fechamento sempre acessível e retorno de foco aos três acessos. Sem componente ou token novo. Typecheck/lint e oito testes pertinentes PASS; cenários/capturas responsivas em [evidências](evidence/privacy-completion/). Relatório contém inventário exato de arquivos, resultados e pendências; resultado final de navegador em `browser.json`. Sem instalação, novas auditorias, commit, push ou deploy. Servidor local anterior preservado.

## Aprovação e versionamento — 07/12/2026

O fundador aprovou as mudanças e autorizou explicitamente divisão em vários commits e push. O conjunto acumulado aprovado (fundação PT/EN/SEO encerrada, contato, privacidade, refinamento de Serviços e verificações) foi selecionado por arquivo, sem `git add .`, sem alterar funcionalidades nesta etapa. Sete commits de código/ferramentas criados: `c29edc3` conteúdo PT/EN; `d963488` rotas/navegação/integração; `e4f4f93` contato/analytics; `c5b03e5` política/consentimento; `f143150` Serviços; `8e09d53` verificações; `7050538` compatibilidade ESLint do exportador estático de Instagram. Um oitavo commit consolida a documentação e as evidências já revisadas, incluindo este registro da autorização.

Conferidos antes do versionamento: typecheck, lint, `git diff --check` e 30 testes diretos de conteúdo/editorial/consentimento/política, todos PASS. Nenhuma auditoria, instalação ou alteração de aplicação adicional. O remoto `origin/feat/fluxo-2.0-homepage` estava em `76705d5`, igual à base local; envio autorizado para essa mesma branch, por push normal. Master e produção não foram alvo de comandos de Git ou deploy. O perfil bruto `docs/evidence/seo-release-readiness/genesis-mobile.cpuprofile` permanece local, fora dos commits, conforme a seleção consciente prevista no handoff de encerramento. Sem descarte de arquivos. Consultar `git log`/remoto para o hash final da documentação e a confirmação do envio; o resumo final do chat registra o resultado.

Nota da seleção final: o check de whitespace do código versionado passou. Ao incluir documentos antes não rastreados, o check amplo apontou quebras Markdown com dois espaços, CRLF em textos de avisos e linhas finais em relatórios históricos. Esses artefatos foram preservados como evidência, sem normalizar ou reescrever seus conteúdos. Typecheck, lint e os 30 testes continuam aprovados; esse apontamento documental não é apresentado como um check amplo limpo.

## Divisórias de Serviços — 07/12/2026

Removidos os rótulos numerados acima de Engenharia de software e Presença digital em `/servicos` e `/en/services`. O `SystemaDivider` existente separa Engenharia de software de Presença digital e Presença digital de Consultoria. A nova opção de superfície reutiliza `--flow-surface`, que já define o fundo de Presença digital. As dobras e o brilho respondem à entrada de cada divisória na tela e revertem ao subir a página. A versão móvel usa a mesma animação e `prefers-reduced-motion` mantém a arte estática.

Arquivos alterados `app/[locale]/servicos/page.tsx`, `components/ui/SystemaDivider.tsx`, `styles/systema-divider.css` e este handoff. A mudança de animação também alcança os usos existentes na home, em Cases e no rodapé. Foram verificados ESLint direcionado, TypeScript após `next typegen`, `21st review` e `git diff --check`. No Chromium, foram conferidos os fundos adjacentes, a progressão e a reversão das duas animações, o modo estático, a versão em inglês e os usos da home e de Cases. Capturas locais das duas transições em 1440 × 920 e 390 × 844 revisadas visualmente. Versionamento local autorizado pelo usuário em dois commits, para o componente compartilhado e para sua composição em Serviços, incluindo este registro.

## Página de contato — 07/12/2026

Criada `/contato` e sua equivalente `/en/contact`, contendo somente `ContactSection` dentro do main e o `Footer` institucional logo depois. Sem Header nessa composição, conforme solicitado. O componente de contato ganha a opção `headingAs`, com H1 na página própria e H2 preservado na home; formulário, canais, globo, privacidade, estilos responsivos e tokens existentes reutilizados. Nenhum novo componente visual ou token.

`getContactHref` aponta para a nova rota e preserva a query validada de serviço; consumidores afetados incluem o botão de contato do Header, MobileNavigation, navegação do Footer e CTAs existentes. A navegação principal mantém contato no botão dedicado, evitando duplicação. Registro central inclui as duas versões, com metadata, canonical, hreflang, sitemap e ContactPage JSON-LD derivados da infraestrutura existente. Tipo de página do analytics passa a reutilizar PageId para aceitar a nova rota.

Arquivos desta tarefa: `app/[locale]/contato/page.tsx` (novo), `components/sections/ContactSection.tsx`, `content/page-editorial.ts`, `lib/navigation.ts`, `lib/seo/routes.ts`, `lib/analytics/events.ts`, `lib/seo/__tests__/routes.test.ts`, `tests/i18n/routing.test.ts`, `tests/integration/analytics.test.ts`, `tests/home/mineral-glass-footer.test.ts`, este handoff e quatro capturas em `docs/evidence/contact-page/{pt,en}-{1440,390}.png`.

Validação: next typegen, TypeScript sem emissão, ESLint direcionado, 75 testes existentes de rotas/metadata/JSON-LD/i18n/analytics/contato/footer e 21st review (0 apontamentos) passaram. Busca 21st indisponível por conexão; reutilizado o componente instalado do projeto. Chromium real no servidor local existente da porta 3000: HTTP 200 nas duas rotas em 320/390/1440, um H1/formulário/seção, nenhum Header, Footer imediatamente após main, sem overflow e sem pageerror. Confirmados link do Header até /contato, links do Footer e pré-seleção por `?service=institutional-sites`; nenhum formulário enviado. Capturas desktop/mobile revisadas. Ajuste apenas no teste temporário de QA: o valor real da opção é `institutional-sites`. Build de produção não executado; alterações locais anteriores preservadas, sem instalação/commit/push/deploy.

### Header na página de contato — complemento de 07/12/2026

A pedido do usuário, `/contato` e `/en/contact` agora reutilizam também o Header institucional antes do conteúdo, com activePath e locale corretos, navegação móvel e seletor de idioma existentes. Incluído o link acessível de pular para o conteúdo com foco no main. ContactSection e Footer permanecem reutilizados sem mudança de tokens ou novos componentes. Este complemento substitui a restrição anterior de ausência de Header.

Arquivos desta etapa: `app/[locale]/contato/page.tsx`, `tests/i18n/routing.test.ts`, este handoff e as quatro capturas já existentes em `docs/evidence/contact-page/`. ESLint direcionado, cinco testes de routing, 21st review sem apontamentos e diff --check passaram. Chromium verificou Header visível nas duas rotas em 320/390/1440, ausência de overflow e pageerror, formulário único, Footer após main, link de contato do Header e pré-seleção de serviço. Capturas desktop/mobile atualizadas e revisadas. Sem commit/push/deploy; demais alterações locais preservadas.

### Correção da faixa clara acima do Header — 07/12/2026

Causa confirmada no Chromium: a margem superior de 28 px do Header colapsava com o contêiner `.mineral-home`, cujo topo ficava em y=28, expondo o fundo legado claro do body. Adicionado `display: flow-root` ao contêiner em `styles/mineral.css`, contendo a margem. Após a correção, o contêiner começa em y=0 e o Header conserva seu afastamento original de 28 px em desktop/16 px em mobile e seu comportamento sticky. Nenhum token, componente ou espaçamento alterado.

Consumidores afetados: páginas que utilizam `.mineral-home`, incluindo contato PT/EN, Serviços e home. Arquivos desta etapa: `styles/mineral.css`, este handoff e capturas `docs/evidence/contact-page/header-gap-fixed-{1440,390}.png`. Duas verificações existentes de superfície do Header passaram; 21st review manteve apenas os mesmos dois informes prévios sobre cores de botões, fora do escopo. diff --check sem erros. Revisão no Chromium em 320/390/1440, contato PT/EN, Serviços e home: contêiner no topo, sem overflow; sticky do contato preservado e sem pageerror. Capturas desktop/mobile revisadas. A tentativa inicial de medir Cases encontrou outro contêiner (`cases-page`); essa página não é afetada pela regra alterada. Sem novas dependências, commit ou deploy; trabalho local de outras tarefas preservado.

### Versionamento da página de contato — 07/12/2026

Usuário solicitou divisão em vários commits. Criados `155d74b` (página PT/EN com Header, ContactSection, Footer, navegação, SEO, analytics e testes) e `2db5a50` (correção do colapso da margem superior). Terceiro commit reúne somente os registros desta tarefa e seis capturas de contato, com seleção parcial deste handoff para preservar fora do índice os registros locais de campanhas e recuperação do Turbopack. Reexecutados ESLint direcionado e 77 testes de rotas/SEO/i18n/analytics/contato/footer/superfície, todos aprovados. Outras mudanças locais, incluindo depoimentos, campanhas e package-lock, permanecem sem commit por pertencerem a outras tarefas. Sem push ou deploy nesta etapa.

## Reativação dos depoimentos aprovados — 07/12/2026

Autorização expressa do fundador neste chat para os dois registros existentes; esclarecimento posterior confirma que `amigo-parceiro-placeholder` é o depoimento autorizado do ramo imobiliário e deve continuar anônimo. Ambos agora estão `approved`, `isPlaceholder: false`, com evidência da autorização em `content/testimonials.ts`. A identidade pública permanece “Parceiro convidado” / “Guest partner”, sem nome ou empresa identificável. Matheus aparece como “Fundador da FLUXO” / “Founder of FLUXO”. Citações PT, retrato existente de Matheus, enquadramento, fragmentos e tons preservados; o parceiro segue sem foto, como no registro original. O terceiro registro continua proposed/placeholder/pending e não é publicado.

A homepage voltou a renderizar a seção em `/` e `/en` pelo gate e import condicional existentes, sem reconstrução do componente. Traduções fiéis dos dois textos acrescentadas à fonte EN; título/introdução/controles EN existentes conectados à seção, incluindo descrição acessível e anúncio de navegação. O consumidor existente em Cases recebeu somente `locale={locale}` e herda a mesma coleção compartilhada, como antes. Nenhum componente, CSS, token ou ativo de retrato criado/modificado; carrossel, WebGL, motion, visibilidade, redução de movimento, timers e mecanismos de performance mantidos.

Arquivos de fonte alterados nesta tarefa: `content/testimonials.ts`, `content/localized.ts`, `content/messages/en.json`, `components/home/HomeSections.tsx`, `components/home/TestimonialSection.tsx`, `components/home/TestimonialCarousel.tsx`, `app/[locale]/cases/page.tsx` e `tests/home/testimonials.test.ts`. Documentação: este handoff. Evidências novas: `docs/evidence/testimonials-reactivation/browser.json` e oito capturas `{pt,en}-{1440,390}-{founder,partner}.png` no mesmo diretório.

Verificação diretamente relacionada: 5/5 testes de depoimentos PASS; ESLint nos sete arquivos TS/TSX alterados PASS (somente informe preexistente do Baseline); diff --check restrito PASS. Chrome real na homepage PT/EN, larguras 1440 e 390, com reduced motion: HTTP 200, exatamente dois registros, próximo/anterior funcionando, atribuição correta, anonimato, retrato carregado, zero pageerror e sem overflow. Capturas completas da seção salvas e revisão visual desktop/mobile realizada. A lógica normal de animação não foi alterada; budgets/CWV e auditorias globais não foram reabertos.

Servidor preexistente em localhost:3000 reutilizado e preservado. Tentativa inicial isolada em 3107 terminou ao encontrar o lock do servidor existente; nenhum cache removido ou processo alheio encerrado. Ajuste inicial de execução dos testes no Windows corrigido com loader TS temporário, sem instalação/dependência. Alterações locais anteriores e coedições em contato, navegação, estilos globais e documentação preservadas. Sem commit, push, deploy, branch ou worktree nova; SEO/AEO/GEO e demais seções fora do escopo.

### Versionamento dos depoimentos — 07/12/2026

Usuário autorizou explicitamente dividir esta tarefa em vários commits, substituindo a restrição anterior somente quanto ao commit. Criados `be6c88c` (aprovação editorial e traduções PT/EN) e `57c9a88` (integração localizada da seção e controles). Terceiro commit reúne testes focados, este registro e nove arquivos de evidência da seção. Seleção parcial deste handoff mantém fora do índice os registros locais de campanhas e recuperação do Turbopack; exportador, campanhas e package-lock também permanecem preservados e sem commit. Mantidos os resultados da verificação diretamente relacionada já registrada acima, sem mudanças funcionais adicionais nesta etapa. Sem push ou deploy.

## Assets de branding para metadata — 07/12/2026

Escopo autorizado: substituir a OG legada e integrar favicon, Apple e imagens sociais atuais, sem reabrir SEO/AEO/GEO ou alterar páginas/conteúdo. Auditoria de `app/`, builders `lib/seo/`, metadata por rota/locale, proxy, robots, sitemap, public e convenções de manifest: `public/og.png` ainda era o infinito antigo, mas `/og` e `app/favicon.ico` já eram Systema. Não havia manifest, Apple icon, Twitter PNG dedicado ou outras imagens sociais por convenção. JSON-LD já aponta para a assinatura oficial 02 e foi preservado. Logos legadas sem consumidores de metadata e evidências históricas não foram reutilizadas nem excluídas.

Criados `public/favicon.ico` (16/32/48/96/256), `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png` (180) e `public/twitter-card.png` (1200×630); substituído `public/og.png` (1200×630). Ícones usam símbolo oficial 01 em Obsidian; em 16 px, versão monocromática 05 para contraste. Cards usam assinatura gráfica 09 íntegra, Inter local, tokens Mineral Flow e composição Mineral Glass com a assinatura verbal já aprovada. PNGs opacas sRGB. Não há logotipia redigitada, imagem gerada por IA, recoloração ou dependência instalada. O kit continua rasterizado: ampliação moderada no ícone 512, pendência do vetor mestre permanece documentada.

Código modificado: `lib/seo/config.ts` (OG `/og.png`, Twitter `/twitter-card.png`), `lib/seo/metadata.ts` (ícones explícitos no layout PT/EN e Twitter próprio, preservando overrides por página), `app/og/route.tsx` (alias `/og` serve os bytes atuais). Removido `app/favicon.ico` para evitar disputa de rota com o novo arquivo público. Novo exportador `scripts/generate-branding-assets.cjs`, usando Sharp existente e Playwright do runtime; comando Windows em `docs/BRAND-ASSETS.md`. Nenhum componente visual ou token novo/modificado. Consumidores: metadata das oito páginas públicas PT/EN e clientes das imagens sociais/favicons. Sem manifest novo, pois não existia PWA.

Testes ajustados: `lib/seo/__tests__/metadata.test.ts`, `lib/seo/__tests__/json-ld.test.ts`, `tests/i18n/http.test.mjs`. O teste HTTP tinha expectativa antiga de formulário somente na home; corrigida para também reconhecer a página de contato já aprovada, sem alterar o site. Documentação: `docs/BRAND-ASSETS.md` e este handoff. Evidências novas: `docs/evidence/branding-assets/{checks.json,dev-check.json,http-tests.txt,server.txt,favicon-frames.png,preview-1200.png,preview-390.png}`.

Verificações concluídas: `next typegen` + `tsc --noEmit` PASS; 26 testes de metadata/JSON-LD PASS; lint global sem erros, quatro avisos preexistentes em `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`; lint dos sete arquivos de código desta tarefa sem avisos/erros; `npm run build` Turbopack PASS fora do sandbox. Primeira tentativa restrita ficou parada na compilação e foi encerrada; a repetição fora do sandbox compilou em 4,1 s e concluiu geração/otimização. Aviso Baseline antigo e aviso Node de tipo de módulo não tratado neste escopo. Diff-check direcionado PASS.

Produção local temporária em localhost:3108: dois grupos HTTP PASS; seis assets com 200/MIME/dimensões/sRGB/opacidade e hashes iguais aos arquivos em public, cinco frames ICO decodificados, `/og` idêntico à nova PNG, OG/Twitter/ícones corretos nas oito páginas no Chrome, prévias 1200/390 sem overflow revisadas visualmente. Nenhum formulário enviado. Servidor de QA encerrado; servidor preexistente localhost:3000 preservado e conferido, com home/metadata e seis arquivos atuais respondendo 200. Nenhum cache ou lock preexistente removido. Pronto para revisão via `npm run dev` (ou servidor já ativo). Aprovação artística permanece com o fundador; propagação de caches de buscadores/redes não foi testada, pois não houve deploy.

Preservadas as alterações locais anteriores em campanhas, exportador de Instagram, package-lock e registros anteriores deste handoff. Nenhum title, description, canonical, hreflang, JSON-LD, layout, métrica, rota comercial ou conteúdo aprovado foi alterado. Sem instalação, branch/worktree nova, commit, push ou deploy.

### Versionamento do branding e materiais locais — 07/12/2026

Usuário autorizou explicitamente vários commits e push, além de retirar `marketing/instagram/` e `campaigns/` do rastreamento, mantendo os materiais locais. Criados `671563c` (seis assets atuais, integração de metadata, exportador e testes) e `bc2bb83` (regras ancoradas no `.gitignore` e remoção somente do índice dos dez arquivos rastreados do Instagram). `campaigns/` ainda não era rastreado. Os 21 arquivos locais dos dois diretórios foram preservados e comparados por SHA-256 antes/depois; `git ls-files` para ambos fica vazio e `git check-ignore` confirma as exclusões. O histórico anterior não foi reescrito e ainda contém versões já commitadas do Instagram.

Terceiro commit reúne `docs/BRAND-ASSETS.md`, as sete evidências em `docs/evidence/branding-assets/`, o registro de branding e esta autorização. Seleção parcial deste handoff preserva fora do índice os registros locais anteriores de campanhas/recuperação do Turbopack. A alteração prévia de `package-lock.json` também continua local. Antes do versionamento: 26 testes de metadata/JSON-LD e diff-check direcionado PASS; validações de build/lint/typecheck/browser/HTTP da implementação permanecem registradas acima, sem nova mudança funcional nesta etapa.

Remoto atualizado com fetch: `origin/feat/fluxo-2.0-homepage` era ancestral de HEAD, sem divergência. Push normal autorizado para a mesma branch inclui também oito commits locais anteriores de Serviços, contato e depoimentos, cujos diffs foram identificados antes do envio. Não alterar master, reescrever histórico ou executar deploy. Confirmar resultado final pelo remoto e pelo resumo deste chat.
