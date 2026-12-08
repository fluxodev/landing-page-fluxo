# Refinamento UI/UX — entregue em 07/12/2026

Escopo executado conforme briefing do fundador: linguagem das FAQs, aviso automático e persistência de privacidade, correção da faixa branca e primeira evolução visual de Serviços. SEO/AEO/GEO não foram reabertos. Branch preservada: `feat/fluxo-2.0-homepage`; alterações anteriores mantidas, índice sem alterações desta tarefa. Sem instalação, commit, push ou deploy.

## Resultado

- FAQ `homepage` → `página inicial do nosso site`; EN → `our home page`. IDs e significado preservados. O JSON-LD continua derivando da mesma fonte.
- `PrivacyControls` observa o estado real `data-genesis-done` e a remoção do overlay de `SystemaGenesis`. Aguarda inclusive a saída interrompida; não estima duração nem modifica a introdução. Nas páginas sem introdução, verifica a disponibilidade da interface após a hidratação. Oculta o aviso enquanto o menu mobile está aberto.
- `PrivacyPanel` tem apresentação passiva (`aside`, sem overlay/foco automático) e o diálogo já existente para preferências/aviso. Aceitar e recusar têm o mesmo destaque. Fechar o painel, navegar e rolar não registram escolha. Conteúdo PT/EN; política abre o painel existente, sem rota nova. A proposta completa continua identificada como proposta e restrita aos ambientes de revisão; pendências jurídicas não viraram texto definitivo.
- Cookie `fluxo_privacy`: JSON com somente `{v:2,analytics:boolean}`, `Max-Age=15552000`, `Path=/`, `SameSite=Lax`, `Secure` somente em HTTPS, sem `Domain` (mesma origem). Aceitação e recusa duram 180 dias. Leituras e navegação não renovam o prazo. Cookie vencido, malformado ou com versão antiga exige nova escolha. Mudanças relevantes futuras devem incrementar `PRIVACY_VERSION`.
- LocalStorage legado é removido e nunca convertido em novo prazo. Não é fonte concorrente. Se o navegador bloquear cookies, a escolha explícita tem apenas fallback em memória da sessão, com limite temporal. Ao voltar à página/focar/interagir, a preferência é relida, incluindo vencimento ou mudanças feitas em outra aba. Sem polling permanente.
- Revogação atualiza o cookie, chama o contrato existente de consentimento/transporte e limpa somente nomes de analytics acessíveis. Limpeza bloqueada pelo navegador não impede interromper o transporte. Gates de GA4 intactos; coleta real continua desativada.
- Faixa branca reproduzida via Chrome, DOM e estilos computados: margem superior do Header sticky colapsava através de `.services-page`/body, expondo `body` legado `rgb(247,249,251)`. Antes, body e contêiner começavam em y=16 (390 px) e y=28 (1440 px); `html` transparente ocupava a faixa. Correção na origem: `.services-page {display:flow-root}`, contendo a margem e preservando sticky. Depois, contêiner y=0 em todas as larguras. Sem máscara nem alteração global do background.
- Serviços: Hero editorial com dois eixos equivalentes, navegação das seis âncoras, bento assimétrico de engenharia, diagramas de sistemas/integrações/apps/evolução, interfaces abstratas de sites/landing pages, contratação em três passos e CTA final. Nenhum gráfico representa cliente fictício. Aplicações ficam visíveis; descrições, problemas e entregas estão em `details` nativo, presentes no HTML inicial. Mesmos seis IDs, slugs, CTAs e 14 FAQs.

## Componentes e consumidores

Reutilizados: `PrivacyButton`, `PrivacyControls`, `PrivacyPanel`, infraestrutura de consentimento/analytics, `Header`, `Footer`, `SectionShell`, `SectionHeader`, `SpotlightCard`, `Button`, `FaqSection`/`Accordion` e seletores de conteúdo. Modificados: `PrivacyControls` e `PrivacyPanel` (as seis URLs PT/EN); composição de Serviços (duas URLs). `PrivacyButton`, transporte, Homepage, Cases e `SystemaGenesis` não foram editados nesta tarefa.

Novo: `ServiceIllustration`, Server Component para a responsabilidade distinta de diagramas abstratos dos serviços; compartilhado pelo Hero e seis ofertas em PT/EN. Não é uma segunda implementação de cards ou layout. Sem novas bibliotecas, imagens externas, loops ou WebGL.

Tokens: dois tamanhos tipográficos específicos de Serviços adicionados à fonte compartilhada `styles/design-tokens.css`: `--fluxo-services-title-size` e `--fluxo-services-card-title-size`. Consumidores restritos à composição PT/EN de Serviços. Paleta, fontes, superfícies, duração, easing e z-index existentes reutilizados. Coordenadas e opacidades dos diagramas estão isoladas como direção artística estática.

