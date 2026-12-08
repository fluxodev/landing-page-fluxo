# FLUXO 2.0 — Aprovação de conteúdo — Lote 02

> **Aplicação do Lote 03 — fechamento em 04/12/2026:** aprovações abaixo integradas ao código e verificadas localmente, respeitando os ajustes expressos. Registro técnico: [seo-integration](handoffs/seo-integration.md). Sem publicação externa; métricas/narrativas PT preservadas; pendências factuais/externas/contratuais não promovidas.

Preparado em 02/12/2026; fechamento técnico local em 03/12/2026 (America/Sao_Paulo) · executor: OpenAI Codex · branch feat/fluxo-2.0-homepage · base 76705d5 + lote anterior não commitado.

Esta é a **interface única de revisão editorial** do Lote 02. Nenhuma caixa marcada, recomendação ou texto preparado significa aprovação. Registre aqui os IDs aprovados, ajustes e restrições; a aplicação de aprovações no código requer etapa posterior autorizada. Handoffs e plano registram estado técnico, não decisões editoriais paralelas.

- PT aprovado antes deste lote permanece publicado sem alterações. H1/CTA/Genesis da home e dados, métricas e narrativas de Cases foram preservados.
- Todos os textos PT novos e traduções EN são **proposed**. Inglês continua 404, fora do sitemap/hreflang, sem seletor público. Serviços segue noindex e menu público fechado.
- Preview: iniciar localmente com `npm run dev -- --hostname localhost --port 3000` e abrir `/servicos`. Só `NODE_ENV=development` exibe as propostas. Em build de produção, a página conserva apenas o conteúdo aprovado anterior. Query strings não liberam drafts.
- A home não recebe nesta etapa as propostas abaixo: elas estão preparadas em dados para revisão. Alterações de composição de Serviços aguardam aprovação artística separada do aceite técnico.
- Fontes: Master Strategy §§02/05/07/14/17/19; G1; conteúdo e handoff vigentes; manual da marca v1 (tom direto, humano e preciso). A estratégia antiga de doze páginas não é executável.
- Ofertas confirmadas e textos aprovados são decisões diferentes. Auditoria não converte confirmação interna em evidência independente de resultado, nem autorização do responsável da FLUXO em documento de consentimento da cliente.

## Decisões supervenientes do fundador — Lote 03, 03/12/2026

Autorização explícita recebida para implementação e homologação **local**, sem deploy. As seções originais abaixo preservam a proposta revisada; seus rótulos históricos “proposed/pendente” são substituídos somente nos itens cobertos pela decisão a seguir.

| IDs / campos | Decisão e alcance |
|---|---|
| SVC-* dos seis IDs canônicos; PAGE-services-*; CONTRACT-* | Textos comerciais PT/EN e composição aprovados. Condições individuais continuam definidas em contrato; `cs-del-docs-support` permanece pending, sem SLA automático. |
| HOME-hero-description | Aplicar a redação exata PT/EN do Lote 03, que prevalece sobre a proposta original. H1 e CTA PT preservados. |
| HOME-footer-subtitle, HOME-solutions-heading; SVC-*.homeTitle/homeSummary | Aplicar apresentação dos dois eixos, subtítulo e seis cards derivados do catálogo, na ordem aprovada. ERP e IA continuam capacidades, sem cards/rotas próprios. |
| FAQ-home (4) e FAQ-services (14) | Distribuição aprovada; acrescentar ERP, IA e aplicativos em Serviços. Demais candidatas não têm publicação automática. |
| FAQ-faq-intellectual-property | Aplicar a resposta exata PT/EN do Lote 03: entrega de código priorizada, titularidade e dados definidos individualmente em contrato; não significa cessão universal. |
| EN-* e META-* | Traduções aprovadas; titles/descriptions/H1 explícitos do Lote 03 prevalecem. Fatos, métricas, nomes próprios e autorizações continuam canônicos. |
| CONTACT-* | Nove opções e interface/validações PT/EN autorizadas; preservar aliases da API e privacidade. Canal de e-mail ainda condicional. |
| FACT-*, METRIC-* | Fundador confirma expressamente confiabilidade e preservação dos indicadores existentes. Não há nova verificação independente, fonte/período/metodologia ou autorização externa presumida. Classificações ainda não confirmadas continuam pendentes. Alternativas de remoção/estimativa não foram aprovadas. |
| Rotas e mensuração | Seis slugs e mapa 308/404 aprovados; GA4/GSC aprovados. Habilitação local depende da completude técnica; coleta real depende de configuração, privacidade e consentimento. |

Esta decisão não aprova depoimentos, fatos novos, autorizações externas, hospedagem, suporte contínuo ou SLAs pendentes. Registro técnico e evidências finais em `handoffs/seo-integration.md`.

## Como revisar

Para cada ID, registrar **PT: aprovar/ajustar/pendente; EN: aprovar/ajustar/pendente; fatos/contratos: confirmados/pendentes**. Pode aprovar um campo sem aprovar os demais; IDs de linhas permitem precisão. Não alterar status da rota nem publicar automaticamente a partir deste documento.

## 1. Resumo de decisões pendentes

| Grupo | IDs | Decisão requerida |
|---|---|---|
| Oferta e Serviços | SVC-*, PAGE-services-*, CONTRACT-* | Redação PT, equivalência EN, composição e condições contratuais |
| Home | HOME-* | Texto de apoio, seis cards, FAQ candidata e subtítulo do footer; H1/CTA PT ficam iguais |
| AEO | FAQ-* | Seleção por página, texto PT/EN; propriedade intelectual continua bloqueada |
| Traduções atuais | EN-* | Revisão linguística e factual; nenhuma liberação de rota |
| Cases | FACT-*, METRIC-* | Natureza/papel, autorização, evidências e tratamento de alegações |
| SEO editorial | META-* | Titles/descriptions/H1 propostos, sem integrar builders neste lote |
| Contato | CONTACT-* | Revisão das mensagens e integração posterior na SEO-008 |


## 2. Titles, descriptions e headings por página

Propostas para SEO-006/011; não consumidas pelos builders ou metadata das rotas. Slugs EN seguem provisórios. H1 novo de Cases é somente alternativa editorial, sem alteração pública.

### META-home-title

**Página:** /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sistemas sob medida para empresas | Fluxo

**Proposto PT:**

Software house em Campinas | FLUXO

**Tradução EN:**

Software Development Company in Brazil | FLUXO

**Justificativa:** Ajustar intenção de busca à página, com os dois eixos comerciais e sem promessas de resultado.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### META-home-description

**Página:** /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** A Fluxo desenvolve sistemas sob medida para simplificar processos, conectar informações e apoiar a evolução da sua empresa.

**Proposto PT:**

Software sob medida, integrações, aplicativos, sites profissionais e landing pages. FLUXO: software house em Campinas com atendimento a empresas de todo o Brasil.

**Tradução EN:**

FLUXO develops custom software, integrations, mobile apps, professional websites and landing pages. Based in Campinas, working with businesses operating in Brazil.

**Justificativa:** Ajustar intenção de busca à página, com os dois eixos comerciais e sem promessas de resultado.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### META-home-h1

**Página:** /  
**Status:** PT approved (mantido); EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Software sob medida. Negócios em evolução.

**Proposto PT:**

Software sob medida. Negócios em evolução.

**Tradução EN:**

Custom software. Evolving businesses.

**Justificativa:** Preservar o H1 aprovado; revisar somente a tradução.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### META-services-title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Serviços | Fluxo

**Proposto PT:**

Software sob medida e criação de sites | FLUXO

**Tradução EN:**

Custom Software and Website Development | FLUXO

**Justificativa:** Ajustar intenção de busca à página, com os dois eixos comerciais e sem promessas de resultado.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### META-services-description

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Descrição herdada do layout; sem descrição própria aprovada.

**Proposto PT:**

Conheça os serviços da FLUXO: sistemas personalizados, integrações, automação, aplicativos, manutenção, sites institucionais e landing pages. Orçamento conforme escopo.

**Tradução EN:**

Explore custom business systems, API integration, automation, mobile apps, maintenance, websites and landing pages from FLUXO in Brazil. Proposals are scoped to your needs.

**Justificativa:** Ajustar intenção de busca à página, com os dois eixos comerciais e sem promessas de resultado.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### META-services-h1

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Serviços

**Proposto PT:**

Software sob medida e presença digital para o seu negócio.

**Tradução EN:**

Custom software and digital presence for your business.

**Justificativa:** Ajustar intenção de busca à página, com os dois eixos comerciais e sem promessas de resultado.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### META-cases-title

**Página:** /cases  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Cases e experiências digitais | Fluxo

**Proposto PT:**

Projetos e experiências digitais | FLUXO

**Tradução EN:**

Digital Projects and Experience | FLUXO

**Justificativa:** Ajustar intenção de busca à página, com os dois eixos comerciais e sem promessas de resultado.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### META-cases-description

**Página:** /cases  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Empresas que conectam pessoas, simplificam operações e transformam necessidades de negócio em novas oportunidades.

**Proposto PT:**

Conheça projetos e experiências digitais apresentados pela FLUXO, com contexto, desafios e soluções descritos para cada trabalho.

**Tradução EN:**

Explore digital projects and experience presented by FLUXO, with context, challenges and the solutions described for each initiative.

**Justificativa:** Ajustar intenção de busca à página, com os dois eixos comerciais e sem promessas de resultado.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### META-cases-h1

**Página:** /cases  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Solucionamos dores e criamos oportunidades reais.

**Proposto PT:**

Projetos e experiências digitais.

**Tradução EN:**

Digital projects and experience.

**Justificativa:** Ajustar intenção de busca à página, com os dois eixos comerciais e sem promessas de resultado.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### Mapa de headings da proposta

| Página | Hierarquia proposta | Observação |
|---|---|---|
| Home | H1 atual; H2 Software e presença digital; demais seções atuais preservadas | Preparação em dados, sem substituição no HTML |
| Serviços | H1 da proposta; H2 Engenharia de software; H3 quatro grupos; H2 Presença digital; H3 sites e landing pages; H2 Consultoria; H3 etapas; H2 FAQ; H3 perguntas; H2 CTA final | Subtítulos de problemas/aplicações/entregas em H4 |
| Cases | H1 atual permanece; H2 Alfa/Korus/UNE; H3 narrativas e indicadores atuais | H1 alternativo acima e classificações abaixo são propostas, não mudanças |

## 3. Página de Serviços — seis grupos em uma única URL

Os textos atuais abaixo são os que a composição anterior pode exibir, derivados dos cards aprovados da home. O catálogo detalhado anterior tinha quatro propostas e duas lacunas, sem aprovação pública. O novo catálogo permanece proposto. Aplicações são possibilidades, não cases nem garantias. Auditoria, segurança, consultoria, Cloud e DevOps não criam novos IDs de serviço.

### SVC-custom-software

**Página:** /servicos; cards candidatos em /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: conteúdo do grupo, tradução e eventual publicação futura. Linha cs-del-docs-support continua pending; não aprovar SLA por inferência.

**Atual:** Título: Software sob medida. ERP sob medida: Centralizar informações, processos e operações em uma solução adaptada ao negócio.

**Proposto PT:**

**H3:** Desenvolvimento de software sob medida

**Resumo:** Sistemas personalizados para organizar processos, conectar informações e acompanhar as regras do seu negócio.

**Para quem:** Para empresas com fluxos próprios, informações dispersas ou limitações nas ferramentas atuais.

Desenvolvemos sistemas web a partir da rotina de quem vai utilizá-los. O trabalho começa pelo entendimento dos processos, dos acessos necessários e das ferramentas que já fazem parte da operação.

Transformar planilhas em um sistema é uma possibilidade quando o controle manual deixa de atender ao negócio. A avaliação também considera integrar ou adaptar ferramentas existentes antes de propor uma construção do zero.

**Problemas:**
- `cs-problem-spreadsheets`: Informações divididas entre planilhas, e-mails e conversas.
- `cs-problem-rules`: Regras, cálculos ou permissões que uma ferramenta pronta não atende bem.

**Possibilidades de aplicação:**
- `cs-app-b2b-portals`: Portais B2B e áreas de clientes.
- `cs-app-internal`: Sistemas web de gestão e operação.
- `cs-app-approvals`: Fluxos de aprovação e painéis de acompanhamento.
- `cs-app-commercial`: Controles comerciais com regras específicas.

**O que pode compor o trabalho:**
- `cs-del-discovery`: Mapeamento de processos e prioridades.
- `cs-del-architecture`: Planejamento técnico e desenvolvimento conforme escopo.
- `cs-del-ui`: Interface e validações com as pessoas responsáveis pelo uso.
- `cs-del-docs-support`: Documentação técnica e acompanhamento pós-implantação. **[pending: não renderizado; confirmar inclusão/SLA]**

**Card candidato da home:** Software sob medida — Sistemas personalizados para organizar a operação e transformar controles manuais em fluxos de trabalho.

**Tradução EN:**

**H3:** Custom software development

**Resumo:** Custom business systems that organize processes, connect information and reflect the way your company works.

**Para quem:** For businesses with specific workflows, fragmented information or limitations in their current tools.

We develop web-based systems around the daily work of their users. We begin by understanding processes, access requirements and the tools already in use.

Replacing spreadsheets with a system can be appropriate when manual controls no longer meet business needs. We also assess whether integrating or adapting existing tools makes more sense than building from scratch.

**Problemas:**
- `cs-problem-spreadsheets`: Information spread across spreadsheets, email and conversations.
- `cs-problem-rules`: Business rules, calculations or permissions that off-the-shelf tools do not handle well.

**Possibilidades de aplicação:**
- `cs-app-b2b-portals`: B2B portals and customer areas.
- `cs-app-internal`: Web-based management and operational systems.
- `cs-app-approvals`: Approval workflows and operational dashboards.
- `cs-app-commercial`: Business management tools with specific rules.

**O que pode compor o trabalho:**
- `cs-del-discovery`: Process mapping and prioritization.
- `cs-del-architecture`: Technical planning and development within the agreed scope.
- `cs-del-ui`: Interface design and validation with the people who will use it.
- `cs-del-docs-support`: Technical documentation and post-launch support. **[pending: não renderizado; confirmar inclusão/SLA]**

**Card candidato da home:** Custom software — Custom business systems that organize operations and turn manual controls into workflows.

**Justificativa:** Cobrir a oferta autorizada no agrupamento estável, com problemas, público, possibilidades e limites. IDs e slugs existentes preservados.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### SVC-integration-automation

**Página:** /servicos; cards candidatos em /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: conteúdo do grupo, tradução e eventual publicação futura. Linha cs-del-docs-support continua pending; não aprovar SLA por inferência.

**Atual:** Título: Integrações e automações. Soluções com inteligência artificial: Aplicar inteligência artificial a necessidades reais da operação empresarial. Integrações e automação: Conectar ferramentas, reduzir tarefas manuais e organizar fluxos de informação.

**Proposto PT:**

**H3:** Integração de sistemas e automação de processos empresariais

**Resumo:** Conectamos ferramentas e automatizamos etapas repetitivas para dar continuidade aos fluxos de informação.

**Para quem:** Para equipes que repetem cadastros, conciliam informações entre sistemas ou dependem de tarefas manuais recorrentes.

Avaliamos como os sistemas atuais podem trocar dados por APIs, webhooks ou rotinas de sincronização. A viabilidade depende dos acessos disponíveis, das permissões e das condições das plataformas envolvidas.

A automação é desenhada em torno do processo: o que inicia uma tarefa, quais regras precisam ser respeitadas e como acompanhar falhas. O uso de IA é avaliado quando fizer sentido para a necessidade identificada.

**Problemas:**
- `ia-problem-retyping`: Digitação repetida da mesma informação em ferramentas diferentes.
- `ia-problem-isolated`: Dados que precisam ser conferidos e sincronizados manualmente.

**Possibilidades de aplicação:**
- `ia-app-sync`: Sincronização de cadastros, pedidos e notificações.
- `ia-app-systems`: Integração de APIs, ERP, CRM e meios de pagamento.
- `ia-app-ai`: Automação assistida por IA, quando adequada ao processo e aos dados disponíveis.

**O que pode compor o trabalho:**
- `ia-del-apis`: Conectores e rotinas definidos após avaliação técnica.
- `ia-del-traceability`: Tratamento de falhas e acompanhamento dos fluxos conforme o escopo.

