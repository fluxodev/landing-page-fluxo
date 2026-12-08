import type { Service, ServiceId } from "./types";

/** Single approved catalog. Lote 03 approval is tracked by ID/field in the editorial record.
 * Contract-dependent deliverables keep their own pending gate. */
export const services: Service[] = [
  {
    "id": "custom-software",
    "groupLabel": "Software sob medida",
    "homeItemIds": [
      "erp"
    ],
    "slug": "software-sob-medida",
    "name": "Desenvolvimento de software sob medida",
    "status": "approved",
    "offering": "approved",
    "summary": "Sistemas personalizados para organizar processos, conectar informações e acompanhar as regras do seu negócio.",
    "description": [
      "Desenvolvemos sistemas web a partir da rotina de quem vai utilizá-los. O trabalho começa pelo entendimento dos processos, dos acessos necessários e das ferramentas que já fazem parte da operação.",
      "Transformar planilhas em um sistema é uma possibilidade quando o controle manual deixa de atender ao negócio. A avaliação também considera integrar ou adaptar ferramentas existentes antes de propor uma construção do zero."
    ],
    "problems": [
      {
        "id": "cs-problem-spreadsheets",
        "status": "approved",
        "text": "Informações divididas entre planilhas, e-mails e conversas."
      },
      {
        "id": "cs-problem-rules",
        "status": "approved",
        "text": "Regras, cálculos ou permissões que uma ferramenta pronta não atende bem."
      }
    ],
    "applications": [
      {
        "id": "cs-app-b2b-portals",
        "status": "approved",
        "text": "Portais B2B e áreas de clientes."
      },
      {
        "id": "cs-app-internal",
        "status": "approved",
        "text": "Sistemas web de gestão e operação."
      },
      {
        "id": "cs-app-approvals",
        "status": "approved",
        "text": "Fluxos de aprovação e painéis de acompanhamento."
      },
      {
        "id": "cs-app-commercial",
        "status": "approved",
        "text": "Controles comerciais com regras específicas."
      }
    ],
    "deliverables": [
      {
        "id": "cs-del-discovery",
        "status": "approved",
        "text": "Mapeamento de processos e prioridades."
      },
      {
        "id": "cs-del-architecture",
        "status": "approved",
        "text": "Planejamento técnico e desenvolvimento conforme escopo."
      },
      {
        "id": "cs-del-ui",
        "status": "approved",
        "text": "Interface e validações com as pessoas responsáveis pelo uso."
      },
      {
        "id": "cs-del-docs-support",
        "status": "pending",
        "text": "Documentação técnica e acompanhamento pós-implantação.",
        "pendingDecision": "Definir inclusões, condições de suporte e eventual SLA antes de publicar."
      }
    ],
    "faqIds": [
      "faq-custom-software-types",
      "faq-when-custom",
      "faq-timeline",
      "faq-budget"
    ],
    "cta": {
      "ctaId": "talk-to-fluxo",
      "topic": "custom-software"
    },
    "audience": "Para empresas com fluxos próprios, informações dispersas ou limitações nas ferramentas atuais.",
    "homeTitle": "Software sob medida",
    "homeSummary": "Sistemas personalizados para organizar a operação e transformar controles manuais em fluxos de trabalho.",
    "axis": "engineering",
    "translations": {
      "en": {
        "status": "approved",
        "name": "Custom software development",
        "groupLabel": "Custom software",
        "summary": "Custom business systems that organize processes, connect information and reflect the way your company works.",
        "description": [
          "We develop web-based systems around the daily work of their users. We begin by understanding processes, access requirements and the tools already in use.",
          "Replacing spreadsheets with a system can be appropriate when manual controls no longer meet business needs. We also assess whether integrating or adapting existing tools makes more sense than building from scratch."
        ],
        "audience": "For businesses with specific workflows, fragmented information or limitations in their current tools.",
        "homeTitle": "Custom software",
        "homeSummary": "Custom business systems that organize operations and turn manual controls into workflows.",
        "problems": {
          "cs-problem-spreadsheets": "Information spread across spreadsheets, email and conversations.",
          "cs-problem-rules": "Business rules, calculations or permissions that off-the-shelf tools do not handle well."
        },
        "applications": {
          "cs-app-b2b-portals": "B2B portals and customer areas.",
          "cs-app-internal": "Web-based management and operational systems.",
          "cs-app-approvals": "Approval workflows and operational dashboards.",
          "cs-app-commercial": "Business management tools with specific rules."
        },
        "deliverables": {
          "cs-del-discovery": "Process mapping and prioritization.",
          "cs-del-architecture": "Technical planning and development within the agreed scope.",
          "cs-del-ui": "Interface design and validation with the people who will use it.",
          "cs-del-docs-support": "Technical documentation and post-launch support."
        }
      }
    }
  },
  {
    "id": "integration-automation",
    "groupLabel": "Integrações e automações",
    "homeItemIds": [
      "integrations",
      "ai"
    ],
    "slug": "integracoes-e-automacao",
    "name": "Integração de sistemas e automação de processos empresariais",
    "status": "approved",
    "offering": "approved",
    "summary": "Conectamos ferramentas e automatizamos etapas repetitivas para dar continuidade aos fluxos de informação.",
    "description": [
      "Avaliamos como os sistemas atuais podem trocar dados por APIs, webhooks ou rotinas de sincronização. A viabilidade depende dos acessos disponíveis, das permissões e das condições das plataformas envolvidas.",
      "A automação é desenhada em torno do processo: o que inicia uma tarefa, quais regras precisam ser respeitadas e como acompanhar falhas. O uso de IA é avaliado quando fizer sentido para a necessidade identificada."
    ],
    "problems": [
      {
        "id": "ia-problem-retyping",
        "status": "approved",
        "text": "Digitação repetida da mesma informação em ferramentas diferentes."
      },
      {
        "id": "ia-problem-isolated",
        "status": "approved",
        "text": "Dados que precisam ser conferidos e sincronizados manualmente."
      }
    ],
    "applications": [
      {
        "id": "ia-app-sync",
        "status": "approved",
        "text": "Sincronização de cadastros, pedidos e notificações."
      },
      {
        "id": "ia-app-systems",
        "status": "approved",
        "text": "Integração de APIs, ERP, CRM e meios de pagamento."
      },
      {
        "id": "ia-app-ai",
        "status": "approved",
        "text": "Automação assistida por IA, quando adequada ao processo e aos dados disponíveis."
      }
    ],
    "deliverables": [
      {
        "id": "ia-del-apis",
        "status": "approved",
        "text": "Conectores e rotinas definidos após avaliação técnica."
      },
      {
        "id": "ia-del-traceability",
        "status": "approved",
        "text": "Tratamento de falhas e acompanhamento dos fluxos conforme o escopo."
      }
    ],
    "faqIds": [
      "faq-integration-keep-systems",
      "faq-integrations",
      "faq-timeline",
      "faq-budget"
    ],
    "cta": {
      "ctaId": "talk-to-fluxo",
      "topic": "integration-automation"
    },
    "audience": "Para equipes que repetem cadastros, conciliam informações entre sistemas ou dependem de tarefas manuais recorrentes.",
    "homeTitle": "Integrações e automação",
    "homeSummary": "Conexão entre ferramentas e automação de processos empresariais, conforme a viabilidade de cada integração.",
    "axis": "engineering",
    "translations": {
      "en": {
        "status": "approved",
        "name": "System integration and business process automation",
        "groupLabel": "Integration and automation",
        "summary": "We connect tools and automate repetitive steps to keep information flowing between systems.",
        "description": [
          "We assess how existing systems can exchange data through APIs, webhooks or synchronization routines. Feasibility depends on available access, permissions and the terms of the platforms involved.",
          "Automation follows the process: what starts a task, which rules apply and how failures are monitored. AI is considered when it fits the identified need."
        ],
        "audience": "For teams repeating data entry, reconciling information across systems or relying on recurring manual tasks.",
        "homeTitle": "Integration and automation",
        "homeSummary": "Connections between tools and business process automation, subject to technical feasibility.",
        "problems": {
          "ia-problem-retyping": "Repeated data entry across different tools.",
          "ia-problem-isolated": "Data that must be checked and synchronized manually."
        },
        "applications": {
          "ia-app-sync": "Synchronization of records, orders and notifications.",
          "ia-app-systems": "Integration of APIs, ERP, CRM and payment platforms.",
          "ia-app-ai": "AI-assisted automation when appropriate for the process and the available data."
        },
        "deliverables": {
          "ia-del-apis": "Connectors and routines defined after technical assessment.",
          "ia-del-traceability": "Error handling and workflow monitoring within the agreed scope."
        }
      }
    }
  },
  {
    "id": "digital-products",
    "groupLabel": "Produtos digitais",
    "homeItemIds": [
      "apps",
      "products"
    ],
    "slug": "produtos-digitais",
    "name": "Desenvolvimento de aplicativos e plataformas digitais",
    "status": "approved",
    "offering": "approved",
    "summary": "Aplicativos mobile, plataformas SaaS e MVPs construídos a partir das prioridades do produto.",
    "description": [
      "Apoiamos a definição do escopo e o desenvolvimento de produtos digitais. Aplicativos mobile, plataformas web e serviços SaaS são avaliados conforme o público, os recursos necessários e o contexto de uso.",
      "Um MVP organiza uma primeira versão em torno das hipóteses mais importantes do produto. Funcionalidades, integrações e etapas de validação são combinadas para o projeto, sem prazo universal de lançamento."
    ],
    "problems": [
      {
        "id": "dp-problem-scope",
        "status": "approved",
        "text": "Ideia de produto que precisa ganhar escopo e prioridades."
      },
      {
        "id": "dp-problem-complexity",
        "status": "approved",
        "text": "Muitas funcionalidades antes de validar a necessidade principal."
      }
    ],
    "applications": [
      {
        "id": "dp-app-saas",
        "status": "approved",
        "text": "Plataformas SaaS e áreas de operação."
      },
      {
        "id": "dp-app-web",
        "status": "approved",
        "text": "Aplicações web e plataformas de serviços."
      },
      {
        "id": "dp-app-mobile",
        "status": "approved",
        "text": "Aplicativos mobile, com plataformas e distribuição definidas no projeto."
      },
      {
        "id": "dp-app-mvp",
        "status": "approved",
        "text": "MVPs para avaliar uma proposta de produto com usuários."
      }
    ],
    "deliverables": [
      {
        "id": "dp-del-scope",
        "status": "approved",
        "text": "Priorização do escopo e dos fluxos principais."
      },
      {
        "id": "dp-del-app",
        "status": "approved",
        "text": "Desenvolvimento e validação da versão contratada."
      }
    ],
    "faqIds": [
      "faq-digital-products-scope",
      "faq-timeline",
      "faq-budget",
      "faq-intellectual-property"
    ],
    "cta": {
      "ctaId": "talk-to-fluxo",
      "topic": "digital-products"
    },
    "audience": "Para empresas e empreendedores que precisam lançar um produto digital ou evoluir uma plataforma existente.",
    "homeTitle": "Aplicativos e produtos digitais",
    "homeSummary": "Aplicativos mobile, plataformas SaaS e MVPs com prioridades definidas para o contexto do produto.",
    "axis": "engineering",
    "translations": {
      "en": {
        "status": "approved",
        "name": "Mobile app and digital platform development",
        "groupLabel": "Digital products",
        "summary": "Mobile apps, SaaS platforms and MVPs built around product priorities.",
        "description": [
          "We support product scoping and development. Mobile apps, web platforms and SaaS services are assessed according to their audience, required features and usage context.",
          "An MVP focuses an initial version on the product’s most important hypotheses. Features, integrations and validation steps are agreed for each project, with no universal launch timeline."
        ],
        "audience": "For businesses and founders launching a digital product or evolving an existing platform.",
        "homeTitle": "Apps and digital products",
        "homeSummary": "Mobile apps, SaaS platforms and MVPs with priorities defined for the product context.",
        "problems": {
          "dp-problem-scope": "A product idea that needs a defined scope and priorities.",
          "dp-problem-complexity": "Too many features before validating the core need."
        },
        "applications": {
          "dp-app-saas": "SaaS platforms and operational tools.",
          "dp-app-web": "Web applications and service platforms.",
          "dp-app-mobile": "Mobile applications, with platforms and distribution agreed for the project.",
          "dp-app-mvp": "MVPs to evaluate a product proposition with users."
        },
        "deliverables": {
          "dp-del-scope": "Prioritization of scope and key user flows.",
          "dp-del-app": "Development and validation of the agreed version."
        }
      }
    }
  },
  {
    "id": "systems-modernization",
    "groupLabel": "Manutenção e evolução",
    "homeItemIds": [
      "modernization"
    ],
    "slug": "modernizacao-de-sistemas",
    "name": "Manutenção e evolução de software",
    "status": "approved",
    "offering": "approved",
    "summary": "Avaliação técnica, melhorias e continuidade de sistemas existentes, de acordo com o contexto da operação.",
    "description": [
      "Analisamos o código, a arquitetura e as dependências para planejar correções, atualizações e novas funcionalidades. Auditoria técnica e segurança podem integrar a avaliação, com escopo e acessos definidos.",
      "Infraestrutura Cloud e DevOps podem apoiar implantação, ambientes e rotinas de entrega. Migrações e intervenções são planejadas considerando riscos e dependências; suporte, disponibilidade e eventuais SLAs dependem de contratação específica."
    ],
    "problems": [
      {
        "id": "sm-problem-legacy",
        "status": "approved",
        "text": "Dificuldade para atualizar ou compreender um sistema existente."
      },
      {
        "id": "sm-problem-risk",
        "status": "approved",
        "text": "Mudanças técnicas sem clareza sobre riscos e dependências."
      }
    ],
    "applications": [
      {
        "id": "sm-app-legacy",
        "status": "approved",
        "text": "Modernização gradual de sistemas legados."
      },
      {
        "id": "sm-app-apis",
        "status": "approved",
        "text": "Criação ou revisão de APIs e integrações existentes."
      },
      {
        "id": "sm-app-ui",
        "status": "approved",
        "text": "Atualização de interfaces e análise de desempenho."
      },
      {
        "id": "sm-app-audit",
        "status": "approved",
        "text": "Auditoria técnica e análise de segurança no escopo acordado."
      },
      {
        "id": "sm-app-cloud",
        "status": "approved",
        "text": "Infraestrutura Cloud, ambientes e rotinas DevOps."
      }
    ],
    "deliverables": [
      {
        "id": "sm-del-diagnosis",
        "status": "approved",
        "text": "Diagnóstico e recomendações priorizadas."
      },
      {
        "id": "sm-del-architecture",
        "status": "approved",
        "text": "Plano de mudanças e migração, quando aplicável."
      },
      {
        "id": "sm-del-ux",
        "status": "approved",
        "text": "Correções e evoluções previstas na proposta."
      }
    ],
    "faqIds": [
      "faq-modernization-gradual",
      "faq-existing-systems",
      "faq-timeline",
      "faq-maintenance"
    ],
    "cta": {
      "ctaId": "talk-to-fluxo",
      "topic": "systems-modernization"
    },
    "audience": "Para empresas com um software em uso que precisa de manutenção, atualização ou um plano de evolução.",
    "homeTitle": "Manutenção e evolução",
    "homeSummary": "Melhorias em sistemas existentes, avaliação técnica e apoio em Cloud e DevOps conforme contratação.",
    "axis": "engineering",
    "translations": {
      "en": {
        "status": "approved",
        "name": "Software maintenance and evolution",
        "groupLabel": "Maintenance and evolution",
        "summary": "Technical assessment, improvements and ongoing development for existing systems, based on operational needs.",
        "description": [
          "We assess code, architecture and dependencies to plan fixes, updates and new features. Technical audits and security assessment may be included, with agreed scope and access.",
          "Cloud infrastructure and DevOps can support deployment, environments and delivery workflows. Migrations and interventions are planned around risks and dependencies; support, availability and any SLAs require specific contractual terms."
        ],
        "audience": "For businesses with software in use that needs maintenance, updates or a plan for further development.",
        "homeTitle": "Maintenance and evolution",
        "homeSummary": "Improvements to existing systems, technical assessment and Cloud and DevOps support under agreed terms.",
        "problems": {
          "sm-problem-legacy": "Difficulty updating or understanding an existing system.",
          "sm-problem-risk": "Technical changes with unclear risks and dependencies."
        },
        "applications": {
          "sm-app-legacy": "Gradual modernization of legacy systems.",
          "sm-app-apis": "Creation or review of APIs and existing integrations.",
          "sm-app-ui": "Interface updates and performance assessment.",
          "sm-app-audit": "Technical audits and security assessment within the agreed scope.",
          "sm-app-cloud": "Cloud infrastructure, environments and DevOps workflows."
        },
        "deliverables": {
          "sm-del-diagnosis": "Assessment and prioritized recommendations.",
          "sm-del-architecture": "A change and migration plan where applicable.",
          "sm-del-ux": "Fixes and improvements included in the proposal."
        }
      }
    }
  },
  {
    "id": "institutional-sites",
    "slug": "sites-institucionais",
    "name": "Criação de sites institucionais",
    "groupLabel": "Sites institucionais",
    "status": "approved",
    "offering": "approved",
    "summary": "Sites profissionais para apresentar a empresa, seus serviços e os caminhos de contato com clareza.",
    "description": [
      "Planejamos a estrutura e desenvolvemos sites institucionais a partir do público, do conteúdo e das necessidades da empresa. Responsividade, acessibilidade e desempenho são considerados no trabalho, sem promessa de posição em buscadores.",
      "A criação ou reformulação pode incluir organização do conteúdo, apresentação dos serviços e integrações conforme o escopo contratado."
    ],
    "problems": [
      {
        "id": "is-problem-presence",
        "status": "approved",
        "text": "Apresentação da empresa dispersa ou dependente apenas de redes sociais."
      },
      {
        "id": "is-problem-outdated",
        "status": "approved",
        "text": "Site desatualizado ou difícil de utilizar no celular."
      }
    ],
    "applications": [
      {
        "id": "is-app-business",
        "status": "approved",
        "text": "Sites de apresentação institucional e de serviços."
      },
      {
        "id": "is-app-redesign",
        "status": "approved",
        "text": "Reformulação de sites e organização do conteúdo."
      },
      {
        "id": "is-app-contact",
        "status": "approved",
        "text": "Integração com WhatsApp, formulário ou outros canais, quando prevista."
      }
    ],
    "deliverables": [
      {
        "id": "is-del-structure",
        "status": "approved",
        "text": "Estrutura de conteúdo e interface conforme o projeto."
      },
      {
        "id": "is-del-responsive",
        "status": "approved",
        "text": "Desenvolvimento e revisão em diferentes tamanhos de tela."
      },
      {
        "id": "is-del-launch",
        "status": "approved",
        "text": "Preparação para publicação e orientações acordadas."
      }
    ],
    "faqIds": [
      "faq-business-websites",
      "faq-site-vs-landing",
      "faq-website-budget",
      "faq-site-whatsapp",
      "faq-website-maintenance"
    ],
    "cta": {
      "ctaId": "talk-to-fluxo",
      "topic": "institutional-sites"
    },
    "audience": "Para empresas e profissionais que precisam estruturar ou atualizar sua presença digital e apresentar sua atuação.",
    "homeTitle": "Sites institucionais",
    "homeSummary": "Criação de sites profissionais para apresentar sua empresa, seus serviços e suas formas de contato.",
    "axis": "digital-presence",
    "translations": {
      "en": {
        "status": "approved",
        "name": "Professional website development",
        "groupLabel": "Business websites",
        "summary": "Professional websites that clearly present your company, its services and ways to get in touch.",
        "description": [
          "We plan and develop business websites around their audience, content and company needs. Responsiveness, accessibility and performance are considered throughout the work, with no promise of search rankings.",
          "A new website or redesign can include content organization, service presentation and integrations within the agreed scope."
        ],
        "audience": "For businesses and professionals establishing or updating their digital presence and presenting their work.",
        "homeTitle": "Business websites",
        "homeSummary": "Professional websites that present your business, its services and ways to get in touch.",
        "problems": {
          "is-problem-presence": "A fragmented company presence or reliance on social media alone.",
          "is-problem-outdated": "An outdated website or one that is difficult to use on mobile."
        },
        "applications": {
          "is-app-business": "Corporate and service presentation websites.",
          "is-app-redesign": "Website redesign and content organization.",
          "is-app-contact": "WhatsApp, form or other channel integrations where included in the scope."
        },
        "deliverables": {
          "is-del-structure": "Content structure and interface design for the project.",
          "is-del-responsive": "Development and review across screen sizes.",
          "is-del-launch": "Launch preparation and agreed guidance."
        }
      }
    }
  },
  {
    "id": "landing-pages",
    "slug": "landing-pages",
    "name": "Criação de landing pages",
    "groupLabel": "Landing pages",
    "status": "approved",
    "offering": "approved",
    "summary": "Páginas orientadas a um objetivo de comunicação e a uma próxima ação, como iniciar uma conversa.",
    "description": [
      "Estruturamos landing pages para apresentar uma oferta, serviço ou campanha com uma jornada de leitura focada. Conteúdo, formulário e integrações são definidos a partir do objetivo do projeto.",
      "A página pode apoiar a captação de contatos, mas o resultado depende também da oferta, do tráfego e do acompanhamento comercial. Mensuração e ferramentas de campanha só são incluídas quando previstas e aprovadas."
    ],
    "problems": [
      {
        "id": "lp-problem-focus",
        "status": "approved",
        "text": "Campanha que leva a uma página sem foco na oferta."
      },
      {
        "id": "lp-problem-contact",
        "status": "approved",
        "text": "Dificuldade para explicar o serviço e orientar o próximo passo."
      }
    ],
    "applications": [
      {
        "id": "lp-app-campaign",
        "status": "approved",
        "text": "Páginas para campanhas e apresentação de serviços."
      },
      {
        "id": "lp-app-leads",
        "status": "approved",
        "text": "Formulários ou contato via WhatsApp conforme a estratégia acordada."
      },
      {
        "id": "lp-app-integrations",
        "status": "approved",
        "text": "Integrações de contato e mensuração, se contratadas."
      }
    ],
    "deliverables": [
      {
        "id": "lp-del-content",
        "status": "approved",
        "text": "Estrutura de leitura, interface e chamadas para ação."
      },
      {
        "id": "lp-del-page",
        "status": "approved",
        "text": "Desenvolvimento da página e revisão responsiva."
      },
      {
        "id": "lp-del-integration",
        "status": "approved",
        "text": "Configuração das integrações previstas no escopo."
      }
    ],
    "faqIds": [
      "faq-site-vs-landing",
      "faq-website-budget",
      "faq-site-whatsapp",
      "faq-timeline"
    ],
    "cta": {
      "ctaId": "talk-to-fluxo",
      "topic": "landing-pages"
    },
    "audience": "Para empresas e profissionais que precisam apresentar uma oferta específica ou apoiar uma campanha.",
    "homeTitle": "Landing pages",
    "homeSummary": "Páginas focadas em uma oferta ou campanha, com conteúdo e caminhos de contato definidos para seu objetivo.",
    "axis": "digital-presence",
    "translations": {
      "en": {
        "status": "approved",
        "name": "Landing page development",
        "groupLabel": "Landing pages",
        "summary": "Pages focused on a communication goal and a next action, such as starting a conversation.",
        "description": [
          "We structure landing pages around an offer, service or campaign with a focused reading journey. Content, forms and integrations follow the project’s objective.",
          "A landing page can support lead generation, but results also depend on the offer, traffic and sales follow-up. Measurement and campaign tools are included only when specified and approved."
        ],
        "audience": "For businesses and professionals presenting a specific offer or supporting a campaign.",
        "homeTitle": "Landing pages",
        "homeSummary": "Focused pages for an offer or campaign, with content and contact paths aligned with your objective.",
        "problems": {
          "lp-problem-focus": "Campaigns directing visitors to a page that does not focus on the offer.",
          "lp-problem-contact": "Difficulty explaining a service and guiding the next step."
        },
        "applications": {
          "lp-app-campaign": "Campaign and service presentation pages.",
          "lp-app-leads": "Forms or WhatsApp contact according to the agreed approach.",
          "lp-app-integrations": "Contact and measurement integrations where contracted."
        },
        "deliverables": {
          "lp-del-content": "Reading structure, interface design and calls to action.",
          "lp-del-page": "Page development and responsive review.",
          "lp-del-integration": "Configuration of integrations included in the scope."
        }
      }
    }
  }
];

export function findService(idOrSlug: ServiceId | string): Service | undefined {
  return services.find(service => service.id === idOrSlug || service.slug === idOrSlug);
}
