# FLUXO 2.0 — Matriz e Estratégia de SEO, AEO e GEO (`SEO-AEO-STRATEGY.md`)

> **Classificação documental**: Especificação estratégica e técnica (`FLX-006`).
> - **Natureza**: Planejamento arquitetural de busca orgânica (SEO), motores de resposta (AEO) e mecanismos generativos (GEO) para o domínio `https://sejafluxo.com`.
> - **Rigor factual**: Não foram inventados volumes de busca, estimativas de tráfego, rankings atuais ou posicionamentos em assistentes de IA.
> - **Restrição desta etapa**: Nenhuma alteração foi realizada em `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, 
ext.config.ts` ou rotas do Next.js; a aplicação em código ocorrerá na etapa de fundação técnica.

---

## 1. Visão Estratégica: Posicionamento Nacional e Recorte Local Condicional

### 1.1. Estratégia nacional (foco primário)
A FLUXO atua em modelo B2B consultivo com capacidade de atendimento remoto em todo o território nacional (`pt-BR`, `areaServed: "BR"`). A arquitetura de páginas foi desenhada para capturar três níveis reais de intenção:

1. **Intenção comercial direta (fundo de funil)**: Empresas procurando uma *software house* ou parceiro de engenharia para *desenvolvimento de software sob medida*, *integração de sistemas*, *criação de produto digital* ou *modernização de sistema legado*.
2. **Intenção de avaliação e confiança (meio de funil)**: Decisores avaliando metodologia de trabalho (`/como-trabalhamos`), perfil técnico da empresa (`/sobre`) e evidências concretas de entrega (`/cases`).
3. **Intenção de esclarecimento técnico-comercial (AEO / dúvidas decisórias)**: Perguntas objetivas sobre quando construir vs comprar SaaS, como integrar ERPs/CRMs existentes, governança de código e evolução pós-entrega.

### 1.2. SEO local para Campinas — SP (condicionado à confirmação institucional)
Atualmente, o repositório principal apresenta dois indícios locais: a menção a `"Campinas"` e `"São Paulo"` no array `keywords` de `app/layout.tsx` e o telefone com DDD `19` (`+55 19 98234-9298`).

- **Condição obrigatória**: Ativar sinais locais apenas após confirmação humana de que Campinas — SP é a base institucional oficial da FLUXO.
- **Execução recomendada se confirmado**:
  - Incluir menção natural e verdadeira à base em Campinas — SP (com atendimento nacional) no rodapé institucional, em `/sobre` e em `/contato`.
  - Estruturar `address` (`addressLocality: "Campinas"`, `addressRegion: "SP"`, `addressCountry: "BR"`) no JSON-LD `Organization` / `ProfessionalService` — informando logradouro completo **somente se** houver endereço comercial público apto a receber correspondência/clientes.
  - Sincronizar dados NAP (*Name, Address, Phone*) com eventual Perfil da Empresa no Google (*Google Business Profile*), caso aplicável.
- **O que NÃO fazer**: Não criar páginas artificiais por cidade ou bairro (*doorway pages* como `/software-house-campinas`, `/software-house-sao-paulo`), prática enquadrada nas políticas de spam do Google Search Central.

---

## 2. Matriz Completa por Rota (12 Rotas Planejadas)

