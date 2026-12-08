> **Lote 04 — 04/12/2026:** preferências PT/EN, proposta jurídica local, auditoria de licenças/segurança, medições antes/depois e QA consolidados em [seo-release-readiness](handoffs/seo-release-readiness.md). Produção **BLOCKED** por dependências vulneráveis, direitos/privacidade e budgets/motion. GA4 permanece desativado; sem Git/deploy. Registros anteriores são históricos.

# Integração vigente — Lote 03 — 04/12/2026

A infraestrutura existente em `lib/seo/` está agora integrada às seis versões locais. O relatório [seo-integration](handoffs/seo-integration.md) contém a matriz das 17 issues, metadata por página, JSON-LD, sitemap, robots, migrações, mensuração, evidências e limites. As seções históricas abaixo não descrevem mais o estado atual de publicação.

Registro único por ID/locale; Next Metadata API completa, sem keywords/OG legado; seis canonicals e alternates recíprocos; sitemap sem data artificial. Organization/WebSite/página em grafo único; seis Service e OfferCatalog em âncoras reais, sem subpáginas. Não se emite FAQPage neste site comercial; FAQs semânticas permanecem no HTML. Logo oficial e imagem social Mineral Flow ativos.

Somente três páginas conceituais, contato nas homes, idiomas resolvidos por URL, seletor com hashes conhecidos e queries descartadas. Redirects aprovados ativos e 404 real localizado. Desenvolvimento/preview têm noindex em metadata/header, sitemap vazio e acesso para leitura das diretivas. Configuração externa de www/apex, GSC e WAF não foi alterada nem homologada.

Textos/idiomas/composição aprovados não encerram conformidade, licenças, performance ou release. GA4 implementado com coleta desativada; faltam ID e condições de ativação. Não há deploy, criação de propriedade Google, GBP, blog ou llms.txt.

## Implementação histórica da biblioteca — antes da integração

# FLUXO 2.0 — Implementação da Infraestrutura de SEO, AEO e GEO (`SEO-IMPLEMENTATION.md`)

> **Tarefas**: `FLX-022` (metadata), `FLX-023` (JSON-LD), `FLX-024` (registro de rotas), `FLX-025` (testes).
> **Responsável**: Claude Opus (Antigravity) · branch `feat/fluxo-2.0-homepage`.
> **Estado**: infraestrutura implementada e testada em `lib/seo/`. **Ainda não integrada** às rotas reais — nenhum arquivo de `app/`, `next.config.ts`, componentes ou estilos foi alterado.
> **Base estratégica**: [SEO-AEO-STRATEGY.md](SEO-AEO-STRATEGY.md) e [CONTENT-STRATEGY.md](CONTENT-STRATEGY.md).

---

## 1. Arquitetura

```mermaid
flowchart LR
  config["config.ts (fatos institucionais)"] --> url["url.ts (normalização e URLs absolutas)"]
  url --> routes["routes.ts (registro, status, redirects, breadcrumbs)"]
  config --> metadata["metadata.ts (Metadata, sitemap, robots)"]
  routes --> metadata
  config --> jsonld["json-ld.ts (Schema.org @graph + serialização segura)"]
  routes --> jsonld
  jsonld --> comp["JsonLd.tsx (Server Component)"]
  metadata --> app["app/* (integração futura)"]
  comp --> app
```

| Arquivo | Responsabilidade |
|---|---|
| [config.ts](../lib/seo/config.ts) | Fonte única dos fatos institucionais: marca `FLUXO`, domínio `https://sejafluxo.com`, idioma, descrição de categoria, assinatura, área de atendimento. Campos não confirmados (`logo`, `sameAs`, `contactPoint`, `defaultOgImage`) ficam vazios e são omitidos automaticamente. |
| [url.ts](../lib/seo/url.ts) | `normalizePath`, `absoluteUrl`, `canonicalUrl`. HTTPS, domínio preferencial, sem query/fragmento, sem barra final (exceto raiz). Rejeita outros hosts, `//host`, `javascript:`, `..` e `\`. |
| [routes.ts](../lib/seo/routes.ts) | Registro tipado das 12 rotas (`RoutePath` é união literal), status de publicação, critérios de publicação, plano de redirects, breadcrumbs e validação de integridade. |
| [metadata.ts](../lib/seo/metadata.ts) | `buildDefaultMetadata` (layout), `buildPageMetadata` (qualquer página), `buildRouteMetadata` (rota do registro), `buildSitemapEntries`, `buildRobots`. |
| [json-ld.ts](../lib/seo/json-ld.ts) | Builders Schema.org com `@id` estáveis e `serializeJsonLd` seguro. |
| [JsonLd.tsx](../lib/seo/JsonLd.tsx) | Server Component que renderiza `<script type="application/ld+json">` (zero JS no cliente). |
| [index.ts](../lib/seo/index.ts) | Ponto de entrada público (`@/lib/seo`). |
| [`__tests__/`](../lib/seo/__tests__) | 42 testes com o runner nativo do Node. |

### 1.1. Reutilização
- O repositório não possuía `lib/` nem helpers de SEO; existiam apenas valores literais repetidos (`https://sejafluxo.com` em `app/layout.tsx`, `app/page.tsx`, `app/quote/page.tsx`, `app/sitemap.ts`, `app/robots.ts`). A infraestrutura centraliza esses valores; a substituição nos arquivos de `app/` fica para a integração (§6).
- Tipos reutilizados do próprio Next.js: `Metadata`, `MetadataRoute.Sitemap`, `MetadataRoute.Robots` (imports `type`, sem custo de bundle).
- Títulos e descrições do registro vêm literalmente da matriz `SEO-AEO-STRATEGY.md §2`; nomes de serviço de `CONTENT-STRATEGY.md §3.3–3.6`.
- Nenhuma dependência foi instalada.