**Card candidato da home:** Integrações e automação — Conexão entre ferramentas e automação de processos empresariais, conforme a viabilidade de cada integração.

**Tradução EN:**

**H3:** System integration and business process automation

**Resumo:** We connect tools and automate repetitive steps to keep information flowing between systems.

**Para quem:** For teams repeating data entry, reconciling information across systems or relying on recurring manual tasks.

We assess how existing systems can exchange data through APIs, webhooks or synchronization routines. Feasibility depends on available access, permissions and the terms of the platforms involved.

Automation follows the process: what starts a task, which rules apply and how failures are monitored. AI is considered when it fits the identified need.

**Problemas:**
- `ia-problem-retyping`: Repeated data entry across different tools.
- `ia-problem-isolated`: Data that must be checked and synchronized manually.

**Possibilidades de aplicação:**
- `ia-app-sync`: Synchronization of records, orders and notifications.
- `ia-app-systems`: Integration of APIs, ERP, CRM and payment platforms.
- `ia-app-ai`: AI-assisted automation when appropriate for the process and the available data.

**O que pode compor o trabalho:**
- `ia-del-apis`: Connectors and routines defined after technical assessment.
- `ia-del-traceability`: Error handling and workflow monitoring within the agreed scope.

**Card candidato da home:** Integration and automation — Connections between tools and business process automation, subject to technical feasibility.

**Justificativa:** Cobrir a oferta autorizada no agrupamento estável, com problemas, público, possibilidades e limites. IDs e slugs existentes preservados.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### SVC-digital-products

**Página:** /servicos; cards candidatos em /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: conteúdo do grupo, tradução e eventual publicação futura. Linha cs-del-docs-support continua pending; não aprovar SLA por inferência.

**Atual:** Título: Produtos digitais. Aplicativos e plataformas: Transformar ideias em experiências digitais e produtos preparados para evoluir. Produtos digitais: Desenvolver plataformas, MVPs e soluções digitais alinhadas aos objetivos do negócio.

**Proposto PT:**

**H3:** Desenvolvimento de aplicativos e plataformas digitais

**Resumo:** Aplicativos mobile, plataformas SaaS e MVPs construídos a partir das prioridades do produto.

**Para quem:** Para empresas e empreendedores que precisam lançar um produto digital ou evoluir uma plataforma existente.

Apoiamos a definição do escopo e o desenvolvimento de produtos digitais. Aplicativos mobile, plataformas web e serviços SaaS são avaliados conforme o público, os recursos necessários e o contexto de uso.

Um MVP organiza uma primeira versão em torno das hipóteses mais importantes do produto. Funcionalidades, integrações e etapas de validação são combinadas para o projeto, sem prazo universal de lançamento.

**Problemas:**
- `dp-problem-scope`: Ideia de produto que precisa ganhar escopo e prioridades.
- `dp-problem-complexity`: Muitas funcionalidades antes de validar a necessidade principal.

**Possibilidades de aplicação:**
- `dp-app-saas`: Plataformas SaaS e áreas de operação.
- `dp-app-web`: Aplicações web e plataformas de serviços.
- `dp-app-mobile`: Aplicativos mobile, com plataformas e distribuição definidas no projeto.
- `dp-app-mvp`: MVPs para avaliar uma proposta de produto com usuários.

**O que pode compor o trabalho:**
- `dp-del-scope`: Priorização do escopo e dos fluxos principais.
- `dp-del-app`: Desenvolvimento e validação da versão contratada.

**Card candidato da home:** Aplicativos e produtos digitais — Aplicativos mobile, plataformas SaaS e MVPs com prioridades definidas para o contexto do produto.

**Tradução EN:**

**H3:** Mobile app and digital platform development

**Resumo:** Mobile apps, SaaS platforms and MVPs built around product priorities.

**Para quem:** For businesses and founders launching a digital product or evolving an existing platform.

We support product scoping and development. Mobile apps, web platforms and SaaS services are assessed according to their audience, required features and usage context.

An MVP focuses an initial version on the product’s most important hypotheses. Features, integrations and validation steps are agreed for each project, with no universal launch timeline.

**Problemas:**
- `dp-problem-scope`: A product idea that needs a defined scope and priorities.
- `dp-problem-complexity`: Too many features before validating the core need.

**Possibilidades de aplicação:**
- `dp-app-saas`: SaaS platforms and operational tools.
- `dp-app-web`: Web applications and service platforms.
- `dp-app-mobile`: Mobile applications, with platforms and distribution agreed for the project.
- `dp-app-mvp`: MVPs to evaluate a product proposition with users.

**O que pode compor o trabalho:**
- `dp-del-scope`: Prioritization of scope and key user flows.
- `dp-del-app`: Development and validation of the agreed version.

**Card candidato da home:** Apps and digital products — Mobile apps, SaaS platforms and MVPs with priorities defined for the product context.

**Justificativa:** Cobrir a oferta autorizada no agrupamento estável, com problemas, público, possibilidades e limites. IDs e slugs existentes preservados.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### SVC-systems-modernization

**Página:** /servicos; cards candidatos em /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: conteúdo do grupo, tradução e eventual publicação futura. Linha cs-del-docs-support continua pending; não aprovar SLA por inferência.

**Atual:** Título: Manutenção e evolução. Modernização de sistemas: Evoluir softwares existentes considerando arquitetura, segurança e manutenção.

**Proposto PT:**

**H3:** Manutenção e evolução de software

**Resumo:** Avaliação técnica, melhorias e continuidade de sistemas existentes, de acordo com o contexto da operação.

**Para quem:** Para empresas com um software em uso que precisa de manutenção, atualização ou um plano de evolução.

Analisamos o código, a arquitetura e as dependências para planejar correções, atualizações e novas funcionalidades. Auditoria técnica e segurança podem integrar a avaliação, com escopo e acessos definidos.

Infraestrutura Cloud e DevOps podem apoiar implantação, ambientes e rotinas de entrega. Migrações e intervenções são planejadas considerando riscos e dependências; suporte, disponibilidade e eventuais SLAs dependem de contratação específica.

**Problemas:**
- `sm-problem-legacy`: Dificuldade para atualizar ou compreender um sistema existente.
- `sm-problem-risk`: Mudanças técnicas sem clareza sobre riscos e dependências.

**Possibilidades de aplicação:**
- `sm-app-legacy`: Modernização gradual de sistemas legados.
- `sm-app-apis`: Criação ou revisão de APIs e integrações existentes.
- `sm-app-ui`: Atualização de interfaces e análise de desempenho.
- `sm-app-audit`: Auditoria técnica e análise de segurança no escopo acordado.
- `sm-app-cloud`: Infraestrutura Cloud, ambientes e rotinas DevOps.

**O que pode compor o trabalho:**
- `sm-del-diagnosis`: Diagnóstico e recomendações priorizadas.
- `sm-del-architecture`: Plano de mudanças e migração, quando aplicável.
- `sm-del-ux`: Correções e evoluções previstas na proposta.

**Card candidato da home:** Manutenção e evolução — Melhorias em sistemas existentes, avaliação técnica e apoio em Cloud e DevOps conforme contratação.

**Tradução EN:**

**H3:** Software maintenance and evolution

**Resumo:** Technical assessment, improvements and ongoing development for existing systems, based on operational needs.

**Para quem:** For businesses with software in use that needs maintenance, updates or a plan for further development.

We assess code, architecture and dependencies to plan fixes, updates and new features. Technical audits and security assessment may be included, with agreed scope and access.

Cloud infrastructure and DevOps can support deployment, environments and delivery workflows. Migrations and interventions are planned around risks and dependencies; support, availability and any SLAs require specific contractual terms.

**Problemas:**
- `sm-problem-legacy`: Difficulty updating or understanding an existing system.
- `sm-problem-risk`: Technical changes with unclear risks and dependencies.

**Possibilidades de aplicação:**
- `sm-app-legacy`: Gradual modernization of legacy systems.
- `sm-app-apis`: Creation or review of APIs and existing integrations.
- `sm-app-ui`: Interface updates and performance assessment.
- `sm-app-audit`: Technical audits and security assessment within the agreed scope.
- `sm-app-cloud`: Cloud infrastructure, environments and DevOps workflows.

**O que pode compor o trabalho:**
- `sm-del-diagnosis`: Assessment and prioritized recommendations.
- `sm-del-architecture`: A change and migration plan where applicable.
- `sm-del-ux`: Fixes and improvements included in the proposal.

**Card candidato da home:** Maintenance and evolution — Improvements to existing systems, technical assessment and Cloud and DevOps support under agreed terms.

**Justificativa:** Cobrir a oferta autorizada no agrupamento estável, com problemas, público, possibilidades e limites. IDs e slugs existentes preservados.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### SVC-institutional-sites

**Página:** /servicos; cards candidatos em /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: conteúdo do grupo, tradução e eventual publicação futura. Linha cs-del-docs-support continua pending; não aprovar SLA por inferência.

**Atual:** Título: Sites institucionais. Sem descrição aprovada; apenas título.

**Proposto PT:**

**H3:** Criação de sites institucionais

**Resumo:** Sites profissionais para apresentar a empresa, seus serviços e os caminhos de contato com clareza.

**Para quem:** Para empresas e profissionais que precisam estruturar ou atualizar sua presença digital e apresentar sua atuação.

Planejamos a estrutura e desenvolvemos sites institucionais a partir do público, do conteúdo e das necessidades da empresa. Responsividade, acessibilidade e desempenho são considerados no trabalho, sem promessa de posição em buscadores.

A criação ou reformulação pode incluir organização do conteúdo, apresentação dos serviços e integrações conforme o escopo contratado.

**Problemas:**
- `is-problem-presence`: Apresentação da empresa dispersa ou dependente apenas de redes sociais.
- `is-problem-outdated`: Site desatualizado ou difícil de utilizar no celular.

**Possibilidades de aplicação:**
- `is-app-business`: Sites de apresentação institucional e de serviços.
- `is-app-redesign`: Reformulação de sites e organização do conteúdo.
- `is-app-contact`: Integração com WhatsApp, formulário ou outros canais, quando prevista.

**O que pode compor o trabalho:**
- `is-del-structure`: Estrutura de conteúdo e interface conforme o projeto.
- `is-del-responsive`: Desenvolvimento e revisão em diferentes tamanhos de tela.
- `is-del-launch`: Preparação para publicação e orientações acordadas.

**Card candidato da home:** Sites institucionais — Criação de sites profissionais para apresentar sua empresa, seus serviços e suas formas de contato.

**Tradução EN:**

**H3:** Professional website development

**Resumo:** Professional websites that clearly present your company, its services and ways to get in touch.

**Para quem:** For businesses and professionals establishing or updating their digital presence and presenting their work.

We plan and develop business websites around their audience, content and company needs. Responsiveness, accessibility and performance are considered throughout the work, with no promise of search rankings.

A new website or redesign can include content organization, service presentation and integrations within the agreed scope.

**Problemas:**
- `is-problem-presence`: A fragmented company presence or reliance on social media alone.
- `is-problem-outdated`: An outdated website or one that is difficult to use on mobile.

**Possibilidades de aplicação:**
- `is-app-business`: Corporate and service presentation websites.
- `is-app-redesign`: Website redesign and content organization.
- `is-app-contact`: WhatsApp, form or other channel integrations where included in the scope.

**O que pode compor o trabalho:**
- `is-del-structure`: Content structure and interface design for the project.
- `is-del-responsive`: Development and review across screen sizes.
- `is-del-launch`: Launch preparation and agreed guidance.

**Card candidato da home:** Business websites — Professional websites that present your business, its services and ways to get in touch.

**Justificativa:** Cobrir a oferta autorizada no agrupamento estável, com problemas, público, possibilidades e limites. IDs e slugs existentes preservados.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### SVC-landing-pages

**Página:** /servicos; cards candidatos em /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: conteúdo do grupo, tradução e eventual publicação futura. Linha cs-del-docs-support continua pending; não aprovar SLA por inferência.

**Atual:** Título: Landing pages. Sem descrição aprovada; apenas título.

**Proposto PT:**

**H3:** Criação de landing pages

**Resumo:** Páginas orientadas a um objetivo de comunicação e a uma próxima ação, como iniciar uma conversa.

**Para quem:** Para empresas e profissionais que precisam apresentar uma oferta específica ou apoiar uma campanha.

Estruturamos landing pages para apresentar uma oferta, serviço ou campanha com uma jornada de leitura focada. Conteúdo, formulário e integrações são definidos a partir do objetivo do projeto.

A página pode apoiar a captação de contatos, mas o resultado depende também da oferta, do tráfego e do acompanhamento comercial. Mensuração e ferramentas de campanha só são incluídas quando previstas e aprovadas.

**Problemas:**
- `lp-problem-focus`: Campanha que leva a uma página sem foco na oferta.
- `lp-problem-contact`: Dificuldade para explicar o serviço e orientar o próximo passo.

**Possibilidades de aplicação:**
- `lp-app-campaign`: Páginas para campanhas e apresentação de serviços.
- `lp-app-leads`: Formulários ou contato via WhatsApp conforme a estratégia acordada.
- `lp-app-integrations`: Integrações de contato e mensuração, se contratadas.

**O que pode compor o trabalho:**
- `lp-del-content`: Estrutura de leitura, interface e chamadas para ação.
- `lp-del-page`: Desenvolvimento da página e revisão responsiva.
- `lp-del-integration`: Configuração das integrações previstas no escopo.

**Card candidato da home:** Landing pages — Páginas focadas em uma oferta ou campanha, com conteúdo e caminhos de contato definidos para seu objetivo.

**Tradução EN:**

**H3:** Landing page development

**Resumo:** Pages focused on a communication goal and a next action, such as starting a conversation.

**Para quem:** For businesses and professionals presenting a specific offer or supporting a campaign.

We structure landing pages around an offer, service or campaign with a focused reading journey. Content, forms and integrations follow the project’s objective.

A landing page can support lead generation, but results also depend on the offer, traffic and sales follow-up. Measurement and campaign tools are included only when specified and approved.

**Problemas:**
- `lp-problem-focus`: Campaigns directing visitors to a page that does not focus on the offer.
- `lp-problem-contact`: Difficulty explaining a service and guiding the next step.

**Possibilidades de aplicação:**
- `lp-app-campaign`: Campaign and service presentation pages.
- `lp-app-leads`: Forms or WhatsApp contact according to the agreed approach.
- `lp-app-integrations`: Contact and measurement integrations where contracted.

**O que pode compor o trabalho:**
- `lp-del-content`: Reading structure, interface design and calls to action.
- `lp-del-page`: Page development and responsive review.
- `lp-del-integration`: Configuration of integrations included in the scope.

**Card candidato da home:** Landing pages — Focused pages for an offer or campaign, with content and contact paths aligned with your objective.

**Justificativa:** Cobrir a oferta autorizada no agrupamento estável, com problemas, público, possibilidades e limites. IDs e slugs existentes preservados.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Serviços

**Proposto PT:**

Software sob medida e presença digital para o seu negócio.

**Tradução EN:**

Custom software and digital presence for your business.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-intro

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Desenvolvemos sistemas, integrações, aplicativos, sites e landing pages a partir das necessidades da sua empresa. Engenharia de software e presença digital recebem a mesma atenção: entender o objetivo, definir prioridades e construir com clareza.

**Tradução EN:**

We develop business systems, integrations, apps, websites and landing pages around your company’s needs. Software engineering and digital presence receive the same attention: understanding the objective, setting priorities and building with clarity.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-location

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Somos uma software house com base em Campinas e atendimento a empresas de todo o Brasil. Reuniões locais podem ser combinadas sob agendamento.

**Tradução EN:**

We are a software development company based in Campinas, working with businesses across Brazil. Local meetings can be arranged by appointment.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-axes.engineering.title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Engenharia de software

**Tradução EN:**

Software engineering

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-axes.engineering.intro

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Para organizar a operação, conectar ferramentas e construir ou evoluir produtos digitais.

**Tradução EN:**

Organize operations, connect tools and build or evolve digital products.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-axes.digital-presence.title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Presença digital

**Tradução EN:**

Digital presence

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-axes.digital-presence.intro

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Para apresentar sua empresa, comunicar serviços e criar caminhos de contato em sites e landing pages.

**Tradução EN:**

Present your company, explain your services and create contact paths through websites and landing pages.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-labels.audience

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Para quem faz sentido

**Tradução EN:**

