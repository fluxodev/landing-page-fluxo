# Handoff — Claude Sonnet — Camada de conteúdo (FLX-026 a FLX-030)

Data: 28/11/2026 · Diretório `/home/augusto/landing-page-fluxo` · Branch `feat/fluxo-2.0-homepage`. Sem commit, push, merge, deploy ou dependências instaladas.

## 1. Estrutura implementada
`content/` — dados TypeScript puros, sem React, sem SEO, sem CMS.

| Arquivo | Conteúdo |
|---|---|
| `types.ts` | Contratos (`ContentStatus`, `PublicationStage`, `Service`, `FaqItem`, `Project`, ...) |
| `site.ts` | `hero`, `signature`, `ctas`, `presentation`, `valueProposition`, `businessProblems`, `appliedExperience`, `methodology`, `differentiators`, `finalCta` |
| `services.ts` | 4 pilares (ids/slugs estáveis) |
| `faq.ts` | 13 perguntas, 3 pendentes |
| `about.ts` | Página Sobre |
| `projects.ts` | Registro de projetos (Alfa Tabelas pendente) |
| `selectors.ts` | Filtros por estágio e auditoria |
| `index.ts` | Reexports |
| `__tests__/` | `content.test.ts` + `register.mjs`/`resolve-ts.mjs` (resolução de imports sem extensão no Node) |

Também: `docs/CONTENT-VALIDATION.md`, este handoff.

## 2. Contratos principais
- Todo item tem `status` (`approved | proposed | pending | conditional`) e `pendingDecision` (obrigatório se pending/conditional).
- `published` = só `approved`; `preview` = `approved` + `proposed`; pendente/condicional nunca aparece.
- `Service`: `id`, `slug`, `name`, `summary` (curto), `description[]` (detalhado, complementar), `problems`, `applications`, `deliverables` (cada linha com status), `faqIds`, `cta`. `offering` separa oferta aprovada de texto.
- `Project`: campos descritivos opcionais; público somente com `authorization.state === "authorized"` (com `evidence`) **e** status visível.
- CTAs usam `target` lógico (`contact`, `services`...), não URL.

## 3. Exemplos de consumo
```ts
import { hero, getServices, getService, getServiceFaq, getFaq, toQuestionAnswers,
         visibleSection, businessProblems, getPublicProjects } from "@/content";

const stage = process.env.NODE_ENV === "production" ? "published" : "preview"; // decisão do consumidor
const cards = getServices(stage).map(({ id, slug, name, summary }) => ({ id, slug, name, summary }));
const detail = getService("software-sob-medida", stage);        // description[], deliverables...
const faq = getServiceFaq("integracoes-e-automacao", stage);
const problems = visibleSection(businessProblems, stage);        // null se a seção não for visível
const showExperience = getPublicProjects(stage).length > 0;
// JSON-LD: passe exatamente a lista renderizada, sem importar nada visual
const qa = toQuestionAnswers(faq);
```

## 4. Testes executados
- `node --import ./content/__tests__/register.mjs --test content/__tests__/content.test.ts` — 13 testes passando (hero, ids/slugs únicos, referências, status/pendingDecision, published vs preview, ausência de preço/prazo/métrica inventados, exclusão de projetos não autorizados, auditoria, Sobre).
- `npx tsc --noEmit` e `npx eslint content` — executados sem erros (tsc 0 erros; eslint 0 erros e 0 avisos).
- Sem build global. Sem runner novo (nenhum instalado; `package.json` intocado, então não há script `npm test`).

## 5. Pendências de aprovação
Ver `docs/CONTENT-VALIDATION.md`. Nesta etapa só o Hero é `approved`; hoje `published` retorna vazio para serviços/FAQ/seções até aprovação humana.

## 6. Integração futura
- Páginas/componentes (Codex) importam de `@/content` e escolhem o estágio; não copiar textos para JSX.
- Opus (SEO): usar `toQuestionAnswers(lista renderizada)` para FAQPage; `slug` dos serviços → `/servicos/{slug}`; títulos/descrições de SEO não foram duplicados aqui.
- Ao aprovar um texto, mude apenas o `status` (e remova `pendingDecision`).
- Se quiser `npm test`, adicione `"test:content": "node --import ./content/__tests__/register.mjs --test content/__tests__/"` ao `package.json` (não feito por restrição de escopo).
- Contato (Gemini): `service.cta.topic` coincide com `ServiceId` para pré-seleção de "Tipo de demanda".

## 7. Arquivos alterados
Criados: `content/{types,site,services,faq,about,projects,selectors,index}.ts`, `content/__tests__/{content.test.ts,register.mjs,resolve-ts.mjs}`, `docs/CONTENT-VALIDATION.md`, `docs/handoffs/claude-sonnet-content.md`. Nenhum arquivo existente foi modificado.