---

## 2. Contratos públicos

### 2.1. Configuração e URLs
```ts
siteConfig: SiteConfig
normalizePath(input: string): string            // "/servicos/?a=1#x" → "/servicos"
absoluteUrl(path?: string): string              // "/" → "https://sejafluxo.com/", "/sobre/" → "https://sejafluxo.com/sobre"
canonicalUrl(path: string): string              // alias semântico
```

### 2.2. Registro de rotas
```ts
type RouteStatus = "planned" | "conditional" | "existing" | "published";
type RoutePath = "/" | "/sobre" | "/servicos" | ... // união literal derivada do registro
routeRegistry, legacyRedirects
getRoute(path: RoutePath): RouteDefinition          // estrito
findRoute(path: string): RouteDefinition | undefined // tolerante, normaliza
isRoutePublished(path: string): boolean
getPublishedRoutes(routes?): RouteDefinition[]
getChildRoutes(path: string): RouteDefinition[]
getBreadcrumbTrail(path: string): { name; path }[]
getActiveRedirects(): { source; destination; permanent }[]
validateRouteRegistry(routes?, redirects?): string[] // [] = válido
```

| Status | Significado | Indexável / sitemap |
|---|---|---|
| `planned` | Planejada; não existe em `app/` | Não |
| `conditional` | Bloqueada por condição externa (`/projetos`, `/projetos/alfa-tabelas`) | Não |
| `existing` | Existe em `app/` mas não foi aprovada como definitiva (`/`) | Não |
| `published` | Em produção, conteúdo definitivo aprovado | **Sim (única)** |

Estado atual: **nenhuma rota `published`**. Promover uma rota é decisão humana, feita no mesmo commit que publica a página, preenchendo `lastModified` com a data editorial real.

Redirects planejados (todos `enabled: false`): `/about-us → /sobre`, `/services → /servicos`, `/quote → /contato` (`permanent: true` = HTTP 308). `getActiveRedirects()` só devolve um redirect quando `enabled: true` **e** o destino está `published`; `validateRouteRegistry` acusa erro se um redirect for habilitado antes da publicação do destino.

### 2.3. Metadata
```ts
buildDefaultMetadata(): Metadata
buildPageMetadata({ path, title, description, index?, image?, openGraphType? }): Metadata
buildRouteMetadata(path: RoutePath, overrides?): Metadata  // index = (status === "published")
buildSitemapEntries(routes?): MetadataRoute.Sitemap         // apenas published
buildRobots({ disallow? }): MetadataRoute.Robots            // padrão: disallow /api/, /prototype/
INDEXABLE_ROBOTS, NOINDEX_ROBOTS
```
Decisões:
- `title.absolute`: os títulos aprovados já contêm `| FLUXO`, então não dependem do template do layout.
- O Next.js faz **merge raso** de metadata: um `openGraph` na página substitui todo o `openGraph` do layout. Por isso `buildPageMetadata` reemite `siteName`, `locale`, `type`, `url` e imagem.
- Sem imagem OG aprovada, `openGraph.images` é omitido e `twitter.card` cai para `summary`. `public/og.png` pertence à identidade antiga ([BRAND-ASSETS.md](BRAND-ASSETS.md)) e não é referenciado.
- `keywords` não é emitido (o Google Search não usa a meta tag).