Who it is for

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-labels.problems

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Problemas que podemos trabalhar

**Tradução EN:**

Problems we can work on

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-labels.applications

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Possibilidades de aplicação

**Tradução EN:**

Possible applications

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-labels.delivery

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

O que pode compor o trabalho

**Tradução EN:**

What the work may include

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-labels.sections

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Explore os serviços

**Tradução EN:**

Explore our services

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-labels.serviceCta

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Conversar sobre esta solução

**Proposto PT:**

Conversar sobre esta solução

**Tradução EN:**

Discuss this solution

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-labels.casesCta

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Conheça projetos e experiências

**Tradução EN:**

Explore projects and experience

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTRACT-contracting.title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Consultoria e contratação com escopo claro.

**Tradução EN:**

Technology consulting and clearly scoped work.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTRACT-contracting.intro

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Você pode começar por uma conversa sobre o problema, sem uma especificação técnica pronta. A consultoria tecnológica pode ajudar a avaliar alternativas e organizar os próximos passos.

**Tradução EN:**

You can start with a conversation about the problem, without a complete technical specification. Technology consulting can help assess alternatives and define the next steps.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTRACT-contracting.steps.0.title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Entendimento

**Tradução EN:**

Understanding

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTRACT-contracting.steps.0.text

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Conversamos sobre o objetivo, o público, os processos e as ferramentas envolvidas.

**Tradução EN:**

We discuss the objective, audience, processes and tools involved.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTRACT-contracting.steps.1.title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Proposta

**Tradução EN:**

Proposal

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTRACT-contracting.steps.1.text

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Definimos escopo, entregas, responsabilidades, dependências e estimativas para o projeto.

**Tradução EN:**

We define scope, deliverables, responsibilities, dependencies and project estimates.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTRACT-contracting.steps.2.title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Contratação

**Tradução EN:**

Agreement

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTRACT-contracting.steps.2.text

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Conforme a demanda, o trabalho pode ser por escopo fechado, horas, recorrência ou consultoria pontual. Manutenção e evolução são combinadas na proposta.

**Tradução EN:**

Depending on the need, work can be arranged as a defined-scope project, hourly work, an ongoing engagement or a one-off consulting assignment. Maintenance and further development are agreed in the proposal.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTRACT-contracting.conditions

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Investimento e prazo dependem do escopo. Entrega e direitos de uso do código, licenças de terceiros, infraestrutura, suporte e eventuais níveis de serviço são definidos em contrato. Não há inclusão automática de hospedagem ou suporte contínuo.

**Tradução EN:**

Investment and timelines depend on scope. Source code delivery and usage rights, third-party licenses, infrastructure, support and any service levels are defined in the contract. Hosting and ongoing support are not automatically included.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-faq.title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Dúvidas sobre serviços e contratação.

**Tradução EN:**

Questions about services and working with us.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-faq.portraitAlt

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Sem texto correspondente aprovado na página anterior.

**Proposto PT:**

Profissional da FLUXO trabalhando em uma solução digital

**Tradução EN:**

A FLUXO professional working on a digital solution

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-closing.title

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Uma conversa de 30 minutos pode destravar a operação do seu negócio.

**Proposto PT:**

Qual próximo passo faz sentido para sua empresa?

**Tradução EN:**

What is the right next step for your business?

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-closing.text

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Vamos entender o que limita sua operação hoje e explorar o próximo passo, juntos.

**Proposto PT:**

Conte o que deseja organizar, construir ou melhorar. A conversa inicial nos ajuda a avaliar o contexto e as possibilidades do projeto.

**Tradução EN:**

Tell us what you want to organize, build or improve. An initial conversation helps us assess the context and the project’s possibilities.

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### PAGE-services-closing.cta

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Conversar sobre um desafio parecido

**Proposto PT:**

Converse com a FLUXO

**Tradução EN:**

Talk to FLUXO

**Justificativa:** Organizar leitura, contratação e próximo passo sem preços, prazos universais ou condições de suporte implícitas.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

## 4. Home — alterações preparadas, não aplicadas

### HOME-hero-description

**Página:** /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Desenvolvimento de software sob medida para transformar processos e acompanhar a evolução do seu negócio.

**Proposto PT:**

Desenvolvemos software sob medida, sites e landing pages para organizar processos, apresentar sua empresa e apoiar o próximo passo do negócio.

**Tradução EN:**

We develop custom software, business websites and landing pages that organize processes, present your company and support its next step.

**Justificativa:** Representar software e presença digital no texto de apoio, preservando o H1, o CTA principal, a estrutura e o movimento.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### HOME-footer-subtitle

**Página:** /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Tecnologia com propósito para o próximo passo do seu negócio.

**Proposto PT:**

Software e presença digital com base em Campinas e atendimento a empresas de todo o Brasil.

**Tradução EN:**

Software and digital presence, based in Campinas and working with businesses across Brazil.

**Justificativa:** Apresentar as duas frentes e a base já informada na estratégia. Somente proposta editorial; não executa SEO-015 nem altera o footer publicado.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### HOME-solutions-heading

**Página:** /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Como aceleramos o seu negócio. Tecnologia que acompanha a evolução da sua operação.

**Proposto PT:**

Software e presença digital. Da operação à presença online, tecnologia para o próximo passo do negócio.

**Tradução EN:**

Software and digital presence. From daily operations to digital presence, technology for your business’s next step.

**Justificativa:** Dar presença explícita às duas frentes sem exigir nova composição visual.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

| Posição | Card aprovado atual | Card candidato (ID do catálogo) |
|---|---|---|
| 1 | Aplicativos e plataformas — Transformar ideias em experiências digitais e produtos preparados para evoluir. | Software sob medida — Sistemas personalizados para organizar a operação e transformar controles manuais em fluxos de trabalho. (`custom-software`) |
| 2 | ERP sob medida — Centralizar informações, processos e operações em uma solução adaptada ao negócio. | Integrações e automação — Conexão entre ferramentas e automação de processos empresariais, conforme a viabilidade de cada integração. (`integration-automation`) |
| 3 | Soluções com inteligência artificial — Aplicar inteligência artificial a necessidades reais da operação empresarial. | Aplicativos e produtos digitais — Aplicativos mobile, plataformas SaaS e MVPs com prioridades definidas para o contexto do produto. (`digital-products`) |
| 4 | Integrações e automação — Conectar ferramentas, reduzir tarefas manuais e organizar fluxos de informação. | Manutenção e evolução — Melhorias em sistemas existentes, avaliação técnica e apoio em Cloud e DevOps conforme contratação. (`systems-modernization`) |
| 5 | Modernização de sistemas — Evoluir softwares existentes considerando arquitetura, segurança e manutenção. | Sites institucionais — Criação de sites profissionais para apresentar sua empresa, seus serviços e suas formas de contato. (`institutional-sites`) |
| 6 | Produtos digitais — Desenvolver plataformas, MVPs e soluções digitais alinhadas aos objetivos do negócio. | Landing pages — Páginas focadas em uma oferta ou campanha, com conteúdo e caminhos de contato definidos para seu objetivo. (`landing-pages`) |

Os textos PT/EN de cada card estão nos itens SVC correspondentes. ERP, IA e aplicativos deixam de ocupar cards próprios nesta proposta, mas seguem como aplicações nos grupos de software, integração e produtos. Nenhum card atual foi alterado no código da home. H1/CTA/Genesis PT permanecem exatamente iguais.

## 5. FAQ / AEO — fonte única e distribuição candidata

A home pública mantém suas nove perguntas aprovadas. A distribuição abaixo é proposta para revisão: quatro perguntas institucionais na home e onze referências em Serviços, das quais dez são renderizáveis no preview. A pergunta de propriedade intelectual permanece pending e não aparece no HTML. Atendimento nacional e outros estados foram reunidos numa única resposta; orçamento, prazo e integração reutilizam IDs existentes. Nenhum FAQPage JSON-LD foi emitido.

| Página candidata | IDs |
|---|---|
| / | `faq-what-fluxo-does`, `faq-service-area`, `faq-how-to-hire`, `faq-how-development-works` |
| /servicos | `faq-budget`, `faq-timeline`, `faq-spreadsheets`, `faq-integrations`, `faq-intellectual-property`, `faq-maintenance`, `faq-business-websites`, `faq-site-vs-landing`, `faq-website-budget`, `faq-site-whatsapp`, `faq-website-maintenance` |

### FAQ-faq-what-fluxo-does

**Página:** /  
**Status:** PT proposed (revisão; original approved preservado); EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** O que a FLUXO faz? Desenvolvemos softwares sob medida para empresas que querem melhorar suas operações, conectar processos ou transformar uma ideia em um produto digital. Buscamos entender o seu negócio para construir uma solução que realmente faça sentido para ele.

**Proposto PT:**

**Pergunta:** O que é a FLUXO?

A FLUXO é uma software house independente com base em Campinas. Desenvolvemos software sob medida, integrações, automações, aplicativos, sites institucionais e landing pages para necessidades de empresas e profissionais.

**Tradução EN:**

**Question:** What is FLUXO?

FLUXO is an independent software development company based in Campinas, Brazil. We build custom software, integrations, automation, apps, business websites and landing pages for businesses and professionals.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-ai-agents

**Página:** Reserva editorial do catálogo; sem nova colocação pública  
**Status:** PT approved; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Vocês desenvolvem agentes de inteligência artificial? Podemos avaliar como a inteligência artificial pode ajudar a sua empresa, seja automatizando tarefas, consultando informações ou auxiliando sua equipe em atividades do dia a dia. O primeiro passo é entender onde essa tecnologia pode gerar valor para o negócio.

**Proposto PT:**

**Pergunta:** Vocês desenvolvem agentes de inteligência artificial?

Podemos avaliar como a inteligência artificial pode ajudar a sua empresa, seja automatizando tarefas, consultando informações ou auxiliando sua equipe em atividades do dia a dia. O primeiro passo é entender onde essa tecnologia pode gerar valor para o negócio.

**Tradução EN:**

**Question:** Do you develop AI agents?

We can assess how artificial intelligence could help your business, from automating tasks and finding information to supporting your team’s daily work. We start by understanding where the technology could create value.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-custom-erp

**Página:** Reserva editorial do catálogo; sem nova colocação pública  
**Status:** PT approved; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Vocês desenvolvem sistemas ERP sob medida? Sim. Desenvolvemos sistemas de gestão pensados para a realidade de cada negócio. Podemos conectar áreas como estoque, vendas, financeiro e operações em uma solução adaptada à forma como sua empresa trabalha.

**Proposto PT:**

**Pergunta:** Vocês desenvolvem sistemas ERP sob medida?

Sim. Desenvolvemos sistemas de gestão pensados para a realidade de cada negócio. Podemos conectar áreas como estoque, vendas, financeiro e operações em uma solução adaptada à forma como sua empresa trabalha.

**Tradução EN:**

**Question:** Do you develop custom ERP systems?

Yes. We develop management systems around the needs of each business. We can connect areas such as inventory, sales, finance and operations in a solution adapted to the way your company works.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-apps-platforms

**Página:** Reserva editorial do catálogo; sem nova colocação pública  
**Status:** PT approved; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Vocês desenvolvem aplicativos e plataformas digitais? Desenvolvemos plataformas web sob medida e avaliamos projetos de aplicativos conforme a necessidade do negócio. Podemos ajudar desde a estruturação da ideia até a construção da solução.

**Proposto PT:**

**Pergunta:** Vocês desenvolvem aplicativos e plataformas digitais?

Desenvolvemos plataformas web sob medida e avaliamos projetos de aplicativos conforme a necessidade do negócio. Podemos ajudar desde a estruturação da ideia até a construção da solução.

**Tradução EN:**

**Question:** Do you develop apps and digital platforms?

We develop custom web platforms and assess app projects according to business needs. We can help shape the idea and build the solution.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-timeline

**Página:** /servicos  
**Status:** PT approved; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Quanto tempo demora para desenvolver um software? Depende da complexidade do projeto e das funcionalidades necessárias. Alguns sistemas são mais simples, enquanto outros exigem integrações e etapas adicionais. Depois de entendermos sua necessidade, conseguimos apresentar uma estimativa mais adequada.

**Proposto PT:**

**Pergunta:** Quanto tempo demora para desenvolver um software?

Depende da complexidade do projeto e das funcionalidades necessárias. Alguns sistemas são mais simples, enquanto outros exigem integrações e etapas adicionais. Depois de entendermos sua necessidade, conseguimos apresentar uma estimativa mais adequada.

**Tradução EN:**

**Question:** How long does software development take?

It depends on the project’s complexity and required features. Some systems are simpler, while others need integrations and additional stages. Once we understand your needs, we can provide a more appropriate estimate.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-budget

**Página:** /servicos  
**Status:** PT approved; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Quanto custa desenvolver um software sob medida? Cada projeto possui necessidades diferentes. Por isso, o investimento depende do escopo, da complexidade e das tecnologias envolvidas. Nossa primeira conversa serve justamente para entender o que você precisa e definir os próximos passos.

**Proposto PT:**

**Pergunta:** Quanto custa desenvolver um software sob medida?

Cada projeto possui necessidades diferentes. Por isso, o investimento depende do escopo, da complexidade e das tecnologias envolvidas. Nossa primeira conversa serve justamente para entender o que você precisa e definir os próximos passos.

**Tradução EN:**

**Question:** How much does custom software development cost?

Every project has different needs. The investment depends on the scope, complexity and technologies involved. Our initial conversation helps us understand what you need and define the next steps.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-existing-systems

**Página:** Reserva editorial do catálogo; sem nova colocação pública  
**Status:** PT approved; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Já tenho um sistema. A FLUXO pode me ajudar? Sim. Não é necessário começar do zero. Podemos avaliar o sistema que sua empresa já utiliza, identificar oportunidades de melhoria e trabalhar na sua modernização, segurança, integração ou evolução.

**Proposto PT:**

**Pergunta:** Já tenho um sistema. A FLUXO pode me ajudar?

Sim. Não é necessário começar do zero. Podemos avaliar o sistema que sua empresa já utiliza, identificar oportunidades de melhoria e trabalhar na sua modernização, segurança, integração ou evolução.

**Tradução EN:**

**Question:** I already have a system. Can FLUXO help?

Yes. You do not have to start from scratch. We can assess your existing system, identify opportunities for improvement and work on its modernization, security, integration or further development.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-how-development-works

**Página:** /  
**Status:** PT approved; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Como funciona o processo de desenvolvimento? Começamos conhecendo o seu negócio e entendendo o problema. Depois, planejamos a solução, desenvolvemos as funcionalidades e validamos o resultado. A proposta é manter você próximo do projeto e tornar cada etapa clara.

**Proposto PT:**

**Pergunta:** Como funciona o processo de desenvolvimento?

Começamos conhecendo o seu negócio e entendendo o problema. Depois, planejamos a solução, desenvolvemos as funcionalidades e validamos o resultado. A proposta é manter você próximo do projeto e tornar cada etapa clara.

**Tradução EN:**

**Question:** How does the development process work?

We start by learning about your business and understanding the problem. We then plan the solution, develop its features and validate the result. Our approach keeps you involved and makes each stage clear.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-maintenance

**Página:** /servicos  
**Status:** PT approved; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** A FLUXO acompanha o software depois do lançamento? O lançamento é uma etapa importante, mas o software pode continuar evoluindo conforme o negócio cresce. As condições de manutenção, acompanhamento e novas funcionalidades são definidas de acordo com as necessidades de cada projeto.

**Proposto PT:**

**Pergunta:** A FLUXO acompanha o software depois do lançamento?

O lançamento é uma etapa importante, mas o software pode continuar evoluindo conforme o negócio cresce. As condições de manutenção, acompanhamento e novas funcionalidades são definidas de acordo com as necessidades de cada projeto.

**Tradução EN:**

**Question:** Does FLUXO support software after launch?

Launch is an important stage, but software can continue to evolve as the business grows. Maintenance, ongoing support and new features are agreed according to each project’s needs.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-when-custom

**Página:** Reserva editorial do catálogo; sem nova colocação pública  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Quando vale mais a pena criar um software sob medida do que contratar uma ferramenta pronta? Quando a sua operação tem regras comerciais, cálculos, integrações ou fluxos de trabalho específicos que ferramentas padronizadas não atendem bem, gerando planilhas paralelas, retrabalho manual ou limites para crescer. Para processos comuns, já bem resolvidos por softwares de mercado, muitas vezes o melhor caminho é manter a ferramenta pronta e apenas integrá-la.

