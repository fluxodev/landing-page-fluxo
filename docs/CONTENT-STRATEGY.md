# Aplicação vigente — decisões supervenientes do Lote 03 — 04/12/2026

Os textos comerciais PT/EN, composição de Serviços, seis cards, FAQs 4/14, slugs e migrações foram aprovados e integrados localmente, conforme [registro editorial](FLUXO-CONTENT-APPROVAL.md) e [relatório de integração](handoffs/seo-integration.md). Hero usa a descrição exata do Lote 03, preservando H1/CTA PT. A identidade continua software house independente em Campinas, dois eixos de igual importância e atendimento nacional.

Métricas e narrativas públicas dos cases permanecem intactas; confiabilidade confirmada expressamente pelo fundador, sem verificação independente inventada. Classificações, autorizações externas e condições contratuais não confirmadas continuam pendentes. Não executar páginas Sobre/Contato/serviço/case individual ou blog citadas em propostas históricas abaixo. A Master Strategy foi preservada; decisões posteriores e registro único de aprovação prevalecem.

## Propostas e contexto históricos

# FLUXO 2.0 — Estratégia e Arquitetura de Conteúdo Institucional (`CONTENT-STRATEGY.md`)

> **Classificação documental**: Diretriz verbal consolidada (`FLX-005`).
> - **Aprovado definitivamente**: Headline (H1), descrição principal, CTA e limpeza de eyebrow do Hero da nova homepage.
> - **Proposta estruturada (sujeita à revisão humana antes da publicação)**: Textos das demais seções da homepage, FAQ e páginas institucionais (`Sobre`, `Serviços`, `Contato`).
> - **Restrição desta etapa**: Este conteúdo **não foi aplicado nas páginas React**, pois a implementação visual e estrutural das rotas pertence à etapa reservada ao Codex.

---

## 1. Princípios Editoriais e Regras de Integridade Verbal

Alinhado ao Manual da Marca v1.0 (pág. 02 e pág. 09 — *Tom de voz: Direto, humano e preciso*):

1. **Clareza comercial imediata**: Explicar o que a FLUXO constrói, que tipo de problema resolve e como conduzir o primeiro contato sem obrigar o visitante a decifrar metáforas.
2. **Sem jargão vazio ou clichês de IA**: Evitar expressões como *“transformação digital disruptiva”*, *“soluções 360°”*, *“tecnologia de ponta para revolucionar seu mercado”*, *“sinergia”* ou superlativos sem lastro.
3. **Rigor factual absoluto (Zero Invenção)**:
   - **Proibido inventar** clientes, depoimentos, percentuais de ganho, métricas, certificações, tamanho de equipe, prazos fixos garantidos (ex.: *descartada a promessa legada de “MVP em 30 dias” presente no componente antigo `ServicesSection.tsx`*) ou capacidades técnicas não confirmadas.
   - **Uso do termo *software house***: **Não reintroduzir *“Software house independente”* como eyebrow decorativo do Hero**. O termo *software house* permanece autorizado e recomendado no corpo institucional (ex.: apresentação, página Sobre, rodapé descritivo e títulos/descrições de SEO).
   - **Cliente informado (Alfa Tabelas)**: Único cliente nominalmente informado até o momento. **O case ou referência pública ao Alfa Tabelas não deve ser publicado sem autorização formal explícita.**

---

## 2. Hero da Homepage (Conteúdo Aprovado)

> **Status**: **Aprovado** — não alterar estrutura verbal nem adicionar eyebrow decorativo acima do H1.

- **Eyebrow**: *(Nenhum — removido definitivamente)*
- **H1**:
  > Software sob medida. Negócios em evolução.
- **Descrição**:
  > Desenvolvimento de software sob medida para transformar processos e acompanhar a evolução do seu negócio.
- **CTA primário**:
  > Converse com a FLUXO.
- **Assinatura verbal institucional (uso único no fechamento/rodapé)**:
  > Ideias em movimento. Negócios em evolução.

---

## 3. Propostas de Conteúdo para as Seções da Homepage e Verticais

