# FLUXO 2.0 — Lote 04: homologação e preparação de release

Execução iniciada em 04/12/2026, fechamento em 05/12/2026 · responsável único: Codex · branch `feat/fluxo-2.0-homepage` · HEAD `76705d5435dbc4ef1996adefff26c4bde6cc0552`.

**Produção: BLOCKED.** O lote implementa preferências de privacidade, endurecimento de segurança e ajustes internos de carregamento, com testes e medições reais. Permanecem vulnerabilidades de dependências, licenças/direitos sem evidência, aprovação jurídica/operacional e falhas de orçamento. Não houve deploy, instalação, atualização de dependências, nova branch/worktree, staging, commit, push, merge, e-mail real ou coleta Google. Nenhum serviço externo foi alterado.

## 1. Estado inicial, escopo e preservação

A inspeção inicial confirmou o diretório oficial, a branch autorizada, índice vazio e 239 caminhos alterados no conjunto dos lotes anteriores. Snapshot SHA-256 de 638 arquivos em [initial-snapshot.json](../evidence/seo-release-readiness/initial-snapshot.json); conteúdo exportado em [content-before.json](../evidence/seo-release-readiness/content-before.json). A worktree experimental foi apenas referência. As exclusões e migrações já presentes no Git não foram revertidas.

Mantidos: seis URLs, composição comercial, seis cards/grupos, FAQs 4/14 por idioma, narrativas, valores/percentuais dos cases, ativos originais, Inter, Mineral Flow/Glass, formulário somente nas homes, redirects e a cronologia de SystemaGenesis. A confirmação do fundador sobre métricas continua válida; pendência documental não reduz, reinterpreta nem invalida esses indicadores.

Estado final: **411 caminhos alterados** no conjunto acumulado (94 código/configuração, 14 documentação, 31 testes, 272 evidências); branch/HEAD acima preservados e índice vazio. Relativamente ao snapshot deste lote: **29 arquivos modificados, 161 novos, zero removidos** — 19 código + 8 documentos + 2 testes modificados; novos: 7 código, 1 handoff, 12 verificadores/testes e 141 evidências. São duas bases de contagem distintas: Git acumulado e comparação de arquivos do lote.

Inventário final e comparação de preservação: ver §12 e artefatos vinculados. Documentos históricos dos lotes 01–03 e suas evidências permanecem como registros daqueles momentos; os avisos atuais nos documentos de implementação apontam para este handoff.

## 2. Inventário efetivo de tratamento de dados

| Tratamento | Dados / origem | Destino / necessidade | Retenção verificável | Evidência e decisão pendente |
|---|---|---|---|---|
| Formulário nas homes | Nome, e-mail, descrição obrigatórios; empresa, telefone, solução opcionais; honeypot técnico. Digitados pelo visitante. | POST JSON para `/api/contact`; analisar e responder solicitação comercial. Sem armazenamento local dos campos. | Estado DOM/React durante a interação; servidor processa requisição. Não há banco de leads no projeto. | `ContactForm.tsx`, `submit-contact.ts`, `lib/contact/validation.ts`; bases legais e rotina de atendimento a validar. |
| Resend / caixa de atendimento | Campos saneados, reply-to e mensagem; nome/empresa também no assunto. Origem: API. | Resend server-side → caixa configurada; necessário ao envio atual. Só há sucesso após ID aceito pelo provedor. | Prazo da conta Resend, caixas postais e operação não inspecionado. Não presumir eliminação após envio. | `email-service.ts`; confirmar contratos, acessos, retenção, eliminação e salvaguardas de transferência. |
| Rate limiting | Identificador de rede a partir de `x-forwarded-for`/`x-real-ip`, ou chave anônima; contador/reset. | Map em memória por instância; limitar abuso. Máximo 1.000 chaves, padrão 5 requisições/janela de 10 minutos. | Expiração lógica na próxima consulta/poda; não há apagamento garantido no minuto 10. Reinício encerra a memória da instância. | `lib/contact/security.ts`; confirmar confiança nos headers da plataforma. Não é limitador distribuído nem WAF. |
| Logs da aplicação | Evento, status, código técnico saneado do provedor, status upstream. | Console/infraestrutura; diagnóstico operacional. Não inclui campos do formulário. | Depende da hospedagem/log drains/configuração; não verificado na conta. | `defaultContactLogger`, handler e novo teste de nome upstream malicioso. Política operacional pendente. |
| Hospedagem/CDN | IP e metadados HTTP potencialmente tratados pela Vercel; URLs e requests conforme configuração. | Entrega/segurança/observabilidade. Dados de formulário no corpo HTTPS passam pela infraestrutura. | Plano, região, logs/drains e prazos da conta não consultados. | Código não controla toda a retenção do provedor. Confirmar operadores, acesso, localização e contratos. |
| Preferência de privacidade | Apenas `{v:1, analytics:boolean}` após escolha explícita; sem ID, e-mail ou timestamp. | LocalStorage `fluxo:privacy:v1`, por origem/navegador, compartilhado entre PT/EN; necessário para respeitar a escolha. | Persiste até mudança, limpeza do navegador ou invalidação de versão. Sem prazo jurídico inventado. Se storage falha, fallback em memória. | `lib/privacy/consent.ts`; validar versão/prazo operacional. Invalidar escolhas de homologação antes de eventual ativação real. |
| GA4 | Atualmente **nenhum dado enviado**. Futura allowlist: página/idioma/IDs de serviço e case/posição/idioma de destino. | Google apenas após gates, ambiente de produção e escolha; medição opcional. Sem Measurement ID/flags habilitadas. | Nenhum cookie/evento real criado no lote. Retenção futura da propriedade não configurada. | `Analytics.tsx`, `events.ts`, `transport.ts`; ID, operação, notice e propriedade pendentes. |
| WhatsApp / Instagram / e-mail | A navegação só ocorre ao acionar link; conteúdo posterior é compartilhado pelo próprio visitante nesses canais. | Provedores externos/aplicativo de e-mail; canais alternativos. Sem embeds/widgets de rastreamento. | Depende dos provedores e operação; fora do controle do repositório. | Links de Footer/contato; confirmar políticas aplicáveis. `no-referrer` reduz envio de URL de origem. |
| Fontes/imagens/geografia/ícones | Recursos locais; Next Image processa imagens do projeto. | Mesmo servidor de origem; apresentação. Sem Google Fonts ou Unsplash requisitado nas matrizes observadas. | Cache do navegador/CDN conforme headers/plataforma; arquivos continuam no projeto. | Inter via `next/font/local`; rede interceptada; allowlist remota ociosa de Unsplash removida. |
| Outros cookies / SessionStorage | Nenhum criado pelo código observado nas seis rotas; locale é derivado da URL e cookie de idioma está desativado. | Não há armazenamento de leads nem fila de eventos antes de consentimento. | Não aplicável no cenário observado; a infraestrutura futura deve ser reinspecionada. | Browser e revisão de código; não é garantia sobre futuras configurações externas. |

Fundamentação: a [LGPD, especialmente arts. 6, 9, 18 e 33](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) exige avaliar transparência, finalidade, direitos e transferências de acordo com a operação real. A orientação de escolha e revogação considera o [guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais) e suas [recomendações sobre recusa e revogação](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-emite-recomendacoes-para-adequacao-da-pratica-de-coleta-de-cookies-do-portal-gov.br). São referências para revisão, sem atribuir base legal aprovada a cada tratamento.