### 2.1. `/` — Homepage
- **Intenção de busca**: Comercial institucional e navegacional (*software sob medida para empresas*, *software house desenvolvimento sob demanda*, *FLUXO software house*).
- **H1 (Aprovado)**: `Software sob medida. Negócios em evolução.`
- **Title sugerido**: `FLUXO | Desenvolvimento de Software Sob Medida e Sistemas` *(57 caracteres)*
- **Meta description sugerida**: `Desenvolvimento de software sob medida, integrações e produtos digitais para transformar processos e acompanhar a evolução do seu negócio. Converse com a FLUXO.` *(160 caracteres)*
- **Tópicos principais**: Proposta de valor central; sinais de gargalo operacional; 4 frentes de atuação (software sob medida, integrações/automação, produtos digitais, modernização); síntese de metodologia; FAQ objetivo; chamada comercial. *(Sem eyebrow "Software house independente" no Hero).*
- **Links internos**: Saída contextual para `/servicos`, para as 4 subpáginas `/servicos/*`, `/como-trabalhamos`, `/sobre`, `/contato` e `/privacidade` (rodapé); link para `/cases` apenas quando publicado.
- **Dados estruturados pertinentes**: `Organization` + `WebSite` (e `FAQPage` estritamente se o bloco de perguntas e respostas estiver 100% visível no HTML da página).
- **CTA**: `Converse com a FLUXO.`
- **Critérios de publicação**: Promoção do Hero *Mineral Glass* (direção aprovada B) pelo Codex, respeito aos budgets (`fontes ≤ 80 KiB`, `JS ≤ 200 KiB`) e validação dos canais de contato.
- **Dependências de conteúdo**: Revisão humana dos textos das seções abaixo da dobra ([CONTENT-STRATEGY.md](CONTENT-STRATEGY.md)).

---

### 2.2. `/sobre` — Institucional
- **Intenção de busca**: Navegacional e avaliação de credibilidade B2B (*quem é a FLUXO*, *software house engenharia sob medida*).
- **H1 sugerido**: `Tecnologia construída com método, clareza e visão de continuidade.`
- **Title sugerido**: `Sobre a FLUXO | Software House de Engenharia Sob Medida` *(55 caracteres)*
- **Meta description sugerida**: `Conheça a visão de engenharia, os princípios técnicos e a forma de atuação da FLUXO no desenvolvimento e evolução de sistemas digitais sob demanda.` *(148 caracteres)*
- **Tópicos principais**: Posicionamento institucional; filosofia de engenharia (*clareza antes do código*, *sobriedade técnica*, *evolução contínua*); liderança técnica / fundadores; modelo de atuação nacional (e base em Campinas — SP se confirmada).
- **Links internos**: `/como-trabalhamos`, `/servicos`, `/cases` (quando ativo) e `/contato`.
- **Dados estruturados pertinentes**: `AboutPage` + referência `@id` à entidade `Organization` (incluindo `founder` / `sameAs` verificados, quando autorizados).
- **CTA**: `Converse com a FLUXO.`
- **Critérios de publicação**: Substituir em definitivo o estado `UnderConstruction` da antiga rota `/about-us` + ativar redirect `308`/`301` de `/about-us` para `/sobre`.
- **Dependências de conteúdo**: Confirmação humana sobre apresentação nominal dos sócios/liderança e localização oficial.

---

### 2.3. `/servicos` — Hub de Serviços
- **Intenção de busca**: Comercial ampla (*serviços de desenvolvimento de software*, *empresa de desenvolvimento de sistemas web e integrações*).
- **H1 sugerido**: `Desenvolvimento de software sob demanda para operações e produtos digitais.`
- **Title sugerido**: `Serviços de Engenharia e Software Sob Demanda | FLUXO` *(53 caracteres)*
- **Meta description sugerida**: `Sistemas sob medida, integrações via API, produtos digitais e modernização de sistemas legados planejados para o contexto real da sua empresa.` *(142 caracteres)*
- **Tópicos principais**: Visão geral das 4 frentes de engenharia; critérios honestos para decidir entre construir do zero, integrar ou modernizar; conexão com a metodologia da FLUXO.
- **Links internos**: Links profundos com âncoras descritivas para `/servicos/software-sob-medida`, `/servicos/integracoes-e-automacao`, `/servicos/produtos-digitais`, `/servicos/modernizacao-de-sistemas`, além de `/como-trabalhamos` e `/contato`.
- **Dados estruturados pertinentes**: `CollectionPage` (ou `WebPage`) + `BreadcrumbList` + `ItemList` referenciando os 4 serviços.
- **CTA**: `Converse com a FLUXO.`
- **Critérios de publicação**: Conteúdo completo aprovado + redirect permanente de `/services` para `/servicos`.
- **Dependências de conteúdo**: Validação do escopo ofertado em cada vertical ([CONTENT-STRATEGY.md](CONTENT-STRATEGY.md)).