### 3.1. Apresentação institucional
- **Objetivo**: Situar rapidamente quem é a FLUXO para decisores empresariais e líderes técnicos.
- **Título sugerido (H2)**: Engenharia de software próxima da operação real.
- **Texto proposto**:
  > A FLUXO é uma software house dedicada a projetar, construir e evoluir sistemas digitais sob demanda. Atuamos ao lado de empresas que precisam organizar operações complexas, conectar informações dispersas ou tirar novos produtos digitais do papel com base técnica sólida.
  >
  > Em vez de adaptar a sua rotina a ferramentas rígidas, desenhamos o software a partir das regras, prioridades e fluxos reais do seu negócio.

### 3.2. Problemas empresariais (Quando faz sentido contratar software sob medida)
- **Objetivo**: Gerar identificação imediata com dores operacionais concretas, sem alarmismo.
- **Título sugerido (H2)**: Sinais de que a operação cresceu além das ferramentas atuais.
- **Introdução curta**:
  > Muitas empresas convivem diariamente com retrabalho silencioso porque seus processos evoluíram mais rápido do que os sistemas que os sustentam.
- **Pontos de dor (4 blocos concisos)**:
  1. **Operação fragmentada em planilhas e mensagens**: Informações críticas espalhadas entre arquivos paralelos, e-mails e conversas dificultam saber o estado real de pedidos, prazos e aprovações.
  2. **Sistemas que não conversam entre si**: A equipe precisa digitar os mesmos dados em mais de uma plataforma, aumentando erros manuais e atrasando entregas.
  3. **Limites de softwares de prateleira**: Ferramentas prontas atendem o básico, mas travam regras comerciais específicas, cálculos próprios ou fluxos particulares da sua empresa.
  4. **Sistemas antigos difíceis de manter**: Plataformas internas criadas há anos que ninguém consegue atualizar com segurança e que impedem o lançamento de melhorias.

### 3.3. Frente 1 — Desenvolvimento de software sob medida
- **Título**: Desenvolvimento de software sob medida
- **Resumo (card / chamada na Home)**:
  > Sistemas web, painéis operacionais, portais de clientes e ferramentas internas desenhados em torno das regras e fluxos específicos da sua empresa.
- **Texto expandido (seção ou página `/servicos/software-sob-medida`)**:
  > Construímos sistemas sob medida para operações que exigem aderência exata às suas regras de negócio. Isso inclui portais B2B, plataformas internas de gestão operacional, fluxos de aprovação, painéis de acompanhamento e sistemas comerciais com cálculos ou permissões específicas.
  >
  > O projeto nasce do entendimento de quem usa o sistema no dia a dia — reduzindo etapas desnecessárias, centralizando dados confiáveis e preparando uma arquitetura que pode receber novas funcionalidades conforme a operação amadurece.
- **Entregáveis típicos**:
  - Levantamento de regras de negócio e fluxos críticos;
  - Arquitetura de aplicação, banco de dados e controle de acesso;
  - Interface responsiva focada em clareza operacional;
  - Documentação técnica e acompanhamento pós-implantação *(detalhes de SLA sujeitos à validação comercial)*.

### 3.4. Frente 2 — Integrações e automação
- **Título**: Integrações e automação de processos
- **Resumo (card / chamada na Home)**:
  > Conexão segura entre ERPs, CRMs, meios de pagamento, bancos de dados e APIs externas para eliminar redigitação e dar fluidez à informação.
- **Texto expandido (seção ou página `/servicos/integracoes-e-automacao`)**:
  > Nem todo desafio exige substituir os sistemas que sua empresa já utiliza. Muitas vezes, o ganho mais relevante está em fazer ferramentas isoladas funcionarem como um fluxo contínuo.
  >
  > Desenvolvemos APIs, conectores, rotinas automatizadas e camadas intermediárias que sincronizam cadastros, pedidos, status financeiros e notificações com rastreabilidade e tratamento adequado de falhas. Quando aplicável ao problema, avaliamos recursos de automação assistida por IA com critério técnico e foco em utilidade prática.

### 3.5. Frente 3 — Desenvolvimento de produtos digitais
- **Título**: Desenvolvimento de produtos digitais
- **Resumo (card / chamada na Home)**:
  > Concepção técnica, interface e engenharia para lançar novas plataformas SaaS, aplicações web ou aplicativos móveis com escopo bem priorizado.
