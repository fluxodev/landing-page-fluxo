> **Checklist vigente de release — Lote 04, 04/12/2026:** [homologação consolidada](handoffs/seo-release-readiness.md). Apenas três páginas/seis URLs; privacidade por diálogo, nenhuma rota legal extra. Produção bloqueada; itens antigos abaixo são histórico e não ampliam escopo.

# FLUXO 2.0 — Checklist de Homologação e Aceite Técnico (`QA-CHECKLIST.md`)

> **Classificação documental**: Critérios normativos de homologação (`FLX-018`).
> **Regra de governança**: Nenhum item pendente de implementação visual, dispositivo físico ou ambiente de produção deve ser marcado como aprovado antecipadamente. Cada verificação indica seu **modo de execução** (`[Automatizado]`, `[Manual Local]`, `[Produção / Ambiente Real]`) e seu **estado atual honesto** na branch `feat/fluxo-2.0-homepage`.

---

## Legenda de Status Atual

- `[x]` **Verificado no escopo atual** (comprovado por execução real documentada nesta branch).
- `[ ]` **Pendente de execução / homologação** (depende da promoção visual pelo Codex, credenciais reais, dispositivos físicos ou publicação em produção).

---

## 1. Funcionalidade

| Status | Modo | Critério de aceite |
|---|---|---|
| `[ ]` | `[Manual Local]` | **Navegação principal (Desktop e Mobile)**: Todos os itens do `Header` e `Footer` navegam para seções/rotas existentes sem páginas em construção (`UnderConstruction`) expostas no menu público. |
| `[ ]` | `[Manual Local]` | **Links institucionais e CTAs**: Botões *"Converse com a FLUXO."* e links de e-mail/telefone apontam para os destinos comerciais definitivos validados pela empresa. |
| `[x]` | `[Automatizado]` | **Backend de contato (`POST /api/contact`)**: Aceita payloads válidos (`200 ACCEPTED` somente após confirmação do provedor) e rejeita payloads inválidos (`400`/`413`/`415`/`422`/`429`/`502`/`503`) sem jamais simular sucesso (`tests/contact/contact-api.test.mjs`). |
| `[ ]` | `[Manual Local]` | **Smoke test real de envio (Resend)**: Com `.env.local` preenchido, submissão válida entrega e-mail formatado em `CONTACT_TO_EMAIL` com `Reply-To` funcional apontando para o e-mail do visitante. |
| `[ ]` | `[Manual Local]` | **Formulário visual conectado (`ContactForm`)**: Submete JSON real para `POST /api/contact`, desabilita botão durante envio (prevenindo clique duplo), preserva dados digitados em caso de falha e apresenta fallback direto de contato se o serviço retornar `502`/`503`/`429`. |
| `[ ]` | `[Manual Local]` | **Respostas de erro e sucesso na UI**: Mensagens de erro por campo (`fieldErrors` em `422`) e confirmação de envio são exibidas com clareza visual e sem expor mensagens técnicas internas. |
| `[ ]` | `[Manual Local]` | **Página 404 (`not-found.tsx`)**: Rota inexistente retorna status HTTP `404`, mantém identidade visual consistente e permite retorno imediato à homepage (`/`). |
| `[ ]` | `[Manual Local]` / `[Produção / Ambiente Real]` | **Redirecionamentos permanentes (`308`/`301`)**: Ao publicar as novas rotas, `/about-us` → `/sobre`, `/services` → `/servicos` e `/quote` → `/contato` respondem sem cadeias de redirecionamento. |

---

## 2. Responsividade (5 Resoluções Obrigatórias)

A validar após a promoção dos componentes visuais definitivos na branch principal, em build de produção (`npm run build && npm run start`):

| Status | Modo | Viewport | Critérios obrigatórios |
|---|---|---|---|
| `[ ]` | `[Manual Local]` | **`390 × 844`** (Mobile) | Zero overflow horizontal; `H1` legível (`48 px` ref.); CTA visível na primeira dobra; alvos de toque `≥ 44 × 44 px`; assinatura horizontal `≥ 120 px` de largura. |
| `[ ]` | `[Manual Local]` | **`768 × 1024`** (Tablet) | Reorganização vertical equilibrada entre texto comercial e escultura *Systema*; navegação íntegra; espaçamento consistente. |
| `[ ]` | `[Manual Local]` | **`1280 × 800`** (Laptop) | Assimetria *B — Architectural Editorial* preservada (oferta à esquerda, escultura à direita); CTA acima da dobra sem sobreposição com Header flutuante. |
| `[ ]` | `[Manual Local]` | **`1440 × 900`** (Desktop) | Proporção espacial, hierarquia tipográfica Inter (`400`/`500`/`600`) e contraste sobre *Obsidian* (`#0B141B`) e *Mineral White* (`#F1F5F2`) fiéis à direção aprovada. |
| `[ ]` | `[Manual Local]` | **`1920 × 1080`** (Full HD) | Containers contidos sem linhas de texto excessivamente longas (`60–75` caracteres por linha no corpo) e sem distorção da escultura ou canvas. |
| `[ ]` | `[Produção / Ambiente Real]` | **Dispositivos físicos reais** | Validação visual e tátil em iOS Safari, Android Chrome, macOS Safari e Firefox desktop. |

