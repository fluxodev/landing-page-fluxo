> **Lote 04 — 04/12/2026:** preferências PT/EN, proposta jurídica local, auditoria de licenças/segurança, medições antes/depois e QA consolidados em [seo-release-readiness](handoffs/seo-release-readiness.md). Produção **BLOCKED** por dependências vulneráveis, direitos/privacidade e budgets/motion. GA4 permanece desativado; sem Git/deploy. Registros anteriores são históricos.

# Estado vigente — Lote 03 — 04/12/2026

O fundador aprovou os textos comerciais e traduções do documento editorial, com os ajustes exatos do Lote 03. A aprovação por ID/campo e seus limites estão em [FLUXO-CONTENT-APPROVAL.md](FLUXO-CONTENT-APPROVAL.md); implementação e evidências em [seo-integration](handoffs/seo-integration.md).

- Seis serviços e seis cards derivados do catálogo, Hero/apoio/footer, composição de Serviços e FAQ 4 home / 14 serviços integrados em PT/EN. Código-fonte priorizado ao cliente, com condições individuais em contrato, conforme resposta expressamente aprovada.
- Permissões de cases, métricas, narrativas PT e imagens não foram alteradas. A confiabilidade dos indicadores foi confirmada pelo fundador, sem inventar verificação independente. Classificações e autorizações externas pendentes continuam pendentes.
- `cs-del-docs-support`, e-mail comercial e depoimentos condicionais não foram promovidos. Candidatas não selecionadas não são publicadas automaticamente.
- Seis versões disponíveis no build local; produção elegível indexável. Desenvolvimento/preview com noindex em metadata/header e sitemap vazio. Publicação externa não executada.
- `getPageFaq` aplica distribuição aprovada em ambos os estágios; `getServices/getFaq` exigem estados e traduções compatíveis, sem fallback EN→PT. Conteúdo textual EN é projetado sobre fatos canônicos, sem duplicar números, permissões ou JSX.
- Contato somente nas homes, nove opções com aliases preservados, mensagens PT/EN e sucesso condicionado ao provedor. Coleta GA4 desativada até configuração, privacidade e consentimento; SEO-004/013/016 não foram encerradas.

## Histórico do Lote 02 — supersedido apenas nos campos aprovados

# Validação de conteúdo — estado do Lote 02 em 02/12/2026

A interface única de aprovação editorial é [FLUXO-CONTENT-APPROVAL.md](FLUXO-CONTENT-APPROVAL.md). Este documento descreve contratos/estados; não registra aprovações novas. Relatório técnico: [handoffs/seo-content.md](handoffs/seo-content.md).

- PT publicado da home/Cases continua conforme §§26/29/34 do handoff e snapshot aceito do Lote 01. Hero, CTA, Genesis, cards, metodologia, nove FAQs, footer, marcas e métricas não foram alterados por este lote.
- Os seis agrupamentos de oferta estão confirmados; os textos detalhados novos e todas as traduções são **proposed**. Sites/landing pages passaram de lacunas pending para texto proposto, sem publicação.
- Mobile, APIs, automação, SaaS/MVP, auditoria/segurança, consultoria, Cloud/DevOps e presença digital foram confirmados como oferta no Lote 02; isso não aprova os textos nem cria novas rotas/IDs.
- `cs-del-docs-support` e `faq-intellectual-property` permanecem **pending**. Condições específicas de IP, documentação, suporte e SLAs não foram inventadas. Não converter cláusula genérica proposta em garantia contratual.
- `getServices(stage, locale)` e `getFaq(stage, filter, locale)` preservam compatibilidade das chamadas existentes. EN exige sua tradução no estado permitido; não há fallback para PT. `getPageFaq`/`getHomeOfferProposal` liberam somente propostas em preview explícito.
- `FaqItem.proposedCopy` guarda revisão sem sobrescrever a pergunta/resposta aprovada. O item base pending continua invisível, inclusive se houver tradução proposta.
- Preview local de Serviços usa development; produção conserva somente o conteúdo anterior aprovado e noindex. Inglês fica 404 em ambos os ambientes. Query strings não liberam material.
- `getUiMessages` envia apenas navigation ao provider. Dados comerciais EN são payload server de revisão; ContactForm recebe os dados já filtrados do servidor. Não há novos textos/opções/validações no formulário.
- Classificações e resultados de projetos seguem auditoria documental, sem alterações públicas. Autorização interna de exibição não é medição nem documento externo de consentimento. Ver IDs FACT-/METRIC- no documento central.