- **Texto expandido (seção ou página `/servicos/produtos-digitais`)**:
  > Para empresas e fundadores que estão estruturando um novo produto digital, atuamos desde a definição do escopo essencial até a entrega da aplicação funcional em produção.
  >
  > Priorizamos as funcionalidades que validam o valor central do produto primeiro, evitando complexidade desnecessária na largada sem comprometer segurança, organização de código e capacidade de evolução nas versões seguintes.

### 3.6. Frente 4 — Modernização e evolução de sistemas
- **Título**: Modernização e evolução de sistemas
- **Resumo (card / chamada na Home)**:
  > Reestruturação gradual de sistemas legados, melhoria de performance, atualização de interfaces e continuidade técnica sem paralisar a operação.
- **Texto expandido (seção ou página `/servicos/modernizacao-de-sistemas`)**:
  > Substituir de uma só vez um sistema em uso costuma trazer riscos altos para o negócio. Trabalhamos na evolução planejada de aplicações existentes: diagnóstico de gargalos, reorganização de arquitetura, renovação da experiência de uso, criação de APIs sobre bases atuais e migração por etapas.
  >
  > O objetivo é devolver previsibilidade e velocidade de evolução ao software sem interromper o trabalho diário da sua equipe.

### 3.7. Metodologia de trabalho (`Como trabalhamos`)
- **Título sugerido (H2)**: Processo claro, do diagnóstico à evolução em uso.
- **Subtítulo**: Você acompanha as decisões técnicas e valida entregas concretas ao longo do projeto, sem caixas-pretas.
- **Etapas propostas (4 fases)**:
  1. **01 · Diagnóstico do contexto**: Ouvimos as pessoas envolvidas, mapeamos o fluxo atual, identificamos restrições técnicas e definimos qual problema precisa ser resolvido primeiro.
  2. **02 · Arquitetura e definição de escopo**: Organizamos prioridades, requisitos funcionais, integrações necessárias e entregas previstas em uma proposta objetiva.
  3. **03 · Construção iterativa e validação**: Desenvolvemos em ciclos acompanháveis, com revisões frequentes em ambiente de homologação para ajustar detalhes antes da entrada em produção.
  4. **04 · Implantação e evolução contínua**: Apoiamos a publicação segura, a transição de uso com a equipe e os próximos ciclos de melhoria conforme o negócio avança.

### 3.8. Diferenciais técnicos
- **Título sugerido (H2)**: Decisões de engenharia pensadas para durar.
- **Pilares propostos (sem promessas irreais)**:
  - **Tecnologia subordinada ao problema**: Escolhemos stack, banco de dados e infraestrutura pelo que faz sentido para o contexto e manutenção do cliente, não por modismo.
  - **Código legível e documentado**: Arquitetura modular que facilita futuras evoluções e evita dependência obscura.
  - **Performance, acessibilidade e segurança desde a base**: Atenção a tempo de carregamento, responsividade, boas práticas de autenticação, controle de permissões e proteção de dados conforme a LGPD.
  - **Comunicação direta com quem constrói**: Alinhamento transparente sobre escopo, escolhas técnicas, riscos e próximos passos.

### 3.9. Perguntas Frequentes (FAQ)
> *Reconciliado e refinado a partir das dúvidas comerciais reais já mapeadas no projeto, removendo jargões excessivos e promessas não validadas.*

1. **Quando vale mais a pena criar um software sob medida do que contratar uma ferramenta pronta?**
   Quando a sua operação possui regras comerciais, cálculos, integrações ou fluxos de trabalho específicos que ferramentas padronizadas não atendem bem — gerando planilhas paralelas, retrabalho manual ou limitações para crescer. Para processos comuns já bem resolvidos por softwares de mercado, muitas vezes o melhor caminho é manter a ferramenta pronta e apenas integrá-la.

2. **É possível integrar o novo sistema com o ERP, CRM ou ferramentas que já usamos hoje?**
   Sim. Antes de propor qualquer construção, avaliamos o ambiente atual da empresa para conectar o novo software via APIs, webhooks ou rotinas de sincronização com os sistemas que já fazem parte da sua operação.

3. **Quanto tempo leva para desenvolver um projeto sob medida?**
   O prazo varia conforme a extensão do escopo, a quantidade de integrações e a complexidade das regras de negócio. Em vez de prometer prazos genéricos antes de conhecer o cenário, realizamos o diagnóstico inicial e estruturamos entregas em etapas claras, priorizando colocar o núcleo mais importante em operação primeiro.