---

## 3. Acessibilidade (WCAG AA e Degradação Graciosa)

| Status | Modo | Critério de aceite |
|---|---|---|
| `[ ]` | `[Manual Local]` | **Navegação integral por teclado**: Fluxo completo (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape` no menu mobile) alcança skip link, Header, CTAs, acordeões de FAQ e todos os campos do formulário na ordem lógica de leitura. |
| `[ ]` | `[Manual Local]` | **Estados de foco visíveis**: `:focus-visible` nítido e com contraste adequado em todos os links, botões e campos sobre fundos escuros e claros. |
| `[ ]` | `[Manual Local]` | **Contraste cromático**: Texto corrido prioriza *Mineral White* (`#F1F5F2`) sobre *Obsidian* (`#0B141B`) ou inverso; *Flow Mint* (`#66E2C5`) e *Silver Mist* (`#A3B3B9`) nunca aplicados em texto pequeno sobre fundo claro; superfícies translúcidas (*Frosted Glass*) mantêm legibilidade garantida. |
| `[ ]` | `[Manual Local]` | **Labels e anúncios de formulário**: Todo `<input>`, `<select>` e `<textarea>` possui `<label htmlFor>` explícito; erros por campo usam `aria-invalid` + `aria-describedby`; mensagens globais de status usam região `aria-live="polite"`; campo honeypot oculto da árvore de acessibilidade (`aria-hidden="true"`, `tabIndex={-1}`). |
| `[ ]` | `[Manual Local]` | **Semântica HTML**: Único `<h1>` por página, hierarquia sequencial `h1 → h2 → h3`, landmarks `<header>`, `<nav>`, `<main id="conteudo">`, `<footer>`, e elementos puramente artísticos/WebGL marcados com `aria-hidden="true"` e `pointer-events: none`. |
| `[ ]` | `[Manual Local]` | **`prefers-reduced-motion`**: Com redução de movimento ativa no sistema operacional, nenhum contexto WebGL é inicializado, animações de scroll não deslocam elementos e a cena permanece em seu estado estável final. |
| `[ ]` | `[Manual Local]` | **Fallbacks obrigatórios (sem WebGL2 / falha de textura / JS desabilitado)**: Símbolo PNG oficial (`01-Simbolo-colorido.png`), `H1`, conteúdo institucional e links permanecem visíveis e funcionais via SSR. |

---

## 4. Performance e Orçamentos Técnicos (`AGENTS.md`)

Todas as medições abaixo exigem **build de produção** (`next build` + `next start`) na página definitiva promovida:

| Status | Modo | Métrica / Budget normativo | Meta obrigatória |
|---|---|---|---|
| `[ ]` | `[Manual Local]` | **JavaScript inicial comprimido** | `≤ 200 KiB` (chunks WebGL2 carregados de forma *lazy* fora do caminho crítico) |
| `[ ]` | `[Manual Local]` | **CSS comprimido** | `≤ 30 KiB` |
| `[ ]` | `[Manual Local]` | **Fontes** | `≤ 80 KiB` *(exige remoção da fonte `Geist` herdada ao consolidar `Inter`)* |
| `[ ]` | `[Manual Local]` | **Imagens da 1ª dobra mobile** | `≤ 200 KiB` |
| `[ ]` | `[Manual Local]` | **Transferência inicial total** | Mobile `≤ 600 KiB` · Desktop `≤ 800 KiB` |
| `[ ]` | `[Manual Local]` | **Custo de execução e motion** | Zero loop `requestAnimationFrame` decorativo permanente; zero WebGL obrigatório; zero *long task* `> 50 ms` atribuível ao motion |
| `[ ]` | `[Produção / Ambiente Real]` | **Core Web Vitals de campo (p75)** | `LCP ≤ 2,5 s` · `INP ≤ 200 ms` · `CLS ≤ 0,1` (monitorados após tráfego real; testes locais de laboratório não substituem p75 de campo) |

---

## 5. SEO, AEO e GEO

| Status | Modo | Critério de aceite |
|---|---|---|
| `[ ]` | `[Manual Local]` | **Metadata única por rota**: `title` e `description` exclusivos, objetivos e alinhados à matriz de [SEO-AEO-STRATEGY.md](SEO-AEO-STRATEGY.md); remoção da meta tag obsoleta `keywords`; nova imagem Open Graph `1200 × 630` opaca na identidade *Mineral Flow*. |
| `[ ]` | `[Manual Local]` | **Canonical**: Todas as páginas indexáveis declaram `alternates.canonical` absoluto em `https://sejafluxo.com/...` sem ambiguidade de barra final ou protocolo. |
| `[ ]` | `[Manual Local]` | **Sitemap (`sitemap.xml`)**: Lista apenas páginas definitivas `200 OK` e autorizadas (excluindo rotas redirecionadas, rotas experimentais e `/projetos*` enquanto não autorizado). |
| `[ ]` | `[Manual Local]` | **Robots (`robots.txt`)**: Permite rastreamento das páginas públicas, aponta para `https://sejafluxo.com/sitemap.xml` e bloqueia `/api/` e eventuais rotas de laboratório (`/prototype/`). |
| `[ ]` | `[Manual Local]` | **Dados estruturados (JSON-LD)**: Schema `Organization` / `Service` / `BreadcrumbList` / `FAQPage` válidos sintaticamente e com **100% de paridade** com o texto visível na página. |
| `[ ]` | `[Manual Local]` | **Conteúdo semântico e links internos**: Textos renderizados no HTML inicial (SSR), sem links internos passando por redirecionamentos antigos (`/quote`, `/about-us`, `/services`). |
| `[ ]` | `[Produção / Ambiente Real]` | **Indexabilidade pós-deploy**: Inspeção de URL no Google Search Console confirmando rastreamento HTTPS, redirecionamento canônico `www` ↔ apex e ausência de `noindex` acidental nas rotas públicas. |

---

## 6. Segurança e Privacidade (LGPD)

| Status | Modo | Critério de aceite |
|---|---|---|
| `[x]` | `[Automatizado]` | **Proteção de credenciais**: `RESEND_API_KEY` lida exclusivamente no servidor; `.env.local` ignorado pelo `.gitignore`; nenhuma chave ou stack trace exposta em respostas JSON (`tests/contact/contact-api.test.mjs`). |
| `[x]` | `[Automatizado]` | **Blindagem do formulário no backend**: Validação server-side de tipos e tamanhos, limite de stream em `16 KiB`, escape HTML contra XSS em clientes de e-mail, rejeição de CRLF/NUL em cabeçalhos e fixação server-side de `from` e `to`. |
| `[x]` | `[Automatizado]` | **Controles iniciais antispam**: Exigência de `Content-Type: application/json`, checagem de `Origin` / `Sec-Fetch-Site`, bloqueio de honeypot (`website`) sem acionar provedor e rate limiter por instância em memória. |
| `[ ]` | `[Produção / Ambiente Real]` | **Proteção antispam distribuída em produção**: Configurar regra distribuída no **Vercel WAF** (ou store persistente compartilhado) para `/api/contact` antes de considerar a mitigação de abuso concluída em escala. |
| `[x]` | `[Automatizado]` | **Logs sem dados pessoais**: Eventos de log em `api/contact` registram apenas código de evento e status HTTP, sem gravar nome, e-mail, telefone ou mensagem do potencial cliente. |
| `[ ]` | `[Manual Local]` | **Dependências e scripts externos**: Nenhuma biblioteca ou script de terceiros adicionado sem revisão; zero carregamento de imagens de bancos externos não utilizados (`images.unsplash.com` em `next.config.ts` deve ser revisado na limpeza final pelo Codex). |
| `[ ]` | `[Manual Local]` / `[Produção / Ambiente Real]` | **Conformidade LGPD (`/privacidade`)**: Política de Privacidade revisada juridicamente, publicada em `/privacidade` e linkada diretamente junto ao formulário de contato antes da coleta em produção. |


## Verificações locais da promoção Header/Hero — 28/11/2026

- [x] / no projeto principal, branch feat/fluxo-2.0-homepage, servidor existente localhost:3000 com Fast Refresh verificado.
- [x] 72/72 testes existentes com mocks, lint global, TypeScript e build webpack.
- [x] Cinco viewports, CTA visível, sem overflow, menu mobile/Escape/foco, skip link e scroll reversível.
- [x] Hero/SVG/CTA preservados com scripts bloqueados por CSP; index,follow da homepage e sitemap atual preservados.
- [x] Recebimento real do Resend confirmado pelo responsável, sem novo envio pelo Codex.
- [ ] Reply-To manual, formulário visual, WAF/antispam distribuído, Vercel e homologação em produção.
- [ ] Estratégia SEO/AEO/GEO final integrada antes de publicação; demais textos aprovados.
- [ ] CWV, long tasks, waterfall fria, reduced motion do SO, leitores de tela, browsers e dispositivos físicos.

Critérios anteriores que abrangem formulário/FAQ/produção não foram aprovados antecipadamente. Evidências e limites em HOME-IMPLEMENTATION.md.
