> **Estado vigente — 29/11/2026:** FLX-HOME-02B substitui a primeira proposta da seção de empresas, rejeitada pelo responsável. A versão atual usa o código original do Tool Wheel como base. Ver registro detalhado ao final; demais seções preservadas.

> Estado vigente: a etapa abaixo da dobra e o formulário foram concluídos localmente; consulte “Etapa 2” ao final. O registro inicial abaixo permanece como histórico.

# FLUXO 2.0 — Header e Hero implementados na homepage

Data: 28/11/2026. Implementação local, sem publicação. Diretório: `/home/augusto/landing-page-fluxo`; branch: `feat/fluxo-2.0-homepage`.

## Visualização real

**http://localhost:3000/** — servidor Next de desenvolvimento existente, PID 15594, com cwd confirmado no projeto principal. Não foi encerrado. Fast Refresh verificado sem recarga manual: alteração do token da escultura apareceu no DOM e o Next registrou “done in 87ms”. A worktree experimental foi somente consultada para promoção seletiva; nenhuma branch/worktree/clone novo foi criado.

## Entrega visual

Header flutuante com Frosted Glass, Hero B assimétrico, Inter local 400/500/600, paleta Mineral Flow, ativos institucionais oficiais e escultura SVG derivada da geometria 01/06 de Systema. A arte agora tem espinha, braço superior e travessa menor, com dobra triangular, em vez de três placas em escada. É uma interpretação decorativa do F; não substitui o vetor mestre nem altera a assinatura institucional.

O conteúdo vem da interface pública `@/content`: somente Hero, CTA e assinatura com status approved. Nenhuma proposta comercial, case, depoimento, FAQ ou seção pendente foi publicada. A composição antiga com dashboards ilustrativos deixou de ser renderizada na homepage. A assinatura verbal aparece uma vez no rodapé.

O efeito usa SVG/CSS/Motion: HTML e arte estática chegam pelo servidor, com pequenos deslocamentos reversíveis no scroll. Não foram promovidos WebGL, shaders, Worker, framebuffer retido, PrototypeControls ou PerformanceProbe. A materialidade óptica vem dos gradientes translúcidos e reflexos das dobras, não de uma placa ou app icon. Sem loops, pinning ou scroll hijacking.

## Componentes e consumidores

| Categoria | Arquivos / decisão |
|---|---|
| Reutilizados e adaptados | `Header`, `Footer`, `HeroSection`, `HomeExperience` e `Button` existentes |
| Responsabilidades reduzidas | `HomeExperience` agora é composição server; `HeroSection` consome o conteúdo aprovado; `Header` é server com uma ilha de menu |
| Button | Contratos default/arrow/secondary preservados; adicionado tone mineral. Removida a diretiva client desnecessária; continua utilizável em consumidores client que passem onClick |
| Novo BrandLogo | Promoção seletiva da responsabilidade experimental; usa PNG oficial positivo/negativo, consumido por Header e Footer |
| Novo MobileNavigation | Isola estado, Escape, foco e fechamento do disclosure; não torna Header/Hero inteiros client |
| Novo MineralScene | Promoção da responsabilidade e padrão de Motion Values; geometria artística refeita com base no F oficial, em SVG sem WebGL |
| Novos módulos | `styles/design-tokens.css`, `styles/mineral.css`, `components/motion/mineral-motion.ts`, `lib/navigation.ts` |

Header compartilhado possui placement overlay na homepage e flow nas páginas existentes. Seus consumidores incluem /, /quote, /about-us, /services e not-found. Footer é compartilhado pelas mesmas páginas. Destinos atuais são somente /#inicio e /quote; não foram ativados redirects nem links para páginas futuras. A página de contato existente continua como alternativa, sem novo formulário ou envio.

## Fundação e ativos

Tokens prefixados compartilham seis cores, tipografia, espaçamentos, radius, bordas, superfícies, blur, shadow, durações, easing, z-index e breakpoints. Coordenadas SVG e posicionamento são exceções artísticas isoladas. Inter foi promovida de uma fonte local licenciada para public/fonts e registrada com next/font/local; a variável fica no html, permitindo resolução correta dos tokens em :root. A fonte efetiva foi confirmada no navegador.

Três PNGs oficiais foram copiados byte a byte para public/brand. Fontes e licença OFL estão em public/fonts. O favicon foi reexportado do ativo oficial 07, exclusivamente para o contexto de ícone da aba; o Hero não utiliza esse asset. O kit original permanece intacto. A imagem Open Graph legada e a consolidação editorial de metadata continuam pendentes da etapa SEO antes da publicação.

## Validação integrada

### Testes existentes

- Contato: **17/17**, com mocks e sem envio real.
- SEO: **42/42**, infraestrutura intacta.
- Conteúdo: **13/13**, contratos/status intactos.
- Total: **72/72** no Node local **25.0.0**, com `--test-isolation=none` para executar os casos individualmente neste ambiente.
- ESLint global e TypeScript sem emit: passaram. Nenhum package.json/lock foi alterado para adicionar scripts ou dependências.
- Build final `npm run build -- --webpack`: passou, incluindo TypeScript e SSG. Next instalado: **16.1.5**. Seu isolamento padrão usa .next/dev; a limpeza do build preserva dev, cache e lock. O servidor existente continuou respondendo durante/depois do build.
- Warnings existentes: baseline-browser-mapping antigo e MODULE_TYPELESS_PACKAGE_JSON nos testes TS. Não foi alterado type/package para suprimir avisos.
- A versão Node configurada na Vercel não foi confirmada. Validar o runtime alvo e a compatibilidade dos testes TS nativos antes da publicação.

### UI, acessibilidade e rotas

Cinco viewports verificadas: 390×844, 768×1024, 1280×800, 1440×900 e 1920×1080. Em todas: um H1, Inter computada, Flow Mint rgb(102,226,197), CTA dentro da primeira dobra, zero overflow e zero canvas. [Dados](evidence/homepage/visual-checks.json).

Menu mobile: abre, fecha com Escape e retorna foco ao botão. Skip link via Enter foca main#conteudo. Scroll real: 0 → 90 → 180 → 0 px, progresso 0 → 0,5 → 1 → 0, com offsets originais restaurados. [Dados](evidence/homepage/scroll.json).

Com scripts bloqueados por CSP: H1, SVG e link /quote permanecem no HTML e visíveis. [Evidência](evidence/homepage/no-javascript.json). O teste não equivale a mudar a configuração real de JavaScript ou a preferência de movimento do sistema. Reduced motion é tratado em CSS e useReducedMotion; sua mudança real no SO, leitor de tela e dispositivos físicos permanecem pendentes.

/, /quote, /about-us, /services, robots.txt e sitemap.xml retornaram 200; uma rota inexistente retornou 404. O CTA foi seguido no navegador até /quote sem envio de mensagem. Os placeholders de páginas internas não foram reconstruídos.

### Bytes do build

Inventário HTTP dos corpos dos assets referenciados no DOM, com gzip quando disponível. Inclui scripts nomodule/polyfill, fallback src das imagens e favicon; não equivale a waterfall fria, LCP, INP ou perfil de long tasks. A API de inspeção DOM não expõe PerformanceObserver/Resource Timing; nenhuma probe foi incorporada ao bundle.

| Categoria | Bytes | KiB |
|---|---:|---:|
| JS referenciado | 168853 | 164.9 |
| CSS | 12471 | 12.2 |
| Fontes | 60604 | 59.2 |
| Imagens Header + Footer | 32402 | 31.6 |
| Favicon | 64310 | 62.8 |
| HTML | 4675 | 4.6 |