4. **Como funciona o investimento e o formato de contratação?**
   O orçamento é dimensionado a partir do escopo mapeado no diagnóstico inicial. Conforme a natureza da demanda, o trabalho pode ser organizado por escopo definido em fases ou acompanhamento contínuo de evolução *(confirmar internamente os modelos contratuais ativos antes da publicação final)*.

5. **Como fica a manutenção e a evolução do sistema depois da entrega?**
   Software em uso real precisa acompanhar mudanças do negócio. Após a entrada em produção, oferecemos período de estabilização e opções de acompanhamento para suporte corretivo, atualizações técnicas e desenvolvimento de novas funcionalidades *(confirmar condições exatas de garantia e SLA com os sócios)*.

6. **A empresa cliente mantém controle sobre o projeto e os dados?**
   Sim. As definições de propriedade intelectual, acesso a repositórios, infraestrutura em nuvem e governança de dados são estabelecidas de forma transparente em contrato desde o início do projeto *(validar cláusula padrão jurídica da FLUXO)*.

### 3.10. CTA Final (Fechamento de página)
- **Título sugerido (H2)**: Tem um processo para destravar ou um produto para construir?
- **Texto de apoio**:
  > Conte o cenário atual da sua empresa. A primeira conversa serve para entender o desafio técnico e avaliar o caminho mais adequado.
- **Botão primário**: `Converse com a FLUXO.`
- **Ação secundária**: Contato direto por e-mail (`contatoagenciafluxo@sejafluxo.com` — *sujeito à confirmação do endereço definitivo*).

---

## 4. Propostas de Estrutura e Conteúdo para Páginas Institucionais

### 4.1. Página Sobre (`/sobre`)
- **Objetivo**: Construir confiança institucional, explicar a visão de engenharia da FLUXO e apresentar quem conduz os projetos.
- **H1 proposto**: Tecnologia construída com método, clareza e visão de continuidade.
- **Seção 1 — Quem somos**:
  > A FLUXO é uma software house focada em desenvolvimento de software sob medida, integrações e evolução de produtos digitais. Trabalhamos para transformar demandas operacionais e estratégicas em sistemas claros, confiáveis e sustentáveis no longo prazo.
- **Seção 2 — Como enxergamos engenharia de software**:
  - **Clareza antes do código**: Bons sistemas começam por perguntas bem feitas sobre o processo e sobre quem vai usar a ferramenta todos os dias.
  - **Sobriedade técnica**: Arquitetura limpa, sem complexidade artificial que encareça a manutenção futura.
  - **Evolução contínua**: Um sistema bem projetado acompanha o amadurecimento da empresa sem precisar ser refeito a cada mudança.
- **Seção 3 — Liderança / Equipe e Localização** *(dependente de validação humana)*:
  > Espaço reservado para apresentação nominal dos fundadores/responsáveis técnicos, histórico verificável de atuação e confirmação da base operacional (ex.: Campinas — SP, com atendimento remoto nacional). **Não publicar bios genéricas ou números não verificados.**

### 4.2. Página Serviços (`/servicos`)
- **Objetivo**: Visão consolidada das capacidades técnicas da FLUXO, orientando o visitante para a vertical específica ou para conversa consultiva.
- **H1 proposto**: Desenvolvimento de software sob demanda para operações e produtos digitais.
- **Introdução**:
  > Atuamos desde o desenho de sistemas internos sob medida até a integração de plataformas existentes e a evolução de produtos digitais. Cada frente parte do diagnóstico técnico e comercial do seu contexto.
- **Estrutura de blocos**:
  1. **Software sob medida** → link para `/servicos/software-sob-medida`
  2. **Integrações e automação** → link para `/servicos/integracoes-e-automacao`
  3. **Produtos digitais (Web, SaaS e Mobile)** → link para `/servicos/produtos-digitais`
  4. **Modernização e evolução de sistemas** → link para `/servicos/modernizacao-de-sistemas`
- **Bloco complementar — Como escolhemos a abordagem certa**:
  > Nem todo problema pede um sistema novo do zero. Na conversa inicial, avaliamos com transparência se o melhor caminho é desenvolver uma aplicação dedicada, integrar ferramentas existentes ou modernizar por etapas o que já está em operação.