**Proposto PT:**

**Pergunta:** Quando vale mais a pena criar um software sob medida do que contratar uma ferramenta pronta?

Quando a sua operação tem regras comerciais, cálculos, integrações ou fluxos de trabalho específicos que ferramentas padronizadas não atendem bem, gerando planilhas paralelas, retrabalho manual ou limites para crescer. Para processos comuns, já bem resolvidos por softwares de mercado, muitas vezes o melhor caminho é manter a ferramenta pronta e apenas integrá-la.

**Tradução EN:**

**Question:** When is custom software a better choice than an off-the-shelf tool?

When your business has specific rules, calculations, integrations or workflows that standard tools do not handle well, leading to parallel spreadsheets, manual rework or growth constraints. For common processes already well served by existing software, keeping and integrating the current tool may be a better choice.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-how-to-hire

**Página:** /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Como começo uma conversa com a FLUXO? Pelo contato: conte brevemente o contexto da sua empresa, o sistema que deseja construir ou o processo que precisa melhorar. Retornamos para agendar uma conversa objetiva de diagnóstico. Não é necessário ter um documento técnico fechado para a primeira conversa.

**Proposto PT:**

**Pergunta:** Como começo uma conversa com a FLUXO?

Utilize o formulário da homepage para contar sobre sua empresa, o problema que deseja resolver e as ferramentas que já utiliza. Avaliamos o contexto antes de definir escopo, proposta e condições contratuais. Você não precisa de uma especificação técnica completa para começar.

**Tradução EN:**

**Question:** How can I start working with FLUXO?

Use the contact form on the homepage to tell us about your business, the problem you want to address and any tools you already use. We assess the context before defining scope, a proposal and contractual terms. You do not need a complete technical specification to start.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-integrations

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** É possível integrar o novo sistema com o ERP, CRM ou ferramentas que já usamos? Sim. Antes de propor qualquer construção, avaliamos o ambiente atual da empresa para conectar o novo software, via APIs, webhooks ou rotinas de sincronização, aos sistemas que já fazem parte da operação.

**Proposto PT:**

**Pergunta:** É possível integrar o novo sistema com o ERP, CRM ou ferramentas que já usamos?

Avaliamos a viabilidade considerando APIs disponíveis, permissões, formatos de dados e requisitos de segurança. A proposta define o que pode ser conectado, as plataformas envolvidas e as dependências de terceiros.

**Tradução EN:**

**Question:** Can FLUXO integrate systems we already use?

We assess feasibility based on the available APIs, permissions, data formats and security requirements. The proposal defines what can be connected, the platforms involved and the dependencies on third parties.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-intellectual-property

**Página:** /servicos  
**Status:** PT pending; EN proposed  
**Aprovação necessária:** Fundador e responsável contratual: confirmar direitos, acessos e redação; item bloqueado inclusive no preview.

**Atual:** A quem pertence o código-fonte e como ficam os dados do projeto? Propriedade intelectual, acesso a repositórios, infraestrutura e governança de dados são definidos de forma transparente em contrato, desde o início do projeto.

**Proposto PT:**

**Pergunta:** A quem pertence o código-fonte e como ficam os dados do projeto?

Propriedade intelectual, acesso a repositórios, infraestrutura e governança de dados são definidos de forma transparente em contrato, desde o início do projeto.

**Tradução EN:**

**Question:** Who owns the source code and how is project data handled?

Intellectual property, repository access, infrastructure and data governance are defined transparently in the contract from the outset.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-custom-software-types

**Página:** Reserva editorial do catálogo; sem nova colocação pública  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Que tipos de sistema vocês desenvolvem sob medida? Portais B2B e de clientes, plataformas internas de gestão operacional, fluxos de aprovação, painéis de acompanhamento e sistemas comerciais com cálculos ou permissões específicas.

**Proposto PT:**

**Pergunta:** Que tipos de sistema vocês desenvolvem sob medida?

Portais B2B e de clientes, plataformas internas de gestão operacional, fluxos de aprovação, painéis de acompanhamento e sistemas comerciais com cálculos ou permissões específicas.

**Tradução EN:**

**Question:** What types of custom systems do you develop?

B2B and customer portals, internal operational management platforms, approval workflows, dashboards and business systems with specific calculations or permissions.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-integration-keep-systems

**Página:** Reserva editorial do catálogo; sem nova colocação pública  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Preciso trocar os sistemas que já uso para automatizar processos? Nem sempre. Muitas vezes o ganho mais relevante está em fazer as ferramentas atuais funcionarem como um fluxo contínuo, sem substituí-las.

**Proposto PT:**

**Pergunta:** Preciso trocar os sistemas que já uso para automatizar processos?

Nem sempre. Pode fazer mais sentido conectar as ferramentas que já estão em uso. A avaliação técnica identifica quais conexões são viáveis e os acessos necessários.

**Tradução EN:**

**Question:** Do I need to replace my current systems to automate processes?

Not always. It may be more useful to connect the tools already in use. Technical assessment determines which connections are feasible and what access is needed.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-digital-products-scope

**Página:** Reserva editorial do catálogo; sem nova colocação pública  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Preciso ter o escopo do produto fechado para começar? Não. Atuamos desde a definição do escopo essencial, priorizando primeiro as funcionalidades que validam o valor central do produto.

**Proposto PT:**

**Pergunta:** Preciso ter o escopo do produto fechado para começar?

Não. Podemos ajudar a definir o escopo inicial e priorizar as funcionalidades necessárias para avaliar a proposta central do produto.

**Tradução EN:**

**Question:** Do I need a complete product specification to get started?

No. We can help define the initial scope and prioritize the features needed to evaluate the product’s core proposition.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-modernization-gradual

**Página:** Reserva editorial do catálogo; sem nova colocação pública  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** É preciso substituir todo o sistema de uma só vez para modernizá-lo? Não necessariamente. Substituir tudo de uma vez costuma trazer riscos altos; por isso trabalhamos com evolução planejada e migração por etapas.

**Proposto PT:**

**Pergunta:** É preciso substituir todo o sistema de uma só vez para modernizá-lo?

Não necessariamente. Uma abordagem por etapas pode ser adequada, conforme o código, as dependências e as necessidades da operação. O escopo e os riscos da migração são avaliados antes das mudanças.

**Tradução EN:**

**Question:** Does modernization require replacing the entire system at once?

Not necessarily. A phased approach may be appropriate, depending on the code, dependencies and operational requirements. The scope and migration risks are assessed before changes begin.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-service-area

**Página:** /  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Sem pergunta correspondente no catálogo anterior.

**Proposto PT:**

**Pergunta:** Onde a FLUXO atende?

Nossa base é Campinas, em São Paulo, e atendemos empresas de outros estados do Brasil. Reuniões locais podem ser combinadas sob agendamento. Para empresas estrangeiras com operação no Brasil, avaliamos a demanda e as condições de atendimento na conversa inicial.

**Tradução EN:**

**Question:** Where does FLUXO work?

We are based in Campinas, São Paulo, and work with businesses across Brazil. Local meetings can be arranged by appointment. For foreign companies operating in Brazil, we assess the project and working arrangements during the initial conversation.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-spreadsheets

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Sem pergunta correspondente no catálogo anterior.

**Proposto PT:**

**Pergunta:** É possível transformar planilhas em um sistema?

Sim, quando essa abordagem fizer sentido para a operação. Avaliamos as informações, as regras e as pessoas envolvidas para definir o que deve ser organizado em um sistema e o que pode continuar nas ferramentas atuais.

**Tradução EN:**

**Question:** Can spreadsheets be turned into a business system?

Yes, when that approach fits the operation. We assess the information, business rules and users to determine what should move into a system and what can remain in the current tools.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-business-websites

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Sem pergunta correspondente no catálogo anterior.

**Proposto PT:**

**Pergunta:** A FLUXO desenvolve sites institucionais?

Sim. Desenvolvemos e reformulamos sites profissionais para apresentar empresas, serviços e formas de contato. Estrutura, conteúdo, integrações e preparação para publicação são definidos no escopo do projeto.

**Tradução EN:**

**Question:** Does FLUXO develop business websites?

Yes. We develop and redesign professional websites that present companies, services and contact options. Structure, content, integrations and launch preparation are defined in the project scope.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-site-vs-landing

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Sem pergunta correspondente no catálogo anterior.

**Proposto PT:**

**Pergunta:** Qual a diferença entre um site e uma landing page?

Um site institucional apresenta a empresa e suas diferentes informações e serviços. Uma landing page organiza a comunicação em torno de um objetivo específico, como apresentar uma oferta e iniciar um contato. A escolha depende do público e da finalidade do projeto.

**Tradução EN:**

**Question:** What is the difference between a business website and a landing page?

A business website presents a company and its services and information. A landing page focuses communication on a specific goal, such as presenting an offer and starting a conversation. The right choice depends on the audience and the project’s purpose.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-website-budget

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Sem pergunta correspondente no catálogo anterior.

**Proposto PT:**

**Pergunta:** Quanto custa desenvolver um site profissional?

O orçamento depende da estrutura, do conteúdo, do design, das integrações e das condições de manutenção previstas. Entendemos a necessidade antes de apresentar uma proposta personalizada, sem tabela de preços universal.

**Tradução EN:**

**Question:** How much does a professional website cost?

The estimate depends on structure, content, design, integrations and the agreed maintenance arrangements. We assess your needs before providing a tailored proposal, with no universal price list.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-site-whatsapp

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Sem pergunta correspondente no catálogo anterior.

**Proposto PT:**

**Pergunta:** É possível integrar um site ao WhatsApp?

Sim. O projeto pode incluir um link para iniciar uma conversa no WhatsApp. Fluxos automatizados ou integrações com plataformas de atendimento exigem avaliação própria de viabilidade, acessos e condições de terceiros.

**Tradução EN:**

**Question:** Can a website connect to WhatsApp?

Yes. A project can include a link that starts a WhatsApp conversation. Automated workflows or integrations with customer service platforms require their own assessment of feasibility, access and third-party terms.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FAQ-faq-website-maintenance

**Página:** /servicos  
**Status:** PT proposed; EN proposed  
**Aprovação necessária:** Fundador: seleção por página, texto PT quando novo e equivalência EN.

**Atual:** Sem pergunta correspondente no catálogo anterior.

**Proposto PT:**

**Pergunta:** A FLUXO oferece manutenção de sites?

Oferecemos manutenção e evolução mediante contratação. O trabalho pode abranger ajustes de conteúdo, correções e atualizações técnicas conforme a proposta. Hospedagem, disponibilidade e prazos de atendimento não estão incluídos automaticamente.

**Tradução EN:**

**Question:** Does FLUXO offer website maintenance?

We offer maintenance and further development under an agreement. Work can include content changes, fixes and technical updates as specified in the proposal. Hosting, availability commitments and response times are not automatically included.

**Justificativa:** Responder intenção de contratação com linguagem direta. Perguntas aprovadas sem revisão candidata mantêm o PT atual; traduções nunca herdam aprovação.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

## 6. Traduções preliminares do conteúdo atual

Todos os itens EN são propostos e não estão ligados às rotas públicas. Nomes, números, valores de métricas, tecnologias e autorizações continuam nas fontes canônicas; esta camada acrescenta texto traduzido, sem um segundo catálogo comercial. As equivalências abaixo preservam as alegações originais para auditoria, não as comprovam.

### EN-navigation