## Verificações pertinentes

- Typecheck: PASS (`tsc --noEmit`). Lint completo: PASS (`npm run lint`), sem erros/avisos ESLint; apenas informativo preexistente sobre dados do baseline-browser-mapping. Nenhuma dependência atualizada.
- 27 testes: PASS (5 consentimento/transporte, 14 conteúdo, 8 editorial). Execução direta com `node --import ./content/__tests__/register.mjs <suite>`; neste ambiente `node --test` com o loader reportava apenas os arquivos, então a execução direta foi usada para verificar os subtestes reais.
- 37 cenários Chrome: PASS. 24 combinações de seis URLs × 320/390/768/1440 px; nenhum overflow. Aviso dentro da viewport, botões ≥48 px, sem foco automático. Persistência de aceitação/recusa e expiração sem renovação; navegação PT/EN; revogação e preservação de cookie não relacionado; migração/versão/cookie malformado; fechar política sem consentir; conflito com menu mobile; vencimento com página aberta; seis cenários Genesis; conteúdo sem JavaScript.
- Nas oito combinações de Serviços, todos os textos aprovados, seis IDs/slugs/CTAs e 14 FAQs conferidos no DOM. Metadados iguais ao snapshot anterior e JSON-LD igual exceto pela correção autorizada da FAQ. Não foi uma nova auditoria SEO.
- `Secure` e atributos exatos verificados no teste unitário HTTPS/HTTP; validade de 180 dias, `SameSite`, caminho, ausência de renovação e compartilhamento entre URLs verificados também no Chrome HTTP local.
- Zero erros de página e zero requisições de analytics nos cenários finais. Transporte/revogação conferidos com mocks, sem habilitar GA4. Teste browser anterior de privacidade atualizado para ler o cookie e os novos rótulos; a auditoria extensa antiga não foi reexecutada.
- `git diff --check`: PASS. Produção/build, budgets/CWV, Safari/Firefox e dispositivos físicos não foram reavaliados nesta tarefa. Aceite artístico permanece com o fundador; os resultados acima são validação técnica local.

O primeiro percurso de navegador encontrou dois problemas do próprio teste: leitura de LocalStorage em documento sem origem e tentativa de decodificar propositalmente um cookie inválido. Corrigidos no teste; os 24 cenários já aprovados foram preservados e os cenários restantes reexecutados. `browser.json` é o resultado consolidado final, sem erros.

## Arquivos desta tarefa

1. `app/[locale]/servicos/page.tsx`
2. `components/privacy/PrivacyControls.tsx`
3. `components/privacy/PrivacyPanel.tsx`
4. `components/services/ServiceIllustration.tsx` (novo)
5. `content/faq.ts`
6. `content/privacy.ts`
7. `lib/privacy/consent.ts`
8. `styles/design-tokens.css`
9. `styles/privacy.css`
10. `styles/services-page.css`
11. `tests/release/privacy.test.ts`
12. `tests/release/browser.mjs`
13. `tests/ui/refinement.mjs` (novo)
14. `docs/handoffs/ui-refinement.md` (este relatório)
15. `docs/AGENT-HANDOFF.md` (registro acrescentado)
16. Evidências novas em `docs/evidence/ui-refinement/` (capturas, snapshot anterior e logs/resultados).

## Capturas e retomada

| Viewport | Serviços antes | Serviços depois | Notificação |
|---|---|---|---|
| Desktop 1440 | [Antes](../evidence/ui-refinement/before-services-1440.jpg) | [Depois](../evidence/ui-refinement/after-pt-services-1440.jpg) | [Aviso](../evidence/ui-refinement/notification-pt-BR-1440.jpg) |
| Mobile 390 | [Antes](../evidence/ui-refinement/before-services-390.jpg) | [Depois](../evidence/ui-refinement/after-pt-services-390.jpg) | [Aviso](../evidence/ui-refinement/notification-pt-BR-390.jpg) |

Capturas completas PT/EN também em 320 e 768 px; recortes do Hero, engenharia e presença digital; provas de Genesis na mesma pasta. [Resultado consolidado](../evidence/ui-refinement/browser.json).

Revisão local: `npm run dev`, abrir `/servicos` e `/en/services`. Para rever o aviso, remover somente `fluxo_privacy` nos DevTools (preferências do footer continuam disponíveis). Já havia servidor em `localhost:3000`; ele foi reutilizado e não foi encerrado por pertencer ao ambiente anterior. Nenhum novo servidor permaneceu ativo por esta tarefa. Não alterar dados empresariais pendentes nem ativar coleta automaticamente.
