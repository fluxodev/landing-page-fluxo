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