---

### 2.4. `/servicos/software-sob-medida` — Vertical 1
- **Intenção de busca**: Comercial específica de alta conversão (*desenvolvimento de software sob medida*, *sistema personalizado para empresa*, *desenvolvimento de sistema web B2B*).
- **H1 sugerido**: `Desenvolvimento de software sob medida para processos reais.`
- **Title sugerido**: `Desenvolvimento de Software Sob Medida para Empresas | FLUXO` *(60 caracteres)*
- **Meta description sugerida**: `Projetamos e desenvolvemos sistemas web, portais e ferramentas internas aderentes às regras de negócio, permissões e fluxos da sua operação.` *(141 caracteres)*
- **Tópicos principais**: Quando softwares de prateleira deixam de atender; tipos de sistemas construídos (painéis operacionais, portais B2B, fluxos internos); comparação objetiva *sob medida vs prateleira*; arquitetura, segurança e evolução; entregáveis do projeto.
- **Links internos**: `/servicos`, `/servicos/integracoes-e-automacao`, `/servicos/modernizacao-de-sistemas`, `/como-trabalhamos`, `/cases/alfa-tabelas` (somente após autorização) e `/contato`.
- **Dados estruturados pertinentes**: `Service` (`serviceType: "Desenvolvimento de software sob medida"`, `provider` apontando para `@id` da `Organization`, `areaServed: "BR"`) + `BreadcrumbList` + `FAQPage` (se houver FAQ específico visível).
- **CTA**: `Converse com a FLUXO sobre seu sistema.` / `Converse com a FLUXO.`
- **Critérios de publicação**: Conteúdo próprio aprofundado (evitando duplicação rasa com a Home) e revisão responsiva.
- **Dependências de conteúdo**: Confirmação de entregáveis técnicos e modelo de acompanhamento pós-implantação.

---

### 2.5. `/servicos/integracoes-e-automacao` — Vertical 2
- **Intenção de busca**: Comercial / resolução de problema técnico (*integração de sistemas via API*, *automação de processos empresariais*, *integrar ERP e CRM*).
- **H1 sugerido**: `Integrações de sistemas e automação de processos operacionais.`
- **Title sugerido**: `Integrações de Sistemas, APIs e Automação | FLUXO` *(49 caracteres)*
- **Meta description sugerida**: `Conectamos ERPs, CRMs, meios de pagamento, bancos de dados e APIs externas para eliminar retrabalho manual e sincronizar dados com segurança.` *(142 caracteres)*
- **Tópicos principais**: Eliminação de redigitação e planilhas intermediárias; desenvolvimento de APIs, webhooks e conectores; tratamento de falhas, filas e auditoria de sincronização; uso criterioso de automação inteligente/IA quando aplicável.
- **Links internos**: `/servicos`, `/servicos/software-sob-medida`, `/servicos/modernizacao-de-sistemas`, `/como-trabalhamos` e `/contato`.
- **Dados estruturados pertinentes**: `Service` + `BreadcrumbList`.
- **CTA**: `Converse com a FLUXO.`
- **Critérios de publicação**: Conteúdo técnico claro sem prometer conectores nativos pré-prontos inexistentes.
- **Dependências de conteúdo**: Validação técnica dos exemplos de cenários de integração que a equipe deseja destacar.

---

