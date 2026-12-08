# Política de Privacidade — complementação de 07/12/2026

Implementação do texto e dos dados fornecidos pelo fundador, integrada ao refinamento anterior de UI/UX na branch `feat/fluxo-2.0-homepage`. Alterações anteriores preservadas. Esta etapa não reabre SEO/AEO/GEO nem constitui auditoria ou certificação jurídica.

## Texto e acesso público

`content/privacy.ts` mantém a organização por tipos, cópia da interface, registro PT/EN e seletor. Os dados institucionais ficam em uma única constante compartilhada pelas duas versões. As doze seções cobrem apresentação, controlador/responsável, dados, finalidades, fornecedores, retenção, cookies, segurança, direitos LGPD, links externos, atualizações e contato.

Dados incorporados: razão social **66.086.348 MATHEUS PEREIRA DA SILVA**, nome fantasia **FLUXO Software House**, CNPJ **66.086.348/0001-51**, responsável **Matheus Pereira da Silva**, e-mail **fluxocompany0@gmail.com**, website **https://sejafluxo.com**. Fornecedores restritos aos informados: Vercel, Resend, Gmail, WhatsApp, Instagram e GA4 futuro/desativado.

O seletor agora entrega a política completa nos ambientes públicos e de revisão. A marca `approved` se refere exclusivamente ao direcionamento editorial autorizado pelo fundador; não é usada para autorizar analytics. Placeholders, listas de bloqueios e rótulos de proposta foram removidos do conteúdo entregue à interface. As pendências operacionais estão apenas neste documento.

Notificação, footer e formulário usam os mesmos `PrivacyButton`, `PrivacyControls` e `PrivacyPanel`, sem rota ou sistema novo. Footer/formulário abrem a seção completa diretamente; a notificação preserva o botão de política. O diálogo tem cabeçalho com fechamento sempre acessível, conteúdo com rolagem interna, parágrafos separados, títulos semânticos, e-mail clicável e link do website. Ao abrir a política, a leitura começa no texto da política. Escape e o botão fecham o painel, com retorno de foco ao controle de origem.

## Retenção, consentimento e gates

- **Contatos comerciais:** prazo geral de 180 dias. A contagem a partir do recebimento foi incorporada como direcionamento editorial proposto pelo fundador. Preservadas as exceções para negociações, contratos, obrigações legais/regulatórias e exercício regular de direitos. O texto informa expressamente que não existe rotina implementada de exclusão automática de mensagens no Resend/Gmail. A execução operacional da revisão/eliminação permanece a confirmar abaixo.
- **Preferência de cookies:** prazo independente de 180 dias, com os mesmos atributos e mecanismo existentes (`Max-Age=15552000`, `Path=/`, `SameSite=Lax`, Secure em HTTPS). Sem renovação por visita. Aceitação, recusa, revogação, limpeza seletiva e rejeição de LocalStorage legado preservadas.
- **Versão da preferência:** passou de 2 para 3 porque a política recebeu identificação do controlador, retenção e informações relevantes de compartilhamento. Cookies anteriores solicitam nova escolha explícita, sem conversão automática.
- **GA4:** não foi habilitado. Não houve alteração das flags, Measurement ID, configuração de transporte ou critério `privacyApproved`. Disponibilidade editorial da política não libera esses gates. Coleta antes da autorização segue impedida pela infraestrutura existente.
- **Genesis:** engine e duração intocadas. O aviso continua aguardando o estado real de conclusão e a remoção do overlay. Esta etapa altera somente a restauração de foco no coordenador de privacidade.

## Pendências operacionais internas — sem presumir homologação