Soma dos corpos referenciados: **335.3 KiB**. A fonte única mede **59,2 KiB**, abaixo de 80 KiB, sem Geist. JS e CSS observados estão numericamente abaixo de 200/30 KiB. O total fica abaixo dos budgets 600/800 KiB, mas a aprovação de transferência fria exige waterfall equivalente e headers. Não foram ampliados budgets. [Detalhes](evidence/homepage/asset-bytes.json).

## SEO, AEO e GEO preservados

lib/seo e content não foram reimplementados nem modificados. Metadata textual atual, canonical, robots, sitemap e redirects foram preservados: a homepage continua index,follow e presente no sitemap. Não foi ligado buildRouteMetadata("/") enquanto / permanece existing, evitando noindex acidental; não foi ligado um sitemap baseado em zero rotas published. A estratégia aprofundada em Markdown continua obrigatória antes de publicar, com reconciliação da entidade e paridade entre conteúdo visível e JSON-LD. A implementação visual não dependeu dessa conclusão.

## Contato e segurança

A entrega real local via Resend foi confirmada pelo responsável e registrada em CONTACT-INTEGRATION.md e AGENT-HANDOFF.md. Não houve novo envio, nova integração, leitura/cópia/hash de .env.local nem exposição de credenciais. .gitignore continua protegendo o arquivo. API/serviços de contato e seus 17 testes foram preservados. Reply-To manual, UI do formulário, antispam distribuído, Vercel e homologação de produção continuam pendentes. **P0 de produção permanece aberto.**

## Pendências e próximas tarefas

1. Revisar visualmente a homepage real em localhost:3000 e o F decorativo.
2. Receber e reconciliar a estratégia final de SEO/AEO/GEO antes da publicação, incluindo metadata/OG, status de rotas e dados estruturados.
3. Aprovar textos propostos antes de implementar/publicar as próximas seções; não publicar Alfa Tabelas sem autorização.
4. Conectar formulário somente quando autorizado; validar Reply-To e concluir proteção distribuída/configuração/homologação em produção.
5. Validar LCP, INP/CLS, long tasks e transferência fria; Safari/Firefox, dispositivos reais e reduced motion do sistema; conferir favicon 16 px e vetor mestre.

Sem commit, push, merge, deploy, instalação de dependências ou nova worktree. Servidor de desenvolvimento original mantido ligado; servidores temporários 3001/3002 usados apenas para QA e encerrados ao final.


## Etapa 2 — homepage completa para revisão local

- Trabalho realizado em `/home/augusto/landing-page-fluxo`, branch `feat/fluxo-2.0-homepage`, sem nova worktree/branch/clone, commit, push, merge, deploy ou dependência. Servidor original PID 15594/cwd principal preservado em **http://localhost:3000/**. Fast Refresh revalidado: blur 18→19→18 px refletiu no DOM sem reload; log de atualização em 32 ms. Build otimizado não substitui o servidor de desenvolvimento.
- F Systema: espinha, braço e travessa convergem em fases sobre os primeiros 300 px de scroll. Verificação final 0→162→324→0 px: progresso 0→0,54→1→0 e offsets finais zerados/restaurados. Motion Values de `useScroll/useTransform` dirigem transformações SVG diretamente, sem render React a cada frame ou pacote completo de features de `motion`. Reduced motion recebe composição unida; CSS mantém fallback. Scrollbar nativa fina, com cores institucionais e fallback forced-colors.
- HomeExperience permanece composição server. HomeSections organiza empresas, carrossel de soluções, destaques, CTA, reviews preparados, processo, FAQ e formulário. Footer autoral reaproveita BrandLogo e a assinatura aprovada.
- Orientação posterior do responsável: **apresentar como empresas, com pouco detalhe por enquanto**. Korus, UNE, Zions Vision e Alfa Tabelas estão na apresentação; Alfa Tabelas/UNE/Korus aparecem nos destaques sem narrativa de projeto, métricas ou resultados fabricados. Logotipos oficiais dessas empresas não foram inventados. Aprofundamento será feito posteriormente.
- Conteúdo novo em `content/home-sections.ts`. Propostas comerciais, empresas e placeholders aparecem apenas no preview `NODE_ENV=development`. Build publicado confirmou somente Hero aprovado e formulário, sem propostas/empresas/depoimentos pendentes, sem links para seções ausentes. `getPublicProjects` e a autorização pendente de Alfa Tabelas permanecem intactos. Nenhuma query string libera o preview. Reviews exigem autorização com evidência; dados vazios não geram pessoas/falas/fotos fictícias. Interface aceita foto, cargo, empresa e autoria quando confirmados.
- Reutilizados: Header/Hero/BrandLogo/MobileNavigation, Button, Footer, conteúdo methodology/FAQ, seletores e contratos de contato. Button estendido com type/disabled preservando variantes. ContactOptions agora aponta ao formulário existente na homepage e mantém canais diretos. Destino central de contato agora é `/#contato`.
- Novos componentes justificados: SectionShell/SectionHeader (semântica e espaçamento comuns), HorizontalScroller (scroll nativo, snap, teclado, botões e linha de progresso compartilhados por soluções/reviews), CompanyCloud (lista de empresas), CaseHighlightCard (destaques e campos futuros), ReviewCarousel (apresentação de depoimentos autorizados), ProcessTimeline (jornada), FaqAccordion (details/summary com expansão nativa e animação CSS progressiva), ContactSectionShell (CTA), ContactForm e submit-contact (estado de UI/transporte). HomeSections faz apenas composição. Componentes legados ServicesSection/Testimonials/FaqSection não foram promovidos: possuem copy inline e depoimentos/promessas não confirmados, sem contrato adequado à camada editorial; foram preservados como arquivos, sem consumidores novos.
- Formulário conectado ao `POST /api/contact` existente: limites e serviços do contrato, campos obrigatórios, honeypot, loading/bloqueio de duplicação, erros com descrições/foco, valores preservados na falha, sucesso somente após HTTP válido + ACCEPTED + accepted_by_provider; reset somente no sucesso. Status anunciado e canal alternativo `/quote`. Nenhuma API, credencial ou implementação Resend refeita. **Nenhum envio real feito.**
- QA da UI com proxy temporário isolado que interceptou todos os POSTs, sem encaminhamento para a API real: loading, 422 com foco/descrição do e-mail, 429, 502 e sucesso simulado. Quatro POSTs exclusivamente na fixture. Não confundir esse teste com confirmação de entrega por Resend. A evidência real anterior continua sendo a informada pelo responsável.
- Otimização adicional: NotFound legado carregava features completas de animação no boundary da homepage. Transformado em componente server estático com cores/tipografia atuais e link de retorno funcional; eliminados seus loops decorativos. Rota inexistente continua 404 e retorno à home foi verificado.
- Verificações: **87/87 testes** (17 contato + 42 SEO + 16 conteúdo + 12 UI/transporte/gates), lint e TypeScript passaram; build webpack final passou. Cinco resoluções (390/768/1280/1440/1920), um H1, Inter, scrollbar thin, sem overflow horizontal positivo e campos do formulário dentro da largura. Carrossel testado com botões e Home/End no mobile; FAQ, menu/Escape/foco e bloqueio de formulário vazio verificados. Rotas existentes retornaram 200; rota inexistente 404. Sem erros no console na inspeção final.
- Bytes HTTP do build referenciados no DOM, incluindo polyfill nomodule e imagens fallback: JS **178061 bytes (173,9 KiB)**, CSS **15146 (14,8 KiB)**, fonte **60604 (59,2 KiB)**, imagens Header/Footer **29085 (28,4 KiB)**. JS/CSS/fontes abaixo dos budgets; a primeira medição de 207 KiB JS foi corrigida, sem ampliar limite. Incluindo favicon e HTML, os corpos referenciados somaram **344,9 KiB**. Inventário não substitui waterfall fria, CWV, INP ou medição de long tasks. Evidências e lista exata de arquivos em `docs/evidence/homepage-phase2/`.
- Infraestrutura protegida preservada: lib/seo, lib/contact, app/api, content original, package/lock e .gitignore. .env.local não foi lido, copiado, hashado nem modificado. Metadata/canonical/robots/sitemap atuais preservados, homepage index,follow. Sem redirects para rotas futuras ou integração antecipada da estratégia final.
- Pendências: revisão artística no localhost; aprovação editorial/associação pública e ativos das empresas; depoimentos autorizados; estratégia final SEO/AEO/GEO e metadata/OG; runtime Vercel, Reply-To manual, antispam distribuído, homologação/produção; CWV/long tasks/waterfall, reduced motion real do SO, Safari/Firefox e dispositivos físicos. Sem leitor de tela físico testado. **P0 de produção continua aberto**; UI local integrada não equivale a publicação/homologação.
- Próxima tarefa: revisar o resultado real em `/`, incorporar ajustes de arte e documentos estratégicos, integrar conteúdo validado posteriormente sem reconstruir a composição. Não inventar detalhes de empresas nem refazer backend.