### 2.6. `/servicos/produtos-digitais` — Vertical 3
- **Intenção de busca**: Comercial para novos negócios e áreas de inovação (*desenvolvimento de produtos digitais*, *desenvolvimento de plataforma SaaS*, *criação de MVP e aplicativos*).
- **H1 sugerido**: `Engenharia e design para novos produtos digitais.`
- **Title sugerido**: `Desenvolvimento de Produtos Digitais, Web e Mobile | FLUXO` *(58 caracteres)*
- **Meta description sugerida**: `Da definição do escopo essencial ao produto em produção: construímos plataformas SaaS, aplicações web e mobile preparadas para evoluir.` *(136 caracteres)*
- **Tópicos principais**: Recorte de escopo essencial (MVP sustentável sem atalhos descartáveis); arquitetura multiusuário, autenticação e cobrança; experiência de interface clara; ciclos de evolução pós-lançamento *(sem prometer prazos fixos genéricos como "30 dias")*.
- **Links internos**: `/servicos`, `/servicos/software-sob-medida`, `/como-trabalhamos` e `/contato`.
- **Dados estruturados pertinentes**: `Service` + `BreadcrumbList`.
- **CTA**: `Converse com a FLUXO.`
- **Critérios de publicação**: Conteúdo autoral revisado e alinhado à identidade *Mineral Glass*.
- **Dependências de conteúdo**: Confirmação sobre escopo exato de atuação em mobile nativo vs multiplataforma/web app.

---

### 2.7. `/servicos/modernizacao-de-sistemas` — Vertical 4
- **Intenção de busca**: Comercial especializada (*modernização de sistemas legados*, *evolução e refatoração de software*, *atualização de sistema interno*).
- **H1 sugerido**: `Modernização e evolução segura de sistemas em operação.`
- **Title sugerido**: `Modernização e Evolução de Sistemas Legados | FLUXO` *(51 caracteres)*
- **Meta description sugerida**: `Reestruturação gradual de sistemas legados, melhoria de performance, novas APIs e atualização de interface sem paralisar a operação da empresa.` *(144 caracteres)*
- **Tópicos principais**: Riscos de reescritas abruptas vs evolução incremental; diagnóstico de gargalos técnicos; criação de camadas de API, renovação de interface e migração assistida; continuidade operacional.
- **Links internos**: `/servicos`, `/servicos/integracoes-e-automacao`, `/servicos/software-sob-medida`, `/como-trabalhamos` e `/contato`.
- **Dados estruturados pertinentes**: `Service` + `BreadcrumbList`.
- **CTA**: `Converse com a FLUXO.`
- **Critérios de publicação**: Texto técnico aprovado sem promessas genéricas de ganho percentual sem medição.
- **Dependências de conteúdo**: Validação das abordagens de sustentação/migração ofertadas pela equipe.

---

### 2.8. `/cases` — Portfólio e Estudos de Caso
- **Intenção de busca**: Avaliação de prova concreta (*portfólio FLUXO*, *cases de software sob medida*).
- **H1 sugerido**: `Projetos construídos para operações e negócios reais.`
- **Title sugerido**: `Projetos e Estudos de Caso de Software | FLUXO` *(46 caracteres)*
- **Meta description sugerida**: `Conheça projetos e soluções de software sob medida desenvolvidos pela FLUXO, com contexto real de negócio, decisões de arquitetura e entregas.` *(142 caracteres)*
- **Tópicos principais**: Lista curada de estudos de caso aprovados, explicando problema de negócio, solução de engenharia e arquitetura adotada.
- **Links internos**: `/cases/alfa-tabelas` (quando autorizado), `/servicos`, `/como-trabalhamos` e `/contato`.
- **Dados estruturados pertinentes**: `CollectionPage` + `BreadcrumbList`.
- **CTA**: `Converse com a FLUXO.`
- **Critérios de publicação (**BLOQUEIO ATIVO**)**: **Só publicar e indexar `/cases` quando houver pelo menos 1 estudo de caso real formalmente autorizado pelo cliente.** Não publicar página vazia, "em construção" ou apenas com mockups fictícios indexáveis.
- **Dependências de conteúdo**: Autorização formal do case **Alfa Tabelas** (ou outros projetos reais aprovados).

---

