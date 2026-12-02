# FLUXO — Master Strategy de SEO, AEO e GEO

**Versão:** 0.9 — estratégia consolidada para revisão do fundador  
**Data de referência:** 2026-12-01  
**Domínio informado:** https://sejafluxo.com  
**Destino sugerido:** `docs/FLUXO-SEO-AEO-GEO-MASTER-STRATEGY.md`  
**Repositório:** `fluxodev/landing-page-fluxo`  
**Branch de referência:** `feat/fluxo-2.0-homepage`  
**Auditoria reportada pelo Codex:** `c4a82b54b427987f50b3b276b89e6e0ee61da8fa`

> Este documento consolida decisões comerciais e arquiteturais explicitamente aprovadas e propostas técnicas/editoriais para revisão. Não autoriza implementação, criação de páginas adicionais, alterações visuais, publicação, commit ou deploy. Não substitui AGENTS.md nem a auditoria integral. A arquitetura mais ampla sugerida em rodadas anteriores foi rejeitada e não deve ser implementada.

**Legenda:** A = aprovado pelo fundador; R = recomendação a validar; V = validação/evidência pendente. P0 = crítico; P1 = alto; P2 = médio; P3 = baixo. Os graus de prioridade não são métricas de dificuldade orgânica.

## Sumário