A referência editorial pública consultada foi [Beyond the Bytes](https://beyondthebytes.com.br/), para ritmo de seções e hierarquia. Nenhum depoimento, case, resultado ou ativo desse site foi importado.

## FLX-HOME-02B — Tool Wheel com quatro empresas — 29/11/2026

### Estado e escopo

Implementado diretamente no checkout principal, branch `feat/fluxo-2.0-homepage`, em **http://localhost:3000/#parceiros**, com Fast Refresh. Sem worktree, branch, clone, instalação, commit, push, merge ou deploy. O servidor 3000 existente foi preservado. Somente empresas/experiências/impacto foram alterados. Header, Hero, escultura, soluções, cases, reviews, processo, FAQ, formulário, Footer, SEO e API de contato foram preservados. Comparação SHA-256 de 44 arquivos protegidos: nenhuma mudança (`evidence/home02b/change-manifest.json`). Não houve leitura de `.env.local`, acesso a credenciais ou envio de contato.

A primeira versão clara com cards retangulares foi **rejeitada artisticamente** pelo responsável e substituída nesta sessão. `evidence/home02/` é histórico dessa tentativa, não representa a entrega atual. A aprovação visual/funcional da **02B continua pendente**. Não avançar à FLX-HOME-03.

### Base efetiva e adaptação do original

O componente React e sua demonstração foram fornecidos pelo responsável; a demonstração pública também foi observada. Código base: **Tool Wheel by Louis Studios**, [referência original](https://21st.dev/@louisstudios/components/tool-wheel), licença MIT verificada e aviso integral em `THIRD-PARTY-NOTICES.md`. Nenhum pacote shadcn foi instalado. Não foram promovidos os ícones de exemplo nem a marca LS.

A implementação atual reaproveita efetivamente a matemática e o desenho do original: `rotAt`, `goTo` por menor caminho, `commitActive`, `easeInOutQuad`, pull de 10,5 unidades, discos de raio 36, ampliação 1,735, hub de raio 62,5 e halos de raio 69,5. Ciclo **2,2 s**, rotação **14,53/30 s**, lead **15,07/30 s**, troca no progresso **0,518**, escala **9,5/30 s**. Mantidos os sete tracks e suas máscaras de 66 frames, hash dos caracteres e cometa de 12 segmentos/30 unidades que passa pelo hub → conector → halo inferior → conector.

Adaptação geométrica necessária: quatro representantes reais únicos em **360/n = 90°**, em vez de índices repetidos a 25,58°. A circunferência inteira precisa acomodar também a marca ao norte. Foi estendido o box original de **939×698 para 939×1120**, com translação vertical comum de **420 unidades** para a geometria. Raio circular **391**, centro relativo **180**, hub **347**, foco **560,5** e suas relações internas continuam os originais. Isso mostra as quatro marcas inteiras sem repetir, cortar ou sobrepor o cabeçalho. O frame fica mais alto que o original; esta é uma diferença explícita da adaptação para quatro elementos visíveis. Largura máxima local: 760 px, com escala proporcional e compensação da altura real do título no mobile.

Cores e Inter consomem os tokens definitivos. A superfície usa Obsidian/Deep Mineral e os discos claros Mineral White; marcas criadas para fundo escuro mantêm esse fundo e suas cores originais. O símbolo oficial PNG 01 permanece fixo no hub, sem wordmark ou app icon. Imagens HTML semânticas acompanham os centros do Canvas e permanecem na orientação correta. Não há WebGL.

### Componentes, contratos e consumidores

| Responsabilidade | Implementação / contrato |
| --- | --- |
| Composição server reutilizada | `HomeSections`, `SectionShell`, `SectionHeader`. Só o bloco `#parceiros` mudou; segue preview editorial. |
| Apresentador reutilizado e adaptado | `CompanyCloud({items, stage, heading})`: transforma dados em visuais e artigos server; compõe a experiência genérica. Único consumidor atual: HomeSections. |
| Marca compartilhada estendida | `BrandLogo` ganhou `variant="symbol"`; assinatura default e `surface` preservados. Header e Footer continuam no contrato anterior, arquivos intocados. Novo consumidor: hub da órbita. |
| Orbital genérico novo | `MineralOrbit({id,label,items,hub,heading,labels,reduceMotion?})`. Item: `{id,name,visual,information,surface?}`. Não conhece empresas, direitos ou conteúdo institucional. Pausa/reprodução, anterior/próxima, setas, disclosure, clique/toque, Escape e foco. |
| Hub/fallback novo | `OrbitHub({children})`: símbolo e geometria SVG estática alternativa. Canvas fica `aria-hidden`; informação e imagens são HTML. |
| Física/renderização separadas | `tool-wheel-geometry.ts`: constantes e funções puras do original; `orbit-controller.ts`: timeline e lifecycle; `tool-wheel-painter.ts`: Canvas 2D. Essa separação permite testar a matemática sem Canvas ou navegador. |
| Lifecycle reutilizável novo | `useMotionActivity(ref, reduceMotion?)`: viewport, visibilidade da aba e media query viva; controle externo só pode reduzir movimento. Compartilhado com AnimatedCounter. |
| Impacto independente novo | `ImpactMetrics({items})`, estrutura única com três variantes reais: Obsidian, Deep Mineral, Mineral White. Sem dependência do renderizador orbital. |
| Contador novo | `AnimatedCounter({value,prefix?,suffix?,reduceMotion?})`: valor final server-rendered/semântico e cópia visual `aria-hidden`; anima somente valores confirmados, uma vez ao entrar na viewport. |

Os controles usam a linguagem/estilos existentes de `HorizontalScroller`, restritos por seletores locais. Não existe GlassSurface/Container separado adequado neste checkout: não foram inventados wrappers ou sistemas paralelos. Button, HorizontalScroller e consumidores de outras seções não foram modificados. `mineral-motion.ts` só recebeu configuração independente do contador; o objeto do Hero foi mantido. Tokens novos ficam em `styles/mineral-orbit.css`, escopados em `.flow-partners`; cores derivadas da paleta oficial, sem alteração em `styles/design-tokens.css`, `styles/mineral.css` ou `styles/home-sections.css`. Coordenadas, tempos e proporções artísticas do original ficam centralizados no módulo geométrico.

### Conteúdo e ativos

`content/home-sections.ts` contém título/descrição propostos. `content/company-experiences.ts` contém contratos, quatro empresas, logos de revisão, relações, autorização, copy de interação e métricas. A lista de nomes reutiliza `homePartners`; ordem dos cases existentes preservada.

Quatro logos reais disponíveis:

- `/companies/alfa-tabelas/logo.png` — arquivo local copiado byte a byte.
- `/companies/une/Logo.jpg` — adicionado pelo responsável durante a sessão, preservado.
- `/companies/korus/logo.svg` — arquivo local copiado; somente quatro paths, sem scripts/referências externas/foreignObject.
- `/companies/zions-vision/logo.webp` — arquivo local copiado byte a byte.

Imagens opcionais futuras: `/companies/<slug>/experience.webp`. Instruções em `public/companies/README.md`. Nenhuma logo foi desenhada/recolorida. Ativos `reviewOnly` podem aparecer em preview com autorização ainda pendente; não liberam produção. Para publicar a associação são necessários status aprovado, segmento/descrição completos, relação correta aprovada, consentimento com evidência e logo com autorização própria. Imagem e link têm gates separados. Não foram inventadas classificações de cliente/parceiro/startup/experiência profissional.

Métricas: contrato inclui `id`, `value`, prefixo/sufixo, unidade, título/descrição, período, fonte, escopo, aprovação e variante. Publicação/contagem exige número finito não negativo, status aprovado, fonte/período/escopo e evidência da aprovação. Zero confirmado é válido. Os três slots atuais mostram **Em validação** apenas no preview, sem números fictícios. A contagem não foi ensaiada no navegador com dados reais porque ainda não existem valores confirmados.

### Verificações finais

- **94/94 testes**, lint e TypeScript passaram. Build final `npm run build -- --webpack` passou com SSG e TypeScript. Avisos informativos preexistentes: baseline-browser-mapping e MODULE_TYPELESS_PACKAGE_JSON.
- Comando de testes: `node --import ./content/__tests__/register.mjs --test --test-isolation=none content/__tests__/*.test.ts tests/home/*.test.ts lib/seo/__tests__/*.test.ts tests/contact/*.test.mjs`. Contato exclusivamente com mocks, sem e-mail real.
- Novos testes verificam quatro representantes únicos, pull/escala originais, continuidade no fechamento do ciclo, duração/lead/troca originais, seleção manual/reduced motion, continuidade do sinal, sete máscaras de 66 frames e gates de associação/mídia/métricas.
- Navegador real: **320/390/768/1280/1440/1920 px**, quatro logos inteiras dentro do componente, um H1, três métricas e zero overflow horizontal. `responsive.json` registra dimensões reais; capturas desktop/mobile em `evidence/home02b/`.
- Autoplay real: **01→02 em 2,4 s**; foco/hover mantiveram 02 por mais 2,4 s. Clique em Korus levou a marca ao slot inferior e ampliou **58→101 px**. Escape fechou o card e manteve foco na marca. Nenhum erro/aviso novo no console após reload final.
- Fallback via proxy temporário com CSP `script-src 'none'`: Canvas oculto, SVG visível, controles JS ocultos e disclosures nativos funcionais; abrir Korus fechou o disclosure anterior. Não equivale a teste físico de leitor de tela ou a alterar a configuração real de JavaScript do navegador.
- `/`, `/quote`, `/about-us`, `/services`, `/robots.txt`, `/sitemap.xml`: 200; rota inexistente: 404. Servidores temporários de QA não substituem o servidor de Fast Refresh 3000.

### Desempenho e limites de medição

Inventário final HTTP de corpos referenciados pelo build, gzip solicitado, incluindo polyfill nomodule, fallback de imagem e favicon (`evidence/home02b/bytes.json`): **JS 183.439 B / 179,1 KiB**, **CSS 17.158 B / 16,8 KiB**, **fonte 60.604 B / 59,2 KiB**, imagens Header/Footer **29.085 B**. Total com HTML/favicon: **360.546 B / 352,1 KiB**. Em relação ao registro anterior da etapa 2: JS **+5.378 B**, CSS **+2.012 B**. Budgets não ampliados. A seção pendente e os placeholders continuam ausentes no HTML de produção; a medição não representa o custo de runtime da órbita em uma futura versão editorialmente publicada.

O desenho usa um Canvas 2D com DPR limitado a 1,5. O RAF é cancelado quando pausado/oculto/fora da viewport e retomado sem salto de tempo. A timeline atualiza React somente na troca de item/estado de movimento; posições, escala e imagens são dirigidas por refs, sem setState por frame. Listeners, observadores e RAF têm cleanup. Navegação manual pode completar a própria transição durante foco, sem reiniciar autoplay.

**Não medidos:** custo real CPU/GPU/frame ou long tasks do Canvas, waterfall fria, CWV p75/INP/LCP/CLS, teste físico touch/leitor de tela, mudança real de reduced motion do SO e Safari/Firefox. O teste unitário cobre a alternativa instantânea; a media query dinâmica/controle externo estão implementados. Não declarar aceite técnico completo desses itens. P0 de produção e estratégia final SEO/AEO/GEO permanecem como estavam.

### Arquivos desta sessão

Modificados: `components/home/HomeSections.tsx`, `components/sections/CompanyCloud.tsx`, `components/brand/BrandLogo.tsx`, `components/motion/mineral-motion.ts`, `content/home-sections.ts`, `docs/AGENT-HANDOFF.md`, `docs/HOME-IMPLEMENTATION.md`, `docs/THIRD-PARTY-NOTICES.md`.

Novos: `components/ui/MineralOrbit.tsx`, `components/ui/OrbitHub.tsx`, `components/ui/AnimatedCounter.tsx`, `components/sections/ImpactMetrics.tsx`, `components/motion/useMotionActivity.ts`, `components/motion/tool-wheel-geometry.ts`, `components/motion/tool-wheel-painter.ts`, `components/motion/orbit-controller.ts`, `content/company-experiences.ts`, `styles/mineral-orbit.css`, `tests/home/company-experiences.test.ts`, `tests/home/orbit-controller.test.ts`, `public/companies/README.md`, três cópias de logos e a logo UNE fornecida pelo responsável. Evidências atuais: `docs/evidence/home02b/{desktop-1440.jpg,mobile-390.jpg,mobile-info-390.jpg,impact-1440.jpg,no-js-390.jpg,no-js.json,responsive.json,interaction.json,checks.json,bytes.json,change-manifest.json}`. Tentativa anterior: `docs/evidence/home02/`, preservada como histórico rejeitado. Manifesto registra a origem externa da logo UNE.

## FLX-HOME-02C — Tool Wheel + Glass Spotlight — 29/11/2026

### Entrega local e composição

Vigente em **http://localhost:3000/#parceiros**, na branch `feat/fluxo-2.0-homepage` do checkout principal. A tarefa 02B do outro chat já estava concluída ao iniciar as edições. Nenhuma worktree/branch/clone, dependência, commit, push, merge ou deploy. Não avançar para FLX-HOME-03 antes da aprovação visual do responsável.

`HomeSections` compõe o cabeçalho existente e uma grade 55/45 (descontado o gap): roda à esquerda e três indicadores horizontais, empilhados, à direita. Até 800 px a composição fica vertical, roda primeiro. O limite de 800 px é uma condição local de composição desta seção: evita comprimir os quatro alvos orbitais e a coluna de indicadores; não altera breakpoints de Header/Hero nem outros consumidores. Removidos moldura Canvas/SVG, barra inferior, anterior/próxima, contador e textos de estado/instrução; o único controle visível é o botão discreto de pausa/reprodução de 44 px. Setas, foco, Escape e disclosures continuam funcionais.

Avisos editoriais saíram da seção, dos cards contextuais e da faixa global de preview que antecedia a seção. Conteúdo e gates continuam em `content/`; nenhuma autorização foi promovida. Cards contextuais mostram somente campos disponíveis; não anunciam revisões internas. Demais seções permanecem no estado anterior.

### Reutilização, responsabilidades e consumidores

- Reutilizados: `SectionShell`, `SectionHeader`, `BrandLogo`, `AnimatedCounter`, `useMotionActivity`, geometria e painter do Tool Wheel. Sem alteração em seus contratos, exceto a extensão controlada da timeline abaixo.
- Modificados: `HomeSections` (composição), `CompanyCloud` (campos contextuais presentes), `ImpactMetrics` (lista vertical usando `MetricCard`), `MineralOrbit` (controle discreto e pausa por contato touch), `OrbitHub` e painter (retirada do frame), timeline (continuidade). O único consumidor atual da órbita permanece `CompanyCloud`; do Spotlight, `MetricCard`; dos indicadores, `HomeSections`.
- Novo `SpotlightCard`: superfície óptica compartilhada, independente de empresas, métricas e conteúdo. Não havia GlassSurface/Spotlight equivalente no checkout. Justifica a ilha client necessária para eventos do ponteiro, sem tornar seção/página inteira client.
- Novo `MetricCard`: apresentador server específico de dados, validação de número e fonte/período/escopo; compõe a superfície, sem duplicar iluminação. O contador continua recebendo exclusivamente valores confirmados.
- Novo CSS compartilhado `styles/spotlight-card.css`, importado uma vez pelo módulo. Tokens `--fluxo-spotlight-*` em `styles/design-tokens.css`: três superfícies reais, preenchimento mineral, intensidade, raio do foco, espessura de borda, largura/blur do halo. Cores, tipografia, radius, espaçamentos e transições reutilizam a fundação oficial. Dimensões dos pequenos grafismos ficam isoladas como direção artística. Nenhuma cor institucional nova.

### Contrato de SpotlightCard

`children: ReactNode`, `className?: string`, `variant?: 'obsidian' | 'deep' | 'white'` (default obsidian), `intensity?: number` (0–1; default token .85), `spotlightSize?: number` (raio em px; default token 240), `enabled?: boolean` (default true). Dimensões pertencem ao layout consumidor, sem aspecto ou tamanho vertical fixo. A variante white utiliza Mineral White/Silver Mist como névoa sobre o vidro escuro, preservando hierarquia e contraste dos três indicadores.

Exemplos de composição futura (não foram criados consumidores antecipadamente):

```tsx
<SpotlightCard className="service-card"><ServiceContent /></SpotlightCard>
<SpotlightCard variant="deep" intensity={0.7} spotlightSize={280}>
  <ProjectContent />
</SpotlightCard>
<SpotlightCard enabled={false}><StaticContent /></SpotlightCard>
```

Referência efetiva: GlowCard/Spotlight Card de Hossain Jahed/EaseMize, fornecido pelo responsável. A superfície preserva três comportamentos: gradiente radial no vidro, borda mascarada com campo mineral e núcleo claro menor, halo de borda mascarada e desfocado externamente. Os três usam as mesmas coordenadas locais. As capturas de cantos opostos mostram o deslocamento da luz. Saída do ponteiro reduz opacidade pela duração compartilhada de 180 ms. Não é box-shadow global de hover.

Eventos locais `pointerenter/move/leave/cancel`, coordenadas relativas ao bounding rect e escrita direta de CSS custom properties; nenhum setState por frame, listener global de pointermove, CSS por instância, background fixed, mudança horizontal de hue ou touch-action none. Em touch/coarse/no-hover/reduced motion, o vidro estático preserva legibilidade; masks sem suporte removem borda dinâmica/halo e preservam a superfície. Sem animação permanente nos cards. Atribuição e pendência de confirmação da licença exata estão em `THIRD-PARTY-NOTICES.md`; não inferir MIT.

### Movimento e métricas

A alteração deliberada de timing substitui o dwell de 2,2 s + deslocamento curto pela progressão contínua de um quarto de volta a cada 2,2 s (volta completa de 8,8 s). Geometria circular, quatro logos, orientação, ampliação 1,735, pull, hub, cometa e máscaras originais foram preservados. A timeline mantém interpolação/menor caminho na seleção manual e transição de escala original. A velocidade tem rampa de 180 ms ao pausar/retomar; a posição e o tempo acumulados não são reiniciados. Nenhuma lógica contínua foi promovida para outras seções.

Hover/foco/contato touch/disclosure/controle pausam a roda. Os cards são irmãos da região orbital; interagir neles permite que a roda siga. Aba oculta e ausência de viewport cancelam RAF pelo lifecycle existente. Reduced motion usa posicionamento instantâneo. Controller/observers/RAF possuem cleanup. O teste unitário de seleção a partir de ângulo fracionário evita alvos fracionários no settle, inclusive após voltar pela direção negativa.

Ordem atual: Dados consultados, Usuários ativos, Melhorias entregues. Nenhum número inventado: o preview apresenta “—”, com descrição acessível “Valor não disponível”. Produção continua exigindo aprovação com evidência, valor finito não negativo, fonte, período e escopo. Os três slots propostos não são renderizados no HTML de produção. Prefixo/sufixo, fonte e período aparecem quando os dados forem confirmados.

### Verificação técnica

- **95/95 testes**, `npm run lint`, `npx tsc --noEmit` e build final `npm run build -- --webpack` passaram. Avisos informativos preexistentes: baseline-browser-mapping e MODULE_TYPELESS_PACKAGE_JSON. Testes de contato usam mocks, sem e-mail real.
- Comando de testes: `node --import ./content/__tests__/register.mjs --test --test-isolation=none content/__tests__/*.test.ts tests/home/*.test.ts lib/seo/__tests__/*.test.ts tests/contact/*.test.mjs`.
- Testes de timeline foram atualizados para ausência de dwell em 600 frames, pausa/retomada no mesmo ângulo e seleção manual exata a partir de posição fracionária. Geometria, marcas, masks e gates editoriais seguem cobertos.
- Navegador real: **320/390/768/1024/1280/1440/1920**, sem overflow horizontal, quatro logos dentro do canvas, cards verticais no mobile e à direita em desktop. Escape fechou informações e manteve foco em Korus; ArrowRight selecionou Zions Vision; botão de pausa/reprodução funcionou.
- Oito amostras a intervalos de 150 ms mostraram deslocamento em todas as amostras. Após interação na roda, duas amostras separadas por 500 ms tiveram transformação idêntica; ao interagir no indicador, a roda retomou. Essa interação combina hover/foco, sem afirmar instrumentação isolada de cada evento.
- Capturas reais em `evidence/home02c/`: desktop, mobile e Spotlight no canto superior direito e inferior esquerdo. Console final sem erros/avisos. A captura mobile usa viewport menor com mouse do desktop; não equivale a dispositivo touch físico.
- Inventário **local** do build com gzip nível 6: JS **182.982 B (178,7 KiB)**, CSS **17.327 B (16,9 KiB)**, fonte **60.604 B (59,2 KiB)**. Inclui polyfill nomodule. Budgets mantidos; método diferente do inventário HTTP da 02B, sem comparação direta. `bytes.json` lista também tamanhos fonte das imagens, que não equivalem à transferência HTTP otimizada. Transferência inicial total/fria e imagens da dobra mobile não foram medidas novamente. A seção pendente não aparece no HTML de produção; os chunks ainda integram o inventário, mas não medem execução futura da seção publicada.
- Não medidos nesta revisão: CWV p75, long tasks/CPU/GPU, reduced motion real do SO, leitor de tela, touch físico, Safari/Firefox, instrumentação real de aba oculta/fora da viewport e fallback sem JS no navegador. Implementação reutiliza o lifecycle/fallback da 02B; não inferir novo aceite dessas condições. **Aprovação artística e aceite técnico são separados; P0 de produção continua aberto.**

### Arquivos exatos e preservação

Modificados: `components/home/HomeSections.tsx`, `components/sections/CompanyCloud.tsx`, `components/sections/ImpactMetrics.tsx`, `components/ui/MineralOrbit.tsx`, `components/ui/OrbitHub.tsx`, `components/motion/orbit-controller.ts`, `components/motion/tool-wheel-geometry.ts`, `components/motion/tool-wheel-painter.ts`, `content/company-experiences.ts`, `styles/design-tokens.css`, `styles/mineral-orbit.css`, `tests/home/orbit-controller.test.ts`, `docs/HOME-IMPLEMENTATION.md`, `docs/AGENT-HANDOFF.md`, `docs/THIRD-PARTY-NOTICES.md`.

Novos: `components/ui/SpotlightCard.tsx`, `components/ui/MetricCard.tsx`, `styles/spotlight-card.css`. Evidências novas: `docs/evidence/home02c/{desktop-1440.jpg,mobile-390.jpg,spotlight-top-right-1440.jpg,spotlight-bottom-left-1440.jpg,responsive.json,motion.json,bytes.json,checks.json,change-manifest.json}`. Manifesto SHA-256 compara o início desta tarefa; confirma preservação de app/infraestrutura, Header/Hero/Footer e ativos. Package/lock preservados. `.env.local` não foi lido/copiado/modificado pela tarefa; o build carrega sua configuração normalmente. Sem backend/SEO/formulário alterado.


## Refinamento atual de conexões — 29/11/2026

Esta seção substitui o comportamento visual/motion da 02C descrito acima. Retomada em **http://localhost:3000/#parceiros**. Escopo autorizado: somente empresas/conexões e indicadores; preservar Header/Hero, outras seções, contato, SEO, package/lock e ativos oficiais. Sem branch/worktree, instalação, commit, push, merge ou deploy.

### Composição e componentes

- Seção branca usando novo token compartilhado `--fluxo-surface-paper: #FFFFFF`. Em desktop (>1100 px), roda à esquerda e três indicadores empilhados à direita; abaixo, roda seguida de indicadores. Retirados moldura, botão de pausa e textos auxiliares da roda/indicadores. Inter e identidade Mineral Flow preservadas.
- Reutilizados/estendidos HomeSections, CompanyCloud, ImpactMetrics, MineralOrbit, MetricCard, SpotlightCard, AnimatedCounter, geometria/timeline/painter e lifecycle existentes. OrbitHub e BrandLogo reutilizados sem modificar seus arquivos/contratos. Único componente/hook novo: `useAnchoredPanel`, responsabilidade distinta de posicionar um painel abaixo de uma âncora móvel, com top layer progressiva e cleanup.
- Hub centralizado; círculos do hub e empresas 25% maiores que o estado anterior (raios 78,125 e 45 unidades), halo 86,875, preservando escala ativa 1,735. Pedido posterior: símbolo FLUXO dentro do hub **mais 20%** (largura 56% → 67,2% do círculo), exclusivamente no consumidor orbital.
- Fundos normalizados por superfície da empresa, compartilhados entre Canvas, fallback CSS e banner de logo: Alfa Tabelas azul **#021954** e UNE preto **#0A0A0A**, amostrados dos arquivos fornecidos. Korus/Zions Vision usam Obsidian. São exceções artísticas locais dos ativos dos parceiros, autorizadas pelo responsável; não são novas cores institucionais FLUXO. PNG/JPG/SVG/WebP originais preservados byte a byte.
- Spotlight existente continua com coordenadas locais, borda mascarada/halo e tokens compartilhados; base Obsidian sob gradientes garante leitura sobre seção branca. Variante white preserva o gradiente mist e números brancos, inclusive +120. Não há novo componente de card nem dependência.

### Interação vigente

- Cada empresa repousa **5 segundos** exatamente na posição inferior conectada ao símbolo; deslocamento suave de **900 ms** até a próxima. Esse pedido posterior substitui a rotação contínua do briefing anterior. Timeline preserva menor caminho na seleção manual, escala original, pull, sinal e caracteres de código. Pausa/retomada tem rampa de 180 ms sem zerar ângulo.
- Mouse sobre espaço vazio da roda não pausa. Hover no círculo abre informações e segura a posição; ao sair, retoma. Painel permanece aberto ao entrar nele (janela de passagem 220 ms), permitindo ler/usar links. Clique/toque fixa o painel e leva a empresa ao foco inferior; fechar/Escape libera seleção. Teclado/setas/foco, aba/viewport/reduced motion e cleanup mantidos. Pausa de acessibilidade por foco continua intencional.
- Painel abre **abaixo da empresa em qualquer ponto da órbita**, não preso ao hub nem ao canto da seção. Largura até 400 px, margem lateral 16 px, distância inferior 12 px; segue a âncora durante movimento/resize/scroll. Popover manual eleva acima do clipping; fallback sem suporte usa posicionamento fixo. Sem loop permanente extra de posicionamento: MutationObserver/ResizeObserver e RAF coalescido por mudança.
- Banner 16:9 preparado para foto real (`image`) e corpo preparado para descrição, segmento, relação aprovada e link autorizado. Nenhuma foto ou informação de mercado foi inventada: enquanto não fornecidas, usa a logomarca real no banner e nome da empresa. O gate editorial e de direitos permanece.
- Valores confirmados pelo responsável no chat: **+2.000.000 dados consultados, +1.997 usuários ativos, +120 melhorias entregues**. Contagem ao entrar na viewport leva **4 segundos**; HTML acessível contém o valor final. Fonte/evidência registradas no conteúdo; período e escopo detalhado não informados, permanecem ausentes. `isConfirmedMetric` exige confirmação com evidência, fonte e número finito não negativo; deixou de exigir os dois metadados não fornecidos. Isso não transforma a data do chat em período de apuração nem aprova associações das empresas. Seção editorialmente proposta continua ausente do HTML de produção.

### Verificação e limites

- **95/95 testes**, lint, TypeScript e `npm run build -- --webpack` passaram. Testes relevantes cobrem hold exato de 5 s, transição, pausa/retomada, seleção reduzida, geometria/máscaras/sinal e gates/valores confirmados. Contato somente com mocks, sem e-mail real. Avisos informativos preexistentes de baseline-browser-mapping/MODULE_TYPELESS_PACKAGE_JSON não foram tratados com instalação.
- Browser real em **320, 390, 768, 1280, 1440 e 1920 px**: sem overflow horizontal, quatro logos, uma coluna até tablet e duas no desktop. Largura computada do símbolo/círculo ~0,672 em todas. Console final sem erros/avisos. Viewport restaurado. Capturas em `docs/evidence/connections-refinement/`; `desktop-final.jpg` é a vista limpa vigente.
- Amostras reais confirmam posições constantes durante dwell, passagem à empresa seguinte e contadores intermediários → finais em ~4,3 s entre as três leituras, coerentes com duração configurada de 4 s. Hover em círculo superior abriu banner sem levar a empresa ao foco; gap medido 12 px, largura 400 px. Mobile: banner 358 px em viewport 390, bordas em 16/374, clique leva Alfa ao foco. Escape fecha; interação fora dos círculos deixa `data-running=true`. Mouse desktop em viewport mobile não substitui touch físico.
- Build local: JS gzip6 **183.324 B (179,0 KiB)** incluindo nomodule, CSS **17.391 B (17,0 KiB)**, fonte raw **60.604 B (59,2 KiB)**; limites mantidos. Inventário de referências do HTML, não waterfall HTTP fria nem CWV. Custos reais de motion/long tasks, CWV p75, imagens da primeira dobra, transferência total, Safari/Firefox, leitor de tela, touch físico e reduced motion do SO não foram remedidos. Loop orbital visível é pedido explícito do responsável; lifecycle/reduced motion continuam limitando execução.
- SHA-256 do início do refinamento confirma **79 arquivos existentes preservados**, incluindo app/infraestrutura, Hero/Header/Footer, package/lock e todos os ativos. Credenciais não lidas nem incluídas no manifesto. Servidor original 3000 preservado. Aprovação artística e aceite técnico seguem separados; SEO final/P0 de produção e autorização pública das empresas continuam pendentes. A licença específica da referência Spotlight continua pendente conforme THIRD-PARTY-NOTICES, sem inferência de MIT.

### Arquivos desta etapa

Modificados existentes no snapshot: `components/sections/ImpactMetrics.tsx`, `components/sections/CompanyCloud.tsx`, `components/motion/tool-wheel-painter.ts`, `components/motion/mineral-motion.ts`, `components/motion/tool-wheel-geometry.ts`, `components/motion/orbit-controller.ts`, `components/ui/MetricCard.tsx`, `components/ui/MineralOrbit.tsx`, `components/home/HomeSections.tsx`, `content/company-experiences.ts`, `styles/spotlight-card.css`, `styles/design-tokens.css`, `styles/mineral-orbit.css`, `tests/home/company-experiences.test.ts`, `tests/home/orbit-controller.test.ts`.

Novo: `components/ui/useAnchoredPanel.ts`. Documentação atualizada: `docs/HOME-IMPLEMENTATION.md`, `docs/AGENT-HANDOFF.md`, `public/companies/README.md`. Evidências e manifesto em `docs/evidence/connections-refinement/`. Nenhuma alteração em BrandLogo/OrbitHub/SpotlightCard.tsx/AnimatedCounter.tsx ou arquivos protegidos nesta etapa.


## FLX-HOME-03 — soluções glass com scroll horizontal — 29/11/2026

### Estado e escopo

Revisão local em **http://localhost:3000/#solucoes**, no checkout principal e branch `feat/fluxo-2.0-homepage`. Somente a composição de soluções foi reconstruída. O pedido posterior do responsável substituiu a ativação principal por hover pela **ativação do card em foco durante o scroll**, e especificou o caminho externo alternado da linha. O sticky acompanha a distância horizontal até a última solução; depois a página segue para os cases. Scroll vertical nativo e reversível, sem capturar wheel ou bloquear a página. Mobile/coarse, reduced motion e viewport baixa que não comporte todo o conteúdo usam overflow horizontal nativo.

Durante esta sessão houve **coedição externa no Hero**: `HeroSection.tsx`, `MineralScene.tsx`, novos `HeroScrollScene.tsx`, `systema-assembly.ts` e estilos/testes associados. Esses arquivos não foram editados por esta tarefa e foram preservados. A nova montagem do Hero altera a altura anterior à seção; o mecanismo de soluções reavalia sua origem por ResizeObserver do body. O aviso de desenvolvimento do Framer sobre container estático foi identificado no `useScroll({target:track})` do novo Hero; a seção de soluções usa `useScroll()` global e origem local. Erro transitório de Fast Refresh em MineralScene foi observado durante a coedição; carga nova não reproduziu esse erro. Não declarar console global sem avisos.

### Referência efetiva e adaptações

Código completo SkewCards / Gradient Card Showcase, de **Le Thanh (@minhxthanh)**, fornecido pelo responsável nesta conversa. [Original](https://21st.dev/@minhxthanh/components/gradient-card-showcase). Preservados: planos separados a **15°**, largura inicial **50%**, posições proporcionais a 50/320 e 20/320, expansão para 230/320, gradiente de **315°**, duplicata difusa com **30px** de blur, vidro frontal com **10px** de backdrop blur, translação lateral de **−25px**, deslocamento interno de conteúdo de **40px**, ritmo de **500ms** e dois blocos nas extremidades. A expansão frontal é equivalente por transformação interna: tamanho externo e distância do carrossel permanecem constantes. O painel é mais escuro para manter contraste sobre a paleta Mineral Flow. Os três gradientes são combinações exclusivamente dos tokens oficiais. A geometria é retangular e cresce intrinsecamente quando o texto precisa de espaço.

O blob original infinito foi convertido em **um ciclo de 2s na ativação visível**; nenhum loop permanente. Ativação também funciona por foco de teclado. O ponteiro sozinho não mantém um segundo card expandido: o gatilho principal segue a orientação posterior de foco por scroll. Não se importaram demos, Lorem ipsum, imagens ou cores de exemplo. Sem instalação de shadcn/GSAP/Lenis/dependências.

Verificação de licença: o código fornecido não contém licença, a página pública não declara licença específica e o registry retornou 403 por autenticação antes do fornecimento pelo responsável. **Não foi inferida MIT**. Atribuição preservada em código e THIRD-PARTY-NOTICES; confirmação específica continua pendente antes da publicação. A seção segue restrita à revisão local por seu status editorial.

### Reutilização e contratos

Reutilizados sem alteração: **SectionHeader**, **Button**, **useMotionActivity**, seletores `visibleSection` e destino `CONTACT_ROUTE`. `HorizontalScroller` foi inspecionado e preservado para reviews: seu contrato de controles/navegação nativa não atende a uma seção sticky com heading persistente e trilha externa. O novo mecanismo tem responsabilidade distinta; não duplica seus botões ou barra. `SectionShell` permanece nas demais seções, enquanto o mecanismo horizontal assume o section/sticky necessário à sua própria altura.

| Componente / função | Contrato e justificativa |
| --- | --- |
| `ServicesSection` (server) | `content: ContentSection<ContentBlock & {category:string}>`. Composição comercial com heading existente e CTAs. Somente HomeSections consome. |
| `ServiceCard` (server) | `id,category,title,description`, `illustration?:ReactNode`, `variant?:mineral/mint/mist`, `cta?:{label,href}`. Apresentação comercial; sem política de publicação ou infraestrutura de contato. |
| `SkewGlassCard` (server/CSS) | `children`, `variant?`, `className?`, `active?`. Óptica reutilizável sem dados de negócio; layout consumidor fornece dimensões. Primeiro consumidor real: ServiceCard. |
| `HorizontalScrollSection` (client) | `id,label,heading:ReactNode,children`, `className?`, `connection?:boolean`, `reduceMotion?:boolean`. Não conhece serviços. Recebe markup server nos slots. CSS custom properties configuram card, gap, gutter, padding e corredor da linha. |
| `ScrollConnectionLine` (client) | `progress:MotionValue<number>,path,width,height`. SVG decorativo fora da árvore acessível, pointer-events none. Traço e ponto usam **o mesmo** progresso do deslocamento. |
| `connectionPath` (pura) | Retângulos medidos + clearance/radius → caminho arredondado alternando abaixo/acima. Separada para testar que nenhum trecho cruza as faces. |

Exemplos de reutilização (documentação, sem consumidores artificiais):

```tsx
<SkewGlassCard variant="mist"><ProjectSummary /></SkewGlassCard>
<HorizontalScrollSection id="projetos" label="Projetos" heading={<SectionHeader id="projetos" title="Projetos" />}>
  {projectCards}
</HorizontalScrollSection>
// Para desabilitar somente essa ilha: reduceMotion={true}.
// Para uma lista sem a linha: connection={false}.
```

### Scroll, linha e acessibilidade

Distância = largura de layout do rail menos largura do viewport. Foi corrigida a medição para usar **offsetWidth**, evitando que o SVG antigo infle scrollWidth num resize desktop→mobile. Altura sticky = **100svh + distância**, sem trechos artificiais. `useScroll/useTransform` e Motion Values escrevem transform/traço diretamente; React atualiza somente geometria/lifecycle, nunca por frame. O card ativo muda somente nas fronteiras de foco. Sem importar o pacote completo de features de `motion`.

A linha sai do meio da lateral direita do primeiro card, desce no vão, passa sob o segundo, sobe entre segundo/terceiro, passa sobre o terceiro, e alterna até entrar na lateral esquerda do último. Cantos arredondados, trilha discreta, preenchimento Flow Mint e ponto luminoso. Retração acompanha o scroll inverso. ResizeObserver recalcula o trajeto a partir dos retângulos reais. A linha é sobreposição absoluta, atrás dos cards, sem aumentar sua largura.

Home/End, setas e Tab revelam as soluções fora da primeira janela. Foco em CTA desloca a página até a posição horizontal correspondente, sem links quebrados. Com teclado nativo e scripts bloqueados, Tab também revelou o último CTA. Reduced motion é uma media query viva via hook existente, com override externo que só reduz movimento. Sem JavaScript: os seis artigos e CTAs estão no HTML, overflow auto, sem sticky longo. Viewports baixas recebem o mesmo fallback se o palco não couber; até 800px de altura há composição desktop compacta, mantendo cards amplos.

### Conteúdo e tokens

Os seis títulos/descrições e a ordem do briefing estão em `content/home-sections.ts`; seção e itens continuam **proposed**, inclusive IA/aplicativos. Os quatro pilares e rotas definitivas em `content/services.ts` não mudaram. Todos os CTAs usam o formulário existente via `/#contato`; ele ainda não oferece pré-seleção por link e não foi modificado. Nenhuma API, query liberando preview ou promessa nova de resultado foi criada.

Tokens acrescentados em `styles/design-tokens.css`: `--fluxo-duration-skew*`, `--fluxo-skew-*` (gradientes, blur, radius, superfície, sombras e deslocamentos/insets da referência). Identidade anterior, tokens do Hero e Spotlight preservados. Dimensões editoriais/geométricas e breakpoints 900/600 e altura compacta 800 ficam isolados nos três CSS da nova responsabilidade. Nenhuma nova cor institucional.

### Verificações e evidências

- Suíte de conteúdo/home/SEO/contato: **98/98 no primeiro fechamento**, incluindo três novos testes (caminho sem cruzar faces em três escalas; zero/um card; ordem e gate editorial). Testes de contato somente com mocks; nenhum envio real.
- Lint e TypeScript passaram; builds webpack passaram. Resultado final integrado e inventário atual em `evidence/home03/checks.json` e `bytes.json`. Aviso baseline-browser-mapping preexistente não foi tratado com instalação.
- Browser real: início, meio, fim e retorno; em 1440×900 o deslocamento máximo é **2284px**, último card inteiramente dentro da janela, traço/ponto completos. Ao voltar, ambos retraem. Tab revelou os seis CTAs com scrollLeft zero no modo sticky. Foco, Home/End e resize desktop/mobile foram conferidos.
- Larguras verificadas por dimensões computadas: **320,390,768,990,1280,1440,1920**, sem overflow horizontal positivo. Não confundir viewport de mouse reduzido com touch físico. Dados em `measurements.json` e `keyboard.json`.
- Reduced motion externo testado temporariamente e restaurado: palco static, native scroll, transições 0s e animações none. Mudança real da preferência do SO não foi feita. Sem scripts: proxy temporário com CSP `script-src 'none'`, todos os POSTs bloqueados, seis artigos server e último CTA revelado por Tab; servidor QA encerrado, 3000 preservado.
- Cargas novas não reproduziram erros transitórios de Fast Refresh. O aviso remanescente de posicionamento do novo Hero pertence à coedição descrita acima; nenhum arquivo dessa tarefa foi alterado para suprimi-lo.

Capturas reais em `evidence/home03/`: `desktop-final.jpg`, `desktop-mid.jpg`, `desktop-end.jpg`, `mobile-final.jpg`, `mobile-end.jpg`, `mobile-320.jpg`, `reduced.jpg`, `no-js.jpg`. São apoio à revisão direta no localhost; **aprovação artística/funcional continua pendente**. Não avançar à FLX-HOME-04.

### Desempenho e limites

Inventário gzip6 de referências do HTML de produção (inclui nomodule), sem ampliar budgets: aproximadamente **181KiB JS, 19KiB CSS, 59,2KiB fonte raw**; valores exatos no JSON. Sem imagem/dependência nova. HTML de produção confirmado sem a seção proposed, portanto esses bytes não validam antecipadamente o custo de runtime de uma versão comercial publicada. Não é waterfall fria nem medição de CWV, long tasks ou GPU. Backdrop/blur são limitados às seis superfícies; animações finitas e lifecycle compartilhado.

Pendentes: aprovação visual e editorial, licença específica, touch/hardware real, Safari/Firefox, leitor de tela, reduced motion do SO, custo real de motion/long tasks e métricas de campo. P0/SEO-AEO-GEO anteriores permanecem abertos.

### Arquivos desta tarefa

Modificados: `components/home/HomeSections.tsx`, `content/home-sections.ts`, `styles/design-tokens.css`, `docs/HOME-IMPLEMENTATION.md`, `docs/AGENT-HANDOFF.md`, `docs/THIRD-PARTY-NOTICES.md`.

Novos: `components/sections/ServicesSection.tsx`, `components/sections/ServiceCard.tsx`, `components/ui/HorizontalScrollSection.tsx`, `components/ui/ScrollConnectionLine.tsx`, `components/ui/SkewGlassCard.tsx`, `components/motion/scroll-connection.ts`, `styles/services-section.css`, `styles/horizontal-scroll-section.css`, `styles/skew-glass-card.css`, `tests/home/scroll-connection.test.ts` e arquivos de evidência em `docs/evidence/home03/`. Manifesto diferencia estas alterações da coedição do Hero. Package/lock, ativos, empresas/roda/indicadores, Spotlight, cases/reviews/processo/FAQ/contato/SEO/Footer não foram escritos por esta tarefa. Sem commit/push/merge/deploy, dependência ou worktree/branch nova.

**Fechamento FLX-HOME-03:** suíte integrada final **107/107** (inclui 9 testes da coedição do Hero); lint/tsc/build webpack e diff-check passaram. JS gzip6 **182.11KiB**, CSS **19.05KiB**, fonte raw **59.18KiB**. Em 1280×720, modo sticky confirmado, último card inteiro, linha/ponto100%. Manifesto: 108 arquivos existentes preservados; modificações externas do Hero separadas. Capturas desktop/mobile finais revisadas. Aprovação artística/funcional pendente.

## FLX-HOME-00 — Systema Genesis (Particle Intro & Hero Transition) — 01/12/2026

- **Escopo**: abertura cinematográfica e tela de carregamento de entrada integrada ao Hero em `http://localhost:3000/`, sem alterar a montagem por scroll existente (`HeroScrollScene` / `MineralScene`) nem as demais seções. Detalhes completos em [handoffs/gemini-systema-genesis.md](handoffs/gemini-systema-genesis.md).
- **Arquitetura**: `HomeExperience` permanece Server Component; `content/site.ts` centraliza `systemaGenesis.message` (`"Tudo começa com uma ideia."`); `systema-assembly.ts` passa a expor `systemaMaterials` e `poseMatrix` como fonte única consumida por `MineralScene` (SVG) e `systema-particle-targets.ts` (Canvas 2D). Novos módulos: `genesis-config.ts`, `particle-engine.ts`, `systema-particle-targets.ts`, `components/ui/particle-title.tsx`, `components/home/SystemaGenesis.tsx`, `styles/systema-genesis.css` e `tests/home/systema-genesis.test.ts`.
- **Comportamento validado**: `Header` oculto desde o byte `0` do CSS até `revealingHero`; convergência fluida contínua desde `t = 0 ms` (sem botão de pular na tela); frase mantida por `≥ 2400 ms` aguardando `document.fonts.ready`, `window load` e decodificação de todas as imagens `<img>` da homepage; metamorfose híbrida das partículas em microfacetas das 5 faces separadas *Systema* sobre transição `Mineral White → Deep Mineral → Obsidian`; e handoff conservador de alpha para `<MineralScene>` em `data-progress="0"`. Pulado automaticamente em navegação interna SPA (`/cases` → `Início`), âncoras (`/#contato`), restauração de scroll e `prefers-reduced-motion: reduce`. Replay de desenvolvimento disponível via `window.__fluxoReplayGenesis()`, `Alt+Shift+G` ou `/?genesis=1`.