O [Resend informa processamento principal nos EUA](https://resend.com/security/gdpr); região de envio não prova localização integral do tratamento. Conferir o [DPA](https://resend.com/legal/dpa) e a contratação efetiva. A [documentação de logs da Vercel](https://vercel.com/docs/logs) descreve recursos da plataforma, sem comprovar os ajustes desta conta. Aprovação técnica não representa parecer jurídico nem certificação LGPD.

## 3. Proposta de aviso PT/EN e controles implementados

Proposta integral e espelhada nos dois idiomas: [content/privacy.ts](../../content/privacy.ts), oito seções por idioma: controlador; solicitações comerciais; infraestrutura; terceiros; retenção; analytics; direitos/canal; revisões. Inclui campos explicitamente PENDENTE/PENDING. O CNPJ já existente no footer não foi inventado, alterado ou automaticamente assumido como identificação jurídica completa do controlador.

Solução: diálogo nativo acessível, aberto por controle compartilhado no footer de todas as páginas e no formulário. Não cria rota comercial/legal. Preferências têm botões equivalentes de aceitar/recusar, status anunciado, Escape, foco contido pelo navegador e retorno ao gatilho; podem ser reabertas. Recusa não bloqueia navegação nem conversão. Não se exibe banner inicial intrusivo com coleta inativa. O painel é carregado sob demanda; campos do formulário não são copiados para storage.

**Draft local, bloqueado para publicação:** o texto proposto só é passado ao painel em desenvolvimento/preview, com identificação de revisão. O build local de produção exclui esses campos do HTML/RSC público; o painel público contém apenas as preferências. A revisão do aviso é preparada em `<details>` dentro do diálogo local. Publicar o aviso aprovado será requisito de release, ainda sem nova rota. A abertura do painel depende de JavaScript; não foi declarada disponibilidade integral do aviso sem JS. Leitor de tela real permanece NOT RUN.

O teste de desenvolvimento encontrou fechamento indevido do diálogo durante o ciclo extra de cleanup do StrictMode. Corrigido o evento `close`: um evento enfileirado não fecha um diálogo já reaberto. Preview PT/EN voltou a passar; fluxo de produção também foi repetido.

Revogação: define `ga-disable-ID`, bloqueia o sink, esvazia a fila da aplicação, remove script pendente e apaga cookies acessíveis `_ga`, `_ga_*`, `_gid`, `_gat*`, `_gac_*` em combinações de domínio/subdomínio e caminhos conhecidos. Não toca em cookies estranhos, dados do formulário ou storage não relacionado. Não promete apagar dados já enviados ao fornecedor, cookies HttpOnly/terceiros ou cookies invisíveis em caminhos arbitrários. Reaceite funciona antes/depois do carregamento do script; listener de storage sincroniza a preferência entre abas.

Pendências impeditivas: controlador/identificação confirmados; canal de direitos; bases legais por finalidade; rotina e critérios de retenção/exclusão; contratos/transferências; versão vigente e responsável por atender solicitações. Validar a redação e o funcionamento antes de aprovar a flag de privacidade. Preferência técnica não substitui esse aceite.

## 4. Licenças e proveniência

Inventários: [492 dependências](../evidence/seo-release-readiness/npm-licenses.json), [192 textos distintos encontrados](../evidence/seo-release-readiness/npm-notices.txt), [48 arquivos de ativos/documentação](../evidence/seo-release-readiness/assets.json), [componentes e recursos incorporados](../evidence/seo-release-readiness/external-components.json). Cada registro identifica caminho, versão quando existente, origem, termos/obrigações conhecidos e pendência; fontes completas e correções em [THIRD-PARTY-NOTICES.md](../THIRD-PARTY-NOTICES.md).

- MIT/ISC/Apache das dependências diretas: termos identificados, notices preservados. LGPL dos binários de imagem, MPL e CC-BY transitivos exigem revisão da distribuição real; licença declarada no lockfile não encerra obrigações de fonte/NOTICE/atribuição.
- Tool Wheel, Warp, GradFlow e ScrollX UI: evidência permissiva oficial/distribuidor registrada. Warp teve licença MIT reconfirmada nesta rodada; isso não libera conteúdo de depoimentos. Macbook mantém evidência histórica; ParticleTitle exige arquivo original da evidência histórica, pois a URL específica não foi recuperada agora.
- **Spotlight e SkewCards: BLOCKED.** Páginas públicas não comprovaram licença comercial do artefato específico. Ambos são consumidos por conteúdo aprovado localmente; foi corrigida a documentação antiga que os descrevia como apenas preview editorial. Não houve substituição visual.
- Inter OFL e geografia world-atlas/Natural Earth têm notices locais. Logos/capturas de empresas e retratos precisam de evidência própria de autorização. Os fragmentos fotográficos CTA não têm origem/licença independente comprovada no repositório. Nenhuma origem AI foi presumida.
- O favicon é a reexportação oficial documentada do ativo 07 para a aba, preservada. Arquivos antigos não usados em `public/` continuam publicamente endereçáveis se o diretório for distribuído. Não foram removidos; decidir embalagem/arquivamento após revisão de direitos e identidade. Ícones de marcas também exigem observância de suas diretrizes.

**Conformidade de licenças global: BLOCKED.** Evidência documental de direitos não altera a confiabilidade confirmada das métricas.

## 5. Performance: método, baseline e alterações

Builds de produção Next 16.1.5/Turbopack; Chrome/Playwright existentes; Node 25; PerformanceObserver, Navigation Timing e CDP. Nenhuma ferramenta instalada. Configuração e máquina exatas em [baseline-performance.json](../evidence/seo-release-readiness/baseline-performance.json) e [after-performance.json](../evidence/seo-release-readiness/after-performance.json): três execuções por URL/dispositivo, contexto novo/cache desativado, janela fixa de 18 s. Mobile 390×844/DPR2/CPU4×/150 ms/1,6 Mbps down/750 kbps up; desktop 1440×900/DPR1/CPU1×/40 ms/10 Mbps down/5 Mbps up. Sem outro navegador de QA durante cada rodada. Comparar medianas, admitindo variabilidade da máquina compartilhada.

Após as 72 cargas, o fix do diálogo sob demanda e o saneamento adicional dos logs foram recompilados. O [peso inicial final](../evidence/seo-release-readiness/final-client-budget.json) foi reconferido: JS gzip **2 bytes menor** em cada rota, CSS idêntico e mesmas classificações de budget. Os hashes de entrada podem mudar por referência ao módulo sob demanda. As medianas temporais e bytes de transferência abaixo pertencem ao build medido, não a medições novas presumidas após o fix. O painel não é aberto no cenário de navegação medido. [Diagnósticos](../evidence/seo-release-readiness/diagnostics.json) registram retomada, StrictMode e definição de carga inicial.

As respostas incluem bytes de rede CDP (headers/recursos da janela); JS/CSS também têm estimativa gzip sobre corpo decodificado. Esses dois conceitos não são intercambiáveis. A lista de scripts/styles do documento separa recursos iniciais de prefetch observado. HTML/RSC, requests, fontes, imagens, heap, tempo de scripts/tarefas e long tasks constam nos dados brutos. Hidratação não tem marcador público exclusivo: perfil de CPU e ScriptDuration incluem parse/execução/render e não são chamados de “tempo de hidratação”.

**NOT RUN:** Lighthouse indisponível; TBT e Speed Index não medidos. `observedBlockingMs` soma `duration−50` em long tasks na janela fixa e **não é TBT Lighthouse nem INP**. CrUX, CWV de campo p75 e INP de campo não existem para esta implementação local. GPU/VRAM física e dispositivo móvel real indisponíveis. CPU em Chrome headless é aproximação de laboratório.

Procedimento para os checks NOT RUN: com ferramenta expressamente autorizada/disponível, executar Lighthouse em navegação de produção nas seis URLs, perfis mobile/desktop documentados, cache limpo e três repetições; guardar relatórios JSON/HTML, medianas e configurações, incluindo TBT e Speed Index. Repetir com/sem reduce para diagnóstico, sem mudar o aceite artístico. Para INP/CWV p75, usar dados reais da nova versão após implantação autorizada, janela/amostra e origem claramente identificadas; TBT não substitui esses dados. Não usar o CrUX do site antigo como aceite da versão local.

Orçamentos normativos preservados: JS inicial gzip 200 KiB; CSS gzip 30 KiB; fontes 80 KiB; imagens mobile da dobra 200 KiB; transferência mobile 600/desktop 800 KiB; motion sem long task >50 ms e sem loop decorativo permanente/WebGL obrigatório. Metas de campo LCP 2,5 s/INP200 ms/CLS0,1 não são aprovadas por um teste local. A matriz antes/depois usa referências internas para laboratório e não atesta essas metas de campo.

Ajustes executados:

1. `prefetch={false}` em links compartilhados Header/Footer/menu/idioma/Button evita buscar páginas não visitadas. Navegação e pré-seleção aprovadas preservadas.
2. Readiness de Genesis espera imagens da primeira viewport, mantendo as demais lazy; elimina promoção global lazy→eager. Tempos e motor artístico mantidos. Cancelamento remove listeners, timer e frame pendentes.
3. Footer consulta a preferência compartilhada de movimento antes de importar/montar WebGL; SVG estático continua em reduce/sem WebGL. WebGL mantém lifecycle viewport/aba/context loss.
4. Tailwind usa fontes explícitas e deixa de varrer documentação/evidências/marketing. O ganho isolado foi pequeno; não é apresentado como solução do excesso global de CSS.
5. Depoimentos sem conteúdo aprovado passam por import condicional de servidor. Isso mantém os gates editoriais; o bundler ainda referencia estilos/módulos em manifests, portanto **não se afirma eliminação comprovada de todo esse custo**.
6. Painel de privacidade sob demanda; a funcionalidade tem custo inicial mensurado. Não se adicionou biblioteca de animação nem nova fundação visual.

CSS global legado e folhas de seções continuam compondo uma carga elevada. Orçamento não atingido continua FAIL, sem elevar limites nem descartar regras/ativos existentes para simular aprovação. Próximo ajuste deve medir a retirada de CSS e imports realmente inativos por rota, com revisão visual completa; não basta minificar ou mudar o número do budget.

Medições completas: 36 antes + 36 depois, com três execuções em cada célula. O processo final foi retomado após 33 resultados completos, preservando-os; mesmas condições/build para as três cargas restantes.

| Página | Dispositivo | Métrica | Antes (mediana) | Depois (mediana) | Variação | Budget/referência | Estado |
|---|---|---|---|---|---|---|---|
| / | mobile | LCP nativo | 1356 ms | 1352 ms | -4 ms (-0.3%) | 2500 ms | PASS |
| / | mobile | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| / | mobile | FCP | 1356 ms | 1352 ms | -4 ms (-0.3%) | — | PASS |
| / | mobile | TTFB | 34 ms | 39 ms | 5 ms (14.4%) | — | PASS |
| / | mobile | JS inicial gzip | 208.1 KiB | 209.6 KiB | 1.5 KiB (0.7%) | 200.0 KiB | FAIL |
| / | mobile | CSS inicial gzip | 40.5 KiB | 40.9 KiB | 0.4 KiB (1.0%) | 30.0 KiB | FAIL |
| / | mobile | JS janela 18s gzip | 208.1 KiB | 209.6 KiB | 1.5 KiB (0.7%) | — | PASS |
| / | mobile | CSS janela 18s gzip | 40.5 KiB | 40.9 KiB | 0.4 KiB (1.0%) | — | PASS |
| / | mobile | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| / | mobile | Imagens dobra | 15.5 KiB | 15.8 KiB | 0.3 KiB (1.9%) | 200.0 KiB | PASS |
| / | mobile | Transferência 18s | 590.8 KiB | 456.3 KiB | -134.5 KiB (-22.8%) | 600.0 KiB | PASS |
| / | mobile | Requisições | 46  | 29  | -17.000  (-37.0%) | — | PASS |
| / | mobile | Maior long task | 265 ms | 210 ms | -55 ms (-20.8%) | — | PASS |
| / | mobile | Excesso >50ms (não TBT) | 1472 ms | 957 ms | -515 ms (-35.0%) | — | PASS |
| / | mobile | Execução JS | 2245 ms | 2195 ms | -50 ms (-2.2%) | — | PASS |
| / | mobile | TaskDuration | 8892 ms | 8420 ms | -472 ms (-5.3%) | — | PASS |
| / | mobile | Heap JS | 12.9 MiB | 15.3 MiB | 2.4 MiB (18.5%) | — | PASS |
| /servicos | mobile | LCP nativo | 1000 ms | 928 ms | -72 ms (-7.2%) | 2500 ms | PASS |
| /servicos | mobile | CLS | 0.043  | 0.043  | 0.000  (0.0%) | 0.100  | PASS |
| /servicos | mobile | FCP | 1000 ms | 928 ms | -72 ms (-7.2%) | — | PASS |
| /servicos | mobile | TTFB | 43 ms | 20 ms | -23 ms (-53.8%) | — | PASS |
| /servicos | mobile | JS inicial gzip | 152.4 KiB | 153.7 KiB | 1.3 KiB (0.9%) | 200.0 KiB | PASS |
| /servicos | mobile | CSS inicial gzip | 22.1 KiB | 21.9 KiB | -0.2 KiB (-1.0%) | 30.0 KiB | PASS |
| /servicos | mobile | JS janela 18s gzip | 208.1 KiB | 153.7 KiB | -54.4 KiB (-26.1%) | — | PASS |
| /servicos | mobile | CSS janela 18s gzip | 41.0 KiB | 21.9 KiB | -19.1 KiB (-46.5%) | — | PASS |
| /servicos | mobile | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /servicos | mobile | Imagens dobra | 15.5 KiB | 15.8 KiB | 0.3 KiB (1.9%) | 200.0 KiB | PASS |
| /servicos | mobile | Transferência 18s | 465.9 KiB | 350.8 KiB | -115.0 KiB (-24.7%) | 600.0 KiB | PASS |
| /servicos | mobile | Requisições | 37  | 21  | -16.000  (-43.2%) | — | PASS |
| /servicos | mobile | Maior long task | 258 ms | 202 ms | -56 ms (-21.7%) | — | PASS |
| /servicos | mobile | Excesso >50ms (não TBT) | 237 ms | 208 ms | -29 ms (-12.2%) | — | PASS |
| /servicos | mobile | Execução JS | 554 ms | 288 ms | -265 ms (-47.9%) | — | PASS |
| /servicos | mobile | TaskDuration | 1862 ms | 1318 ms | -543 ms (-29.2%) | — | PASS |
| /servicos | mobile | Heap JS | 4.8 MiB | 4.1 MiB | -0.6 MiB (-13.6%) | — | PASS |
| /cases | mobile | LCP nativo | 1680 ms | 1152 ms | -528 ms (-31.4%) | 2500 ms | PASS |
| /cases | mobile | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| /cases | mobile | FCP | 1680 ms | 1152 ms | -528 ms (-31.4%) | — | PASS |
| /cases | mobile | TTFB | 42 ms | 29 ms | -13 ms (-31.3%) | — | PASS |
| /cases | mobile | JS inicial gzip | 207.9 KiB | 209.3 KiB | 1.4 KiB (0.7%) | 200.0 KiB | FAIL |
| /cases | mobile | CSS inicial gzip | 29.8 KiB | 30.2 KiB | 0.4 KiB (1.4%) | 30.0 KiB | FAIL |
| /cases | mobile | JS janela 18s gzip | 264.7 KiB | 209.3 KiB | -55.4 KiB (-20.9%) | — | PASS |
| /cases | mobile | CSS janela 18s gzip | 43.4 KiB | 30.2 KiB | -13.2 KiB (-30.5%) | — | PASS |
| /cases | mobile | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /cases | mobile | Imagens dobra | 28.4 KiB | 29.1 KiB | 0.7 KiB (2.5%) | 200.0 KiB | PASS |
| /cases | mobile | Transferência 18s | 622.8 KiB | 528.6 KiB | -94.2 KiB (-15.1%) | 600.0 KiB | PASS |
| /cases | mobile | Requisições | 41  | 29  | -12.000  (-29.3%) | — | PASS |
| /cases | mobile | Maior long task | 498 ms | 209 ms | -289 ms (-58.0%) | — | PASS |
| /cases | mobile | Excesso >50ms (não TBT) | 1039 ms | 270 ms | -769 ms (-74.0%) | — | PASS |
| /cases | mobile | Execução JS | 1342 ms | 594 ms | -748 ms (-55.7%) | — | PASS |
| /cases | mobile | TaskDuration | 4218 ms | 2230 ms | -1989 ms (-47.1%) | — | PASS |
| /cases | mobile | Heap JS | 4.9 MiB | 4.6 MiB | -0.3 MiB (-6.6%) | — | PASS |
| /en | mobile | LCP nativo | 1624 ms | 1332 ms | -292 ms (-18.0%) | 2500 ms | PASS |
| /en | mobile | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| /en | mobile | FCP | 1624 ms | 1332 ms | -292 ms (-18.0%) | — | PASS |
| /en | mobile | TTFB | 80 ms | 23 ms | -58 ms (-72.0%) | — | PASS |
| /en | mobile | JS inicial gzip | 208.1 KiB | 209.6 KiB | 1.5 KiB (0.7%) | 200.0 KiB | FAIL |
| /en | mobile | CSS inicial gzip | 40.5 KiB | 40.9 KiB | 0.4 KiB (1.0%) | 30.0 KiB | FAIL |
| /en | mobile | JS janela 18s gzip | 208.1 KiB | 209.6 KiB | 1.5 KiB (0.7%) | — | PASS |
| /en | mobile | CSS janela 18s gzip | 40.5 KiB | 40.9 KiB | 0.4 KiB (1.0%) | — | PASS |
| /en | mobile | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /en | mobile | Imagens dobra | 15.5 KiB | 15.8 KiB | 0.3 KiB (1.9%) | 200.0 KiB | PASS |
| /en | mobile | Transferência 18s | 590.3 KiB | 456.1 KiB | -134.2 KiB (-22.7%) | 600.0 KiB | PASS |
| /en | mobile | Requisições | 46  | 29  | -17.000  (-37.0%) | — | PASS |
| /en | mobile | Maior long task | 535 ms | 236 ms | -299 ms (-55.9%) | — | PASS |
| /en | mobile | Excesso >50ms (não TBT) | 4064 ms | 1014 ms | -3050 ms (-75.0%) | — | PASS |
| /en | mobile | Execução JS | 3439 ms | 2213 ms | -1226 ms (-35.6%) | — | PASS |
| /en | mobile | TaskDuration | 13465 ms | 8760 ms | -4705 ms (-34.9%) | — | PASS |
| /en | mobile | Heap JS | 13.9 MiB | 12.1 MiB | -1.8 MiB (-13.0%) | — | PASS |
| /en/services | mobile | LCP nativo | 1152 ms | 836 ms | -316 ms (-27.4%) | 2500 ms | PASS |
| /en/services | mobile | CLS | 0.000  | 0.012  | 0.012  | 0.100  | PASS |
| /en/services | mobile | FCP | 1152 ms | 836 ms | -316 ms (-27.4%) | — | PASS |
| /en/services | mobile | TTFB | 38 ms | 24 ms | -15 ms (-38.6%) | — | PASS |
| /en/services | mobile | JS inicial gzip | 152.4 KiB | 153.7 KiB | 1.3 KiB (0.9%) | 200.0 KiB | PASS |
| /en/services | mobile | CSS inicial gzip | 22.1 KiB | 21.9 KiB | -0.2 KiB (-1.0%) | 30.0 KiB | PASS |
| /en/services | mobile | JS janela 18s gzip | 208.1 KiB | 153.7 KiB | -54.4 KiB (-26.1%) | — | PASS |
| /en/services | mobile | CSS janela 18s gzip | 41.0 KiB | 21.9 KiB | -19.1 KiB (-46.5%) | — | PASS |
| /en/services | mobile | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /en/services | mobile | Imagens dobra | 15.5 KiB | 15.8 KiB | 0.3 KiB (1.9%) | 200.0 KiB | PASS |
| /en/services | mobile | Transferência 18s | 464.2 KiB | 350.0 KiB | -114.2 KiB (-24.6%) | 600.0 KiB | PASS |
| /en/services | mobile | Requisições | 37  | 21  | -16.000  (-43.2%) | — | PASS |
| /en/services | mobile | Maior long task | 364 ms | 211 ms | -153 ms (-42.0%) | — | PASS |
| /en/services | mobile | Excesso >50ms (não TBT) | 456 ms | 186 ms | -270 ms (-59.2%) | — | PASS |
| /en/services | mobile | Execução JS | 604 ms | 295 ms | -309 ms (-51.1%) | — | PASS |
| /en/services | mobile | TaskDuration | 2534 ms | 1230 ms | -1304 ms (-51.4%) | — | PASS |
| /en/services | mobile | Heap JS | 4.8 MiB | 4.1 MiB | -0.7 MiB (-13.9%) | — | PASS |
| /en/cases | mobile | LCP nativo | 1600 ms | 1060 ms | -540 ms (-33.8%) | 2500 ms | PASS |
| /en/cases | mobile | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| /en/cases | mobile | FCP | 1600 ms | 1060 ms | -540 ms (-33.8%) | — | PASS |
| /en/cases | mobile | TTFB | 34 ms | 23 ms | -11 ms (-31.4%) | — | PASS |
| /en/cases | mobile | JS inicial gzip | 207.9 KiB | 209.3 KiB | 1.4 KiB (0.7%) | 200.0 KiB | FAIL |
| /en/cases | mobile | CSS inicial gzip | 29.8 KiB | 30.2 KiB | 0.4 KiB (1.4%) | 30.0 KiB | FAIL |
| /en/cases | mobile | JS janela 18s gzip | 264.7 KiB | 209.3 KiB | -55.4 KiB (-20.9%) | — | PASS |
| /en/cases | mobile | CSS janela 18s gzip | 43.4 KiB | 30.2 KiB | -13.2 KiB (-30.5%) | — | PASS |
| /en/cases | mobile | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /en/cases | mobile | Imagens dobra | 28.4 KiB | 29.1 KiB | 0.7 KiB (2.5%) | 200.0 KiB | PASS |
| /en/cases | mobile | Transferência 18s | 622.1 KiB | 528.1 KiB | -93.9 KiB (-15.1%) | 600.0 KiB | PASS |
| /en/cases | mobile | Requisições | 41  | 29  | -12.000  (-29.3%) | — | PASS |
| /en/cases | mobile | Maior long task | 524 ms | 222 ms | -302 ms (-57.6%) | — | PASS |
| /en/cases | mobile | Excesso >50ms (não TBT) | 1046 ms | 303 ms | -743 ms (-71.0%) | — | PASS |
| /en/cases | mobile | Execução JS | 1436 ms | 581 ms | -855 ms (-59.6%) | — | PASS |
| /en/cases | mobile | TaskDuration | 4582 ms | 2150 ms | -2432 ms (-53.1%) | — | PASS |
| /en/cases | mobile | Heap JS | 4.9 MiB | 4.6 MiB | -0.3 MiB (-6.7%) | — | PASS |
| / | desktop | LCP nativo | 676 ms | 420 ms | -256 ms (-37.9%) | 2500 ms | PASS |
| / | desktop | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| / | desktop | FCP | 676 ms | 420 ms | -256 ms (-37.9%) | — | PASS |
| / | desktop | TTFB | 51 ms | 27 ms | -24 ms (-47.2%) | — | PASS |
| / | desktop | JS inicial gzip | 208.1 KiB | 209.6 KiB | 1.5 KiB (0.7%) | 200.0 KiB | FAIL |
| / | desktop | CSS inicial gzip | 40.5 KiB | 40.9 KiB | 0.4 KiB (1.0%) | 30.0 KiB | FAIL |
| / | desktop | JS janela 18s gzip | 264.7 KiB | 209.6 KiB | -55.2 KiB (-20.8%) | — | PASS |
| / | desktop | CSS janela 18s gzip | 43.9 KiB | 40.9 KiB | -3.0 KiB (-6.8%) | — | PASS |
| / | desktop | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| / | desktop | Imagens dobra | 9.3 KiB | 9.6 KiB | 0.3 KiB (3.1%) | — | PASS |
| / | desktop | Transferência 18s | 655.6 KiB | 445.2 KiB | -210.4 KiB (-32.1%) | 800.0 KiB | PASS |
| / | desktop | Requisições | 59  | 28  | -31.000  (-52.5%) | — | PASS |
| / | desktop | Maior long task | 187 ms | 74 ms | -113 ms (-60.4%) | — | PASS |
| / | desktop | Excesso >50ms (não TBT) | 520 ms | 40 ms | -480 ms (-92.3%) | — | PASS |
| / | desktop | Execução JS | 2196 ms | 1537 ms | -659 ms (-30.0%) | — | PASS |
| / | desktop | TaskDuration | 7039 ms | 4737 ms | -2303 ms (-32.7%) | — | PASS |
| / | desktop | Heap JS | 6.1 MiB | 9.0 MiB | 2.9 MiB (48.3%) | — | PASS |
| /servicos | desktop | LCP nativo | 584 ms | 332 ms | -252 ms (-43.2%) | 2500 ms | PASS |
| /servicos | desktop | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| /servicos | desktop | FCP | 584 ms | 332 ms | -252 ms (-43.2%) | — | PASS |
| /servicos | desktop | TTFB | 54 ms | 19 ms | -35 ms (-64.3%) | — | PASS |
| /servicos | desktop | JS inicial gzip | 152.4 KiB | 153.7 KiB | 1.3 KiB (0.9%) | 200.0 KiB | PASS |
| /servicos | desktop | CSS inicial gzip | 22.1 KiB | 21.9 KiB | -0.2 KiB (-1.0%) | 30.0 KiB | PASS |
| /servicos | desktop | JS janela 18s gzip | 264.7 KiB | 153.7 KiB | -111.1 KiB (-41.9%) | — | PASS |
| /servicos | desktop | CSS janela 18s gzip | 43.9 KiB | 21.9 KiB | -22.0 KiB (-50.1%) | — | PASS |
| /servicos | desktop | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /servicos | desktop | Imagens dobra | 9.3 KiB | 9.6 KiB | 0.3 KiB (3.1%) | — | PASS |
| /servicos | desktop | Transferência 18s | 534.8 KiB | 344.6 KiB | -190.1 KiB (-35.6%) | 800.0 KiB | PASS |
| /servicos | desktop | Requisições | 45  | 21  | -24.000  (-53.3%) | — | PASS |
| /servicos | desktop | Maior long task | 128 ms | 71 ms | -57 ms (-44.5%) | — | PASS |
| /servicos | desktop | Excesso >50ms (não TBT) | 111 ms | 28 ms | -83 ms (-74.8%) | — | PASS |
| /servicos | desktop | Execução JS | 268 ms | 80 ms | -188 ms (-70.0%) | — | PASS |
| /servicos | desktop | TaskDuration | 1027 ms | 363 ms | -663 ms (-64.6%) | — | PASS |
| /servicos | desktop | Heap JS | 5.0 MiB | 4.1 MiB | -0.9 MiB (-18.5%) | — | PASS |
| /cases | desktop | LCP nativo | 832 ms | 496 ms | -336 ms (-40.4%) | 2500 ms | PASS |
| /cases | desktop | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| /cases | desktop | FCP | 832 ms | 496 ms | -336 ms (-40.4%) | — | PASS |
| /cases | desktop | TTFB | 54 ms | 18 ms | -35 ms (-65.8%) | — | PASS |
| /cases | desktop | JS inicial gzip | 207.9 KiB | 209.3 KiB | 1.4 KiB (0.7%) | 200.0 KiB | FAIL |
| /cases | desktop | CSS inicial gzip | 29.8 KiB | 30.2 KiB | 0.4 KiB (1.4%) | 30.0 KiB | FAIL |
| /cases | desktop | JS janela 18s gzip | 264.7 KiB | 209.3 KiB | -55.4 KiB (-20.9%) | — | PASS |
| /cases | desktop | CSS janela 18s gzip | 43.9 KiB | 30.2 KiB | -13.7 KiB (-31.2%) | — | PASS |
| /cases | desktop | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /cases | desktop | Imagens dobra | 116.9 KiB | 117.8 KiB | 0.9 KiB (0.7%) | — | PASS |
| /cases | desktop | Transferência 18s | 654.6 KiB | 531.0 KiB | -123.6 KiB (-18.9%) | 800.0 KiB | PASS |
| /cases | desktop | Requisições | 51  | 30  | -21.000  (-41.2%) | — | PASS |
| /cases | desktop | Maior long task | 140 ms | 98 ms | -42 ms (-30.0%) | — | PASS |
| /cases | desktop | Excesso >50ms (não TBT) | 148 ms | 74 ms | -74 ms (-50.0%) | — | PASS |
| /cases | desktop | Execução JS | 419 ms | 201 ms | -218 ms (-52.0%) | — | PASS |
| /cases | desktop | TaskDuration | 1388 ms | 737 ms | -651 ms (-46.9%) | — | PASS |
| /cases | desktop | Heap JS | 5.3 MiB | 4.6 MiB | -0.7 MiB (-13.6%) | — | PASS |
| /en | desktop | LCP nativo | 724 ms | 416 ms | -308 ms (-42.5%) | 2500 ms | PASS |
| /en | desktop | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| /en | desktop | FCP | 724 ms | 416 ms | -308 ms (-42.5%) | — | PASS |
| /en | desktop | TTFB | 49 ms | 28 ms | -21 ms (-42.2%) | — | PASS |
| /en | desktop | JS inicial gzip | 208.1 KiB | 209.6 KiB | 1.5 KiB (0.7%) | 200.0 KiB | FAIL |
| /en | desktop | CSS inicial gzip | 40.5 KiB | 40.9 KiB | 0.4 KiB (1.0%) | 30.0 KiB | FAIL |
| /en | desktop | JS janela 18s gzip | 264.7 KiB | 209.6 KiB | -55.2 KiB (-20.8%) | — | PASS |
| /en | desktop | CSS janela 18s gzip | 43.9 KiB | 40.9 KiB | -3.0 KiB (-6.8%) | — | PASS |
| /en | desktop | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /en | desktop | Imagens dobra | 9.3 KiB | 9.6 KiB | 0.3 KiB (3.1%) | — | PASS |
| /en | desktop | Transferência 18s | 654.0 KiB | 445.0 KiB | -209.0 KiB (-32.0%) | 800.0 KiB | PASS |
| /en | desktop | Requisições | 59  | 28  | -31.000  (-52.5%) | — | PASS |
| /en | desktop | Maior long task | 189 ms | 70 ms | -119 ms (-63.0%) | — | PASS |
| /en | desktop | Excesso >50ms (não TBT) | 615 ms | 26 ms | -589 ms (-95.8%) | — | PASS |
| /en | desktop | Execução JS | 2018 ms | 1537 ms | -481 ms (-23.8%) | — | PASS |
| /en | desktop | TaskDuration | 6974 ms | 4759 ms | -2215 ms (-31.8%) | — | PASS |
| /en | desktop | Heap JS | 4.9 MiB | 7.7 MiB | 2.7 MiB (55.7%) | — | PASS |
| /en/services | desktop | LCP nativo | 608 ms | 344 ms | -264 ms (-43.4%) | 2500 ms | PASS |
| /en/services | desktop | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| /en/services | desktop | FCP | 608 ms | 344 ms | -264 ms (-43.4%) | — | PASS |
| /en/services | desktop | TTFB | 45 ms | 24 ms | -21 ms (-47.3%) | — | PASS |
| /en/services | desktop | JS inicial gzip | 152.4 KiB | 153.7 KiB | 1.3 KiB (0.9%) | 200.0 KiB | PASS |
| /en/services | desktop | CSS inicial gzip | 22.1 KiB | 21.9 KiB | -0.2 KiB (-1.0%) | 30.0 KiB | PASS |
| /en/services | desktop | JS janela 18s gzip | 264.7 KiB | 153.7 KiB | -111.1 KiB (-41.9%) | — | PASS |
| /en/services | desktop | CSS janela 18s gzip | 43.9 KiB | 21.9 KiB | -22.0 KiB (-50.1%) | — | PASS |
| /en/services | desktop | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /en/services | desktop | Imagens dobra | 9.3 KiB | 9.6 KiB | 0.3 KiB (3.1%) | — | PASS |
| /en/services | desktop | Transferência 18s | 532.6 KiB | 343.8 KiB | -188.8 KiB (-35.4%) | 800.0 KiB | PASS |
| /en/services | desktop | Requisições | 45  | 21  | -24.000  (-53.3%) | — | PASS |
| /en/services | desktop | Maior long task | 139 ms | 83 ms | -56 ms (-40.3%) | — | PASS |
| /en/services | desktop | Excesso >50ms (não TBT) | 168 ms | 34 ms | -134 ms (-79.8%) | — | PASS |
| /en/services | desktop | Execução JS | 282 ms | 94 ms | -188 ms (-66.7%) | — | PASS |
| /en/services | desktop | TaskDuration | 1015 ms | 398 ms | -617 ms (-60.8%) | — | PASS |
| /en/services | desktop | Heap JS | 5.0 MiB | 4.1 MiB | -0.9 MiB (-18.6%) | — | PASS |
| /en/cases | desktop | LCP nativo | 864 ms | 396 ms | -468 ms (-54.2%) | 2500 ms | PASS |
| /en/cases | desktop | CLS | 0.000  | 0.000  | 0.000  | 0.100  | PASS |
| /en/cases | desktop | FCP | 864 ms | 396 ms | -468 ms (-54.2%) | — | PASS |
| /en/cases | desktop | TTFB | 53 ms | 23 ms | -30 ms (-56.1%) | — | PASS |
| /en/cases | desktop | JS inicial gzip | 207.9 KiB | 209.3 KiB | 1.4 KiB (0.7%) | 200.0 KiB | FAIL |
| /en/cases | desktop | CSS inicial gzip | 29.8 KiB | 30.2 KiB | 0.4 KiB (1.4%) | 30.0 KiB | FAIL |
| /en/cases | desktop | JS janela 18s gzip | 264.7 KiB | 209.3 KiB | -55.4 KiB (-20.9%) | — | PASS |
| /en/cases | desktop | CSS janela 18s gzip | 43.9 KiB | 30.2 KiB | -13.7 KiB (-31.2%) | — | PASS |
| /en/cases | desktop | Fontes | 59.2 KiB | 59.2 KiB | 0.0 KiB (0.0%) | 80.0 KiB | PASS |
| /en/cases | desktop | Imagens dobra | 116.9 KiB | 117.8 KiB | 0.9 KiB (0.7%) | — | PASS |
| /en/cases | desktop | Transferência 18s | 652.8 KiB | 530.5 KiB | -122.3 KiB (-18.7%) | 800.0 KiB | PASS |
| /en/cases | desktop | Requisições | 51  | 30  | -21.000  (-41.2%) | — | PASS |
| /en/cases | desktop | Maior long task | 213 ms | 81 ms | -132 ms (-62.0%) | — | PASS |
| /en/cases | desktop | Excesso >50ms (não TBT) | 213 ms | 37 ms | -176 ms (-82.6%) | — | PASS |
| /en/cases | desktop | Execução JS | 509 ms | 174 ms | -335 ms (-65.9%) | — | PASS |
| /en/cases | desktop | TaskDuration | 1548 ms | 663 ms | -885 ms (-57.2%) | — | PASS |
| /en/cases | desktop | Heap JS | 5.3 MiB | 4.6 MiB | -0.7 MiB (-13.3%) | — | PASS |

PASS sem budget significa medição registrada, não aprovação de desempenho. Fontes são corpos locais/WOFF2; rede e gzip são medidas distintas. A maior long task é diagnóstico global; o limite específico de motion continua sem aceite por atribuição incompleta e loops remanescentes. TBT, Speed Index, INP/CrUX de campo e GPU física: **NOT RUN**. Contadores de visibilidade brutos da baseline não são usados para alegar disponibilidade sem overlay.


## 6. SystemaGenesis e componentes animados

[genesis.json](../evidence/seo-release-readiness/genesis.json), [perfil CPU local](../evidence/seo-release-readiness/genesis-mobile.cpuprofile) e capturas `genesis-*.jpg`: entrada PT/EN, recarga, troca de idioma, âncora e reduce; 390×844, CPU4×. Fases observadas efetivamente: dispersão, reunião do texto, mensagem, dissolução, montagem e revelação. Não se confundiu `genesisDone=true` com prova de que a animação foi executada.

Header/H1/CTA sem sobreposição ficaram visíveis juntos aproximadamente em **9,55 s na entrada PT, 8,71 s na recarga PT e 8,95 s na entrada EN** neste diagnóstico. Em reduce, aproximadamente 0,59 s. Valores específicos do diagnóstico, sem throttle de rede, não são comparáveis às primeiras amostras de estilo da baseline. Essas primeiras amostras podem ocorrer antes da pintura e atrás do overlay: **não comprovam disponibilidade real do conteúdo**. O teste final exige primeira pintura e ausência da sobreposição. A observação de pointer-events registra o estado, sem afirmar que um clique sob a composição anterior era uma boa experiência.

LCP nativo baixo pode coexistir com essa abertura longa; ele não resume a espera percebida. A experiência depende de JS para executar a narrativa; noscript/fail-safe revelam o conteúdo. Recarga completa reinicia a abertura, retorno SPA e âncoras podem pulá-la por contrato. Reduced motion não inicializa partículas; a mudança em runtime interrompe a animação. Conteúdo sem JS e âncoras continuam testados na suíte integrada.

Há long tasks de até 248 ms na entrada PT e 233 ms na EN no diagnóstico; atribuição da API por si só identifica a janela, não cada componente. Perfil de CPU guarda stacks/tempos para investigação. Funções do chunk que contém partículas concentram trabalho; a maior função amostrada tem cerca de 1,08 s de CPU acumulada, não uma tarefa única desse tamanho. Não se declarou PASS para o limite de motion de 50 ms.

| Sistema | Revisão de lifecycle / consequência |
|---|---|
| Framer Motion / HeroScrollScene / MineralScene | Motion Values e scroll nativo preservados; ilhas client restritas; não houve migração de página inteira para client. Monitorar custo de hidratação/per-frame no perfil. |
| HorizontalScrollSection / ScrollProjectShowcase | Geometria/foco/scroll/ResizeObserver e cleanup existentes preservados; navegação por âncora/teclado validada. Pausa fora da viewport/reduce já compartilhada. |
| CompanyCloud / MineralOrbit | Controlador mantém refs e encerra recursos; pausa por viewport, aba, foco, toque e painel. Autoplay/sinal decorativo visível ainda pode continuar: zero loop permanente **não aprovado**. |
| ImpactMetrics / AnimatedCounter | Valores intocados; formatação e contador compartilhados; sem nova renderização React a cada frame introduzida. |
| Spotlight / Skew cards | Ponteiro/CSS locais; observer e ciclo finito já existentes, reduce mantido. Contraste corrigido no preview Alfa, sem alterar imagens/indicadores. |
| Carrossel de depoimentos | Sem depoimento publicado; código preservado e gate/import revisto. Não foi liberado conteúdo pendente. |
| Cases / BrandMotion / previews | Animação, capturas originais e exceções de cor locais preservadas; sem tradução visual de screenshots. |
| GlassFold / glassmorphism | Renderizador carregado perto do footer, suspenso fora da área/aba e com descarte; novo bloqueio de import em reduce. Loop decorativo enquanto visível permanece conflito com budget zero; SVG assegura ausência de WebGL obrigatório. Custo físico GPU não medido. |

**Aceite técnico de motion: FAIL/BLOCKED.** Proposta separada, que não foi aplicada: tornar o efeito visível do footer/orbit finito ou acionado por interação e avaliar abertura mais curta/uma vez por sessão. Isso exige decisão artística do fundador e novas medições; nenhum tempo aprovado foi reduzido neste lote. Otimização interna de imagens/cleanup foi aplicada independentemente dessa decisão.

## 7. Acessibilidade

Referência WCAG 2.2 AA; axe-core 4.11 instalado, matriz seis rotas × quatro larguras, complementada por teclado e testes de fluxo. [accessibility.json](../evidence/seo-release-readiness/accessibility.json), capturas e suíte integrada são evidência de laboratório. A ferramenta lista também itens `incomplete`, especialmente contraste em composições gráficas: requerem revisão humana, não foram contados como aprovação automática.

Dois erros comprovados em Cases/Alfa foram corrigidos com a paleta existente: especificidade do estado ativo da navegação e fundo/legibilidade do subtítulo do header conceitual. A matriz final automatizada tem zero violações nas 24 combinações e nos painéis PT/EN. Nenhuma imagem foi alterada para obter esse resultado.

PASS nos cenários executados: um H1, landmarks/salto, menu/Escape/retorno do foco, seletor de idiomas, accordion por teclado, erros/sucesso do formulário e primeiro erro com foco, alt/gates existentes, ausência de overflow 320/390/768/1440, texto ampliado a 200% em Serviços EN/390, controles de consentimento, persistência/reabertura/revogação, reduce e no-JS limitado. Ampliação não equivale a revisão de todas as combinações de zoom/navegador.

**NOT RUN:** Safari, Firefox e dispositivos reais indisponíveis; VoiceOver/NVDA e revisão assistiva humana; conformidade WCAG integral. Não houve instalação de browser. Revisão visual real de Home 320/390, Serviços 768, Home EN 1440, Cases 390/1440 e painéis PT/EN confirmou hierarquia, leitura, logo oficial, ausência de sobreposição e igualdade das escolhas. As 24 combinações adicionais constam da matriz/capturas. Essa revisão é distinta do aceite artístico pelo fundador.

## 8. Analytics: transporte e operação futura

Coleta **desativada**: Measurement ID não informado; `NEXT_PUBLIC_GA4_MEASUREMENT_ID`, `NEXT_PUBLIC_ANALYTICS_PRIVACY_APPROVED`, `NEXT_PUBLIC_GA4_MANUAL_EVENTS_CONFIRMED` preservadas, sem valores fictícios na configuração. Preview nunca habilita GA. O ID `G-UNITTEST` existe exclusivamente em fixtures isoladas; não é inserido no app nem em variáveis de produção.

Reutilizados `Analytics.tsx`, allowlist de `events.ts` e `updateAnalyticsConsent`. Novo transporte testável separa fila/script/consentimento do listener React. Dez eventos verificados: page_view, cta_click, service_click, case_view, form_start, form_submit, generate_lead, whatsapp_click, email_click, language_change. Página/case são deduplicados; navegação SPA e idioma usam path canônico. `generate_lead` só após contrato de aceitação da API; erro, resposta incompleta e clique duplo não geram sucesso falso.

[transport.json](../evidence/seo-release-readiness/transport.json) contém as requisições efetivamente produzidas pelo transporte com **gtag substituído por mock determinístico e toda rede interceptada**. Verificados dez payloads, ausência de texto/e-mail/URL privada/referrer, ausência de eventos/cookies/fila antes da escolha, SPA, deduplicação, interrupção, remoção de cookie e reaceite. Testes unitários cobrem gates incompletos e reaceite antes/depois do load. Não se afirma homologação do código real do Google nem da propriedade externa; esses testes futuros precisam ocorrer antes de qualquer coleta real autorizada.

Checklist externo de GA4, a executar somente com autorização posterior:

- Informar propriedade/stream e ID correto; conferir propriedade Search Console existente e acessos. Sem GTM.
- Aprovar aviso, operador, retenção e transferências; definir versão da preferência e invalidar escolhas de QA.
- Desabilitar coleta automática de page_view/config e histórico SPA/Enhanced Measurement que dupliquem page_view; revisar **todas** as medições aprimoradas, em especial interações com formulário, cliques e saída. O app usa eventos manuais e `send_page_view:false`.
- Manter Google Signals, personalização e recursos de publicidade desabilitados; não habilitar User-ID, user-provided data, coleta de texto/formulário ou parâmetros de URL arbitrários.
- Conferir regras da tag/propriedade que possam reintroduzir URL/referrer, cookies, medição entre domínios ou eventos automáticos. Configurar retenção/expiração e acesso conforme decisão operacional.
- Validar DebugView/rede com dados sintéticos em ambiente expressamente autorizado e sem contatos reais; conferir dez nomes, contagem, consentimento, revoke, SPA/idioma, lead aceito/falho e ausência de PII. Checar também comportamento do fornecedor após revogação, não apenas o mock.
- Somente após essas evidências habilitar separadamente as flags apropriadas em produção; preview continua sem coleta. O guia oficial permite [desativação programática por `ga-disable`](https://developers.google.com/tag-platform/security/guides/privacy), mas isso não elimina dados históricos nem substitui a configuração externa.

## 9. Segurança

[Audit NPM bruto](../evidence/seo-release-readiness/npm-audit.json): **24 pacotes/grupos vulneráveis** reportados — 2 críticos, 14 altos, 7 moderados, 1 baixo. Não são “24 exploits confirmados” nem todos problemas em runtime. [Resumo por pacote/faixa/aviso](../evidence/seo-release-readiness/security-advisories-summary.json). A instalação permaneceu intacta.

Next 16.1.5 está em faixas afetadas de avisos críticos. A documentação primária do fornecedor descreve [AVIF/libheif](https://github.com/vercel/next.js/security/advisories/GHSA-2xp9-vwfh-vxw4) e [imagem/biblioteca upstream em Linux glibc](https://github.com/vercel/next.js/security/advisories/GHSA-2464-fhr4-w9xw). Cada aviso tem pré-condições; não foi tentada exploração. O alerta crítico de cross-spawn cita Windows e é cadeia de tooling, enquanto este QA roda Linux. Não basta atualizar uma versão mínima de um só aviso: resolver **todas** as faixas atuais, alinhar Next/eslint-config/React e sharp compatíveis e repetir o lote de regressão. Atualizações/instalações exigem autorização explícita, ausente neste lote. **BLOCKED para produção.**

Correções proporcionais aplicadas:

- Headers globais `X-Content-Type-Options:nosniff`, `X-Frame-Options:DENY`, `Referrer-Policy:no-referrer`, `Permissions-Policy` sem câmera/microfone/geolocalização. Teste HTTP nas seis URLs. Cabeçalho noindex de preview preservado.
- Removida permissão remota ociosa de Unsplash; não houve requisição remota de imagens nas matrizes. Reduz superfície permitida no otimizador sem trocar ativos.
- Nome de erro upstream só atravessa logs se pertencer à allowlist fixa de códigos do Resend 6.9.1 (status deve ser HTTP inteiro entre 100 e 599); entrada com e-mail/quebra de linha/segredo vira genérico. Teste novo comprova o saneamento. Campos do formulário continuam fora dos logs.

Revisados: escape HTML do e-mail, validação server-side/tamanho/Content-Type/Origin/honeypot/rate limit, sucesso condicionado ao provedor, IDs de serviço permitidos, locale estrito/404, redirects fechados, serialização JSON-LD com escape de `<`, ausência de uso de query para liberar draft e de flags privadas no browser. Mocks preservam o contrato e não enviam e-mail real. Segredos reais configurados foram comparados com chunks/evidências sem registrar seus valores; [secrets-review.json](../evidence/seo-release-readiness/secrets-review.json) tem apenas nomes/contagens.

CSP foi revisada, **sem policy restritiva aplicada**: Next usa scripts inline/RSC/JSON-LD e a futura tag precisa de inventário/nonce ou hashes compatíveis; uma policy arbitrária quebraria funcionalidades. Preparar `Report-Only` em preview controlado, com destino/retenção de relatórios aprovados, antes de enforcement. Não foi criado endpoint de coleta de CSP. HSTS/HTTPS dependem do host; não habilitado arbitrariamente em HTTP local.

Pendências externas: patch de dependências, WAF/rate limit distribuído, confiança nos headers do proxy, proteção/autenticação do preview, revisão de logs/acessos/contratos e CSP homologada. `noindex` não é controle de acesso a um preview.

## 10. Inspeção externa somente leitura

[evidência HTTP/DNS](../evidence/seo-release-readiness/external.json), [robots e sitemap atuais](../evidence/seo-release-readiness/public-discovery.json), [certificados TLS](../evidence/seo-release-readiness/tls.json). As consultas de domínio foram reais e não modificaram contas/DNS/serviços. TLS verificado, HTTPS responde e identifica Vercel/CDN; isso não comprova configuração de WAF ou contratos.

O host sem www redireciona para www; HTTP também entra na cadeia de HTTPS. Robots atual permite rastreamento e aponta para sitemap bare-domain; sitemap publicado contém somente home e cases, com lastmod do site atual. **É o site atualmente publicado, não o build local FLUXO 2.0.** A estratégia local aprovada usa `https://sejafluxo.com` e seis URLs; reconciliar domínio primário/redirecionamentos/canonical/sitemap na homologação autorizada, sem atribuir este estado antigo ao novo código. Certificado/emissor/validade exatos constam no JSON. A tentativa de `%{certs}` do curl não foi suportada; a consulta TLS posterior usa validação SSL nativa, preservando o registro da tentativa.

**BLOCKED/NOT RUN:** conta Search Console e sua baseline, configurações privadas Vercel/WAF/Resend/GA, envio de sitemap, indexação e validação operacional de e-mail. Nenhuma dessas ações foi executada ou presumida.

## 11. Matriz de testes e estado das 17 issues

| Verificação | Estado | Evidência / comparação com Lote 03 |
|---|---|---|
| Typecheck independente | PASS | `typecheck.txt`, saída 0; build final também verifica tipos. |
| Lint global | PASS | `lint.txt`, zero erro/warning ESLint; aviso informativo Baseline antigo, sem instalar atualização. |
| Unitários | PASS | `unit.txt`: 169/169 versus 164/164 no Lote 03; cinco casos novos de consentimento/transporte/cookies/storage. |
| API com mocks | PASS | `api.txt`: 19/19 versus 17/17; mais dois casos de saneamento de diagnóstico upstream. |
| Build de produção | PASS | `baseline-build.txt`, `after-build.txt`, `final-build.txt`; último inclui fix do diálogo em StrictMode. |
| Chunks | PASS | Grupo de exclusão editorial em `http-chunks.txt`; nenhum candidato aprovado por conveniência; texto jurídico proposto fora do HTML/RSC de produção. |
| HTTP integrado | PASS | 8 grupos anteriores + 2 novos de headers/rotas/privacidade; 11 totais incluindo chunks em `http-chunks.txt`. |
| Preview | PASS local | `preview-http.json`: cinco checks HTTP anteriores repetidos + revisão de draft PT/EN; coleta off/noindex/sitemap vazio. Não é deploy de preview. |
| Chrome responsivo / conteúdo | PASS | `browser.json`, `integration-browser.txt`: 24/24, quatro larguras, seis rotas; mesma matriz do Lote 03. |
| Conversão / navegação / no-JS limitado | PASS | `final-interactions.txt`: menu, teclado FAQ, idioma/hash, nove opções, pré-seleção, formulário PT/EN, falhas/dedup/aceite com mocks. |
| Analytics / payload transportado | PASS com mock | `privacy-unit.txt`, `unit.txt`, `transport.json`: dez nomes, filas/gates, URL/referrer/PII, SPA e revogação; nenhum Google real. |
| Privacidade / acessibilidade do diálogo | PASS local | `accessibility.json`, `final-privacy-browser.txt`, `preview-http.json`, capturas PT/EN; storage, recusa/reaceite, Escape/foco, cookie cleanup. |
| Acessibilidade automatizada | PASS no escopo | 24 combinações + dois painéis, zero violações finais; `incomplete` requer revisão humana. Não certifica WCAG. |
| Performance | PASS medição / FAIL budgets | 36 baseline + 36 após otimização; matriz acima. Transferência/fontes/imagens passam nos cenários; JS/CSS de Home/Cases e motion não aceitos. |
| Preservação | PASS | `preservation.json`: 24 arquivos de conteúdo, 49 ativos/arquivos relacionados, 131 evidências anteriores, dependências e documentos aprovados intocados; nenhum arquivo inicial removido. |
| Segredos / Git | PASS no escopo | Varredura sem candidatos/segredos reais em chunks/evidências; branch/HEAD/índice preservados. Limitação de padrões registrada. |
| Audit de dependências | FAIL / BLOCKED correção | 24 entradas vulneráveis, 2 críticas; sem atualização automática/instalação. |
| Jurídico e licenças | BLOCKED | Texto e inventários preparados; dados/contratos/direitos ainda requerem evidências e aceite competente. |
| HTTPS/DNS/TLS/robots/sitemap públicos | PASS consulta / BLOCKED reconciliação | Site antigo observado em somente leitura; host www diverge da estratégia local. Não houve mudança externa. |
| TBT, Speed Index, INP/CrUX de campo, GPU física | NOT RUN | Ferramentas/dados/equipamento não disponíveis; método necessário descrito. |
| Safari / Firefox / leitor de tela real | NOT RUN | Browsers/AT indisponíveis; instalar/testar somente após autorização. |
| Git diff --check | PASS | `diff-check.txt`; nenhum staging/commit/push/merge/deploy. |


| Issue | Estado de aceite | Resultado vigente |
|---|---|---|
| SEO-001 Governança | PASS | Contratos, aprovações e handoffs reconciliados; restrições atuais prevalecem sobre planos históricos. |
| SEO-002 Ambiente/qualidade | BLOCKED para release | Build/lint/types/testes locais passam; auditoria atual exige correção autorizada de dependências vulneráveis. |
| SEO-003 Projetos/evidências | BLOCKED documental | Métricas e narrativas confirmadas e preservadas; direitos/fontes/autorizações documentais externos ainda pendentes. |
| SEO-004 Privacidade/licenças | BLOCKED | Inventário, proposta PT/EN e controles implementados; aceite jurídico e direitos específicos ausentes. |
| SEO-005 Arquitetura/migração | PASS local | Três páginas/seis URLs, redirects aprovados e 404 reais. Host de produção exige reconciliação externa. |
| SEO-006 Metadata/OG | PASS local | Metadata por idioma e OG oficial preservados/testados. |
| SEO-007 Oferta/conteúdo | PASS local | Seis grupos/cards e textos aprovados mantidos. |
| SEO-008 Contato na home | PASS local / BLOCKED operação externa | PT/EN, nove opções, pré-seleção e contratos com mocks; sem envio real neste lote. |
| SEO-009 Internacionalização | PASS local | Seis URLs, equivalência, queries descartadas na troca e 404 localizado. |
| SEO-010 Descoberta | PASS local / BLOCKED externo | Sitemap seis URLs/hreflang/robots e preview noindex; nenhuma submissão externa. |
| SEO-011 JSON-LD | PASS local | Grafo único/idioma/serviços âncora; nenhum Review/FAQ/LocalBusiness artificial. |
| SEO-012 FAQ/AEO | PASS local | 4 home + 14 Serviços por idioma, conteúdo e teclado preservados. |
| SEO-013 Performance/a11y | FAIL / BLOCKED | Medições e correções feitas; budgets e motion não integralmente atendidos; a11y automatizada não equivale a conformidade integral. |
| SEO-014 Mensuração | PASS mocks / BLOCKED real | Dez eventos/transporte/consentimento verificados; sem ID/flags/coleta. Search Console não acessado. |
| SEO-015 GEO/local | BLOCKED externo | Campinas/SP/Brasil aprovados e consistentes; sem endereço/GBP inventados. Políticas de treinamento e acesso efetivo em hospedagem continuam dependentes de decisão/configuração externa. |
| SEO-016 QA/release | BLOCKED release | Homologação local e estratégia de publicação entregues; impedimentos explicitados, sem publicação. |
| SEO-017 Central editorial | NOT RUN | Adiada expressamente; nenhuma rota/blog/CMS/llms.txt criado. |

## 12. Versionamento, configuração e publicação futura

**Inventário final:** [git-final.json](../evidence/seo-release-readiness/git-final.json) registra estado, contagens e separação código/documentação/evidência do conjunto acumulado; [lot04-files.json](../evidence/seo-release-readiness/lot04-files.json) compara este lote com o snapshot inicial, com nomes exatos; [preservation.json](../evidence/seo-release-readiness/preservation.json) verifica fatos, ativos, dependências, evidências anteriores e arquivos preservados. Não usar `git add .` no conjunto acumulado.

Componentes reutilizados: Button (ações e links), Footer/Header/menu/LanguageSwitcher/MineralGlassFloor, formulário/ContactSection, infraestrutura SEO/i18n, `Analytics`/events, `useMotionActivity`, SVG fallback e tokens existentes. Modificados: esses consumidores de links/prefs, HomeSections/CasesPage para import condicional, FooterBackdropStage e readiness de Genesis. Novos: PrivacyButton (gatilho com consumidores reais em footer e formulário), PrivacyControls (controlador leve/import), PrivacyPanel (diálogo sob demanda), consentimento e transporte puros testáveis. Não há novo wrapper genérico, biblioteca, rota ou token institucional. CSS do diálogo reutiliza tokens; contraste do produto usa a exceção Alfa já documentada.

Possíveis regressões/limites: links podem buscar dados apenas ao navegar em vez de prefetch (tradeoff de rede explícito); renderer reduzido passa ao fallback; imagens distantes deixam de ser antecipadas pela abertura; diálogos exigem JS; storage/cookies dependem de políticas do navegador; CSS e JS da home ainda excedem budget. Testes de navegação/formulário/teclado/imagens foram repetidos. Aceite artístico permanece humano.

Arquivos locais que não devem entrar em staging automaticamente: `.env.local`, `.next`, `node_modules`, `.vercel`, caches, raw `*.cpuprofile` e eventuais logs temporários com dados de operação. `.gitignore` já cobre segredos/build/caches principais; não foi alterado para esconder evidências preexistentes. O perfil CPU fica como diagnóstico local, a selecionar conscientemente no release; compactar/arquivar evidências volumosas em local aprovado sem removê-las automaticamente. Os JSONs e capturas deste lote usam dados sintéticos ou públicos; a varredura não detectou credenciais, mas não é garantia universal de ausência de segredos.

Variáveis necessárias, **sem valores**: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `CONTACT_ALLOWED_ORIGINS` conforme domínio; ambiente/plataforma `NODE_ENV`, `VERCEL_ENV`, `FLUXO_PREVIEW`; três variáveis GA já listadas, que permanecem ausentes/desativadas até nova aprovação. Não definir valores fictícios para passar testes. Conferir recursos/limites/região do runtime e versão Node compatível na Vercel. Preview deve usar credenciais de teste apropriadas, interceptação de envio ou contato bloqueado; nunca copiar segredos para artefatos públicos.

Sequência sugerida de commits, **não executada**, após autorização e revisão por arquivo:

1. Congelar inventário e revisar alterações dos lotes anteriores sem descartar trabalho local; separar código de marketing já existente, documentos/ativos institucionais e evidências. Revisar binários/autorizações/segredos antes de selecionar arquivos.
2. Governança/contratos/fundação de conteúdo e SEO; migração de rotas/i18n; conteúdo aprovado e integração comercial, em mudanças revisáveis que preservem compilação e testes.
3. Privacidade/analytics e segurança/performance/a11y deste lote, com testes correspondentes e documentação. Não publicar notice pendente.
4. Correção dirigida de dependências **em alteração autorizada própria**, reavaliando todos os avisos/compatibilidade/lockfile e repetindo a matriz. Não usar audit-fix indiscriminado.
5. Evidências e relatório, em seleção explícita; artefatos de QA não devem inflar o pacote servido. Aprovação final do diff e hash/tag de release antes de push/preview.

Preview: somente após autorização, publicar build selecionado com autenticação/proteção da plataforma; exigir noindex de HTML/header, sitemap vazio, analytics ausente e contato controlado. Repetir seis rotas/redirects/404/assets/SEO/PTEN/consentimento/mocks, Lighthouse quando ferramenta autorizada, testes em Safari/Firefox/dispositivos e revisão humana visual/assistiva/jurídica. Preview noindex sozinho não protege conteúdo. Não importar dados/segredos reais de atendimento para QA.

Rollback: registrar deployment/commit/configuração atuais antes da publicação; preservar artefatos/variáveis no gestor seguro, sem exportar valores ao repo. Se houver regressão, promover novamente o deployment estável previamente identificado, restaurar somente a configuração aprovada correspondente e validar domínio/contato/robots/rotas. Não executar reset/clean sobre o trabalho local nem reativar GA para “compensar” perda de eventos. Migrações deste lote não criam banco nem exigem reversão de dados.

Checklist de deploy futuro:

- Resolver vulnerabilidades e repetir audit/aceite técnico; fechar direitos e política de privacidade aprovada; resolver budgets/motion ou obter decisão artística específica com nova homologação, sem aumentar limites unilateralmente.
- Aprovar diff/commits/configuração, assets/notice/versionamento; verificar credenciais, origins, runtime e operação Resend, acesso/logs/retenção/WAF/CSP.
- Reconciliar host www/bare e HTTPS com canonical/sitemap aprovados; conferir robots indexável somente no deployment de produção autorizado e preview protegido.
- Conferir seis URLs, migrations 308, 404, âncoras, nove opções, PTEN, OG, JSON-LD, hreflang e métricas intocadas; obter aceite visual e assistivo humano.
- Manter GA ausente até aprovação própria; não alterar política de treinamento IA, não criar llms.txt, não submeter sitemap sem autorização.

Pós-deploy autorizado: smoke das seis URLs e contato sintético expressamente autorizado; checar duplicações/canonical/HTTPS/assets/headers/cache/indexabilidade e ausência de draft; acompanhar falhas e CWV de campo com janela/amostra declaradas; Search Console existente com autorização própria; conferir retenção/logs e fallback/rollback. Não apresentar dados do site antigo como baseline de usuários da nova versão.

## 13. Prontidão e decisões do fundador

| Camada | Estado | Requisito que falta |
|---|---|---|
| Funcionamento técnico local | PASS nos cenários executados | Limitações de browsers/assistividade e budgets descritas; não equivale a aceite completo. |
| Aceite técnico local de performance/segurança | FAIL / BLOCKED | CSS/JS/motion remanescentes e dependências vulneráveis. |
| Preparação para preview | BLOCKED para publicação | Não autorizado publicar; corrigir dependências, revisar proteção/configuração e pendências antes de expor ambiente. O procedimento está preparado. |
| Produção | BLOCKED | Segurança, direitos, aviso/operação, budgets/motion e configuração externa. |
| Jurídico/operacional | BLOCKED | Controlador, canal, bases, retenção, transferências, contratos e direitos de imagem/componentes. |

Decisões objetivas: confirmar informações jurídicas e operação de atendimento; fornecer evidências de licença/ativos ou autorizar alternativa visual independente; autorizar atualização dirigida de dependências e regressão antes de release; decidir ajuste artístico necessário de loops/duração após avaliar medições; confirmar host primário e proteção do preview; fornecer ID/configuração GA somente para etapa de ativação futura. Nada disso foi aprovado por inferência.

Encerramento: servidores de QA encerrados após os checks finais, com estado registrado em `servers-stopped.json`. Nenhuma operação Git controlada/deploy foi executada. Este relatório não declara o site pronto para produção.