**Página:** todas as páginas  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| navigation.home | Início | Home |
| navigation.services | Serviços | Services |
| navigation.cases | Cases | Cases |
| navigation.contact | Contato | Contact |
| navigation.main | Navegação principal | Main navigation |
| navigation.mobile | Navegação mobile | Mobile navigation |
| navigation.open | Abrir menu | Open menu |
| navigation.close | Fechar menu | Close menu |
| navigation.brandHome | FLUXO — início | FLUXO — home |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.hero

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.hero.headline | Software sob medida. Negócios em evolução. | Custom software. Evolving businesses. |
| institutional.hero.description | Desenvolvimento de software sob medida para transformar processos e acompanhar a evolução do seu negócio. | Custom software development that transforms processes and supports your business as it evolves. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.signature

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.signature | Ideias em movimento. Negócios em evolução. | Ideas in motion. Businesses evolving. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.genesis

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.genesis | Tudo começa com uma ideia. | It all starts with an idea. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.presentation

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.presentation.title | Engenharia de software próxima da operação real. | Software engineering grounded in real operations. |
| institutional.presentation.paragraphs.0 | A FLUXO é uma software house dedicada a projetar, construir e evoluir sistemas digitais sob demanda. Atuamos ao lado de empresas que precisam organizar operações complexas, conectar informações dispersas ou tirar novos produtos digitais do papel com base técnica sólida. | FLUXO is a software development company focused on designing, building and evolving custom digital systems. We work with businesses that need to organize complex operations, connect fragmented information or turn digital product ideas into technically sound solutions. |
| institutional.presentation.paragraphs.1 | Em vez de adaptar a sua rotina a ferramentas rígidas, desenhamos o software a partir das regras, prioridades e fluxos reais do seu negócio. | Rather than fit your daily work into rigid tools, we design software around your business rules, priorities and actual workflows. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.ctas

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.ctas.talk-to-fluxo | Converse com a FLUXO | Talk to FLUXO |
| institutional.ctas.see-services | Conheça os serviços | Explore our services |
| institutional.ctas.see-methodology | Veja como trabalhamos | See how we work |
| institutional.ctas.direct-email | Escrever por e-mail | Email us |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.valueProposition

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.valueProposition.title | O software acompanha o seu processo, não o contrário. | Software follows your process, not the other way around. |
| institutional.valueProposition.items.rules-first.title | Regras do seu negócio em primeiro lugar | Your business rules come first |
| institutional.valueProposition.items.rules-first.text | O sistema nasce das regras, prioridades e fluxos reais da operação. | The system is built around the rules, priorities and actual workflows of your business. |
| institutional.valueProposition.items.connected-information.title | Informação conectada | Connected information |
| institutional.valueProposition.items.connected-information.text | Dados que estavam espalhados passam a conversar entre si, com menos redigitação. | Information spread across separate files starts working together, reducing repeated data entry. |
| institutional.valueProposition.items.built-to-evolve.title | Preparado para evoluir | Built to evolve |
| institutional.valueProposition.items.built-to-evolve.text | Uma base técnica organizada que recebe novas funcionalidades conforme a empresa amadurece. | A structured technical foundation that can accommodate new features as your business matures. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.businessProblems

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.businessProblems.title | Sinais de que a operação cresceu além das ferramentas atuais. | Signs your operation has outgrown its current tools. |
| institutional.businessProblems.intro | Muitas empresas convivem diariamente com retrabalho silencioso porque seus processos evoluíram mais rápido do que os sistemas que os sustentam. | Many businesses experience hidden rework because their processes have evolved faster than the systems supporting them. |
| institutional.businessProblems.items.fragmented-operation.title | Operação fragmentada em planilhas e mensagens | Operations fragmented across spreadsheets and messages |
| institutional.businessProblems.items.fragmented-operation.text | Informações críticas espalhadas entre arquivos paralelos, e-mails e conversas dificultam saber o estado real de pedidos, prazos e aprovações. | Critical information spread across files, email and conversations makes it difficult to see the current status of orders, deadlines and approvals. |
| institutional.businessProblems.items.disconnected-systems.title | Sistemas que não conversam entre si | Systems that do not work together |
| institutional.businessProblems.items.disconnected-systems.text | A equipe precisa digitar os mesmos dados em mais de uma plataforma, aumentando erros manuais e atrasando entregas. | Your team enters the same information on more than one platform, increasing manual errors and slowing deliveries. |
| institutional.businessProblems.items.off-the-shelf-limits.title | Limites de softwares de prateleira | The limits of off-the-shelf software |
| institutional.businessProblems.items.off-the-shelf-limits.text | Ferramentas prontas atendem o básico, mas travam regras comerciais específicas, cálculos próprios ou fluxos particulares da sua empresa. | Standard tools cover the basics but may not support specific business rules, calculations or workflows needed for growth. |
| institutional.businessProblems.items.hard-to-maintain-legacy.title | Sistemas antigos difíceis de manter | Older systems that are difficult to maintain |
| institutional.businessProblems.items.hard-to-maintain-legacy.text | Plataformas internas criadas há anos, que ninguém consegue atualizar com segurança e que impedem o lançamento de melhorias. | Systems built years ago that are difficult to update safely can hold back new business features. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.methodology

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.methodology.title | Processo claro, do diagnóstico à evolução em uso. | A clear process, from discovery to ongoing development. |
| institutional.methodology.intro | Você acompanha as decisões técnicas e valida entregas concretas ao longo do projeto, sem caixas-pretas. | You follow technical decisions and validate tangible deliverables throughout the project, with no black boxes. |
| institutional.methodology.items.immersion-discovery.title | Imersão e descoberta | Discovery and understanding |
| institutional.methodology.items.immersion-discovery.text | Antes de escrever a primeira linha de código, buscamos compreender seu negócio, seus processos e os desafios que precisam ser resolvidos. A tecnologia começa pelo entendimento do problema. | Before writing the first line of code, we seek to understand your business, its processes and the challenges to address. Technology starts with understanding the problem. |
| institutional.methodology.items.strategy-design.title | Estratégia e design | Strategy and design |
| institutional.methodology.items.strategy-design.text | Transformamos necessidades em um plano de execução, definindo prioridades, arquitetura, funcionalidades e experiências alinhadas aos objetivos do negócio. | We turn needs into an execution plan, defining priorities, architecture, features and experiences aligned with business objectives. |
| institutional.methodology.items.development.title | Desenvolvimento | Development |
| institutional.methodology.items.development.text | Construímos soluções com propósito, qualidade de engenharia e transparência, permitindo que você acompanhe a evolução do seu projeto ao longo do desenvolvimento. | We build purposeful solutions with engineering quality and transparency, allowing you to follow the project as it develops. |
| institutional.methodology.items.validation-deployment.title | Validação e implantação | Validation and deployment |
| institutional.methodology.items.validation-deployment.text | Validamos funcionalidades, segurança, desempenho e experiência de uso, preparando a solução para sua implantação e operação. | We validate features, security, performance and user experience, preparing the solution for deployment and operation. |
| institutional.methodology.items.continuous-evolution.title | Evolução contínua | Ongoing evolution |
| institutional.methodology.items.continuous-evolution.text | O lançamento não precisa ser o fim da jornada. Planejamos a evolução da tecnologia para acompanhar novas necessidades, oportunidades e o crescimento do negócio. | Launch does not have to be the end of the journey. We plan how the technology can evolve to support new needs, opportunities and business growth. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.differentiators

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.differentiators.title | Decisões de engenharia pensadas para durar. | Engineering decisions designed to last. |
| institutional.differentiators.items.technology-serves-problem.title | Tecnologia subordinada ao problema | Technology follows the problem |
| institutional.differentiators.items.technology-serves-problem.text | Escolhemos stack, banco de dados e infraestrutura pelo que faz sentido para o contexto e a manutenção do cliente, não por modismo. | We choose the stack, database and infrastructure to suit the context and the client’s maintenance needs, rather than trends. |
| institutional.differentiators.items.readable-documented-code.title | Código legível e documentado | Readable, documented code |
| institutional.differentiators.items.readable-documented-code.text | Arquitetura modular que facilita futuras evoluções e evita dependências obscuras. | Modular architecture supports future development and avoids opaque dependencies. |
| institutional.differentiators.items.performance-accessibility-security.title | Performance, acessibilidade e segurança desde a base | Performance, accessibility and security from the start |
| institutional.differentiators.items.performance-accessibility-security.text | Atenção a tempo de carregamento, responsividade, boas práticas de autenticação, controle de permissões e proteção de dados conforme a LGPD. | Attention to loading times, responsive design, authentication, permissions and data protection under Brazil’s LGPD. |
| institutional.differentiators.items.direct-communication.title | Comunicação direta com quem constrói | Direct communication with the people building |
| institutional.differentiators.items.direct-communication.text | Alinhamento transparente sobre escopo, escolhas técnicas, riscos e próximos passos. | Transparent discussion of scope, technical choices, risks and next steps. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-institutional.finalCta

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| institutional.finalCta.title | Tem um processo para destravar ou um produto para construir? | A process to improve or a product to build? |
| institutional.finalCta.text | Conte o cenário atual da sua empresa. A primeira conversa serve para entender o desafio técnico e avaliar o caminho mais adequado. | Tell us about your business today. The initial conversation helps us understand the technical challenge and assess the right approach. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.partners

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.partners.title | Conexões que geram evolução. | Connections that create progress. |
| home.partners.intro | Tecnologia aplicada a diferentes negócios e desafios. | Technology applied to different businesses and challenges. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.cases

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.cases.title | Soluções que mudaram de patamar. | Solutions that moved to the next level. |
| home.cases.intro | Contextos diferentes. Tecnologia construída em torno de cada negócio. | Different contexts. Technology built around each business. |
| home.cases.cta | Explorar mais cases | Explore more projects |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.reviews

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.reviews.title | Evolução também se constrói em parceria. | Progress is also built through partnership. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.roadmap

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.roadmap.title | Código é só uma parte do trabalho. | Code is only part of the work. |
| home.roadmap.intro | Construímos com propósito para crescer com robustez. | We build with purpose and a solid foundation for growth. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.faq

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.faq.title | Perguntas frequentes. | Frequently asked questions. |
| home.faq.titleLead | Perguntas | Frequently asked |
| home.faq.titleAccent | frequentes. | questions. |
| home.faq.portraitAlt | Especialista da FLUXO trabalhando no desenvolvimento de soluções digitais sob medida | A FLUXO professional working on custom digital solutions |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.contact

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.contact.eyebrow | O PRÓXIMO MOVIMENTO | THE NEXT STEP |
| home.contact.title | Uma conversa de 30 minutos pode destravar a operação do seu negócio. | A 30-minute conversation could help your business move forward. |
| home.contact.text | Vamos entender o que limita sua operação hoje e explorar o próximo passo, juntos. | Let’s understand what is limiting your operation today and explore the next step together. |
| home.contact.cta | Converse com um especialista | Talk to a specialist |
| home.contact.ctaHint | abre o WhatsApp em nova aba | opens WhatsApp in a new tab |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.carousel

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.carousel.previous | Item anterior | Previous item |
| home.carousel.next | Próximo item | Next item |
| home.carousel.position | Posição no carrossel | Carousel position |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.solutionCta

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.solutionCta | Conversar sobre esta solução | Discuss this solution |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.caseCta

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.caseCta | Conversar sobre um desafio parecido | Discuss a similar challenge |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.caseFields

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.caseFields.context | Contexto | Context |
| home.caseFields.challenge | Desafio | Challenge |
| home.caseFields.solution | Solução construída | The solution |
| home.caseFields.value | Valor percebido | Perceived value |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.currentSolutions

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.currentSolutions.apps.title | Aplicativos e plataformas | Apps and platforms |
| home.currentSolutions.apps.text | Transformar ideias em experiências digitais e produtos preparados para evoluir. | Turning ideas into digital experiences and products built to evolve. |
| home.currentSolutions.erp.title | ERP sob medida | Custom ERP |
| home.currentSolutions.erp.text | Centralizar informações, processos e operações em uma solução adaptada ao negócio. | Bringing information, processes and operations together in a solution adapted to the business. |
| home.currentSolutions.ai.title | Soluções com inteligência artificial | Artificial intelligence solutions |
| home.currentSolutions.ai.text | Aplicar inteligência artificial a necessidades reais da operação empresarial. | Applying artificial intelligence to real business operational needs. |
| home.currentSolutions.integrations.title | Integrações e automação | Integration and automation |
| home.currentSolutions.integrations.text | Conectar ferramentas, reduzir tarefas manuais e organizar fluxos de informação. | Connecting tools, reducing manual tasks and organizing information flows. |
| home.currentSolutions.modernization.title | Modernização de sistemas | System modernization |
| home.currentSolutions.modernization.text | Evoluir softwares existentes considerando arquitetura, segurança e manutenção. | Evolving existing software with attention to architecture, security and maintenance. |
| home.currentSolutions.products.title | Produtos digitais | Digital products |
| home.currentSolutions.products.text | Desenvolver plataformas, MVPs e soluções digitais alinhadas aos objetivos do negócio. | Developing platforms, MVPs and digital solutions aligned with business objectives. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-home.currentSolutionsHeading

**Página:** /  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| home.currentSolutionsHeading.title | Como aceleramos o seu negócio. | How we help your business move forward. |
| home.currentSolutionsHeading.intro | Tecnologia que acompanha a evolução da sua operação. | Technology that evolves with your operation. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-footer

**Página:** rodapé compartilhado  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| footer.navigationLabel | Navegação institucional do rodapé | Footer navigation |
| footer.socialLabel | Canais diretos da FLUXO | FLUXO channels |
| footer.legalNavigationLabel | Links finais do rodapé | Footer links |
| footer.homeLabel | FLUXO, voltar ao início | FLUXO, return home |
| footer.headlineLead | Ideias em movimento. | Ideas in motion. |
| footer.headlineAccent | Negócios em evolução. | Businesses evolving. |
| footer.subtitle | Tecnologia com propósito para o próximo passo do seu negócio. | Purposeful technology for the next step in your business. |
| footer.contactLabel | Contato | Contact |
| footer.statement | {<br>  "status": "proposed",<br>  "text": "Seu próximo movimento começa aqui."<br>} | Your next step starts here. |
| footer.copyrightRights | Todos os direitos reservados. | All rights reserved. |
| footer.links.home | Início | Home |
| footer.links.solutions | Soluções | Solutions |
| footer.links.projects | Projetos | Projects |
| footer.links.methodology | Como trabalhamos | How we work |
| footer.links.faq | FAQ | FAQ |
| footer.instagramLabel | Instagram da FLUXO, @sejafluxo | FLUXO on Instagram, @sejafluxo |
| footer.emailLabel | Enviar um e-mail para a FLUXO | Email FLUXO |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-notFound

**Página:** 404  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| notFound.title | Página não encontrada. | Page not found. |
| notFound.description | A página pode ter sido movida ou o endereço pode estar incorreto. | The page may have moved, or the address may be incorrect. |
| notFound.homeCta | Ir para o início | Return home |
| notFound.skip | Pular para o conteúdo | Skip to content |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-experience

**Página:** / e interface de empresas  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| experience.label | Empresas e experiências | Companies and experience |
| experience.guideEyebrow | CADA CONEXÃO, UM CONTEXTO | EVERY CONNECTION HAS A CONTEXT |
| experience.guideTitle | Diferentes negócios. Novas possibilidades. | Different businesses. New possibilities. |
| experience.guideText | Explore as conexões ao redor da FLUXO. | Explore the connections around FLUXO. |
| experience.instruction | Passe o cursor, use o teclado ou toque para explorar. | Hover, use the keyboard or tap to explore. |
| experience.previous | Conexão anterior | Previous connection |
| experience.next | Próxima conexão | Next connection |
| experience.pause | Pausar rotação | Pause rotation |
| experience.play | Reproduzir rotação | Resume rotation |
| experience.close | Fechar informações | Close information |
| experience.paused | Rotação pausada | Rotation paused |
| experience.playing | Rotação automática | Automatic rotation |
| experience.reduced | Movimento reduzido | Reduced motion |
| experience.position | Conexão em destaque | Featured connection |
| experience.segment | Segmento | Sector |
| experience.relationship | Relação com a FLUXO | Relationship with FLUXO |
| experience.pending | A confirmar | To be confirmed |
| experience.pendingDescription | Informações desta experiência aguardam validação editorial. | Information about this experience is awaiting editorial review. |
| experience.impactEyebrow | EVOLUÇÃO EM PERSPECTIVA | PROGRESS IN PERSPECTIVE |
| experience.impactTitle | O impacto de cada movimento. | The impact of each step. |
| experience.metricPending | Em validação | Under review |
| experience.metricNote | Valores, períodos e fontes serão apresentados após confirmação. | Values, reporting periods and sources will be presented after confirmation. |
| experience.companyDescriptions.alfa-tabelas | Plataforma imobiliária que centraliza informações sobre imóveis de alto padrão na Baixada Santista, conectando investidores e imobiliárias da região. | A property platform that centralizes information on high-end properties in the Baixada Santista region, connecting investors and local real estate agencies. |
| experience.companyDescriptions.une | Plataforma de tecnologia para o setor de eventos, que transforma dados em informações estratégicas para auxiliar produtoras e casas de shows na tomada de decisões. | A technology platform for the events sector that turns data into information to support decisions by event producers and venues. |
| experience.companyDescriptions.korus | Sistema de gestão empresarial (ERP) voltado a lojas de celulares, acessórios e assistências técnicas, centralizando a gestão de produtos, estoques, custos e preços para proporcionar maior controle operacional e financeiro. | An ERP system for mobile phone retailers, accessory shops and repair businesses, centralizing products, inventory, costs and prices to support operational and financial oversight. |
| experience.companyDescriptions.zions-vision | Empresa especializada em inteligência artificial para cidades inteligentes e grandes operações de segurança, transformando câmeras em ferramentas de monitoramento inteligente e proteção ativa. | A company specializing in artificial intelligence for smart cities and large-scale security operations, turning cameras into tools for intelligent monitoring and active protection. |
| experience.metrics.queries.title | Dados consultados | Records queried |
| experience.metrics.queries.description | Informação que apoia o dia a dia. | Information that supports daily work. |
| experience.metrics.queries.unit | consultas | queries |
| experience.metrics.active-users.title | Usuários ativos | Active users |
| experience.metrics.active-users.description | Pessoas que utilizam as soluções. | People using the solutions. |
| experience.metrics.active-users.unit | usuários | users |
| experience.metrics.improvements.title | Melhorias entregues | Improvements delivered |
| experience.metrics.improvements.description | Evolução contínua em cada entrega. | Continuous progress in every delivery. |
| experience.metrics.improvements.unit | melhorias | improvements |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-cases.hero

**Página:** /cases  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Equivalência linguística do texto existente, sem aprovar ou ampliar a alegação original.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| cases.hero.eyebrow | NOSSOS CASES | OUR PROJECTS |
| cases.hero.headline | Solucionamos dores e criamos oportunidades reais. | We address challenges and create real opportunities. |
| cases.hero.description | Desenvolvemos soluções digitais para desafios reais. Conheça empresas que conectam pessoas, simplificam operações e transformam necessidades de negócio em novas oportunidades. | We develop digital solutions for real challenges. Discover businesses that connect people, simplify operations and turn business needs into new opportunities. |
| cases.hero.korusCaption | Clareza para a operação. | Clarity for operations. |
| cases.hero.alfaCaption | Inteligência imobiliária. | Property intelligence. |
| cases.hero.uneCaption | Pessoas e possibilidades. | People and possibilities. |
| cases.hero.pill | Ideias que ganham forma. | Ideas taking shape. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-cases.alfa-tabelas