### 2.4. JSON-LD
```ts
ORGANIZATION_ID = "https://sejafluxo.com/#organization"
WEBSITE_ID      = "https://sejafluxo.com/#website"
jsonLdIds.webPage(path) | breadcrumb(path) | service(path) | faq(path) | itemList(path)  // "<url>#webpage" etc.
buildOrganizationSchema(), buildWebSiteSchema()
buildWebPageSchema({ path, name, description, type?, breadcrumb?, mainEntity? })
buildServiceSchema({ path, name, serviceType, description })
buildBreadcrumbListSchema(path)   // undefined na raiz
buildFaqPageSchema(path, items)
buildItemListSchema(path, routes)
buildJsonLdGraph(nodes)           // { "@context": "https://schema.org", "@graph": [...] }
buildRouteJsonLd(path: RoutePath, { faq? })
serializeJsonLd(data): string
```

| Tipo | Uso | Justificativa |
|---|---|---|
| `Organization` | Todas as páginas, referenciada por `@id` | Entidade central (GEO: consistência de entidade). Apenas `name`, `url`, `description`, `slogan`, `areaServed`. |
| `WebSite` | Todas as páginas | Vincula páginas à organização (`publisher`). Sem `SearchAction` (não há busca interna). |
| `WebPage` | Home, verticais, `/como-trabalhamos`, `/privacidade`, case | Página genérica com `isPartOf`/`publisher`/`breadcrumb`. |
| `AboutPage` | `/sobre` | `about` → Organization. |
| `ContactPage` | `/contato` | Página de contato; `contactPoint` só entra quando o canal for confirmado. |
| `CollectionPage` + `ItemList` | `/servicos`, `/projetos` | `ItemList` lista **apenas filhos publicados**; omitido enquanto não houver. |
| `Service` | 4 verticais | `provider` → Organization por `@id`; é `mainEntity` da página. |
| `BreadcrumbList` | Todas exceto a raiz | Gerado do registro, URLs absolutas. |
| `FAQPage` | Opcional, via `{ faq }` | Somente com 100% das perguntas visíveis no HTML. **Não gera nem garante rich results**: o Google restringiu FAQ rich results a sites governamentais e de saúde em 2023 e, segundo cobertura especializada de 2026, retirou o recurso da Busca (confirmar no Google Search Central antes de qualquer comunicação externa). O valor é apenas semântico (paridade pergunta/resposta para mecanismos de resposta). |

Tipos deliberadamente **não implementados**: `LocalBusiness`/`ProfessionalService` (sem endereço institucional confirmado), `Review`/`AggregateRating` (sem avaliações reais), `Person`/`founder` (sem autorização), `HowTo` (rich result descontinuado), `Article` para o case (bloqueado; avaliar quando autorizado).

**Serialização segura**: `serializeJsonLd` aplica `JSON.stringify` e escapa `<`, `>`, `&`, U+2028 e U+2029 como `\uXXXX` (padrão recomendado na documentação do Next.js para JSON-LD). Isso impede `</script>` e injeção de HTML mesmo com conteúdo dinâmico, preservando o valor original após `JSON.parse`.

---

## 3. Exemplos de utilização (integração futura)

### 3.1. Layout raiz (`app/layout.tsx`)
```tsx
import { buildDefaultMetadata } from "@/lib/seo";

export const metadata = buildDefaultMetadata();
// <html lang="pt-BR"> — alinhar com siteConfig.language
```

### 3.2. Página do registro com metadata estática + JSON-LD
```tsx
// app/servicos/software-sob-medida/page.tsx
import { buildRouteMetadata, buildRouteJsonLd } from "@/lib/seo";
import JsonLd from "@/lib/seo/JsonLd";

export const metadata = buildRouteMetadata("/servicos/software-sob-medida");

export default function Page() {
  return (
    <>
      <JsonLd data={buildRouteJsonLd("/servicos/software-sob-medida")} />
      {/* conteúdo visível */}
    </>
  );
}
```
Enquanto a rota não estiver `published`, a metadata gerada já sai com `noindex,nofollow` — seguro para previews.

### 3.3. `generateMetadata` (rotas dinâmicas futuras, ex.: cases)
```tsx
import type { Metadata } from "next";
import { buildPageMetadata, isRoutePublished } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const path = `/projetos/${slug}`;
  const project = await getApprovedProject(slug); // fonte de conteúdo aprovada
  return buildPageMetadata({
    path,
    title: project.seoTitle,
    description: project.seoDescription,
    index: isRoutePublished(path),
    openGraphType: "article",
  });
}
```

### 3.4. FAQ visível na home
```tsx
const faq = [{ question: "...", answer: "..." }]; // mesma fonte usada para renderizar o FAQ visível
<JsonLd data={buildRouteJsonLd("/", { faq })} />
```