### 2.9. `/cases/alfa-tabelas` — Estudo de Caso Alfa Tabelas
- **Intenção de busca**: Prova de experiência real / E-E-A-T e busca nominal pelo case.
- **H1 sugerido**: `Alfa Tabelas: software sob medida aplicado à operação.` *(ajustar ao escopo exato validado)*
- **Title sugerido**: `Case Alfa Tabelas | Software Sob Medida na Prática | FLUXO` *(58 caracteres)*
- **Meta description sugerida**: `Veja como a FLUXO estruturou e desenvolveu uma solução sob medida para o contexto operacional da Alfa Tabelas.` *(110 caracteres — expandir após validação dos fatos autorizados)*
- **Tópicos principais**: Contexto da empresa cliente; desafio operacional anterior; decisões de engenharia e interface tomadas pela FLUXO; entregáveis implantados; aprendizados e evolução.
- **Links internos**: `/cases`, `/servicos/software-sob-medida`, `/como-trabalhamos` e `/contato`.
- **Dados estruturados pertinentes**: `Article` (ou `WebPage` de estudo de caso, com `author`/`publisher` apontando para `Organization` FLUXO e `about` descrevendo o escopo técnico) + `BreadcrumbList`.
- **CTA**: `Converse com a FLUXO.`
- **Critérios de publicação (**BLOQUEIO ESTRITO**)**: **Proibido publicar, rotear ou incluir no sitemap sem autorização expressa da Alfa Tabelas e aprovação humana integral do texto e imagens.**
- **Dependências de conteúdo**: Escopo real autorizado, descrição validada pelo cliente, eventuais telas reais (ou diagramas autorizados) e aprovação jurídica/comercial.

---

### 2.10. `/como-trabalhamos` — Metodologia e Governança de Projeto
- **Intenção de busca**: Meio/fundo de funil para compradores cautelosos (*como funciona contratar uma software house*, *processo de desenvolvimento de software sob medida*).
- **H1 sugerido**: `Do diagnóstico técnico à evolução contínua em produção.`
- **Title sugerido**: `Como Trabalhamos | Processo de Engenharia de Software | FLUXO` *(61 caracteres)*
- **Meta description sugerida**: `Entenda como a FLUXO conduz projetos de software sob medida: diagnóstico, definição de escopo, ciclos de validação, entrega segura e evolução.` *(143 caracteres)*
- **Tópicos principais**: Detalhamento das 4 etapas (Diagnóstico, Arquitetura e Escopo, Construção e Validação, Implantação e Evolução); ritos de comunicação e acompanhamento; qualidade de código, segurança e testes; transição para operação.
- **Links internos**: `/servicos`, `/sobre`, `/contato` e subpáginas `/servicos/*`.
- **Dados estruturados pertinentes**: `WebPage` + `BreadcrumbList` (não utilizar `HowTo` visando rich result, pois o Google descontinuou rich results de `HowTo`).
- **CTA**: `Converse com a FLUXO.`
- **Critérios de publicação**: Aprovação da narrativa de processo e alinhamento com o fluxo comercial real da equipe.
- **Dependências de conteúdo**: Confirmação dos ritos de acompanhamento, homologação e governança contratual.

---

### 2.11. `/contato` — Conversão Comercial
- **Intenção de busca**: Transacional / navegacional direta (*contato FLUXO*, *orçamento software sob medida*).
- **H1 sugerido**: `Converse com a FLUXO sobre o seu projeto.`
- **Title sugerido**: `Contato | Converse sobre seu Projeto de Software | FLUXO` *(56 caracteres)*
- **Meta description sugerida**: `Fale com a FLUXO sobre desenvolvimento de software sob medida, integrações ou evolução de sistemas. Compartilhe seu contexto e agende uma conversa.` *(148 caracteres)*
- **Tópicos principais**: Formulário objetivo conectado ao Resend; canais diretos confirmados (e-mail e telefone/WhatsApp se validados); explicação breve de como funciona a primeira conversa de diagnóstico; aviso de privacidade.
- **Links internos**: `/servicos`, `/como-trabalhamos` e `/privacidade`.
- **Dados estruturados pertinentes**: `ContactPage` + `BreadcrumbList` + `contactPoint` em `Organization`.
- **CTA**: `Enviar mensagem` (formulário) / canais diretos de contato.
- **Critérios de publicação**: Formulário funcional com entrega Resend validada em produção (ou fallback explícito e íntegro) + redirecionamento permanente da rota legada `/quote` para `/contato`.
- **Dependências de conteúdo**: Validação do e-mail comercial definitivo, telefone/WhatsApp e texto de consentimento/aviso LGPD.