**Página:** /cases; Alfa Tabelas  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Tradução fiel do conteúdo atual, sujeita aos mesmos bloqueios factuais da seção 8. Não valida percentuais nem muda a apresentação pública.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| cases.alfa-tabelas.name | Alfa Tabelas | Alfa Tabelas |
| cases.alfa-tabelas.category | MERCADO IMOBILIÁRIO · INTELIGÊNCIA ARTIFICIAL · AUTOMAÇÃO | PROPERTY MARKET · ARTIFICIAL INTELLIGENCE · AUTOMATION |
| cases.alfa-tabelas.headline | Tecnologia que simplifica o mercado imobiliário. | Technology that simplifies the property market. |
| cases.alfa-tabelas.productLabel | O ALFA TABELAS POR DENTRO | INSIDE ALFA TABELAS |
| cases.alfa-tabelas.productCaption | Documentos transformados em informações estruturadas. | Documents turned into structured information. |
| cases.alfa-tabelas.statement.0 | Menos burocracia. Mais produtividade. | Less administration. More productivity. |
| cases.alfa-tabelas.statement.1 | Mais oportunidades. | More opportunities. |
| cases.alfa-tabelas.narrative.0.title | O contexto | The context |
| cases.alfa-tabelas.narrative.0.paragraphs.0.before | Imobiliárias e corretores lidam diariamente com grandes volumes de tabelas, documentos e imagens espalhados na rotina comercial. | Real estate agencies and agents deal daily with large volumes of pricing tables, documents and images scattered throughout their commercial workflow. |
| cases.alfa-tabelas.narrative.0.paragraphs.1.before | O Alfa Tabelas centraliza essa operação para tornar o acesso aos imóveis  | Alfa Tabelas brings this operation together to make property information  |
| cases.alfa-tabelas.narrative.0.paragraphs.1.highlight | mais simples, inteligente e eficiente | simpler, smarter and more efficient |
| cases.alfa-tabelas.narrative.0.paragraphs.1.after | . |  to access. |
| cases.alfa-tabelas.narrative.1.title | O desafio | The challenge |
| cases.alfa-tabelas.narrative.1.paragraphs.0.before | Reduzir processos manuais,  | Reduce manual processes,  |
| cases.alfa-tabelas.narrative.1.paragraphs.0.highlight | facilitar o cadastro e a consulta de imóveis | make it easier to add and find properties |
| cases.alfa-tabelas.narrative.1.paragraphs.0.after |  e sustentar uma operação em evolução com segurança e confiabilidade. |  and support an evolving operation with security and reliability. |
| cases.alfa-tabelas.narrative.2.title | A solução | The solution |
| cases.alfa-tabelas.narrative.2.paragraphs.0.before | Evoluímos a plataforma reunindo processamento de PDFs com IA,  | We evolved the platform by combining AI-powered PDF processing,  |
| cases.alfa-tabelas.narrative.2.paragraphs.0.highlight | extração automatizada de dados | automated data extraction |
| cases.alfa-tabelas.narrative.2.paragraphs.0.after |  e gestão centralizada de imóveis, imobiliárias, corretores, permissões e pagamentos em nuvem. |  and centralized cloud management of properties, agencies, agents, permissions and payments. |
| cases.alfa-tabelas.narrative.3.title | O resultado | The outcome |
| cases.alfa-tabelas.narrative.3.paragraphs.0.before | Menos atividades manuais e informações estruturadas para que os profissionais foquem no que importa:  | Fewer manual tasks and structured information help professionals focus on what matters:  |
| cases.alfa-tabelas.narrative.3.paragraphs.0.highlight | atender clientes, negociar e fechar negócios | serving clients, negotiating and closing deals |
| cases.alfa-tabelas.narrative.3.paragraphs.0.after | . | . |
| cases.alfa-tabelas.metrics.alfa-time.title | Menos tempo operacional | Less operational time |
| cases.alfa-tabelas.metrics.alfa-time.description | No cadastro de imóveis por meio da automação. | In property registration through automation. |
| cases.alfa-tabelas.metrics.alfa-productivity.title | Mais produtividade | Higher productivity |
| cases.alfa-tabelas.metrics.alfa-productivity.description | Na capacidade de processamento e cadastro de imóveis. | In property processing and registration capacity. |
| cases.alfa-tabelas.metrics.alfa-monthly.title | Economia mensal | Monthly time savings |
| cases.alfa-tabelas.metrics.alfa-monthly.description | Em atividades manuais e repetitivas. | On manual and repetitive tasks. |
| cases.alfa-tabelas.metrics.alfa-annual.title | Economia anual | Annual time savings |
| cases.alfa-tabelas.metrics.alfa-annual.description | De trabalho operacional. | In operational work. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-cases.korus

**Página:** /cases; Korus  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Tradução fiel do conteúdo atual, sujeita aos mesmos bloqueios factuais da seção 8. Não valida percentuais nem muda a apresentação pública.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| cases.korus.name | Korus | Korus |
| cases.korus.category | GESTÃO EMPRESARIAL · VAREJO · TRANSFORMAÇÃO DIGITAL | BUSINESS MANAGEMENT · RETAIL · DIGITAL TRANSFORMATION |
| cases.korus.headline | Menos complexidade. Mais controle para crescer. | Less complexity. More control for growth. |
| cases.korus.imageAlt | Visão geral do Korus com produtos ativos e gráficos de criação de produtos e movimentações de estoque. | Korus overview showing active products and charts for product creation and inventory movements. |
| cases.korus.productLabel | O KORUS POR DENTRO | INSIDE KORUS |
| cases.korus.productCaption | Uma visão mais clara da operação. | A clearer view of operations. |
| cases.korus.statement.0 | Informação conectada. | Connected information. |
| cases.korus.statement.1 | Gestão com mais perspectiva. | A broader perspective on management. |
| cases.korus.narrative.0.title | O contexto | The context |
| cases.korus.narrative.0.paragraphs.0.before | Lojas de celulares, acessórios e assistências técnicas precisam administrar produtos, estoques, atendimentos e diferentes processos operacionais. | Mobile phone retailers, accessory shops and repair businesses need to manage products, inventory, customer service and different operational processes. |
| cases.korus.narrative.0.paragraphs.1.before | Quando essas informações estão espalhadas entre planilhas e controles manuais,  | When this information is scattered across spreadsheets and manual records,  |
| cases.korus.narrative.0.paragraphs.1.highlight | decisões simples se tornam complexas | simple decisions become complicated |
| cases.korus.narrative.0.paragraphs.1.after |  e o crescimento do negócio passa a exigir cada vez mais esforço. |  and business growth requires increasing effort. |
| cases.korus.narrative.1.title | O desafio | The challenge |
| cases.korus.narrative.1.paragraphs.0.before | Conectar diferentes áreas da operação sem tornar a gestão mais complicada, oferecendo aos gestores maior clareza sobre seus negócios e  | Connect different parts of the operation without making management more complicated, giving managers greater clarity and  |
| cases.korus.narrative.1.paragraphs.0.highlight | reduzindo a dependência de processos manuais | reducing reliance on manual processes |
| cases.korus.narrative.1.paragraphs.0.after | . | . |
| cases.korus.narrative.2.title | A solução | The solution |
| cases.korus.narrative.2.paragraphs.0.before | O Korus reúne produtos, estoques, movimentações e serviços em  | Korus brings products, inventory, movements and services together in  |
| cases.korus.narrative.2.paragraphs.0.highlight | um único ambiente digital | one digital environment |
| cases.korus.narrative.2.paragraphs.0.after | , conectando pessoas e processos para proporcionar uma gestão mais organizada. | , connecting people and processes to support more organized management. |
| cases.korus.narrative.3.title | O resultado | The outcome |
| cases.korus.narrative.3.paragraphs.0.before | Uma plataforma que estabelece as bases para uma operação integrada, rastreável e preparada para  | A platform that establishes a foundation for integrated, traceable operations and is prepared to  |
| cases.korus.narrative.3.paragraphs.0.highlight | acompanhar o crescimento do negócio | support business growth |
| cases.korus.narrative.3.paragraphs.0.after | . | . |
| cases.korus.metrics.case-time.title | Menos tempo operacional | Less operational time |
| cases.korus.metrics.case-time.description | Em rotinas administrativas e controles manuais da loja. | In administrative routines and manual store processes. |
| cases.korus.metrics.case-stock.title | Menos divergências no estoque | Fewer inventory discrepancies |
| cases.korus.metrics.case-stock.description | Mais precisão no registro de entradas, saídas e movimentações. | More accurate recording of incoming stock, outgoing stock and movements. |
| cases.korus.metrics.case-productivity.title | Mais produtividade na rotina | Higher day-to-day productivity |
| cases.korus.metrics.case-productivity.description | Com produtos, vendas, caixa e ordens de serviço integrados. | With integrated products, sales, register and work orders. |
| cases.korus.metrics.case-service.title | Menos tempo no atendimento | Less time spent on customer service |
| cases.korus.metrics.case-service.description | Mais agilidade nas consultas de produtos, preços e serviços. | Faster access to product, price and service information. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-cases.une

**Página:** /cases; UNE  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Tradução fiel do conteúdo atual, sujeita aos mesmos bloqueios factuais da seção 8. Não valida percentuais nem muda a apresentação pública.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| cases.une.name | UNE | UNE |
| cases.une.category | SAAS · ENTRETENIMENTO · GESTÃO OPERACIONAL · INTELIGÊNCIA DE NEGÓCIOS | SAAS · ENTERTAINMENT · OPERATIONAL MANAGEMENT · BUSINESS INTELLIGENCE |
| cases.une.headline | O sistema operacional do entretenimento. | The operating system for entertainment. |
| cases.une.imageAlt | Dashboard da UNE: visão geral de eventos, filtros por período e indicadores de receita, ingressos vendidos e compradores. A captura mostra uma operação sem compras no período. | UNE dashboard showing an overview of events, date filters, revenue, tickets sold and buyers. The screenshot shows no purchases in the selected period. |
| cases.une.productLabel | A UNE POR DENTRO | INSIDE UNE |
| cases.une.productCaption | Toda a jornada. Uma única visão. | The whole journey. One view. |
| cases.une.statement.0 | Menos complexidade operacional. | Less operational complexity. |
| cases.une.statement.1 | Mais controle. Melhores decisões. | More control. Better decisions. |
| cases.une.narrative.0.title | O contexto | The context |
| cases.une.narrative.0.paragraphs.0.before | Produtoras de eventos e casas de show lidam com vendas, pagamentos, equipes e públicos em ferramentas diferentes. | Event producers and live music venues manage sales, payments, teams and audiences using different tools. |
| cases.une.narrative.0.paragraphs.1.before | A UNE conecta essa jornada,  | UNE connects this journey by  |
| cases.une.narrative.0.paragraphs.1.highlight | centralizando a gestão do entretenimento | centralizing entertainment management |
| cases.une.narrative.0.paragraphs.1.after |  em uma única plataforma para produtores, estabelecimentos e consumidores. |  in one platform for organizers, venues and consumers. |
| cases.une.narrative.1.title | O desafio | The challenge |
| cases.une.narrative.1.paragraphs.0.before | Ir  | Go  |
| cases.une.narrative.1.paragraphs.0.highlight | além da comercialização de ingressos | beyond ticket sales |
| cases.une.narrative.1.paragraphs.0.after | : integrar divulgação, vendas, controle de acesso e gestão financeira, atendendo diferentes estabelecimentos com uma experiência simples e segura. | : connect promotion, sales, access control and financial management, serving different venues through a simple, secure experience. |
| cases.une.narrative.2.title | A solução | The solution |
| cases.une.narrative.2.paragraphs.0.before | A UNE reúne eventos, ingressos, pagamentos, divisão de recebíveis e acesso por QR Code em  | UNE brings events, tickets, payments, payment splitting and QR code access together in  |
| cases.une.narrative.2.paragraphs.0.highlight | um único ecossistema | one ecosystem |
| cases.une.narrative.2.paragraphs.0.after | . Equipes, listas VIP, cortesias, cardápios digitais e descoberta de eventos completam a operação. | . Teams, VIP lists, complimentary tickets, digital menus and event discovery complete the operation. |
| cases.une.narrative.3.title | O resultado | The outcome |
| cases.une.narrative.3.paragraphs.0.before | Uma operação integrada, com informações comerciais e financeiras acessíveis para  | An integrated operation with business and financial information available for  |
| cases.une.narrative.3.paragraphs.0.highlight | decisões mais claras | clearer decisions |
| cases.une.narrative.3.paragraphs.0.after | . Menos ferramentas desconectadas e mais controle sobre cada etapa do evento. | . Fewer disconnected tools and more control over every stage of an event. |
| cases.une.metrics.une-access.title | Menos tempo no credenciamento | Less check-in time |
| cases.une.metrics.une-access.description | Validação rápida de ingressos e listas com leitura por QR Code. | Quick ticket and guest-list validation through QR code scanning. |
| cases.une.metrics.une-admin.title | Menos tempo administrativo | Less administrative time |
| cases.une.metrics.une-admin.description | Eventos, equipes, cortesias e financeiro em uma única plataforma. | Events, teams, complimentary tickets and finances in one platform. |
| cases.une.metrics.une-sales.title | Mais volume de vendas | Higher sales volume |
| cases.une.metrics.une-sales.description | Jornada comercial fluida desde a descoberta até o pagamento. | A smooth sales journey from discovery to payment. |
| cases.une.metrics.une-checks.title | Menos conferências manuais | Fewer manual checks |
| cases.une.metrics.une-checks.description | Registro automatizado de vendas, acessos e divisão de recebíveis. | Automated recording of sales, access and payment splits. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-showcase.alfa-tabelas

**Página:** /; vitrine Alfa Tabelas  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Traduzir a vitrine existente sem alterar participação, natureza ou autorizações. Confirmar fatos na seção 8.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| showcase.alfa-tabelas.title | Tecnologia que simplifica o mercado imobiliário. | Technology that simplifies the property market. |
| showcase.alfa-tabelas.summary | Inteligência artificial, automação documental e gestão centralizada para simplificar a rotina de imobiliárias e corretores. | Artificial intelligence, document automation and centralized management to simplify daily work for real estate agencies and agents. |
| showcase.alfa-tabelas.solutionTitle | Documentos em dados estruturados. | Documents into structured data. |
| showcase.alfa-tabelas.category | MERCADO IMOBILIÁRIO · IA & AUTOMAÇÃO | PROPERTY MARKET · AI & AUTOMATION |
| showcase.alfa-tabelas.headline | Tecnologia que simplifica o mercado imobiliário. | Technology that simplifies the property market. |
| showcase.alfa-tabelas.description | Inteligência artificial, automação documental e gestão centralizada para simplificar a rotina de imobiliárias e corretores. | Artificial intelligence, document automation and centralized management to simplify daily work for real estate agencies and agents. |
| showcase.alfa-tabelas.challenge | Reduzir processos manuais e facilitar o cadastro e a consulta de imóveis com segurança. | Reduce manual work and make it easier to add and find properties securely. |
| showcase.alfa-tabelas.solution | Processamento de PDFs com IA, extração automática de tabelas e acervo centralizado. | AI-powered PDF processing, automated table extraction and a centralized catalog. |
| showcase.alfa-tabelas.participation | Evolução tecnológica da plataforma pela FLUXO. | Technical development of the platform by FLUXO. |
| showcase.alfa-tabelas.features.0 | Processamento de PDFs com IA | AI-powered PDF processing |
| showcase.alfa-tabelas.features.1 | Gestão centralizada de imóveis | Centralized property management |
| showcase.alfa-tabelas.features.2 | Automação documental | Document automation |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-showcase.une

**Página:** /; vitrine UNE  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Traduzir a vitrine existente sem alterar participação, natureza ou autorizações. Confirmar fatos na seção 8.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| showcase.une.solutionTitle | Pessoas. Lugares. Possibilidades. | People. Places. Possibilities. |
| showcase.une.category | ENTRETENIMENTO & EXPERIÊNCIAS | ENTERTAINMENT & EXPERIENCES |
| showcase.une.headline | O próximo encontro começa com uma descoberta. | Your next outing begins with discovery. |
| showcase.une.description | Eventos, horários e cardápios de cada casa reunidos em um mapa. Uma experiência digital para descobrir o que está acontecendo perto de você. | Events, opening hours and menus from each venue brought together on a map. A digital experience for discovering what is happening nearby. |
| showcase.une.challenge | Explorar formas de tornar a descoberta de experiências mais contextual e próxima. | Explore ways to make experience discovery more relevant and personal. |
| showcase.une.solution | Descoberta de lugares, agenda de eventos e cardápios em uma experiência integrada. | Place discovery, event listings and menus in an integrated experience. |
| showcase.une.participation | Autoria e participação institucional em validação. | Authorship and institutional contribution are under review. |
| showcase.une.features.0 | Descoberta de eventos | Event discovery |
| showcase.une.features.1 | Mapa de experiências | Experience map |
| showcase.une.features.2 | Agenda e cardápios | Events and menus |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-showcase.korus

**Página:** /; vitrine Korus  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Traduzir a vitrine existente sem alterar participação, natureza ou autorizações. Confirmar fatos na seção 8.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| showcase.korus.solutionTitle | Gestão que faz conexões. | Management that connects. |
| showcase.korus.category | ERP PARA LOJAS DE CELULARES | ERP FOR MOBILE PHONE RETAILERS |
| showcase.korus.headline | Cada parte da operação. Uma visão em comum. | Every part of the operation. One shared view. |
| showcase.korus.description | Um ERP especializado em lojas de celulares, acessórios e assistência técnica. Produtos, estoque, vendas, caixa e serviços em uma visão da operação. | An ERP for mobile phone retailers, accessory shops and repair businesses. Products, inventory, sales, register and services in one operational view. |
| showcase.korus.challenge | Explorar uma visão centralizada de informações que atravessam diferentes áreas do negócio. | Explore a centralized view of information spanning different business functions. |
| showcase.korus.solution | Catálogo, caixa e ordens de serviço conectados em um único ambiente. | Catalog, register and work orders connected in one environment. |
| showcase.korus.participation | Autoria e participação institucional em validação. | Authorship and institutional contribution are under review. |
| showcase.korus.features.0 | Produtos e estoque | Products and inventory |
| showcase.korus.features.1 | Vendas e caixa | Sales and register |
| showcase.korus.features.2 | Ordens de serviço | Work orders |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-projectInterface

