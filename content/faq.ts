import type { FaqItem } from "./types";

/**
 * Coleção única de perguntas e respostas. Itens propostos permanecem restritos
 * ao estágio `preview` até aprovação final; itens `pending` não são exibidos.
 * Sem travessões nas respostas e sem promessas comerciais, preços ou prazos fixos.
 */
export const faqItems: FaqItem[] = [
  {
    id: "faq-what-fluxo-does",
    category: "geral",
    status: "approved",
    question: "O que a FLUXO faz?",
    answer:
      "Desenvolvemos softwares sob medida para empresas que querem melhorar suas operações, conectar processos ou transformar uma ideia em um produto digital. Buscamos entender o seu negócio para construir uma solução que realmente faça sentido para ele.",
  },
  {
    id: "faq-ai-agents",
    category: "integracoes",
    status: "approved",
    pendingDecision:
      "Confirmar posicionamento e escopo comercial para projetos envolvendo agentes de inteligência artificial antes de promover para approved.",
    question: "Vocês desenvolvem agentes de inteligência artificial?",
    answer:
      "Podemos avaliar como a inteligência artificial pode ajudar a sua empresa, seja automatizando tarefas, consultando informações ou auxiliando sua equipe em atividades do dia a dia. O primeiro passo é entender onde essa tecnologia pode gerar valor para o negócio.",
  },
  {
    id: "faq-custom-erp",
    category: "geral",
    status: "approved",
    pendingDecision:
      "Confirmar posicionamento comercial para sistemas ERP sob medida antes de promover para approved.",
    question: "Vocês desenvolvem sistemas ERP sob medida?",
    answer:
      "Sim. Desenvolvemos sistemas de gestão pensados para a realidade de cada negócio. Podemos conectar áreas como estoque, vendas, financeiro e operações em uma solução adaptada à forma como sua empresa trabalha.",
  },
  {
    id: "faq-apps-platforms",
    category: "desenvolvimento",
    status: "approved",
    pendingDecision:
      "Confirmar formato comercial para avaliação e desenvolvimento de aplicativos móveis antes de promover para approved.",
    question: "Vocês desenvolvem aplicativos e plataformas digitais?",
    answer:
      "Desenvolvemos plataformas web sob medida e avaliamos projetos de aplicativos conforme a necessidade do negócio. Podemos ajudar desde a estruturação da ideia até a construção da solução.",
  },
  {
    id: "faq-timeline",
    category: "prazos",
    status: "approved",
    question: "Quanto tempo demora para desenvolver um software?",
    answer:
      "Depende da complexidade do projeto e das funcionalidades necessárias. Alguns sistemas são mais simples, enquanto outros exigem integrações e etapas adicionais. Depois de entendermos sua necessidade, conseguimos apresentar uma estimativa mais adequada.",
  },
  {
    id: "faq-budget",
    category: "orcamento",
    status: "approved",
    pendingDecision:
      "Confirmar modelos de contratação ativos e diretriz final de apresentação de investimento antes de promover para approved.",
    question: "Quanto custa desenvolver um software sob medida?",
    answer:
      "Cada projeto possui necessidades diferentes. Por isso, o investimento depende do escopo, da complexidade e das tecnologias envolvidas. Nossa primeira conversa serve justamente para entender o que você precisa e definir os próximos passos.",
  },
  {
    id: "faq-existing-systems",
    category: "sistemas-existentes",
    status: "approved",
    question: "Já tenho um sistema. A FLUXO pode me ajudar?",
    answer:
      "Sim. Não é necessário começar do zero. Podemos avaliar o sistema que sua empresa já utiliza, identificar oportunidades de melhoria e trabalhar na sua modernização, segurança, integração ou evolução.",
  },
  {
    id: "faq-how-development-works",
    category: "desenvolvimento",
    status: "approved",
    question: "Como funciona o processo de desenvolvimento?",
    answer:
      "Começamos conhecendo o seu negócio e entendendo o problema. Depois, planejamos a solução, desenvolvemos as funcionalidades e validamos o resultado. A proposta é manter você próximo do projeto e tornar cada etapa clara.",
  },
  {
    id: "faq-maintenance",
    category: "manutencao",
    status: "approved",
    pendingDecision:
      "Definir condições contratuais de manutenção, acompanhamento pós-lançamento e SLA antes de promover para approved.",
    question: "A FLUXO acompanha o software depois do lançamento?",
    answer:
      "O lançamento é uma etapa importante, mas o software pode continuar evoluindo conforme o negócio cresce. As condições de manutenção, acompanhamento e novas funcionalidades são definidas de acordo com as necessidades de cada projeto.",
  },
  {
    id: "faq-when-custom",
    category: "geral",
    status: "proposed",
    question: "Quando vale mais a pena criar um software sob medida do que contratar uma ferramenta pronta?",
    answer:
      "Quando a sua operação tem regras comerciais, cálculos, integrações ou fluxos de trabalho específicos que ferramentas padronizadas não atendem bem, gerando planilhas paralelas, retrabalho manual ou limites para crescer. Para processos comuns, já bem resolvidos por softwares de mercado, muitas vezes o melhor caminho é manter a ferramenta pronta e apenas integrá-la.",
  },
  {
    id: "faq-how-to-hire",
    category: "contratacao",
    status: "proposed",
    question: "Como começo uma conversa com a FLUXO?",
    answer:
      "Pelo contato: conte brevemente o contexto da sua empresa, o sistema que deseja construir ou o processo que precisa melhorar. Retornamos para agendar uma conversa objetiva de diagnóstico. Não é necessário ter um documento técnico fechado para a primeira conversa.",
  },
  {
    id: "faq-integrations",
    category: "integracoes",
    status: "proposed",
    question: "É possível integrar o novo sistema com o ERP, CRM ou ferramentas que já usamos?",
    answer:
      "Sim. Antes de propor qualquer construção, avaliamos o ambiente atual da empresa para conectar o novo software, via APIs, webhooks ou rotinas de sincronização, aos sistemas que já fazem parte da operação.",
  },
  {
    id: "faq-intellectual-property",
    category: "propriedade-intelectual",
    status: "pending",
    pendingDecision:
      "Validar com o jurídico a cláusula padrão de propriedade intelectual do código-fonte, acesso a repositórios, infraestrutura e governança de dados. Não afirmar titularidade antes disso.",
    question: "A quem pertence o código-fonte e como ficam os dados do projeto?",
    answer:
      "Propriedade intelectual, acesso a repositórios, infraestrutura e governança de dados são definidos de forma transparente em contrato, desde o início do projeto.",
  },
  {
    id: "faq-custom-software-types",
    category: "geral",
    status: "proposed",
    question: "Que tipos de sistema vocês desenvolvem sob medida?",
    answer:
      "Portais B2B e de clientes, plataformas internas de gestão operacional, fluxos de aprovação, painéis de acompanhamento e sistemas comerciais com cálculos ou permissões específicas.",
  },
  {
    id: "faq-integration-keep-systems",
    category: "integracoes",
    status: "proposed",
    question: "Preciso trocar os sistemas que já uso para automatizar processos?",
    answer:
      "Nem sempre. Muitas vezes o ganho mais relevante está em fazer as ferramentas atuais funcionarem como um fluxo contínuo, sem substituí-las.",
  },
  {
    id: "faq-digital-products-scope",
    category: "desenvolvimento",
    status: "proposed",
    question: "Preciso ter o escopo do produto fechado para começar?",
    answer:
      "Não. Atuamos desde a definição do escopo essencial, priorizando primeiro as funcionalidades que validam o valor central do produto.",
  },
  {
    id: "faq-modernization-gradual",
    category: "sistemas-existentes",
    status: "proposed",
    question: "É preciso substituir todo o sistema de uma só vez para modernizá-lo?",
    answer:
      "Não necessariamente. Substituir tudo de uma vez costuma trazer riscos altos; por isso trabalhamos com evolução planejada e migração por etapas.",
  },
];

export function findFaq(id: string): FaqItem | undefined {
  return faqItems.find((f) => f.id === id);
}