1. Inventário complementar de compartilhamento de dados ainda depende de confirmação do fundador; não foram acrescentados fornecedores hipotéticos ao texto público.
2. Confirmar escopos e condições reais dos fornecedores, contratos/instrumentos aplicáveis, locais de processamento e eventuais mecanismos de transferência internacional. Nenhuma transferência ou salvaguarda foi declarada homologada.
3. Confirmar prazos de retenção próprios dos fornecedores e as configurações operacionais relevantes. Os 180 dias internos não foram atribuídos aos serviços externos.
4. Definir e executar a rotina de revisão, eliminação/anonimização e tratamento das exceções dos contatos após o prazo geral. Confirmar operacionalmente a proposta de contagem a partir do recebimento. Nenhum agendamento, limpeza de caixas ou rotina de exclusão foi criado nesta tarefa.
5. Confirmar a aplicação das hipóteses legais por finalidade e a operação de atendimento aos direitos, inclusive verificação proporcional de identidade. O canal público já é o informado pelo fundador; não se inventaram procedimentos homologados ou prazos de resposta.
6. Eventual ativação de GA4 continua dependente de autorização específica e da confirmação operacional dos respectivos gates e configurações. A aprovação dos dados e da direção editorial desta política não substitui isso.

## Verificações pertinentes

Resultados finais e capturas em `docs/evidence/privacy-completion/`:

- `tsc --noEmit`: PASS.
- `npm run lint`: PASS; apenas o informativo preexistente de baseline-browser-mapping. Nenhuma dependência instalada ou atualizada.
- Oito testes diretos: PASS (cinco de consentimento/transporte e três de conteúdo/versão). Validam dados confirmados PT/EN, seções equivalentes, ausência de placeholders, separação dos prazos, ausência de promessa de exclusão automática, versão anterior inválida e contratos de cookies/revogação.
- Chrome: oito combinações PT/EN × 320/390/768/1440 px, cada uma com acesso por notificação, footer e formulário (24 percursos). Política completa, rolagem interna, fechamento por botão/Escape, retorno de foco, links, cookies antigos recusados, aceitação/revogação e persistência sem renovação. Um smoke adicional de Genesis natural confirma o aviso após remover o overlay. Resultado consolidado em `browser.json`.
- Sem envio de formulário, e-mail ou requisição de analytics. Rede externa e POST bloqueados pelo teste. Não foram repetidas auditorias extensas, testes comerciais, build de produção, medições de performance ou verificações de licenças.
- As capturas reais foram inspecionadas em desktop e mobile. Os percursos do footer e formulário foram testados após registrar a recusa, quando a notificação passiva deixa de cobrir a área inferior. A abertura/fechamento da política pela notificação foi verificada antes de qualquer escolha, sem registrar consentimento.

## Componentes, tokens e arquivos desta etapa

Reutilizados/modificados: `PrivacyButton` (dois consumidores: footer e formulário), `PrivacyControls` e `PrivacyPanel` (seis URLs PT/EN). Reutilizados sem alteração: `Button`, footer, formulário, analytics/transporte e infraestrutura da Genesis. Nenhum componente novo. Sem mudanças em tokens; superfícies, tipografia, cores e espaçamentos existentes reutilizados no painel.

Arquivos exatos:

- `content/privacy.ts`
- `app/[locale]/layout.tsx` — disponibiliza a política independentemente do ambiente de revisão; gates de analytics intactos.
- `lib/privacy/consent.ts` — apenas versão da preferência e comentário correspondente.
- `components/privacy/PrivacyButton.tsx`
- `components/privacy/PrivacyControls.tsx`
- `components/privacy/PrivacyPanel.tsx`
- `styles/privacy.css`
- `tests/release/privacy-content.test.ts` (novo)
- `tests/release/preview.mjs` — expectativas atualizadas de proposta para política completa; auditoria antiga não reexecutada.
- `tests/ui/refinement.mjs` — fixtures passam a usar a versão canônica; matriz extensa anterior não reexecutada.
- `tests/ui/privacy-policy.mjs` (novo teste direcionado)
- `docs/handoffs/privacy-completion.md` (este registro)
- `docs/AGENT-HANDOFF.md` (registro acrescentado)
- Evidências novas em `docs/evidence/privacy-completion/`.

Sem alteração de metadados, rotas, métricas, arquitetura comercial, dependências ou configurações de e-mail. Sem commit, push ou deploy. Servidor local preexistente reutilizado, sem encerrar o processo do usuário. A revisão visual/editorial pelo fundador permanece distinta da validação técnica local; navegadores/dispositivos adicionais e conformidade jurídica integral não foram homologados nesta etapa.