1. [Sumário executivo](#01-sumário-executivo)
2. [Fundamentos comerciais e pesquisa](#02-contexto-empresarial)
3. [Arquitetura e on-page](#12-arquitetura-de-informação)
4. [AEO, GEO e engenharia](#17-aeo)
5. [Conversão e mensuração](#23-conversão)
6. [Roadmap e governança](#27-roadmap)
7. [Fontes](#34-fontes-e-evidências)

## 01. Sumário executivo

A FLUXO deve conquistar oportunidades qualificadas de desenvolvimento de software e presença digital, com prioridade para Campinas e região e atendimento nacional. O lançamento possui **três páginas conceituais, seis URLs públicas quando ambas as línguas estiverem completas**. Não haverá blog nem páginas individuais no lançamento. O contato fica na homepage. A futura central de conteúdos terá quatro artigos originais por mês, todos traduzidos, quando sua ativação for autorizada. SEO, AEO e GEO compartilham uma base de conteúdo factual, acessível e útil; não há garantia de posicionamento, rich results ou citações por IA.

## 02. Contexto empresarial

| Campo | Decisão A |
|---|---|
| Categoria | Software house independente, especializada em software sob medida, com presença digital complementar à identidade institucional |
| Importância comercial | Engenharia de software e criação de sites/landing pages têm importância equivalente |
| Operação | Rede de parceiros; desenvolvedores juniores e plenos, conforme declaração do fundador |
| Capacidade | Dois novos projetos simultâneos, além da operação existente |
| Cliente comercial conhecido | Alfa Tabelas; divulgação sujeita a autorização |
| Base | Campinas, SP; espaço compartilhado para reuniões |
| Mercado | Brasil, priorizando Campinas e região |
| Inglês | Empresas estrangeiras que operam no Brasil; não implica atuação internacional irrestrita |
| Contratação | Escopo fechado, hora, recorrência, suporte, evolução contínua ou consultoria pontual |
| Preço | Orçamento personalizado; não divulgar preços; R$ 500 é referência interna possível para landing pages, não piso geral |
| Marketing | Até R$ 100/mês |

Identidade: Systema, Mineral Flow, Mineral Glass, Inter. Assinatura: “Ideias em movimento. Negócios em evolução.” H1 da homepage aprovado: “Software sob medida. Negócios em evolução.” CTA principal: “Converse com a FLUXO.” Respeitar manual visual v1; não alterar a animação ou layout sem alinhamento, exceto que riscos técnicos deverão ser demonstrados e corrigidos mediante aprovação.

## 03. Objetivos comerciais

Meta aprovada: faturamento bruto mensal de R$ 5.000 até dezembro de 2027. Não é previsão de receita de SEO. KPI principal proposto: leads qualificados e contratos originados ou assistidos por descoberta orgânica, considerando margem, capacidade e ciclo de venda. Não estabelecer metas de tráfego sem baseline. Orçamentos devem ser compatíveis com disponibilidade dos parceiros. Evitar prometer prazo fixo de MVP ou resultados financeiros sem escopo e evidência.

## 04. ICP e personas

Público A: microempreendedores, profissionais autônomos, micro, pequenas e médias empresas, referência operacional até 249 funcionários; multissetorial. Especialização por problema, não por vertical.

| ICP aprovado | Dores (hipóteses a validar em vendas) | Oferta | Qualificação proposta |
|---|---|---|---|
| A — Dependência de planilhas | Retrabalho, dados desconectados, controles manuais, dificuldade de gestão | Sistemas, automações, integrações | Problema concreto, dono do processo, dados/integrações disponíveis, orçamento e prazo compatíveis |
| D — Presença digital insuficiente | Ausência de site, dependência de redes sociais, dificuldade de apresentação ou captação | Sites e landing pages | Objetivo do site, público, conteúdo, domínio, orçamento e responsável |

Decisores aprovados: proprietários, CEOs, diretores e responsáveis pela contratação. Personas de trabalho (R): proprietário preocupado com custo e confiança; diretor preocupado com continuidade e retorno; gestor preocupado com integração e implantação; autônomo preocupado com simplicidade e investimento. Segmentos abertos, incluindo comércio, indústria, imobiliário, serviços, logística, saúde, educação, construção, contabilidade, distribuição, eventos e tecnologia. Projetos regulados exigem avaliação de segurança e viabilidade; não reivindicar especializações setoriais inexistentes.

## 05. Posicionamento

Definição textual proposta (R): “A FLUXO é uma software house independente de Campinas, São Paulo, que desenvolve sistemas personalizados, integrações, automações, aplicativos, plataformas digitais e sites profissionais para empresas de todo o Brasil.”

Proposta de valor (R): engenharia de software e atendimento próximo para desenvolver soluções adaptadas à realidade do negócio. Dois eixos comerciais equivalentes dentro da mesma marca, sem submarcas.

Compromissos A, sujeitos às condições contratuais: atendimento direto, acompanhamento, transparência de custos e prazos, entregas incrementais, código-fonte conforme contrato, documentação técnica, testes conforme projeto, segurança desde o desenvolvimento, infraestrutura conforme necessidade, manutenção, suporte e treinamento. Não transformar estes compromissos em garantias absolutas.

## 06. Análise competitiva

Amostra qualitativa registrada na entrevista anterior de 01/12/2026. Não se trata de ranking, auditoria de backlinks, dados de tráfego ou medição independente das posições do Google. As páginas concorrentes podem mudar; revalidar antes de usar afirmações específicas em material externo.

| Referência | Eixo de competição | Aprendizado para FLUXO |
|---|---|---|
| [Devly](https://devly.com.br/) | Software e sites na região | Comunicar problemas concretos e escopo |
| [Conexão Code](https://conexaocode.com.br/) | Software e presença digital | Identidade do fundador, dúvidas de contratação |
| [DERC Tech](https://derctech.com.br/) | Sistemas, integrações e sites | Organização de ofertas e exemplos |
| [Flowlabs](https://flowlabssoftware.com.br/) | Software local | Linguagem de operação e retrabalho |
| [Ikrion](https://www.ikrion.com.br/) | Sistemas e evolução | Continuidade e manutenção |
| [Arnoldi](https://arnoldi.com.br/) | Sistemas e presença digital | Relevância regional e clareza de serviços |
| [W2 Websites](https://w2websites.com/) / [UsinaWeb](https://usinaweb.com.br/) | Sites e landing pages | Escopo e objeções de compra |
| [PivotLab](https://www.pivotlab.com.br/) / [GogoLab](https://gogolab.com.br/) | Engenharia em SP | Explicação de processo e casos de uso |
| [Forja de Sistemas](https://forjadesistemas.com.br/) / [TEAM17](https://www.team17.com.br/) | Referências nacionais | Conteúdo empresarial e técnico |

Conclusão: personalização e proximidade não são diferenciais exclusivos. Demonstrar método, autoria, escopo e experiência real. A arquitetura de concorrentes não justifica criar páginas extras na FLUXO. Há homônimos da marca; desambiguar com domínio, categoria e cidade, sem presumir disponibilidade jurídica.

## 07. Pesquisa de palavras-chave

Sementes da pesquisa qualitativa anterior, reagrupadas para a arquitetura aprovada. Não se dispõe de volume, CPC, dificuldade orgânica, tendência histórica ou relatório GSC. Prioridades inferidas de ICP, intenção e oferta; validar quantitativamente com Search Console, Keyword Planner e Trends. Não usar concorrência de anúncios como dificuldade SEO. Cada cluster tem uma única URL de destino principal e seções internas; âncoras não são páginas indexáveis independentes.

| Cluster | Destino | Intenção | Prioridade | Termos candidatos |
|---|---|---|---|---|
| Marca/local | `/` | Navegacional/comercial local | P0 | FLUXO software house; software house Campinas; desenvolvimento de software Campinas; empresa de desenvolvimento de software |
| Software | `/servicos#software-sob-medida` | Comercial/transacional | P0 | desenvolvimento de software sob medida; desenvolvimento de sistemas personalizados; software personalizado para empresas; sistema de gestão personalizado; desenvolvimento de sistemas web; empresa para desenvolver um sistema; software sob encomenda; fábrica de software (P3, menor aderência) |
| Integração/automação | `/servicos#integracoes-e-automacao` | Comercial/mista | P0–P2 | automação de processos empresariais; automação empresarial Campinas; integração de sistemas; empresa de integração de sistemas; transformar planilhas em sistema; substituir planilhas por software; automatização de processos administrativos; integração de ERP e CRM; integração de APIs para empresas; automatizar tarefas repetitivas; digitalização de processos empresariais |
| Sites | `/servicos#criacao-de-sites` | Comercial local/transacional | P0–P2 | criação de sites em Campinas; desenvolvimento de sites Campinas; empresa de criação de sites; criação de site profissional; criação de site institucional; desenvolvimento de sites personalizados; site profissional para empresas; criação de sites para pequenas empresas; contratar empresa para criar site; reformulação de site institucional; criação de sites responsivos |
| Landing pages | `/servicos#landing-pages` | Comercial/transacional | P0–P2 | criação de landing pages; landing page Campinas; desenvolvimento de landing page; empresa de criação de landing pages; landing page profissional; landing page para empresas; contratar criação de landing page; landing page personalizada; landing page para captação de leads; landing page para prestadores de serviços |
| Produtos digitais | `/servicos#produtos-digitais` | Comercial/mista | P1–P2 | desenvolvimento de aplicativos; empresa de desenvolvimento de aplicativos; desenvolvimento de aplicativos Campinas; desenvolvimento de SaaS; empresa para desenvolver SaaS; desenvolvimento de MVP; desenvolvimento de plataformas digitais; empresa para criar aplicativo; desenvolvimento de aplicativo Android e iOS; desenvolvimento de produto digital |
| Evolução | `/servicos#manutencao-e-evolucao` | Comercial/mista | P1–P3 | manutenção de sistemas empresariais; empresa de manutenção de software; modernização de sistemas legados; evolução de sistemas existentes; manutenção de software sob medida; empresa para corrigir sistema existente; auditoria técnica de software; migração de sistemas legados; consultoria em desenvolvimento de software; refatoração de sistemas; Cloud e DevOps |
| Prova | `/cases` | Investigação comercial | P1 | projetos de software FLUXO; portfólio FLUXO; cases de desenvolvimento de software |

Não focar em buscas de vagas, cursos, templates gratuitos, programação genérica ou ERP pronto. Não inserir lista de termos artificialmente no corpo ou meta keywords.

Inglês — hipóteses para empresas com operações brasileiras:

| URL | Termos |
|---|---|
| `/en` | software development company in Brazil; custom software development company in Campinas; software house in Brazil |
| `/en/services` | custom software development; custom business software; web application development; business process automation; API integration services; system integration services; professional website development; website development for small businesses; landing page development; landing page design services; mobile app development; MVP development services; SaaS development company; software maintenance services; legacy system modernization |
| `/en/cases` | FLUXO software projects; software development portfolio Brazil |

Coleta futura: exportar GSC (últimos 16 meses disponíveis, Web, consultas/páginas/país/dispositivo/datas); segmentar marca/não marca e português/inglês; comparar Brasil e outros países sem inferir localização por cidade a partir do GSC. Keyword Planner: Campinas e RMC, Brasil em português, Brasil em inglês; registrar período, localidade, idioma, volume em faixa ou valor fornecido, CPC e fonte. Trends: comparar termos por região e período; escala relativa não é volume absoluto. Repriorizar usando dados e conversas comerciais reais.

## 08. Matriz de intenção de busca

| Intenção | Exemplo | Página atual | Próximo passo |
|---|---|---|---|
| Navegacional | FLUXO software house | Homepage | Serviços/cases |
| Comercial local | software house Campinas | Homepage | Serviços/contato |
| Comercial específica | criação de sites em Campinas | Serviços | Âncora da oferta, CTA |
| Investigação de problema | substituir planilhas por sistema | Serviços | Explicação e diagnóstico |
| Investigação de fornecedor | portfólio de software FLUXO | Cases | Serviço relacionado |
| Transacional | contratar desenvolvimento de sistema | Serviços | Formulário na homepage |
| Informacional profunda | software pronto ou sob medida? | FAQ/seção curta inicialmente | Artigo futuro, após autorização |

## 09. Jornada do cliente

Descoberta da dor → investigação de soluções → avaliação de fornecedores → prova de experiência → contato → qualificação → reunião → proposta → contrato. ICP A: planilhas, sistema próprio, software house, metodologia e segurança. ICP D: site/landing page, critérios de qualidade, portfólio e orçamento. Não confundir clique de CTA com lead ou contrato.

## 10. SEO local

Incluir Campinas, São Paulo, de modo factual na homepage, serviços e footer. Atendimento nacional e reuniões locais sob agendamento, sem divulgar endereço residencial ou afirmar escritório próprio. Não criar páginas duplicadas por cidade. Google Business Profile: elegibilidade não comprovada; coworking apenas para reuniões não basta. Verificar identificação física, atendimento durante horário e equipe própria; alternativamente, verificar se há atendimento presencial nos locais dos clientes e elegibilidade de área de serviço. Sem elegibilidade, não cadastrar endereço fictício. Menções legítimas: perfis institucionais, parceiros autorizados, comunidades e eventos reais. Consistência de nome, domínio e contato.

## 11. SEO nacional

Usar a página de serviços para termos nacionais específicos, mantendo Campinas como base real. Versão inglesa para empresas estrangeiras no Brasil, não criar página por país nem alegar atendimento internacional não aprovado. Português prioritário no editorial e produção original; tradução integral de cada artigo quando publicada a central. Não comprar backlinks ou avaliações.

## 12. Arquitetura de informação

**Restrição A:** três páginas no lançamento, contato na homepage, português na raiz e inglês em `/en`. Slugs ingleses abaixo são recomendação natural de equivalência, sem ampliar a arquitetura. `/conteudos` é futura, não implementar agora. Proposta de equivalente futuro `/en/insights` sujeita a aprovação quando a central for ativada.

| ID estável | PT-BR | EN (R) | Estado-alvo |
|---|---|---|---|
| home | `/` | `/en` | Lançamento |
| services | `/servicos` | `/en/services` | Lançamento |
| cases | `/cases` | `/en/cases` | Lançamento |
| content | `/conteudos` | `/en/insights` | Futuro, não criar placeholder, não incluir no sitemap |

Não criar `/sobre`, `/projetos`, `/como-trabalhamos`, `/contato`, páginas individuais de serviço ou de case. Não reintroduzir `/quote` como página comercial. API, robots, sitemap e 404 continuam como infraestrutura, não páginas comerciais. Aviso de privacidade acessível junto ao formulário e footer é recomendação de conformidade sem nova rota: formato e texto sujeitos a validação jurídica/operacional; se uma rota legal se revelar necessária, submeter separadamente ao fundador.

Migração (R, validar no GSC e em ambiente real): manter `/cases`; `/services` → `/servicos` com 308 após publicar destino; `/quote` → `/#contato` com 308 se o formulário equivalente estiver disponível e a navegação por fragmento funcionar; `/about-us` → 404/410 se não houver conteúdo equivalente, ou 308 para seção institucional apenas se houver equivalência real. Não redirecionar todas as URLs removidas indiscriminadamente para a raiz. Enquanto placeholders permanecerem publicados, noindex e fora do sitemap, sem bloquear rastreamento para leitura da diretiva. Atualizar links e preservar parâmetros úteis conforme necessidade; testar sem loops/cadeias. Fragmentos não são URLs canônicas separadas.

## 13. Keyword Mapping

| URL | Palavra principal | Secundárias | Função |
|---|---|---|---|
| `/` | software house Campinas | desenvolvimento de software Campinas; FLUXO; sites e software | Identificação institucional e localização |
| `/servicos` | desenvolvimento de software sob medida e criação de sites | clusters comerciais da seção 07 | Página comercial principal para ambos os ICPs |
| `/cases` | projetos de desenvolvimento da FLUXO | portfólio de software; experiências técnicas | Prova e confiança |
| `/en` | software development company in Brazil | Campinas; custom software; professional websites | Entidade e localização em inglês |
| `/en/services` | custom software and website development | automation; API integrations; landing page development | Oferta comercial em inglês |
| `/en/cases` | FLUXO software projects | software development portfolio Brazil | Evidência |

Trade-off explícito: a página única de serviços atenderá múltiplas intenções e pode ter menor especificidade orgânica que páginas independentes; não criar páginas adicionais para contornar isso sem nova autorização. Usar seções com texto útil, headings e links; observar no GSC quais consultas ganham visibilidade. Homepage trata identidade, Serviços aprofunda ofertas, Cases comprova experiências. Se houver sobreposição de termos, ajustar intenção e links antes de sugerir expansão.

## 14. Estratégia on-page

Os textos seguintes são propostas R, não substituem a headline ou o CTA já aprovados. Domínio canônico sem www é hipótese baseada no domínio informado; conferir redirecionamentos da Vercel e GSC antes de emitir canonicals. Titles/descriptions únicos; não há limite fixo de caracteres que garanta exibição integral.

### Homepage PT — `/`
- Title: `Software House em Campinas | FLUXO`
- Description: `A FLUXO desenvolve softwares sob medida, sistemas personalizados, automações, sites e landing pages em Campinas, com atendimento em todo o Brasil.`
- H1 A: Software sob medida. Negócios em evolução.
- Proposta de texto de apoio: Desenvolvemos sistemas personalizados, automações, integrações e sites profissionais para empresas em Campinas e em todo o Brasil.
- H2 sugeridos (adaptar às seções existentes, sem exigir redesign): Software e presença digital; Projetos e experiências; Como trabalhamos; Perguntas frequentes; Converse com a FLUXO.
- CTA A: Converse com a FLUXO. Alvo `#contato`; links reais para `/servicos` e `/cases`.
- Entidades: FLUXO, Campinas, São Paulo, Brasil, software house, serviços, fundador (se autorizado).
- AEO: o que é a FLUXO, onde atende, como contratar, como funciona suporte.

### Serviços PT — `/servicos`
- Title: `Desenvolvimento de Software e Criação de Sites | FLUXO`
- Description: `Conheça os serviços da FLUXO: software sob medida, integrações, automações, aplicativos, sites profissionais e landing pages para empresas.`
- H1 R: Desenvolvimento de software e criação de sites.
- Proposta de estrutura H2/H3 e âncoras (IDs R; confirmar com componentes reais):

| H2/H3 | Âncora | Conteúdo necessário |
|---|---|---|
| H2 Engenharia de software | `#engenharia-de-software` | Para quem é, problemas e tipos de solução |
| H3 Software sob medida | `#software-sob-medida` | Sistemas web, gestão, planilhas, escopo e exemplos sem alegar resultados |
| H3 Integrações e automações | `#integracoes-e-automacao` | APIs, sincronização, ERP/CRM e fluxos manuais |
| H3 Produtos digitais | `#produtos-digitais` | Mobile, SaaS, plataformas, MVPs |
| H3 Manutenção e evolução | `#manutencao-e-evolucao` | Suporte, modernização, auditoria, segurança, Cloud/DevOps |
| H2 Presença digital | `#presenca-digital` | Quem precisa de site ou landing page, entregáveis e distinção |
| H3 Criação de sites institucionais | `#criacao-de-sites` | Estrutura, acessibilidade, responsividade, desempenho, contato |
| H3 Landing pages | `#landing-pages` | Objetivo, campanha, formulário, integrações, mensuração quando acordada |
| H2 Consultoria e contratação | `#consultoria` | Diagnóstico, modalidades, prazos e orçamento conforme escopo |
| H2 Perguntas frequentes | `#faq` | Dúvidas comerciais específicas, sem repetição gratuita da home |

Cada bloco responde: o que é, quando contratar, como a FLUXO atua, limites/condições e próximo passo. Mesma importância comercial para os dois eixos; não exigir contagem de palavras ou cards idêntica. Links para `/cases` e `/#contato`; CTA com serviço pré-selecionado somente se compatível com formulário. Não apresentar uma lista de seis páginas: são seções da mesma página.

### Cases PT — `/cases`
- Title: `Cases e Projetos de Software | FLUXO`
- Description: `Conheça projetos, experiências e iniciativas de desenvolvimento de software apresentados pela FLUXO, com contexto sobre cada trabalho e sua natureza.`
- H1 R: Projetos e experiências.
- H2 R: Projetos e experiências em destaque; Como contribuímos; Converse com a FLUXO (ajustar ao showcase existente).
- Para cada item: natureza do trabalho; problema; papel efetivo; escopo; tecnologias relevantes; resultado somente se comprovado; autorização; imagens autorizadas e acessíveis. Sem páginas individuais. Links para a seção correspondente em Serviços e para o formulário.

### Versões inglesas (R)

| URL | Title | H1 | Description |
|---|---|---|---|
| `/en` | Software Development Company in Brazil \| FLUXO | Custom software. Evolving businesses. | FLUXO is an independent software development company in Campinas, Brazil, building custom software, automation and professional websites for businesses operating in Brazil. |
| `/en/services` | Custom Software and Website Development \| FLUXO | Custom software and website development | Explore FLUXO's services: custom business systems, API integrations, automation, mobile apps, websites and landing pages for companies operating in Brazil. |
| `/en/cases` | Software Projects and Case Studies \| FLUXO | Projects and experience | Explore FLUXO's software projects and technical experience, with clear descriptions of the scope and nature of each initiative. |

Traduzir integralmente headings, FAQs, navegação, textos de contato, validações e aviso de privacidade; revisão humana ou por responsável competente. CTA EN sugerido: Talk to FLUXO. Formulário EN em `/en#contact` (ID sugerido). Não prometer fluência, suporte em idioma específico ou experiência internacional não comprovada. Usar textos naturais, não tradução literal de palavras-chave.

## 15. Estratégia de conteúdo

No lançamento, conteúdo institucional e comercial nas três páginas. Não criar `/conteudos`, templates editoriais, CMS ou MDX agora. Quando o fundador autorizar a central, produzir quatro originais mensais com quatro traduções correspondentes. Priorizar empresários e gestores, não tutoriais de programação. Critérios: contribuição original, revisão técnica, fonte e data quando necessário, autoria e contexto de exemplos. Não publicar artigos massificados ou inventados por IA. Cada artigo futuro terá URL própria somente se aprovada a fase editorial; arquitetura de slugs será decidida nessa fase.

## 16. Topic Clusters

Modelo conceitual para organizar conteúdo sem novas rotas atuais: software e gestão; integração e automação; presença digital; landing pages; produtos digitais; manutenção e engenharia. Pilar comercial único `/servicos`, com âncoras e links de cases; artigos futuros apontam ao bloco comercial pertinente. Revisar temas após dados GSC e dúvidas reais dos leads. Não gerar páginas de categoria vazias.

## 17. AEO

Objetivo: responder dúvidas reais de contratantes com informações úteis e verificáveis nas páginas aprovadas. As perguntas abaixo são hipóteses editoriais; não são dados de frequência de uso em assistentes. Usar pergunta como heading ou rótulo acessível de accordion, resposta direta em linguagem natural, seguida de condições ou exemplos pertinentes. Não exigir tamanho arbitrário de resposta, não fragmentar artificialmente o conteúdo e não ocultar texto para buscadores.

| Página | Pergunta | Resposta-base proposta para revisão |
|---|---|---|
| Home | O que é a FLUXO? | A FLUXO é uma software house independente de Campinas, especializada em software sob medida, automações, integrações e sites profissionais. |
| Home | Onde a FLUXO atende? | A FLUXO atende empresas de todo o Brasil, com prioridade para Campinas e região e possibilidade de reuniões locais sob agendamento. |
| Home | Como solicitar um orçamento? | Envie informações sobre a necessidade do seu negócio pelo formulário da homepage. O escopo, o investimento e as condições serão avaliados para a proposta. |
| Home | Como funciona o desenvolvimento? | O projeto é planejado a partir das necessidades do negócio, com alinhamento de escopo e entregas incrementais conforme o contrato. |
| Serviços | Quanto custa desenvolver um software sob medida? | Depende das funcionalidades, integrações, complexidade, segurança e infraestrutura. O orçamento é personalizado após entender o projeto. |
| Serviços | Quando substituir planilhas por um sistema? | Quando o controle manual gera retrabalho, inconsistências ou dificuldade para compartilhar informações, vale avaliar um sistema próprio ou automação. |
| Serviços | É possível integrar sistemas que já utilizo? | A viabilidade depende das APIs, permissões, formatos de dados e requisitos de segurança das ferramentas envolvidas. |
| Serviços | Qual a diferença entre site e landing page? | Um site institucional apresenta a empresa e seus serviços; uma landing page tem objetivo mais específico, como captar contatos de uma campanha. |
| Serviços | Quanto custa criar um site ou landing page? | O investimento depende do escopo, design, conteúdo, integrações e manutenção contratada. A FLUXO fornece orçamento personalizado. |
| Serviços | Quem fica com o código-fonte? | A entrega e os direitos de uso do código-fonte são definidos em contrato, incluindo eventuais licenças de terceiros. |
| Serviços | A FLUXO mantém softwares existentes? | Oferece manutenção e evolução mediante avaliação técnica e condições contratuais, incluindo acesso ao código e à infraestrutura quando necessário. |
| Serviços | Quanto tempo leva um projeto? | O prazo é definido conforme escopo, dependências e capacidade disponível; não há prazo universal para todos os projetos. |
| Cases | Que tipos de projetos a FLUXO apresenta? | A seção distingue trabalhos comerciais, experiências profissionais, projetos acadêmicos, empreendedores e autorais, de acordo com a participação efetiva. |

Traduzir cada resposta publicada. Garantir texto legível no HTML renderizado e acessibilidade de acordeões (teclado, nome acessível, estado expandido). FAQPage é opcional quando conteúdo visível corresponde ao markup; a FLUXO não se enquadra no grupo de sites governamentais ou de saúde reconhecidos que o Google indica para rich results de FAQ. Não usar QAPage para FAQ editorial. AEO não garante seleção de respostas.

## 18. GEO

A descoberta por IA deve partir dos fundamentos de SEO, conteúdo original, evidência e identificação inequívoca da entidade. A orientação oficial do Google de 2026 desaconselha hacks como chunking artificial e arquivos especiais para IA; não exige schema especial nem llms.txt para seus recursos generativos. [S1–S2]

- Identidade: nome FLUXO, domínio canônico, categoria, Campinas, Brasil, descrição consistente e perfis oficiais verificados.
- Rastreabilidade: permitir rastreamento de páginas públicas e recursos necessários; testar CDN/WAF, robots e headers. Nunca publicar dados de clientes, área administrativa ou informações privadas para crawler.
- Evidências: registrar contexto, papel, autoria, data e fontes quando necessário. Não inventar métricas, clientes, avaliações ou citações de IA.
- OpenAI: OAI-SearchBot está associado à descoberta na pesquisa do ChatGPT; GPTBot está associado a possível uso para treinamento. As decisões são independentes. Recomenda-se permitir OAI-SearchBot em páginas públicas, mas a decisão sobre GPTBot deve ser tomada pelo fundador. Conferir documentação atual e acesso efetivo; não equiparar permissão a garantia de inclusão. [S9]
- Bing/Copilot: configurar Bing Webmaster Tools (R); acompanhar AI Performance quando disponível, distinguindo citações, impressões e visitas. [S10]
- Gemini: para recursos de IA na Pesquisa Google, seguir documentação de Googlebot e controles de visualização; não presumir que a política seja idêntica a todas as experiências Gemini.
- Perplexity e outros: verificar política oficial vigente antes de configurar user-agents específicos; não liberar indiscriminadamente todos os bots.
- llms.txt: não é requisito nem prioridade; não criar agora. Se proposto no futuro, justificar utilidade, manutenção e teste sem alegação de benefício comprovado.

Medição exploratória R: registrar mensalmente amostra fixa de perguntas PT/EN, ferramenta, data, idioma, contexto de pesquisa, se houve menção/citação, URL citada e precisão. Exemplos: “software house em Campinas”, “empresa para substituir planilhas por um sistema”, “empresa que cria sites profissionais em Campinas”, “custom software development company for foreign businesses in Brazil”. Respostas variam; não tratar amostra como ranking, não automatizar consultas contra termos de uso e não confundir menção com recomendação.

## 19. Autoridade e credibilidade

Aprovado: seção única de cases, identificando a natureza de cada trabalho. A autorização para exibir uma experiência não equivale a autorização para usar logos, depoimentos ou dados confidenciais.

| Item | Classificação segura proposta | Condição de publicação |
|---|---|---|
| Alfa Tabelas | Cliente comercial | Autorização da cliente para nome, imagens, escopo e depoimento |
| Zions Vision | Prestação de serviços B2B, se comprovada relação com a entidade que opera a FLUXO | Confirmar vínculo, participação e autorização; não confundir experiência do fundador com entrega da FLUXO |
| Korus | Projeto acadêmico colaborativo | Identificar colaboração, participação e direitos de uso |
| UNE | Startup cofundada / iniciativa empreendedora | Identificar papel, não classificar como cliente sem contrato real |
| Projetos autorais | Projeto próprio ou demonstração | Rotular conceitos e exemplos; não apresentar como resultados comerciais |

Retirar percentuais hipotéticos dos contadores de cases, ou apresentar em contexto inequivocamente identificado como metas/simulações, sem aparência de resultados alcançados. Preferir retirada das métricas de destaque até comprovação. Não alterar depoimentos sem autorização. Experiência e certificações do fundador devem ser atribuídas a ele, não à empresa automaticamente. E-E-A-T é referência de qualidade, não pontuação direta de ranking. Reforçar perfis institucionais legítimos, conteúdo original e autoria transparente.

## 20. Requisitos de SEO técnico

A auditoria resumida enviada pelo fundador reporta `lib/seo/` desconectado, zero JSON-LD nas páginas, placeholders indexáveis, metadata antiga, Open Graph incompleto por merge superficial, sitemap com `/quote`, registro de rotas desatualizado, contato divergente, ausência de i18n ativa e conteúdo digital incompleto. Foram 139/142 testes selecionados aprovados, três falhas e bloqueio local por ausência de Resend. Não houve build novo ou teste de runtime. A auditoria completa e o código não foram fornecidos nesta conversa; confirmar tudo no checkout antes de editar.

### Requisitos propostos

1. Reutilizar `lib/seo/{config,url,routes,metadata,json-ld,types,index}` e `JsonLd.tsx`; reconciliar com `content/`, não criar segunda infraestrutura. Atualizar registro para somente três IDs públicos por idioma, com estado explícito de publicação. Fonte de verdade única para domínio, URLs, entidade, serviços e contato.
2. Next.js Metadata API: titles/descriptions localizados, `metadataBase`, canonical próprio, alternates, Open Graph completo (incluindo imagens e locale), Twitter Cards, favicon e assets aprovados. Evitar duplicação e merge superficial de campos aninhados. Remover metadata obsoleta. Validar versão instalada do framework.
3. i18n: avaliar `next-intl` instalado segundo auditoria, prefixo condicional para pt-BR na raiz e inglês em `/en`, slugs localizados, seletor que preserve equivalente da página, sem redirecionamento obrigatório por idioma. Atributo HTML `lang` correto (`pt-BR`, `en`). Não duplicar componentes de página por idioma.
4. Cada versão publicada responde 200, canonical absoluto próprio; `hreflang` recíproco e autorreferente `pt-BR`/`en`, com `x-default` proposto para equivalente PT. Não apontar versões ausentes; só incluir quando completas. Não canonicalizar inglês para português. Conferir www/apex, HTTPS e trailing slash.
5. Sitemap: somente URLs canônicas 200 indexáveis realmente publicadas; seis URLs quando os idiomas estiverem completos; excluir placeholders, API, fragmentos, redirects, 404 e central futura. `lastmod` apenas com data significativa comprovável; omitir se desconhecida. Robots com sitemap absoluto e acesso necessário a recursos públicos; previews protegidos por autenticação ou noindex verificável, não apenas robots. Robots não é controle de privacidade.
6. HTML semântico: um H1 principal claro por página (convenção editorial), H2/H3 coerentes, `main`, `nav`, `header`, `footer`, links HTML reais, texto visível/rastreável sem depender de clique ou animação. Alt contextual; imagens decorativas com alt vazio. Conteúdo essencial server-rendered quando viável; verificar HTML inicial e renderizado, sem esconder informação de usuários.
7. Performance: preservar a identidade Mineral Glass. `SystemaGenesis` foi reportado como retenção visual de ~6,4 s, não LCP medido. Propor ajustes que não bloqueiem acesso à headline, navegação e CTA; aprovar solução visual com fundador. Suportar reduced-motion, mobile, navegação por teclado; dimensionar imagens, usar `next/image`/`next/font` quando adequado, evitar hidratação desnecessária, carregar efeitos decorativos com parcimônia.
8. Core Web Vitals: referência de boa experiência no percentil 75 de campo: LCP ≤ 2,5 s; INP ≤ 200 ms; CLS ≤ 0,1. Medir laboratório e campo separadamente; Lighthouse não mede INP real de campo nem garante ranking. Sem dados CrUX suficientes, declarar ausência. [S8]
9. Segurança e privacidade: validar formulário, rate limiting, spam e Resend sem expor credenciais. Aviso de privacidade acessível na própria homepage é proposta, não garantia de conformidade; definir controlador, finalidade, base legal, retenção, compartilhamentos, direitos e canal de contato conforme operação. Revisar LGPD antes de ativar mensuração. Não adicionar nova página sem autorização. Verificar licenças de SpotlightCard/SkewGlassCard reportadas como pendentes; substituir ou remover mediante alinhamento se não autorizadas.

## 21. Dados estruturados

Proposta R: grafo JSON-LD emitido com os builders existentes, alinhado ao texto público. IDs estáveis, por exemplo `https://sejafluxo.com/#organization` e `https://sejafluxo.com/#website`, condicionados à confirmação do host canônico. Uma única entidade empresarial, páginas com ID próprio por idioma. Usar `inLanguage` onde aplicável, `provider` apontando à organização, URLs reais, logo aprovado rastreável e `sameAs` somente para perfis oficiais confirmados. Não inventar endereço, CNPJ, preço, horário, certificação, avaliações ou número de clientes.

| Página | Tipos propostos |
|---|---|
| Home PT/EN | Organization, WebSite, WebPage; FAQPage opcional conforme conteúdo |
| Serviços PT/EN | WebPage; Service para ofertas realmente descritas, relacionados à organização; FAQPage opcional |
| Cases PT/EN | CollectionPage ou WebPage, ItemList/CreativeWork apenas quando os itens e sua natureza corresponderem ao conteúdo |

BreadcrumbList somente se representar navegação/hierarquia real, não obrigatório para site de três páginas. Person opcional para fundador identificado e autorizado. LocalBusiness não é requisito de SEO local; adiar seu uso até validar representação real da empresa, endereço e elegibilidade pertinente. Schema.org não garante rich result: validar sintaxe e correspondência com o conteúdo, utilizar Schema Markup Validator e Rich Results Test para tipos suportados pelo Google. Não inserir AggregateRating autorreferente ou Review fictício.

## 22. Links internos

Header/footer devem apontar para as três páginas e contato na homepage, com seletor de idioma. Não mostrar link quebrado para conteúdos futuros. Home → Serviços (âncoras relevantes) e Cases; Serviços → Cases e formulário; Cases → oferta pertinente e formulário. Usar âncoras descritivas, links consistentes por idioma e navegação sem JavaScript quando possível. Seções podem usar IDs estáveis; não criar entradas de sitemap para fragmentos. Testar destino do link, foco e scroll com header fixo.

## 23. Conversão

CTA principal aprovado: Converse com a FLUXO. Todos os CTAs de orçamento encaminham à homepage do idioma correspondente, sem nova página ou modal obrigatório. Reutilizar `ContactForm`, `ContactChannels`, `lib/contact/` e `POST /api/contact` após validar contratos atuais. Atualizar opções de serviço para os dois eixos, inclusive sites e landing pages. Manter e-mail/telefone/WhatsApp (se aprovado e existente) centralizados, com informação real. Não exigir preço divulgado.

Campos propostos, não aprovados: nome, e-mail ou canal de retorno, empresa quando pertinente, tipo de serviço, descrição breve e orçamento/prazo opcionais. Evitar dados sensíveis, documentos e campos desnecessários. Mensagem de sucesso na própria página; estados de erro acessíveis. Confirmação de lead apenas após processamento bem-sucedido pelo backend, não pelo clique. Não enviar PII para plataformas de analytics. Qualificação manual: problema, decisor, escopo, investimento, prazo e capacidade operacional. Recorrência quando houver valor real; não prometer manutenção automática.

## 24. Ferramentas de monitoramento

| Ferramenta | Estado / prioridade proposta | Uso |
|---|---|---|
| Google Search Console | A: já configurado segundo fundador | Exportar baseline, inspeção, indexação e sitemap |
| Bing Webmaster Tools | R: alta | Indexação Bing e AI Performance quando disponível |
| PageSpeed Insights / Lighthouse | R: alta | Diagnóstico de performance e acessibilidade |
| Schema Markup Validator / Rich Results Test | R: alta | Validação de JSON-LD e recursos suportados |
| Google Keyword Planner / Trends | R: alta | Estimativas de mercado e tendência relativa |
| Analytics | R: escolher uma solução simples dentro do orçamento | Visitas e conversões com privacidade |
| GA4 / GTM / Vercel Analytics | V: não selecionados | Avaliar necessidade, custo, consentimento e risco de duplicidade; não instalar todos por padrão |
| Google Business Profile | V: elegibilidade pendente | Presença local apenas se regras atendidas |
| Ferramenta paga de rank tracking | R: adiar | Avaliar após baseline e demanda |

## 25. Indicadores de desempenho

| Métrica | Definição / fonte |
|---|---|
| Impressões, cliques, CTR, posição média | GSC, recortes por consulta e página; posição média não é ranking fixo |
| URLs válidas/indexadas | GSC + inspeção; publicação não garante indexação |
| Visitas orgânicas e referências de IA | Analytics se aprovado; limitações de atribuição/referrer |
| CTA e início de formulário | Eventos de intenção, não leads |
| Leads | Envio efetivamente processado, deduplicado |
| Leads qualificados | Triagem comercial documentada |
| Reuniões, propostas, contratos | Registro comercial manual ou ferramenta aprovada |
| Receita atribuída | Valor contratado/recebido conforme critério documentado, sem dupla contagem |
| CWV | Dados de campo se suficientes; laboratório para diagnóstico |
| Citações IA | Bing AI Performance ou amostragem manual, quando disponível |

Eventos candidatos R: `service_cta_click`, `contact_form_start`, `contact_form_submit_success`, `contact_form_submit_error`, `language_switch`, `case_service_click`; `generate_lead` pode ser o evento único de conversão em GA4 se escolhido, sem duplicar o mesmo sucesso. Enviar somente IDs/categorias não sensíveis; não incluir texto livre, e-mail ou telefone.

| Prazo após lançamento | Avaliação (sem metas de volume inventadas) |
|---|---|
| 30 dias | Validar indexabilidade, cobertura, redirects, baseline, funcionamento de contato e eventos |
| 60 dias | Revisar consultas e CTR, identificar dúvidas comerciais e erros recorrentes |
| 90 dias | Comparar oportunidades, leads qualificados, custos e capacidade; decidir se há justificativa para iniciar central editorial |
| 180 dias | Revisar contribuição orgânica, relevância local, conteúdo e autoridade; priorizar melhorias |
| 365 dias | Avaliar receita, contratos, margem, retorno, capacidade e decisão de expansão |

## 26. Calendário editorial (futuro, condicionado à autorização)

Quatro originais mensais, cada um acompanhado de tradução em inglês, após lançamento da central. Não criar artigos ou URLs nesta etapa. Distribuição recomendada de dois originais por eixo por mês.

| Mês editorial | Engenharia de software | Presença digital |
|---|---|---|
| 1 | Quanto custa desenvolver um software sob medida?; Como transformar planilhas em um sistema personalizado? | Quanto custa criar um site profissional?; Site institucional ou landing page: qual escolher? |
| 2 | Sinais de que sua empresa precisa de um sistema próprio; Como integrar sistemas e reduzir retrabalho | O que um site profissional precisa ter?; Por que não depender somente do Instagram? |
| 3 | Software pronto ou personalizado: como escolher?; Como contratar uma software house | Como escolher uma empresa de criação de sites; Como planejar uma landing page para captar contatos |

Preços: explicar fatores sem divulgar tabela comercial. Fluxo futuro: pauta, pesquisa, redação, revisão factual/técnica, autorização de evidências, tradução, revisão, publicação e medição. CMS/MDX, categorias públicas, slugs e autoria final serão decididos quando a central for autorizada.

## 27. Roadmap

A sequência abaixo é recomendação, não autorização de edição. Fase 0: validar auditoria integral, baseline e documentos existentes. Fase 1: corrigir bloqueios técnicos e riscos de credibilidade/privacidade/licença. Fase 2: reconciliar registro de rotas, SEO e conteúdo, adequar páginas e contato ao escopo aprovado. Fase 3: internacionalizar, revisar traduções, validar metadata e redirects. Fase 4: QA, publicação somente autorizada, GSC e mensuração aprovada. Fase 5: melhoria orientada por dados. Central editorial fica fora das fases de lançamento e depende de nova autorização.

## 28. Backlog técnico

Agentes sugeridos conforme divisão de trabalho reportada; confirmar disponibilidade e autoria no handoff. Arquivos são candidatos, não instruções de mover diretórios. Impacto é qualitativo. Todas as tarefas dependem de autorização de implementação.

| ID / prioridade / categoria | Descrição e justificativa / impacto | Dependências e agente / arquivos candidatos | Aceite e validação |
|---|---|---|---|
| SEO-001 P0 governança | Conferir auditoria integral, diff e documentos; evitar retrabalho | Codex; AGENTS.md, docs/, Git | Inventário atualizado, conflitos e baseline registrados; revisão manual |
| SEO-002 P0 build | Resolver instalação Resend e falhas de testes sem mascarar regressões; desbloquear QA | SEO-001; Codex/Gemini; package*.json, testes | instalação conforme lockfile, typecheck, lint, testes e build executados; falhas justificadas ou corrigidas |
| SEO-003 P0 credibilidade | Corrigir classificação e métricas de cases; proteger confiança | autorizações; Sonnet/Codex; content/cases-stage01.ts, company-experiences.ts, app/cases | todos os itens rotulados; métricas comprovadas ou removidas; revisão factual |
| SEO-004 P0 privacidade/licenças | Revisar formulário e licenças antes de publicar; reduzir risco | fundador/Gemini/Codex; docs/THIRD-PARTY-NOTICES.md, componentes, contato | aviso acessível e revisado; licenças comprovadas ou alternativa aprovada; teste visual/manual |
| SEO-005 P0 arquitetura | Implementar somente três páginas conceituais; tratar placeholders e rotas antigas | SEO-001/002, conteúdo e destino real; Codex; app/, next.config.ts, navigation.ts | páginas aprovadas 200; redirects/404 conforme mapa validado; sem rota comercial extra; teste HTTP |
| SEO-006 P0 SEO | Conectar builders, corrigir metadata/OG/canonical e registro | SEO-005; Opus; lib/seo/, app/layout.tsx, páginas | metadados únicos, corretos, sem antigas marcações; inspeção HTML |
| SEO-007 P0 conteúdo | Representar as duas ofertas e todos os serviços aprovados sem novas páginas | SEO-001, copy revisada; Sonnet/Codex; content/services.ts, site.ts, home-sections.ts, ServicesSection | seis agrupamentos em seções, homepage e serviços coerentes; revisão de headings e copy |
| SEO-008 P0 contato | Centralizar formulário na home, atualizar opções e canais | SEO-004/005/007; Gemini; ContactForm, ContactChannels, lib/contact | CTAs chegam ao formulário, sucesso/erro testados sem envio real não autorizado, API protegida |
| SEO-009 P1 i18n | Configurar idioma na raiz e /en sem duplicar UI | SEO-005/006/007/008; Codex + Sonnet; next-intl, app/, content/, config | seis URLs completas, seletor funcional, lang e tradução revisados |
| SEO-010 P0 indexação | Sitemap e robots alinhados ao registro; evitar placeholders e duplicação | SEO-005/006/009; Opus; app/robots.ts, app/sitemap.ts | URLs 200 e autocanônicas apenas; `hreflang` recíproco; inspeção XML/HTTP |
| SEO-011 P1 dados estruturados | Emitir grafo factual reutilizando JsonLd | SEO-003/006/007/009; Opus; lib/seo/json-ld.ts, JsonLd.tsx | schema válido e consistente, sem campos inventados; validação automatizada/manual |
| SEO-012 P1 AEO | Revisar FAQs e conteúdo extraível; melhorar respostas comerciais | SEO-007/009; Sonnet + Opus; content/faq.ts, FaqSection | respostas úteis e visíveis, PT/EN equivalentes, teclado funcional |
| SEO-013 P1 performance | Medir e propor ajuste SystemaGenesis sem descaracterizar identidade | SEO-002, aprovação visual; Codex; SystemaGenesis, home, CSS | acesso imediato ao conteúdo em solução aprovada; Lighthouse/trace/mobile/reduced-motion e regressão visual |
| SEO-014 P1 mensuração | GSC baseline, Bing e analytics após escolha e privacidade; medir conversões reais | SEO-004/008; Gemini/fundador; GSC, analytics a definir | baseline exportado; eventos sem PII, lead de teste deduplicado e documentação de atribuição |
| SEO-015 P1 local/GEO | Identidade consistente e política de crawler revisada | SEO-006/010/011, confirmação de bot policies; Opus/fundador | Campinas factual, domínio e perfis coerentes, bots conforme política, nenhum endereço indevido |
| SEO-016 P0 release QA | Testar seis URLs, acessibilidade, forms, metadata, redirects e regressões | todas as tarefas de lançamento; Codex + agentes | checklist da seção 29 evidenciado, aprovação do fundador; sem deploy automático |
| SEO-017 P2 editorial futura | Avaliar central de artigos bilíngue somente após autorização | baseline e capacidade; fundador/agents; nenhum arquivo agora | nova aprovação de escopo antes de criar qualquer rota ou infraestrutura |

## 29. Critérios de aceite

- [ ] Escopo: somente `/`, `/servicos`, `/cases` e suas versões inglesas; central futura ausente; nenhuma página comercial adicional.
- [ ] Contato na homepage, sem dependência de `/quote`; opções de ambos os eixos; canais únicos, fluxo seguro e testado.
- [ ] Titles, descriptions, OG e canonicals próprios; hreflang recíproco, idioma HTML correto, versões completas e rastreáveis.
- [ ] Sitemap só contém URLs válidas publicadas, redirects testados, páginas ausentes retornam status apropriado, previews não indexáveis.
- [ ] Conteúdo principal e links acessíveis no HTML inicial/renderizado; H1 aprovado na home; headings e FAQs sem keyword stuffing.
- [ ] Cases classificados e autorizados; nenhum número hipotético apresentado como resultado real.
- [ ] JSON-LD válido, factual e sem duplicação indevida; nenhuma promessa de rich result.
- [ ] Privacidade e licenças revisadas; analytics somente conforme aprovação e tratamento de dados validado.
- [ ] Build, lint, typecheck, testes, smoke HTTP, navegação mobile/desktop, teclado, reduced-motion e regressão visual verificados; reportar resultados e limites.
- [ ] GSC: inspeção das URLs e envio de sitemap após deploy autorizado; resultados reais monitorados sem presumir indexação imediata.
- [ ] Documentos existentes reconciliados, alterações registradas e nenhum commit/deploy sem autorização.

## 30. Dependências

Relatório integral `docs/FLUXO-CURRENT-STATE-AUDIT.md`, AGENTS.md, documentação SEO/conteúdo/handoff atual, versão exata de dependências, configuração Vercel/DNS, exportação GSC, autorização de projetos, revisão de privacidade e licenças, escolha de analytics e política de bots. A estrutura física do App Router deverá ser determinada pelo agente com acesso ao repositório; não se impõe árvore hipotética. Configurações Resend, SPF/DKIM/DMARC e WAF devem ser verificadas por responsável autorizado sem expor segredos.

## 31. Riscos

| Risco | Mitigação |
|---|---|
| Página de serviços única cobre muitas intenções | Seções claras e monitoramento; expansão somente mediante nova decisão |
| Perda de sinais em migração | Inventário GSC, redirects equivalentes e links atualizados |
| Animação reduz acesso/performance | Medição e aprimoramento progressivo aprovado |
| Tradução sem capacidade de atendimento | Revisão e comunicação honesta das condições |
| Portfólio inflado | Atribuição correta e autorizações |
| Coworking inelegível | Não cadastrar endereço sem comprovação |
| Falhas de build/licenças/privacidade | Resolver antes do lançamento |
| Conteúdo editorial inviável | Adiar central, medir demanda e capacidade antes de iniciar |
| Métricas de SEO inexistentes | Exportar baseline; hipóteses explicitadas |
| Dependência de um cliente e capacidade reduzida | Qualificação e planejamento de demanda, sem promessas desproporcionais |

## 32. Decisões aprovadas

A — arquitetura: homepage, serviços (`/servicos`), cases (`/cases`), futura central (`/conteudos`) não disponível no lançamento; contato na homepage; PT na raiz e EN em `/en`. A — foco: Campinas + Brasil; inglês para empresas estrangeiras que operam no Brasil; dois eixos comerciais equivalentes; dois novos projetos; orçamento de marketing até R$ 100/mês; faturamento-alvo de R$ 5 mil/mês até dezembro/2027; ICP A e D; orçamento personalizado sem preço público; quatro originais por mês todos traduzidos quando houver central; portfólio único com natureza identificada. A — identidade e compromissos listados nas seções 02 e 05.

## 33. Questões pendentes e governança

- Aprovação deste documento e dos textos de on-page, slugs ingleses equivalentes e IDs de âncora sugeridos.
- Confirmar host canônico (apex/www), migração de `/about-us` e comportamento de `/quote` com fragmento.
- Receber relatório integral do Codex e exportação GSC; volumes, CPC e dificuldade ainda indisponíveis; análise competitiva por amostragem, não uma medição controlada.
- Confirmar autorizações e participação em cada projeto; decidir tratamento final de métricas de cases.
- Validar elegibilidade de GBP, endereço não público, aviso de privacidade e licenças, política de GPTBot e demais crawlers, solução de analytics, canais definitivos e adaptação da animação.
- Não iniciar central de conteúdos, CMS, MDX, páginas individuais ou rotas legais sem aprovação específica; conformidade do tratamento de dados deve ser resolvida antes de publicar o formulário.

Reconciliar `AGENTS.md`, `SEO-AEO-STRATEGY.md`, `CONTENT-STRATEGY.md`, `SEO-IMPLEMENTATION.md`, `AGENT-HANDOFF.md`, `DESIGN-DIRECTION.md` e demais handoffs. Após aprovação, Master Strategy governa escopo e intenção comercial; documentação técnica mantém detalhes de implementação; Design Direction governa identidade visual; auditoria registra evidências históricas. Não apagar documentos nem sobrepor instruções sem revisão. Registrar mudanças de escopo com data, autor da aprovação e impacto. A estratégia expandida anterior não é requisito vigente.

## 34. Fontes e evidências

### Internas

- Planejamento estratégico fornecido no arquivo `Texto colado (2)(1).txt`, 780 linhas; entrevistas e decisões explícitas nesta conversa, especialmente a restrição final de arquitetura.
- `FLUXO_Manual_da_Marca_v1.pdf`, novembro/2026, p. 2 (posicionamento), p. 6–8 (paleta, tipografia e digital), p. 9 (tom de voz e governança).
- `Texto colado(20261202-004944).txt`, resumo da execução do Codex, linhas 207–257: inventário, achados, limitações e working tree; o relatório completo não foi recebido. Data local do diálogo: 01/12/2026. Não houve acesso direto ao código ou medição independente neste documento.
- Referências competitivas da seção 06 e pesquisa qualitativa anterior de 01/12/2026. Não há dados proprietários dos concorrentes nem comprovação quantitativa de demanda.

### Externas

Consulta de diretrizes oficiais: 01/12/2026. Links para revalidação durante implementação; observar a versão do framework instalada.

- S1 — [Google: recursos de IA e site](https://developers.google.com/search/docs/appearance/ai-features?hl=pt).
- S2 — [Google: guia de otimização para IA generativa](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=pt-br).
- S3 — [Google: sites multilíngues](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) e [hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions).
- S4 — [Google: redirecionamentos](https://developers.google.com/search/docs/crawling-indexing/301-redirects) e [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).
- S5 — [Google: sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- S6 — [Google Business Profile: diretrizes de representação](https://support.google.com/business/answer/3038177).
- S7 — [Next.js: Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata).
- S8 — [web.dev: Web Vitals](https://web.dev/articles/vitals?hl=pt-br).
- S9 — [OpenAI: crawlers](https://developers.openai.com/api/docs/bots).
- S10 — [Bing: AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) e [Topics Portfolio Beta](https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/).
- S11 — [Google: limites dos rich results de FAQ](https://developers.google.com/search/blog/2023/08/howto-faq-changes?hl=en).
- S12 — [Schema.org](https://schema.org/) e [Schema Markup Validator](https://validator.schema.org/).
- S13 — [Google Search Console: relatório de desempenho](https://support.google.com/webmasters/answer/7576553?hl=pt-BR), [Keyword Planner](https://support.google.com/google-ads/answer/7337243), [Google Trends](https://trends.google.com/trends/).

**Encerramento:** a estratégia está pronta para revisão e reconciliação com a implementação real, não para execução automática. Nenhuma nova página foi autorizada além das três aprovadas e seus equivalentes linguísticos; a central de conteúdos permanece futura.