## Snapshot histórico anterior — preservado para rastreabilidade

O conteúdo abaixo descreve a fundação de novembro e contém pendências superadas por aprovações posteriores; não representa o estado vigente nem pode desfazer decisões registradas.

# FLUXO 2.0 — Validação de Conteúdo (`CONTENT-VALIDATION.md`)

Camada de conteúdo: `content/`. Estados (`ContentStatus`):

| Estado | Significado | Exibição |
|---|---|---|
| `approved` | Aprovado pelo responsável | `published` e `preview` |
| `proposed` | Texto redigido, aguardando revisão humana | somente `preview` |
| `pending` | Depende de decisão comercial/contratual/factual | nunca |
| `conditional` | Depende de autorização externa ou dado não confirmado | nunca |

Para publicar: alterar `status` para `approved` no item correspondente após decisão registrada.

## 1. Aprovado
- Hero: headline, descrição e CTA "Converse com a FLUXO" (`content/site.ts`: `hero`, `ctas[talk-to-fluxo]`, `signature`).
- Ausência de eyebrow acima do H1.
- Os quatro pilares comerciais como oferta (`offering: "approved"`); os **textos** dos serviços ainda são `proposed`.

## 2. Proposto (aguarda revisão de texto)
Apresentação, proposta de valor (redigida a partir da apresentação e dos diferenciais), problemas empresariais, metodologia (4 etapas), diferenciais, CTA final, resumos/descrições/problemas/aplicações/entregáveis dos 4 serviços, FAQ (geral, contratação, desenvolvimento, prazos, sistemas existentes, integrações e perguntas por serviço), página Sobre (Quem somos, visão de engenharia) e CTAs secundários "Conheça os serviços" e "Veja como trabalhamos".

Observações de redação: o resumo de "produtos digitais" foi reduzido a plataformas e aplicações web (a menção a aplicativos móveis e SaaS da estratégia original foi tratada abaixo); o FAQ de prazos não promete prazo.

## 3. Pendente de confirmação
| Item | Decisão necessária |
|---|---|
| FAQ `faq-budget` | Modelos de contratação ativos e forma de apresentar orçamento. Sem valores. |
| FAQ `faq-maintenance` | Período de estabilização, garantia, suporte e SLA. |
| FAQ `faq-intellectual-property` | Cláusula jurídica padrão: titularidade do código, repositórios, infraestrutura, dados. |
| `cs-del-docs-support` | O que inclui "documentação técnica e acompanhamento pós-implantação" e SLA. |
| `ia-app-ai` | A FLUXO oferece automação assistida por IA? Como descrever? |
| `dp-app-mobile` | Aplicativos móveis fazem parte da oferta? (A estratégia citava "Web, SaaS e Mobile"; SaaS foi mantido como proposto.) |

## 4. Condicionado a autorização ou dado
| Item | Condição |
|---|---|
| Projeto Alfa Tabelas (`content/projects.ts`) | Autorização formal do cliente; escopo real entregue, autoria, o que é público (telas/resultados). Registro existe, mas é invisível: `getPublicProjects()` exige `authorization.state === "authorized"` com evidência. |
| Seção "Experiência aplicada" | Ao menos um projeto autorizado. |
| Sobre — Liderança | Nomes, cargos e bios verificadas dos responsáveis; decidir se aparece. |
| Sobre — Localização | Confirmar base (ex.: Campinas — SP), endereço publicável, abrangência. |
| CTA `direct-email` | E-mail comercial definitivo (o código atual usa `contatoagenciafluxo@sejafluxo.com`, sem confirmação) e domínio no Resend. O endereço **não** foi copiado para a camada de conteúdo. |
| Telefone/WhatsApp, razão social, CNPJ, encarregado LGPD | Não incluídos; confirmar antes de criar estrutura própria. |
| Depoimentos legados (Cláudio, anônimo) | Não migrados. Cláudio exige confirmação de identidade e autorização; o anônimo deve ser descartado. |

## 5. Decisões humanas necessárias (resumo)
1. Aprovar ou ajustar os textos `proposed` (ver §2).
2. Definir modelos de contratação, garantia/SLA e cláusula de propriedade intelectual.
3. Confirmar capacidades de IA e mobile.
4. Obter autorização da Alfa Tabelas e validar fatos.
5. Confirmar liderança, localização e canais de contato.