---

### 2.12. `/privacidade` — Política de Privacidade e LGPD
- **Intenção de busca**: Institucional, conformidade legal (LGPD — Lei nº 13.709/2018) e confiança corporativa.
- **H1 sugerido**: `Política de Privacidade e Proteção de Dados.`
- **Title sugerido**: `Política de Privacidade | FLUXO` *(31 caracteres)*
- **Meta description sugerida**: `Saiba como a FLUXO coleta, utiliza e protege dados pessoais enviados pelo site institucional e canais de contato, em conformidade com a LGPD.` *(142 caracteres)*
- **Tópicos principais**: Identificação do controlador (razão social/CNPJ); quais dados são coletados no formulário de contato e logs técnicos; finalidade estrita de atendimento comercial; compartilhamento com operadores técnicos (ex.: hospedagem e serviço de envio de e-mail transacional Resend); retenção, direitos do titular e canal de contato para privacidade.
- **Links internos**: `/` e `/contato`.
- **Dados estruturados pertinentes**: `WebPage` + `BreadcrumbList`.
- **CTA**: Canal de e-mail para solicitações relativas a dados pessoais.
- **Critérios de publicação**: Obrigatória antes ou simultaneamente à entrada em produção do formulário de captura de dados pessoais.
- **Dependências de conteúdo**: Razão social, CNPJ, definição de cookies/analytics eventualmente adotados e aprovação jurídica humana.

---

## 3. Fundação Técnica de SEO (Especificação para Implementação Futura)

### 3.1. Canonical URLs
- Definir `metadataBase: new URL("https://sejafluxo.com")` no layout raiz.
- Declarar `alternates.canonical` explícito em cada rota indexável, utilizando URL canônica limpa, em HTTPS, sem barra final nas rotas internas (ex.: `https://sejafluxo.com/servicos/software-sob-medida`) e `https://sejafluxo.com/` na raiz.
- Garantir no provedor de hospedagem/DNS redirecionamento único (`308` ou `301`) entre `www.sejafluxo.com` e `sejafluxo.com`, evitando duplicidade de host.

### 3.2. Sitemap (`app/sitemap.ts`)
- Incluir **exclusivamente** rotas efetivamente publicadas, com status HTTP `200`, canônicas e com conteúdo definitivo.
- **Jamais incluir** no `sitemap.xml`:
  - Rotas legadas redirecionadas (`/about-us`, `/services`, `/quote`);
  - Rotas com placeholder `UnderConstruction`;
  - Rotas experimentais (`/prototype/*`);
  - `/cases` ou `/cases/alfa-tabelas` enquanto não houver autorização formal.
- Utilizar datas reais de revisão (`lastModified` fixado por atualização editorial real, evitando carimbar artificialmente 
ew Date()` a cada requisição se não houve alteração de conteúdo).

### 3.3. `robots.txt` (`app/robots.ts`)
- Manter rastreamento aberto (`allow: '/'`) para mecanismos de busca e rastreadores legítimos de pesquisa/citação (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`), pois bloquear rastreadores de busca impede exibição tanto na SERP tradicional quanto em respostas com link de atribuição.
- Bloquear rotas não públicas ou de laboratório caso coexistam no repositório (`disallow: ['/prototype/', '/api/']`).
- Declarar `sitemap: 'https://sejafluxo.com/sitemap.xml'`.
- Nas rotas de laboratório (quando existentes localmente/preview), manter `robots: { index: false, follow: false }`.

