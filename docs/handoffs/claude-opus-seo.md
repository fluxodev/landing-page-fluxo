# Handoff — Claude Opus · Infraestrutura de SEO, AEO e GEO (`FLX-022` a `FLX-025`)

- **Data**: 28/11/2026
- **Diretório / branch**: `/home/augusto/landing-page-fluxo` · `feat/fluxo-2.0-homepage` (HEAD `bc1b403`)
- **Documento técnico completo**: [../SEO-IMPLEMENTATION.md](../SEO-IMPLEMENTATION.md)
- **Commit/push/merge/deploy**: não executados. `docs/AGENT-HANDOFF.md` **não** foi alterado (outros agentes ativos); consolidar este handoff nele ao final das tarefas paralelas.

## 1. Estado inicial inspecionado
`git status`: apenas `package.json`/`package-lock.json` modificados (Resend) e `AGENTS.md`/`docs/` não rastreados. Não existia `lib/` nem helpers de SEO; `https://sejafluxo.com` estava repetido como literal em `app/layout.tsx`, `app/page.tsx`, `app/quote/page.tsx`, `app/sitemap.ts` e `app/robots.ts`.

## 2. Arquivos criados (exclusivamente)
```
lib/seo/config.ts
lib/seo/url.ts
lib/seo/routes.ts
lib/seo/metadata.ts
lib/seo/json-ld.ts
lib/seo/JsonLd.tsx
lib/seo/index.ts
lib/seo/__tests__/register-ts-resolver.mjs
lib/seo/__tests__/url.test.ts
lib/seo/__tests__/routes.test.ts
lib/seo/__tests__/metadata.test.ts
lib/seo/__tests__/json-ld.test.ts
docs/SEO-IMPLEMENTATION.md
docs/handoffs/claude-opus-seo.md
```
**Arquivos modificados**: nenhum. Preservados intactos: `app/*`, `components/*`, `next.config.ts`, `package.json`, `package-lock.json`, `AGENTS.md`, `docs/AGENT-HANDOFF.md`, estilos, tokens e fontes.

## 3. Componentes
- **Reutilizados**: tipos `Metadata`/`MetadataRoute` do Next.js; conteúdo de `SEO-AEO-STRATEGY.md §2` e `CONTENT-STRATEGY.md §3`.
- **Modificados**: nenhum.
- **Novo**: `lib/seo/JsonLd.tsx` (Server Component não visual) — justificativa: evita repetir `dangerouslySetInnerHTML` + serialização segura em cada página.

## 4. Decisões
1. Status de rota `planned | conditional | existing | published`; somente `published` indexa, entra no sitemap ou ativa redirect. Hoje **nenhuma** rota é `published` (`/` está `existing`).
2. Redirects `/about-us`, `/services`, `/quote` cadastrados com `enabled: false`; `getActiveRedirects()` exige `enabled` **e** destino publicado.
3. Metadata com `title.absolute` e OG/Twitter completos por página (merge raso do Next.js).
4. Sem OG image (a atual `public/og.png` é da identidade antiga) → `twitter.card: "summary"` até existir ativo aprovado.
5. JSON-LD: `Organization`, `WebSite`, `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage`, `Service`, `BreadcrumbList`, `ItemList`, `FAQPage` opcional. Sem `LocalBusiness`, `Review`, `Person`, `HowTo`, `SearchAction`.
6. `logo`, `sameAs`, `contactPoint` vazios: e-mail/telefone atuais ainda dependem de confirmação humana (AGENT-HANDOFF §7.2).

## 5. Verificações executadas
| Verificação | Comando | Resultado |
|---|---|---|
| Testes SEO | `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./lib/seo/__tests__/register-ts-resolver.mjs --test "lib/seo/__tests__/*.test.ts"` | **42/42 passaram** (17 suítes) |
| ESLint | `npx eslint lib/seo` | 0 erros, 0 warnings |
| TypeScript | `npx tsc --noEmit -p tsconfig.json --incremental false` | 0 erros (projeto inteiro, sem gravar `tsbuildinfo`) |
| Build | — | **Não executado** (evitar conflito em `.next` com agentes paralelos) |

## 6. Pendências
### Integração (fora do meu escopo — ver tabela em SEO-IMPLEMENTATION.md §6)
- `app/layout.tsx` → `buildDefaultMetadata()` (remove `keywords`, `/og.png` legado, grafia "Fluxo").
- `app/page.tsx` → `buildRouteMetadata("/")` + `<JsonLd data={buildRouteJsonLd("/")} />`.
- `app/sitemap.ts` → `buildSitemapEntries()`; `app/robots.ts` → `buildRobots()`; `next.config.ts` → `getActiveRedirects()`.
- Promover rotas para `published` com `lastModified` real no commit de publicação (o sitemap fica vazio até lá — intencional).
- Opcional (requer autorização): script `"test:seo"` em `package.json`.
- Build global + Rich Results Test / Schema Markup Validator após integração em preview.

### Dependentes de decisão humana
- Revisão editorial final de títulos/descrições (coordenar com a camada de conteúdo do Sonnet).
- Canal comercial definitivo, perfis oficiais (`sameAs`), logo oficial em `public/`, OG image Mineral Flow.
- Confirmação de `areaServed: "BR"`, sede (Campinas — SP), razão social/CNPJ (necessários para `/privacidade`; `LocalBusiness` continua vetado sem endereço confirmado).
- Autorização formal da Alfa Tabelas para `/projetos` e `/projetos/alfa-tabelas`.

## 7. Riscos de regressão
Nenhum em runtime: nenhum arquivo importado pelas rotas atuais foi alterado. Risco futuro: ao integrar, a página que não usar `buildRouteMetadata` pode herdar `robots: index` do layout — use sempre os helpers.