### 3.5. Sitemap (`app/sitemap.ts`)
```ts
import type { MetadataRoute } from "next";
import { buildSitemapEntries } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemapEntries();
}
```
> [!WARNING]
> Enquanto nenhuma rota estiver `published`, o sitemap integrado ficará vazio. Isso é intencional: promover `/` (e demais rotas) para `published` deve acontecer no mesmo commit da integração.

### 3.6. Robots (`app/robots.ts`)
```ts
import { buildRobots } from "@/lib/seo";
export default function robots() { return buildRobots(); }
```

### 3.7. Breadcrumbs visuais
```tsx
import Link from "next/link";
import { getBreadcrumbTrail, isRoutePublished } from "@/lib/seo";

const trail = getBreadcrumbTrail("/servicos/produtos-digitais");
// <nav aria-label="Trilha de navegação"><ol>{trail.map(i => <li key={i.path}><Link href={i.path}>{i.name}</Link></li>)}</ol></nav>
```
A mesma trilha alimenta `BreadcrumbList` no JSON-LD, garantindo paridade entre visível e estruturado.

### 3.8. Links internos
```ts
import { getRoute, isRoutePublished } from "@/lib/seo";
const href = getRoute("/contato").path;               // tipado: erro de compilação se a rota não existir
const showProjects = isRoutePublished("/projetos");    // não linkar rotas bloqueadas
```

### 3.9. Redirecionamentos (`next.config.ts`)
```ts
import { getActiveRedirects } from "./lib/seo/routes";

const nextConfig: NextConfig = {
  async redirects() {
    return getActiveRedirects(); // [] até que enabled=true e destino published
  },
};
```

---

## 4. Testes

Comando (sem dependências novas; Node ≥ 23.6 com type stripping nativo — ambiente atual: Node 25.0.0):
```bash
node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./lib/seo/__tests__/register-ts-resolver.mjs --test "lib/seo/__tests__/*.test.ts"
```
O `register-ts-resolver.mjs` apenas acrescenta `.ts` a imports relativos sem extensão. Sugestão para integração (requer autorização para editar `package.json`): script `"test:seo"` com o comando acima.

Cobertura: canonical e normalização (incluindo rejeição de hosts externos/travessia), metadata por página e por rota, noindex de rotas não publicadas, sitemap restrito a `published`, robots, `@id` consistentes e únicos por grafo, `provider`/`publisher`/`isPartOf` estáveis, BreadcrumbList, FAQPage, `ItemList` sem filhos não publicados, serialização anti-injeção e ausência de campos/tipos fictícios (`address`, `taxID`, `aggregateRating`, `review`, `founder`, `telephone`, `email`, `LocalBusiness`, `Person`...).

---

## 5. Limitações
- Títulos e descrições são as **sugestões** da matriz estratégica; dependem de revisão editorial (Sonnet/humanos) antes da publicação.
- `areaServed: "BR"` deriva de `SEO-AEO-STRATEGY.md §1.1` (atendimento nacional); confirmar com a equipe.
- Sem imagem OG aprovada, cards sociais usam `summary` sem imagem.
- O validador de rotas não verifica a existência física de arquivos em `app/`; o status `existing`/`published` é mantido manualmente.
- Os testes usam o runner nativo do Node, que não executa `.tsx` (o `JsonLd.tsx` é coberto indiretamente via `serializeJsonLd`).
- Validação externa (Rich Results Test / Schema Markup Validator) só é possível após deploy de preview com as páginas integradas.

## 6. Pendências de integração (arquivos fora do escopo desta tarefa)

| Arquivo | Alteração necessária | Dono sugerido |
|---|---|---|
| `app/layout.tsx` | Substituir metadata literal por `buildDefaultMetadata()`; remover `keywords`, `/og.png` legado e grafia `Fluxo`; `lang="pt-BR"` | Codex (fundação) |
| `app/page.tsx` | `buildRouteMetadata("/")` + `<JsonLd data={buildRouteJsonLd("/")} />` | Codex |
| `app/sitemap.ts` | `buildSitemapEntries()`; remover `/quote` e `new Date()` | Integração SEO |
| `app/robots.ts` | `buildRobots()` | Integração SEO |
| `next.config.ts` | `redirects()` → `getActiveRedirects()` | Integração SEO, ao publicar destinos |
| `app/quote/page.tsx` | Canonical aponta para `/quote`; será substituída por `/contato` + redirect | Codex/Gemini |
| `lib/seo/routes.ts` | Promover rotas para `published` + `lastModified` real no commit de publicação | Responsável pela publicação |
| `lib/seo/config.ts` | Preencher `logo`, `defaultOgImage`, `sameAs`, `contactPoint` após confirmação humana e ajustar o teste de "dados pendentes" | Humano + agente de integração |
| `package.json` | Script `test:seo` (opcional) | Requer autorização |