**Página:** / e /cases; demonstrações conceituais  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Texto de interface demonstrativa, não dado de cliente nem prova de resultado. Capturas em imagem continuam em português; exigir ativo autorizado para EN antes da publicação.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| projectInterface.shared.missing | Demonstração em preparação. | Demonstration in preparation. |
| projectInterface.shared.interfaceAlt | Interface de {name} | Interface of {name} |
| projectInterface.shared.modules | Módulos ilustrativos | Illustrative modules |
| projectInterface.une.explore | Explorar | Explore |
| projectInterface.une.mapAlt | Mapa demonstrativo escuro com pontos de experiências, baseado na referência da UNE | A dark demonstration map with experience locations, based on the UNE reference |
| projectInterface.une.mapLabel | MAPA DE EXPERIÊNCIAS | EXPERIENCE MAP |
| projectInterface.une.you | Você | You |
| projectInterface.une.venue | Casa Aurora | Casa Aurora |
| projectInterface.une.venueDescription | Explore este lugar | Explore this venue |
| projectInterface.une.open | Aberto agora | Open now |
| projectInterface.une.tags.0 | Bar | Bar |
| projectInterface.une.tags.1 | Casa de Show | Live music venue |
| projectInterface.une.tags.2 | Rooftop | Rooftop |
| projectInterface.une.agenda | Agenda | Events |
| projectInterface.une.discover | Descobrir | Discover |
| projectInterface.une.events.0 | Sexta Neon | Neon Friday |
| projectInterface.une.events.1 | Jazz no Terraço | Jazz on the Terrace |
| projectInterface.une.footer | Eventos, horários e cardápios · demonstração | Events, opening hours and menus · demonstration |
| projectInterface.korus.connected | TUDO CONECTADO | ALL CONNECTED |
| projectInterface.korus.overview | Visão geral | Overview |
| projectInterface.korus.products | Produtos | Products |
| projectInterface.korus.inventory | Estoque | Inventory |
| projectInterface.korus.sales | Vendas | Sales |
| projectInterface.korus.register | Caixa | Register |
| projectInterface.korus.service | Serviços | Services |
| projectInterface.korus.context | CONTEXTO OPERACIONAL / FILIAL SELECIONADA | OPERATIONAL CONTEXT / SELECTED BRANCH |
| projectInterface.korus.title | Visão da operação. | Operations overview. |
| projectInterface.korus.catalog | CATÁLOGO | CATALOG |
| projectInterface.korus.operation | OPERAÇÃO | OPERATIONS |
| projectInterface.korus.serviceLabel | SERVIÇOS | SERVICES |
| projectInterface.korus.workOrder | OS | Work orders |
| projectInterface.korus.flows | Fluxos em acompanhamento | Workflows in progress |
| projectInterface.korus.row1.0 | iPhone 13 · 128 GB | iPhone 13 · 128 GB |
| projectInterface.korus.row1.1 | CATÁLOGO / UNIDADE IDENTIFICADA | CATALOG / IDENTIFIED UNIT |
| projectInterface.korus.row1.2 | EM ESTOQUE | IN STOCK |
| projectInterface.korus.row2.0 | Venda de acessórios | Accessory sale |
| projectInterface.korus.row2.1 | VENDAS / CAIXA SELECIONADO | SALES / SELECTED REGISTER |
| projectInterface.korus.row2.2 | CONCLUÍDA | COMPLETED |
| projectInterface.korus.row3.0 | OS: Troca de tela | Work order: Screen replacement |
| projectInterface.korus.row3.1 | ASSISTÊNCIA / ORÇAMENTO | REPAIRS / ESTIMATE |
| projectInterface.korus.row3.2 | AGUARDANDO | PENDING |
| projectInterface.korus.footer | ERP para lojas de celulares · dados ilustrativos | ERP for mobile phone retailers · illustrative data |
| projectInterface.alfa-tabelas.connected | IA & AUTOMAÇÃO | AI & AUTOMATION |
| projectInterface.alfa-tabelas.properties | Imóveis | Properties |
| projectInterface.alfa-tabelas.aiTables | Tabelas IA | AI tables |
| projectInterface.alfa-tabelas.agencies | Imobiliárias | Agencies |
| projectInterface.alfa-tabelas.agents | Corretores | Agents |
| projectInterface.alfa-tabelas.documents | Documentos | Documents |
| projectInterface.alfa-tabelas.permissions | Permissões | Permissions |
| projectInterface.alfa-tabelas.context | MERCADO IMOBILIÁRIO / AUTOMAÇÃO DOCUMENTAL | PROPERTY MARKET / DOCUMENT AUTOMATION |
| projectInterface.alfa-tabelas.title | Central de tabelas e imóveis. | Property and pricing table hub. |
| projectInterface.alfa-tabelas.extraction | EXTRAÇÃO | EXTRACTION |
| projectInterface.alfa-tabelas.collection | ACERVO | CATALOG |
| projectInterface.alfa-tabelas.pdfs | PDFs com IA | PDFs with AI |
| projectInterface.alfa-tabelas.tables | Tabelas | Tables |
| projectInterface.alfa-tabelas.flows | Processamento e acervo centralizado | Centralized processing and catalog |
| projectInterface.alfa-tabelas.row1.0 | Tabela Residencial · PDF | Residential pricing table · PDF |
| projectInterface.alfa-tabelas.row1.1 | IA / UNIDADES E VALORES ESTRUTURADOS | AI / STRUCTURED UNITS AND VALUES |
| projectInterface.alfa-tabelas.row1.2 | PROCESSADO | PROCESSED |
| projectInterface.alfa-tabelas.row2.0 | Catálogo de imóveis e mídias | Property and media catalog |
| projectInterface.alfa-tabelas.row2.1 | CONSULTA CENTRALIZADA / IMAGENS E DADOS | CENTRALIZED SEARCH / IMAGES AND DATA |
| projectInterface.alfa-tabelas.row2.2 | ATUALIZADO | UPDATED |
| projectInterface.alfa-tabelas.row3.0 | Imobiliárias e corretores | Agencies and agents |
| projectInterface.alfa-tabelas.row3.1 | PERMISSÕES / SEGURANÇA E CONTINUIDADE | PERMISSIONS / SECURITY AND CONTINUITY |
| projectInterface.alfa-tabelas.row3.2 | ATIVO | ACTIVE |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### EN-testimonials

**Página:** / e /cases; seção sem itens publicados  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Traduzir apenas a interface da seção. Os três depoimentos existentes são placeholders e continuam bloqueados; nenhum testemunho foi validado ou inventado.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| testimonials.title | Evolução também se constrói em parceria. | Progress is also built through partnership. |
| testimonials.intro | Mais do que entregar software, caminhamos ao lado de quem constrói, opera e evolui negócios reais. | Beyond delivering software, we work alongside the people who build, operate and evolve real businesses. |
| testimonials.controls.regionLabel | Depoimentos de parceiros e clientes da FLUXO | Testimonials from FLUXO partners and clients |
| testimonials.controls.previous | Depoimento anterior | Previous testimonial |
| testimonials.controls.next | Próximo depoimento | Next testimonial |
| testimonials.controls.goTo | Ver depoimento | View testimonial |
| testimonials.controls.photoPlaceholderLabel | Retrato 1000 × 1500 | Portrait 1000 × 1500 |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

## 7. Contato — traduções e dependências da SEO-008

Nenhum backend, campo, opção, canal, código HTTP ou contrato de entrega foi alterado. As sete opções atuais foram preservadas. Mensagens abaixo são propostas: confirmação de sucesso continua condicionada ao contrato ACCEPTED/accepted_by_provider, não ao clique ou a HTTP 200 isolado. Direitos, privacidade e canais definitivos continuam sujeitos às suas validações.

### EN-contact

**Página:** /#contato; futuro /en#contact  
**Status de todas as linhas:** PT conforme a fonte atual; EN proposed.  
**Proposta PT de todas as linhas:** manter o conteúdo atual; nenhuma substituição aplicada.  
**Aprovação necessária por ID:** fundador/revisor confirma tradução, contexto factual e termos técnicos, sem liberar rota.  
**Justificativa:** Preparação linguística apenas; renderização, fieldErrors, limites, fuso/formatação e contrato devem ser integrados e testados na SEO-008.

| ID | Conteúdo atual / PT mantido | Tradução EN proposta |
|---|---|---|
| contact.title | Onde quer que você esteja, estamos prontos para ajudar. | Wherever you are, we are ready to help. |
| contact.titleLead | Onde quer que você esteja, | Wherever you are, |
| contact.titleAccent | estamos prontos para ajudar. | we are ready to help. |
| contact.intro | Conte sobre seu negócio, seus desafios e o que deseja construir. Vamos encontrar o próximo passo juntos. | Tell us about your business, its challenges and what you want to build. Let’s find the next step together. |
| contact.leftTitle | Vamos conectar ideias? | Shall we connect ideas? |
| contact.leftDescription | A distância não precisa ser uma barreira para transformar seu negócio. A tecnologia nos conecta e boas conversas nos aproximam. | Distance does not have to stand in the way of your business. Technology connects us, and good conversations bring us closer. |
| contact.formTitle | Conte sobre seu projeto. | Tell us about your project. |
| contact.formDescription | Queremos conhecer o seu desafio. | We want to understand your challenge. |
| contact.legend | Dados para contato e descrição do projeto | Contact details and project description |
| contact.fields.name | Nome completo | Full name |
| contact.fields.company | Empresa | Company |
| contact.fields.email | E-mail | Email |
| contact.fields.phone | WhatsApp | WhatsApp |
| contact.fields.service | Solução de interesse | Solution of interest |
| contact.fields.message | Como podemos ajudar? | How can we help? |
| contact.placeholders.name | Seu nome | Your name |
| contact.placeholders.company | Nome da empresa | Company name |
| contact.placeholders.email | Seu melhor e-mail | Your preferred email |
| contact.placeholders.phone | (00) 00000-0000 | Phone number with country and area code |
| contact.placeholders.service | Selecione uma solução | Select a solution |
| contact.placeholders.message | Conte um pouco sobre seu negócio e o que deseja construir. | Tell us a little about your business and what you want to build. |
| contact.servicePrompt | Selecione uma solução | Select a solution |
| contact.dataUse | Utilizaremos seus dados para entrar em contato sobre sua solicitação. | We will use your details to contact you about your enquiry. |
| contact.submit | Enviar minha mensagem | Send my message |
| contact.sending | Enviando sua mensagem... | Sending your message... |
| contact.successMessage | Recebemos sua mensagem! Em breve, entraremos em contato para conversar sobre seu projeto. | We have received your message. We will contact you shortly to discuss your project. |
| contact.errorGeneric | Não conseguimos enviar sua mensagem agora. Tente novamente ou fale conosco pelo WhatsApp. | We could not send your message right now. Please try again or contact us on WhatsApp. |
| contact.errorWhatsappLabel | Falar pelo WhatsApp | Contact us on WhatsApp |
| contact.validation.nameMin | Informe seu nome (mínimo de {min} caracteres). | Enter a name with at least {min} characters. |
| contact.validation.nameMax | O nome deve ter no máximo {max} caracteres. | Your name must have no more than {max} characters. |
| contact.validation.emailRequired | Informe seu e-mail. | Enter your email address. |
| contact.validation.emailInvalid | Informe um endereço de e-mail válido. | Enter a valid email address. |
| contact.validation.companyMax | O nome da empresa deve ter no máximo {max} caracteres. | The company name must have no more than {max} characters. |
| contact.validation.phoneInvalid | Informe um WhatsApp ou telefone válido com DDD. | Enter a valid WhatsApp or phone number with an area code. |
| contact.validation.serviceMax | O serviço deve ter no máximo {max} caracteres. | The service name must have no more than {max} characters. |
| contact.validation.messageMin | A mensagem deve ter pelo menos {min} caracteres. | Enter a message with at least {min} characters. |
| contact.validation.messageMax | A mensagem deve ter no máximo {max} caracteres. | Your message must have no more than {max} characters. |
| contact.validation.messageRequired | Conte brevemente sobre o seu projeto ou necessidade. | Briefly describe your project or what you need. |
| contact.currentOptions.custom-software | Desenvolvimento de software sob medida | Custom software development |
| contact.currentOptions.erp | ERP sob medida | Custom ERP |
| contact.currentOptions.apps | Aplicativos e plataformas digitais | Apps and digital platforms |
| contact.currentOptions.integration-automation | Integrações e automação | Integration and automation |
| contact.currentOptions.ai | Inteligência artificial e agentes de IA | Artificial intelligence and AI agents |
| contact.currentOptions.systems-modernization | Modernização de sistemas | System modernization |
| contact.currentOptions.other | Ainda não sei qual solução preciso | I am not sure which solution I need yet |
| contact.whatsappMessage | Olá! Quero conversar com um especialista da FLUXO. | Hello! I would like to speak with a FLUXO specialist. |
| contact.errors.validation | Verifique os campos destacados e tente novamente. | Please review the highlighted fields. |
| contact.errors.rateLimit | Muitas tentativas em sequência. Aguarde alguns minutos antes de tentar novamente. | Too many attempts. Please try again later. |
| contact.errors.network | Não conseguimos enviar sua mensagem agora. Tente novamente ou fale conosco pelo WhatsApp. | Check your connection and try again, or contact us on WhatsApp. |
| contact.errors.provider | Não conseguimos enviar sua mensagem agora. Tente novamente ou fale conosco pelo WhatsApp. | We could not send your message right now. Please try again or contact us on WhatsApp. |

**Decisão do bloco ou IDs específicos:** EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTACT-phone-placeholder

**Página:** /#contato  
**Status:** Interface EN proposta; contrato pendente da SEO-008  
**Aprovação necessária:** Fundador e executor SEO-008: formato, validação e texto.

**Atual:** (00) 00000-0000

**Proposto PT:**

Manter o formato atual até revisar a experiência internacional na SEO-008.

**Tradução EN:**

Phone number with country and area code

**Justificativa:** A tradução propõe indicação de país; confirmar compatibilidade de formato, validação e atendimento antes de aplicar.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### CONTACT-service-options

**Página:** /#contato  
**Status:** Preparação; implementação pendente da SEO-008  
**Aprovação necessária:** Fundador e executor SEO-008: labels/opções, mensagens, canais, privacidade e testes.

**Atual:** Sete opções atuais; sites e landing pages não foram adicionados ao formulário.

**Proposto PT:**

Os seis IDs canônicos são `custom-software`, `integration-automation`, `digital-products`, `systems-modernization`, `institutional-sites`, `landing-pages`. Mapear sites/landing pages sem substituir os valores legados aceitos pela API; decisão e implementação na SEO-008.

**Tradução EN:**

Use the six canonical service IDs in a reviewed mapping. Keep legacy API values compatible; website and landing-page options require SEO-008 integration.

**Justificativa:** Separar oferta aprovada, texto proposto e contrato operacional do formulário.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

## 8. Autoridade e classificação factual — auditoria, sem mudanças públicas

Não foram acessados sistemas de clientes, contratos privados ou relatórios externos. “Disponível” abaixo significa encontrado no repositório e nos registros de decisão fornecidos. A base da Master prevalece sobre a documentação antiga, mas as classificações propostas continuam sujeitas às confirmações indicadas. Tecnologias do site FLUXO não comprovam a stack dos projetos.

### FACT-alfa-tabelas

**Página:** /; /cases  
**Status:** Auditoria preparada; evidência factual pendente  
**Aprovação necessária:** Fundador: confirmar natureza, papel, escopo, tecnologias e documentos/autorização externa. Não aplicar classificação nem mudar narrativas por este lote.

**Atual:** Nome: Alfa Tabelas. Natureza pública não explicitada de forma completa.

**Proposto PT:**

**Natureza proposta:** Cliente comercial

**Participação:** Evolução tecnológica da plataforma pela FLUXO, conforme projects.ts. Escopo técnico exato, responsáveis, período e atribuições individuais: confirmar.