### 3.4. Open Graph e Social Cards
- Substituir a atual `public/og.png` (que exibe o símbolo antigo azul/roxo em fundo transparente) por uma imagem **opaca** `1200 × 630 px` na paleta **Mineral Flow** (`#0B141B`, assinatura `09-Logo-horizontal-fundos-escuros.png` e título em Inter Semibold), conforme [BRAND-ASSETS.md](BRAND-ASSETS.md).
- Alinhar `openGraph.title`, `openGraph.description`, `openGraph.siteName: "FLUXO"`, `openGraph.locale: "pt_BR"` e `twitter.card: "summary_large_image"` com a mensagem real de cada página.
- Remover `keywords` legadas de `app/layout.tsx` durante a refatoração de metadados (o Google Search Central documenta oficialmente que a meta tag `keywords` não é utilizada no ranqueamento).

### 3.5. Plano de Redirecionamentos das Rotas Antigas (
ext.config.ts`)

| Rota antiga existente no repositório | Rota nova planejada | Tipo HTTP | Condição de ativação |
|---|---|---|---|
| `/about-us` | `/sobre` | `308 Permanent Redirect` (`permanent: true`) | Ativar no mesmo commit em que `/sobre` for publicada sem `UnderConstruction` |
| `/services` | `/servicos` | `308 Permanent Redirect` (`permanent: true`) | Ativar no mesmo commit em que `/servicos` for publicada sem `UnderConstruction` |
| `/quote` | `/contato` | `308 Permanent Redirect` (`permanent: true`) | Ativar no mesmo commit em que `/contato` substituir `/quote` e todos os links internos (`Header`, `Footer`, CTAs) forem atualizados |

> **Regra importante**: Atualizar 100% dos `<Link href="...">` internos para apontar diretamente para as rotas novas (`/sobre`, `/servicos`, `/contato`), nunca encadeando navegação interna através de redirecionamentos.

---

## 4. Diretrizes de AEO, GEO e E-E-A-T

### 4.1. AEO (Answer Engine Optimization)
Para facilitar extração fiel de respostas em *featured snippets*, buscas conversacionais e resumos assistidos por IA:
- Estruturar subtítulos (`H2` / `H3`) que reflitam dúvidas reais de decisores técnicos e comerciais (ex.: *Quando criar software sob medida em vez de usar SaaS pronto?*).
- Iniciar cada seção explicativa com uma resposta direta e autossuficiente de **40 a 60 palavras** antes do aprofundamento técnico.
- Utilizar listas estruturadas (`<ul>`, `<ol>`) para etapas de processo e tabelas HTML semânticas (`<table>`) para comparações objetivas de critérios técnicos.
- Garantir **paridade total** entre qualquer marcação `FAQPage` ou `Service` em JSON-LD e o texto visível na página.

### 4.2. GEO (Generative Engine Optimization)
Para que modelos generativos compreendam a entidade **FLUXO** sem ambiguidade ou distorção:
- **Consistência de entidade**: Manter grafia padronizada (**FLUXO**), domínio (`sejafluxo.com`), definição clara de categoria (*software house brasileira especializada em desenvolvimento de software sob medida, integrações e produtos digitais*) e conexão consistente entre site oficial e perfis institucionais verificados (`sameAs` para LinkedIn/GitHub oficiais quando confirmados).
- **Renderização Server-Side limpa**: Graças à diretriz *Server Components First* ([../AGENTS.md](../AGENTS.md)), todo o conteúdo textual, cabeçalhos e links são entregues diretamente no HTML inicial, sem depender de execução de JavaScript pesado ou WebGL para leitura por crawlers.
- **Linguagem factual e verificável**: Textos objetivos que descrevem escopo, arquitetura e método têm maior clareza semântica do que adjetivos publicitários vagos.

### 4.3. Evidências de experiência real (E-E-A-T sem métricas inventadas)
Em mercados B2B de engenharia de software, autoridade e confiança são construídas sem recorrer a números fictícios por meio de:
1. **Explicitação do método real**: Documentar com precisão técnica como ocorrem diagnóstico, recorte de escopo, validação, controle de versão, testes e entrada em produção (`/como-trabalhamos`).
2. **Transparência sobre limites e escolhas**: Explicar abertamente quando **não** vale a pena construir um sistema do zero e quando uma integração resolve melhor o problema.
3. **Identificação institucional verificável**: Razão social, CNPJ, localização confirmada, canais reais de contato e apresentação verdadeira dos responsáveis técnicos em `/sobre`.
4. **Estudos de caso reais autorizados**: Publicação futura de `/cases/alfa-tabelas` descrevendo contexto real, decisões de engenharia e entregáveis verificáveis, estritamente após aprovação do cliente.

---

## 5. Distinção Técnica: Boas Práticas Consolidadas vs Abordagens Experimentais

Fundamentado nas diretrizes públicas do **Google Search Central** (incluindo documentação oficial sobre *AI features and your website*, dados estruturados `Organization` e `FAQPage`) e especificações **Schema.org**:

| Prática / Recurso | Classificação | Base técnica e implicação para o projeto |
|---|---|---|
| **HTML semântico SSR, rastreabilidade, `canonical`, `sitemap.xml` e redirecionamentos permanentes** | **Consolidada (Essencial)** | Base oficial de indexação e elegibilidade tanto para resultados orgânicos clássicos quanto para *AI Overviews* / *AI Mode* do Google. |
| **Core Web Vitals (`LCP ≤ 2,5s`, `INP ≤ 200ms`, `CLS ≤ 0,1`) e responsividade mobile** | **Consolidada (Essencial)** | Critério documentado de experiência de página no Google Search e requisito direto dos budgets de [../AGENTS.md](../AGENTS.md). |
| **Elegibilidade para recursos de IA do Google (*AI Overviews / AI Mode*)** | **Consolidada (Fato oficial)** | Segundo o Google Search Central, **não existem tags especiais nem schemas exclusivos de IA**: páginas indexáveis, elegíveis para snippet e com conteúdo útil centrado em pessoas já são elegíveis para citação. |
| **JSON-LD `Organization`, `Service`, `BreadcrumbList`, `ContactPage`** | **Consolidada** | Desambigua a entidade, hierarquia de navegação e serviços prestados perante buscadores e grafos de conhecimento, desde que reflita fielmente o texto visível. |
| **JSON-LD `FAQPage`** | **Consolidada com restrição de SERP** | O Google restringiu a exibição visual de *FAQ rich results* na SERP tradicional principalmente a sites governamentais e de saúde, mas o vocabulário `FAQPage` permanece válido no Schema.org para clareza estrutural — **somente se 100% das perguntas e respostas estiverem visíveis na página**. Nunca inserir FAQs ocultas apenas em JSON-LD. |
| **Meta tag `keywords`** | **Obsoleta (Remover na fundação)** | Ignorada oficialmente pelo Google Search; não agrega valor e expõe lista estática desnecessária. |
| **Formatação orientada a síntese generativa (respostas diretas de 40–60 palavras + tabelas comparativas)** | **Boa prática editorial / Emergente (AEO/GEO)** | Melhora escaneabilidade humana, acessibilidade cognitiva e facilita extração contextual por sistemas de resposta, embora não garanta citação automática. |
| **Arquivo `/llms.txt`** | **Experimental (Opcional / Não prioritário)** | Proposta comunitária recente; não é requisito oficial do Google Search Central nem possui comprovação consolidada de uso pelos principais indexadores comerciais. Não priorizar sobre HTML semântico, sitemap e conteúdo real. |

## Decisão de rota — 30/11/2026
O responsável aprovou /cases como rota canônica, substituindo a proposta /projetos. Páginas individuais previstas: /cases/korus e /cases/une. A implementação atual é uma prévia restrita a development, com noindex e autorização comercial pendente. Não há redirecionamentos nesta etapa.
