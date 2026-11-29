import type { FaqItem } from "./types";

/**
 * Coleção única de perguntas e respostas. Itens que dependem de decisão
 * comercial ou contratual ficam `pending` e não são exibidos até validação.
 * Fonte: docs/CONTENT-STRATEGY.md §3.9 (reconciliado e ampliado sem inventar condições).
 */
export const faqItems: FaqItem[] = [
  {
    id: "faq-when-custom",
    category: "geral",
    status: "proposed",
    question: "Quando vale mais a pena criar um software sob medida do que contratar uma ferramenta pronta?",
    answer:
      "Quando a sua operação tem regras comerciais, cálculos, integrações ou fluxos de trabalho específicos que ferramentas padronizadas não atendem bem — gerando planilhas paralelas, retrabalho manual ou limites para crescer. Para processos comuns, já bem resolvidos por softwares de mercado, muitas vezes o melhor caminho é manter a ferramenta pronta e apenas integrá-la.",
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
    id: "faq-how-development-works",
    category: "desenvolvimento",
    status: "proposed",
    question: "Como funciona o desenvolvimento de um projeto?",
    answer:
      "O trabalho segue quatro etapas: diagnóstico do contexto, definição de arquitetura e escopo, construção iterativa com validação em ambiente de homologação, e implantação com evolução contínua. Você acompanha as decisões técnicas e valida entregas concretas ao longo do caminho.",
  },
  {
    id: "faq-timeline",
    category: "prazos",
    status: "proposed",
    question: "Quanto tempo leva para desenvolver um projeto sob medida?",
    answer:
      "O prazo varia conforme a extensão do escopo, a quantidade de integrações e a complexidade das regras de negócio. Em vez de prometer prazos genéricos antes de conhecer o cenário, fazemos o diagnóstico inicial e estruturamos entregas em etapas, colocando em operação primeiro o núcleo mais importante.",
  },
  {
    id: "faq-budget",
    category: "orcamento",
    status: "pending",
    pendingDecision:
      "Confirmar modelos de contratação ativos (escopo fechado por fases, acompanhamento contínuo ou outros) e como o orçamento é apresentado. Não publicar valores.",
    question: "Como funciona o orçamento e o formato de contratação?",
    answer:
      "O orçamento é dimensionado a partir do escopo mapeado no diagnóstico inicial. O formato de contratação é definido conforme a natureza da demanda.",
  },
  {
    id: "faq-maintenance",
    category: "manutencao",
    status: "pending",
    pendingDecision:
      "Definir se há período de estabilização, garantia, suporte e SLA, e em quais condições. Não publicar prazos ou garantias sem aprovação dos sócios.",
    question: "Como fica a manutenção e a evolução do sistema depois da entrega?",
    answer:
      "Software em uso real precisa acompanhar mudanças do negócio. As opções de acompanhamento após a entrada em produção são combinadas com o cliente.",
  },
  {
    id: "faq-existing-systems",
    category: "sistemas-existentes",
    status: "proposed",
    question: "Vocês trabalham com sistemas que já estão em uso na minha empresa?",
    answer:
      "Sim. Avaliamos o sistema atual e, quando faz sentido, propomos evoluí-lo por etapas em vez de substituí-lo por completo, sempre a partir de um diagnóstico do que existe hoje.",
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