**Serviços/escopo descritos:** Processamento de PDFs com IA, extração de dados e gestão centralizada descritos no case; não inferir toda a construção original da plataforma.

**Tecnologias:** Nenhuma stack comprovada: technologies está vazio. IA/PDF são funcionalidades descritas, não prova de framework/provedor.

**Evidências disponíveis:** Master §§02/19; projects.ts (relationship client); case aprovado pelo responsável em 02/12; interface React demonstrativa, não medição.

**Autorização registrada:** Há autorização interna de publicação registrada e exibição de logo. Documento específico da cliente, abrangência de telas, confidencialidade e resultados não estão anexados.

**Resultados e fonte:** 80%, 5x, 120h/mês e 1.440h/ano. Fonte interna do responsável no §34; sem baseline, período ou método.

**Tradução EN:**

The repository identifies Alfa Tabelas as a commercial client and describes FLUXO’s contribution as platform development. Confirm the exact scope, client consent and measurement evidence before asserting outcomes.

**Justificativa:** Separar cliente comercial, B2B, projeto acadêmico, startup e trabalho pessoal, preservando o público atual até decisão específica.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FACT-zions-vision

**Página:** /; órbita de empresas  
**Status:** Auditoria preparada; evidência factual pendente  
**Aprovação necessária:** Fundador: confirmar natureza, papel, escopo, tecnologias e documentos/autorização externa. Não aplicar classificação nem mudar narrativas por este lote.

**Atual:** Nome: Zions Vision. Natureza pública não explicitada de forma completa.

**Proposto PT:**

**Natureza proposta:** Prestação B2B somente se vínculo com a entidade FLUXO for confirmado; alternativa: experiência profissional do fundador

**Participação:** Não identificado no registro; não atribuir à empresa trabalho pessoal do fundador por inferência.

**Serviços/escopo descritos:** Descrição institucional da empresa de IA/cidades inteligentes/segurança; serviços efetivamente prestados pela FLUXO não documentados.

**Tecnologias:** Nenhuma tecnologia comprovada para trabalho da FLUXO.

**Evidências disponíveis:** Logo e descrição em company-experiences.ts; Master §19 requer confirmar vínculo. Sem narrativa na rota /cases.

**Autorização registrada:** Responsável aprovou exibição do nome/logo em 02/12. Não é comprovação de relação comercial nem consentimento externo específico.

**Resultados e fonte:** Nenhuma métrica própria exibida. Não atribuir automaticamente os totais da home a esta empresa.

**Tradução EN:**

Confirm whether this is a business-to-business engagement by FLUXO or professional experience of its founder, and identify the role, scope and permission to disclose it.

**Justificativa:** Separar cliente comercial, B2B, projeto acadêmico, startup e trabalho pessoal, preservando o público atual até decisão específica.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FACT-korus

**Página:** /; /cases  
**Status:** Auditoria preparada; evidência factual pendente  
**Aprovação necessária:** Fundador: confirmar natureza, papel, escopo, tecnologias e documentos/autorização externa. Não aplicar classificação nem mudar narrativas por este lote.

**Atual:** Nome: Korus. Natureza pública não explicitada de forma completa.

**Proposto PT:**

**Natureza proposta:** Projeto acadêmico colaborativo — proposta a confirmar com contexto/autoria

**Participação:** projects.ts ainda registra participação em validação e relationship unconfirmed. Identificar curso/instituição, colaboradores, papel do fundador e limites da contribuição.

**Serviços/escopo descritos:** ERP de varejo, produtos, estoque, vendas, caixa e ordens de serviço descritos; não tratar como prestação comercial sem evidência.

**Tecnologias:** technologies vazio. Captura não comprova stack, autoria ou implementação de todos os módulos.

**Evidências disponíveis:** Master §19 e auditoria descrevem natureza acadêmica; captura dashboard e demonstração React; handoffs antigos qualificavam percentuais como metas/cenários.

**Autorização registrada:** Publicação aprovada pelo responsável em 01/12 e logo em 02/12. Confirmar direitos dos colaboradores/instituição e alcance da divulgação.

**Resultados e fonte:** 60%, 40%, 35%, 50%; sem método/período. Registro histórico de cenário/metas não vira medição após retirada do rótulo.

**Tradução EN:**

Korus is proposed for presentation as a collaborative academic project. Confirm contributors, the founder’s role and disclosure rights; do not describe it as a commercial client without evidence.

**Justificativa:** Separar cliente comercial, B2B, projeto acadêmico, startup e trabalho pessoal, preservando o público atual até decisão específica.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FACT-une

**Página:** /; /cases  
**Status:** Auditoria preparada; evidência factual pendente  
**Aprovação necessária:** Fundador: confirmar natureza, papel, escopo, tecnologias e documentos/autorização externa. Não aplicar classificação nem mudar narrativas por este lote.

**Atual:** Nome: UNE. Natureza pública não explicitada de forma completa.

**Proposto PT:**

**Natureza proposta:** Startup cofundada / iniciativa empreendedora — proposta a confirmar

**Participação:** Master §19 descreve iniciativa empreendedora; projects.ts deixa participação em validação. Definir quem cofundou, qual papel pertence ao fundador e qual à FLUXO. O cargo do depoimento placeholder não comprova essas relações.

**Serviços/escopo descritos:** Eventos, ingressos, pagamentos, QR Code, gestão operacional e descoberta de experiências descritos em narrativas/vitrine; confirmar entregas efetivas.

**Tecnologias:** technologies vazio. SaaS é modelo de produto, não stack comprovada.

**Evidências disponíveis:** Master §19; captura dashboard sem compras no recorte; vitrine conceitual de descoberta; histórico de métricas como cenários/metas.

**Autorização registrada:** Publicação aprovada pelo responsável em 01/12; logo em 02/12. Confirmar direitos dos cofundadores e alcance de exibição dos dados/telas.

**Resultados e fonte:** 60%, 50%, 20%, 80%; sem base/método/período. Captura com zero compras não comprova aumento de vendas.

**Tradução EN:**

UNE is proposed for presentation as a co-founded startup or entrepreneurial initiative. Confirm the founders’ roles and FLUXO’s contribution; do not classify it as a client without a real commercial engagement.

**Justificativa:** Separar cliente comercial, B2B, projeto acadêmico, startup e trabalho pessoal, preservando o público atual até decisão específica.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FACT-demonstrations

**Página:** /; /cases  
**Status:** Auditoria preparada; tratamento visual pendente  
**Aprovação necessária:** Fundador: confirmar autoria e eventual identificação visual adicional.

**Atual:** Três interfaces React locais: AlfaTabelasPreview, KorusPreview e UnePreview.

**Proposto PT:**

Classificar as interfaces geradas como demonstrações conceituais. Casa Aurora, eventos e linhas de operação são exemplos da interface. KorusPreview e UnePreview já têm rótulos demonstrativos; Alfa não tem footer explicativo após pedido anterior do fundador. A eventual identificação adicional precisa de aprovação própria, sem editar agora. Não foi encontrado outro projeto autoral ativo além das três apresentações registradas.

**Tradução EN:**

The three local React interfaces are conceptual demonstrations, not live customer systems or proof of results. Do not treat the fictional venue, events or sample rows as client evidence.

**Justificativa:** Distinguir arte de interface, capturas estáticas e fatos comerciais.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

## 9. Matriz de métricas e evidências

Nenhum número abaixo foi removido, substituído ou recalculado no site. “Projeção compatível” é inferência aritmética identificada, não comprovação de mensuração. Uma aprovação de exibição não comprova resultados.

| ID | Local / valor exibido | Origem documental | Comprovação / natureza | Esclarecimento necessário |
|---|---|---|---|---|
| METRIC-alfa-time | Alfa Tabelas: 80% Menos tempo operacional | content/cases-stage01.ts; handoff §34 | Declaração interna; sem método, baseline ou período documentados. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-alfa-productivity | Alfa Tabelas: 5x Mais produtividade | content/cases-stage01.ts; handoff §34 | Declaração interna; sem método, baseline ou período documentados. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-alfa-monthly | Alfa Tabelas: 120h Economia mensal | content/cases-stage01.ts; handoff §34 | Declaração interna; sem método, baseline ou período documentados. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-alfa-annual | Alfa Tabelas: 1.440h Economia anual | content/cases-stage01.ts; handoff §34 | Compatível com projeção 120h × 12 = 1.440h; não comprova economia anual observada. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-case-time | Korus: 60% Menos tempo operacional | content/cases-stage01.ts; handoff §§27–29/34 | Histórico como metas/cenários de referência; não há mensuração anexada. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-case-stock | Korus: 40% Menos divergências no estoque | content/cases-stage01.ts; handoff §§27–29/34 | Histórico como metas/cenários de referência; não há mensuração anexada. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-case-productivity | Korus: 35% Mais produtividade na rotina | content/cases-stage01.ts; handoff §§27–29/34 | Histórico como metas/cenários de referência; não há mensuração anexada. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-case-service | Korus: 50% Menos tempo no atendimento | content/cases-stage01.ts; handoff §§27–29/34 | Histórico como metas/cenários de referência; não há mensuração anexada. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-une-access | UNE: 60% Menos tempo no credenciamento | content/cases-stage01.ts; handoff §§27–29/34 | Histórico como metas/cenários de referência; não há mensuração anexada. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-une-admin | UNE: 50% Menos tempo administrativo | content/cases-stage01.ts; handoff §§27–29/34 | Histórico como metas/cenários de referência; não há mensuração anexada. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-une-sales | UNE: 20% Mais volume de vendas | content/cases-stage01.ts; handoff §§27–29/34 | Histórico como metas/cenários de referência; não há mensuração anexada. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-une-checks | UNE: 80% Menos conferências manuais | content/cases-stage01.ts; handoff §§27–29/34 | Histórico como metas/cenários de referência; não há mensuração anexada. | Fonte, datas, amostra, definição, cálculo, escopo e autorização do resultado. |
| METRIC-queries | Home: +2.000.000 Dados consultados | Responsável da FLUXO — confirmação direta no chat em 29/11/2026; aprovação interna registrada. | Confirmação interna disponível; período, escopo e relatório base ausentes. | Definir “ativo”, o que conta como consulta/melhoria, sistemas incluídos, janela e evidência consultável. |
| METRIC-active-users | Home: +1.997 Usuários ativos | Responsável da FLUXO — confirmação direta no chat em 29/11/2026; aprovação interna registrada. | Confirmação interna disponível; período, escopo e relatório base ausentes. | Definir “ativo”, o que conta como consulta/melhoria, sistemas incluídos, janela e evidência consultável. |
| METRIC-improvements | Home: +120 Melhorias entregues | Responsável da FLUXO — confirmação direta no chat em 29/11/2026; aprovação interna registrada. | Confirmação interna disponível; período, escopo e relatório base ausentes. | Definir “ativo”, o que conta como consulta/melhoria, sistemas incluídos, janela e evidência consultável. |

### Indicadores visíveis dentro das capturas e exemplos de interface

| Fonte | Valores observados | Interpretação segura |
|---|---|---|
| korus-dashboard.webp | 102 produtos ativos; 102 produtos criados; 4 movimentações; 10 unidades disponíveis. Gráficos repetem 102 e 4; rodapé de movimentos: 3 entradas, 1 saída, 0 ajustes. Seletor 30 dias; eixo 01/11/2026 a 30/11/2026. | Contagens de uma captura estática; não medem as reduções/aumentos dos contadores e não comprovam adoção comercial. Confirmar origem, ambiente e permissão. |
| une-dashboard.webp | Receita R$ 0,00; 0 ingressos; 0 compradores; três comparações −100% com período anterior; idade média “—”; 0 de 0 com idade informada; 0 pendentes/estornados/gratuitos. Janela selecionada 30 dias/720 horas, com filtros 1/3/7/15/30 dias. | Tela informa ausência de compra paga no recorte. Não é prova de aumento de vendas. Receita de interface não é preço de serviço FLUXO. |
| Demos React | Índices 01/02/03; iPhone 13/128 GB; nomes fictícios de lugar e eventos. | Índices/modelo/capacidade de produto não são KPIs de impacto. Nenhum resultado comercial foi verificado nessas interfaces. |
| CTA da home | Conversa de 30 minutos. | Texto comercial já aprovado, não prazo de desenvolvimento nem resultado. Mantido; não usado para criar SLA. |

### Alternativas factuais para revisão (não aplicadas)

### FACT-wording-alfa

**Página:** /cases  
**Status:** Alternativa proposta; evidência e aprovação pendentes  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Contadores e narrativa atuais preservados.

**Proposto PT:**

Enquanto a mensuração não estiver documentada: “A plataforma reúne processamento de documentos e gestão de informações imobiliárias em um fluxo centralizado.” Se houver prova, publicar resultado com fonte, período e escopo identificados. Não tratar 1.440h como economia anual medida apenas por multiplicar a mensal.

**Tradução EN:**

Until measurement is documented: “The platform brings document processing and property information management into a centralized workflow.” Any measured result should identify its source, reporting period and scope.

**Justificativa:** Alternativa sem quantificar benefícios não comprovados.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FACT-wording-korus

**Página:** /cases  
**Status:** Alternativa proposta; evidência e aprovação pendentes  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Contadores e narrativa atuais preservados.

**Proposto PT:**

Após confirmar natureza: “Projeto acadêmico colaborativo de um ERP para lojas de celulares e assistência técnica. A apresentação demonstra fluxos de produtos, estoque, caixa e serviços.” Identificar a contribuição efetiva do fundador e colaboradores.

**Tradução EN:**

After confirming its nature: “A collaborative academic ERP project for mobile phone retailers and repair businesses. The presentation demonstrates product, inventory, register and service workflows.” Identify the actual contributions.

**Justificativa:** Evitar enquadramento como cliente ou resultado medido sem prova.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

### FACT-wording-une

**Página:** /cases  
**Status:** Alternativa proposta; evidência e aprovação pendentes  
**Aprovação necessária:** Fundador: texto PT, tradução EN e adequação comercial.

**Atual:** Contadores e narrativa atuais preservados.

**Proposto PT:**

Após confirmar participação: “Iniciativa empreendedora voltada à integração de experiências e operação de eventos. A apresentação reúne fluxos de descoberta, ingressos e gestão.” Explicitar o papel de cada pessoa/empresa; não prometer aumento de vendas.

**Tradução EN:**

After confirming participation: “An entrepreneurial initiative focused on connecting experiences and event operations. The presentation brings together discovery, ticketing and management workflows.” State each contributor’s role without promising sales growth.

**Justificativa:** Distinguir startup, produto e prestação de serviços B2B.

**Decisão:** PT ☐ aprovar ☐ ajustar ☐ pendente · EN ☐ aprovar ☐ ajustar ☐ pendente

## 10. Lacunas para aprovação e publicação futuras

- Aprovar textos PT/EN, composição de Serviços e seleção de FAQs por ID. Nenhuma promoção de status foi feita neste lote.
- Confirmar os slugs EN e a nomenclatura final de âncoras; os IDs estáveis de serviço permanecem inalterados.
- Confirmar propriedade intelectual, inclusões de documentação, suporte, disponibilidade, infraestrutura e eventuais SLAs. O item cs-del-docs-support e a FAQ de titularidade continuam pending.
- Confirmar classificações e contribuições, anexar evidências/autorização de clientes e decidir tratamento de cada métrica. SEO-003 não está integralmente concluída.
- Capturas de sistemas continuam com textos em português; versão EN precisa de ativos autorizados ou tratamento específico. Rótulos conceituais e sua apresentação exigem revisão própria.
- Depoimentos são placeholders e não foram transformados em prova social; interface EN está preparada, mas as citações reais aguardam fornecimento/consentimento.
- SEO-008 integra traduções do contato, mensagens/fieldErrors, opções de sites/landing pages e preservação dos valores legados e limites do backend. Nenhuma alteração operacional foi feita aqui.
- SEO-006/010/011/015, redirects, metadata/JSON-LD, sitemap/hreflang e liberação de inglês não são executados por este lote.

## 11. Registro de decisão do fundador

| Data | IDs / campos | Decisão PT | Decisão EN | Fatos / condições | Responsável |
|---|---|---|---|---|---|
| Pendente | — | Não aprovado neste documento | Não aprovado neste documento | A confirmar por item | Fundador |

Não converter ausência de resposta em aprovação. Após revisão, registrar decisões nesta tabela e aplicar somente em nova etapa autorizada.