- **CTA**: `Converse com a FLUXO.`

### 4.3. Página Contato (`/contato`)
- **Objetivo**: Reduzir atrito para iniciar uma conversa qualificada, deixando claro o que acontece após o envio.
- **H1 proposto**: Converse com a FLUXO sobre o seu projeto.
- **Descrição**:
  > Compartilhe brevemente o contexto da sua empresa, o sistema que deseja construir ou o processo que precisa melhorar. Retornamos para agendar uma conversa objetiva de diagnóstico.
- **Campos recomendados para o futuro formulário (integrado via Resend pelo Codex)**:
  - Nome completo;
  - E-mail corporativo;
  - Empresa (opcional);
  - Telefone / WhatsApp (opcional);
  - Tipo de demanda (Software sob medida / Integração ou automação / Novo produto digital / Modernização de sistema / Outro);
  - Resumo do desafio;
  - Aviso conciso de privacidade com link para `/privacidade` (LGPD).
- **O que informar ao visitante (sem prometer SLA não validado)**:
  - Canais diretos confirmados (e-mail institucional e telefone/WhatsApp quando validados);
  - Indicação transparente de que não é necessário ter um documento técnico fechado para a primeira conversa.

---

## 5. Governança de Cases e Provas Sociais (Alfa Tabelas e Legado)

| Item identificado | Situação atual | Regra de publicação |
|---|---|---|
| **Alfa Tabelas** | Único cliente informado oficialmente no escopo atual | **Bloqueado para publicação imediata.** Depende de autorização formal do cliente e validação humana do escopo real entregue, problema resolvido e eventuais capturas/resultados verificáveis antes de publicar `/projetos/alfa-tabelas` ou menção na Home. |
| **Depoimento "Cláudio — Diretor na Indústria Frigorífica"** (`Testimonials.tsx` + `public/claudio.jpg`) | Presente apenas em componente legado não utilizado na Home atual | **Não publicar na nova versão sem confirmação humana explícita** de identidade, vínculo empresarial, veracidade atualizada e autorização de uso de nome/imagem. |
| **Depoimento "Anônimo — Fundador de Startup no Ramo Imobiliário"** (`Testimonials.tsx` + `public/letra-a.png`) | Presente apenas em componente legado | **Recomendado descartar.** Depoimentos anônimos prejudicam a percepção de transparência institucional. |
| **Demonstrações visuais de interface** | Usadas como apoio conceitual | Sempre que houver diagrama ou interface ilustrativa no site, rotular explicitamente como *“Demonstração conceitual”* (conforme Manual da Marca, pág. 08). |

---

## 6. Checklist de Informações Dependentes de Validação Humana

Antes da publicação final das páginas institucionais em produção, os itens abaixo precisam ser confirmados pelo responsável da FLUXO:

1. **Canal comercial principal e e-mail**: Confirmar se permanecerá `contatoagenciafluxo@sejafluxo.com` (atualmente no código) ou se migrará para um endereço mais curto como `contato@sejafluxo.com`, além da validação de domínio remetente no **Resend**.
2. **Telefone e WhatsApp comercial**: Confirmar se o número `+55 (19) 98234-9298` (presente em `Footer.tsx` e `ContactOptions.tsx`) continua ativo para ligação e/ou WhatsApp comercial, e qual horário de atendimento informar.
3. **Sede e atuação geográfica**: Confirmar se **Campinas — SP** deve constar oficialmente como sede/base institucional (atualmente citada apenas em `keywords` de `app/layout.tsx`) e se há endereço comercial publicável ou operação exclusivamente remota/sob agendamento.
4. **Dados societários e LGPD**: Razão social, CNPJ e e-mail do encarregado/contato de dados para compor o rodapé legal e a página `/privacidade`.
5. **Liderança / Sócios**: Confirmar se a página `/sobre` apresentará nome, cargo e resumo profissional dos fundadores/engenheiros responsáveis (importante para autoridade e E-E-A-T).
6. **Modelos contratuais, garantia e SLA**: Validar termos exatos sobre formato de contratação, propriedade intelectual do código-fonte e suporte pós-implantação descritos no FAQ.
7. **Case Alfa Tabelas**: Confirmar autorização formal do cliente, setor, descrição exata do software desenvolvido e quais telas/fatos podem tornar-se públicos.
