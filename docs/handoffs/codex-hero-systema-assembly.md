# FLX-HOME-01B — Hero Systema Assembly

Data: 29/11/2026. Entrega local para revisão artística em **http://localhost:3000/**. Diretório `/home/augusto/landing-page-fluxo`, branch `feat/fluxo-2.0-homepage`. Nenhuma worktree/branch/clone, instalação, operação Git de publicação ou deploy. Este é o handoff individual solicitado; documentos compartilhados não foram editados por esta tarefa.

## Resultado

Cinco faces reais reconstruídas do símbolo Systema são distribuídas pelo Hero: rampa superior esquerda, face escura inferior esquerda, braço superior direito, travessa inferior direita e dobra intermediária. A arte ocupa a área completa da primeira dobra, atrás do conteúdo e sem capturar ponteiro. Headline, descrição e CTA continuam vindos de content/, com os mesmos textos/destino; Header, Inter, fundo e cores institucionais preservados.

O visitante controla a montagem por scroll nativo, com estágio sticky. Aproximação e organização usam corredores superiores/inferiores para preservar o texto; as faces perdem rotação/inclinação e convergem ao mesmo referencial de coordenadas. A composição fica estável antes da entrada da seção seguinte. Subir o scroll desmonta o símbolo pelas mesmas posições, sem animação temporal obrigatória. Âncoras podem pular livremente a experiência. Não há interceptação de wheel/teclado, bloqueio do body ou scrollTo na implementação.

## Componentes e responsabilidades

- **Reutilizado sem modificação:** `useMotionActivity`, para viewport, aba oculta e preferência de movimento; `Button`, Header e conteúdo aprovado. Nenhuma lógica do Tool Wheel, indicadores ou soluções foi modificada.
- **Modificado HeroSection:** continua server; mantém o conteúdo institucional no HTML e o compõe dentro do estágio. Único consumidor público do Hero permanece HomeExperience em `/`.
- **Modificado MineralScene:** desenho SVG, materialidade e atualização das cinco faces. Seu único consumidor passa a ser HeroScrollScene. Sem PNG de substituição no último frame, canvas, WebGL ou pacote completo de features de motion.
- **Novo HeroScrollScene:** responsabilidade distinta de medir o estágio e ligar scroll nativo ao progresso. Recebe conteúdo server como children. ResizeObserver acompanha palco, texto e trilho; promessa de fontes, RAF de medição e listeners têm cleanup. Apenas medições mudam estado React; não há setState por frame.
- **Novo systema-assembly.ts:** geometria, pivôs, limites, posições iniciais, rotação, escala, inclinação, intervalos, flutuação, cálculo de layout, pose final canônica e normalização. Material SVG fica isolado em MineralScene.
- **Novo systema-assembly.css:** estilos exclusivos do Hero; consome tokens institucionais existentes. Distância de scroll é passada a partir da configuração. Sem edição em design-tokens.css ou estilos de outras seções por esta tarefa.
- O HorizontalScrollSection da FLX-HOME-03 possui contrato de navegação horizontal próprio. Não foi copiado/adaptado nem alterado; ambos reutilizam a política de lifecycle existente. Uma eventual consolidação de regras de medição pode ocorrer depois, com os responsáveis, sem criar agora um scroller genérico.
- `mineral-motion.ts`, incluindo impactCounterMotion, foi preservado. O antigo export mineralMotion não dirige mais este Hero; foi mantido para não interferir no trabalho paralelo.

## Geometria e coreografia

Referências: manual oficial, especialmente páginas 3/4/8, PNG `01-Simbolo-colorido.png` e contorno `06-Simbolo-contorno.png`. Art-space comum **428×300**, equivalente ao PNG 01. Junções B=(169,89), C=(303,146), D=(169,211); cada face compartilha o mesmo sistema, sem ajuste independente residual na montagem final. Pivôs definem a transformação local; a pose final usa a mesma translação/escala global e rotação/inclinação zero. Não é vetor mestre institucional aprovado.

A máscara unida dos cinco paths teve **IoU 0,98524 (98,5%)** com o alpha do PNG oficial no ensaio descrito em silhouette.json. É uma conferência de silhueta raster, não certificação vetorial, equivalência de cores ou aprovação artística. As pequenas diferenças de curvas/antialias e o vetor mestre permanecem sujeitos à revisão humana.

- Distância adicional: **120svh** desktop e **100svh** até 1100 px. Montagem normalizada atinge 100% até 90% do percurso disponível, com curta sustentação final. Intervalos por face são centralizados e escalonados; não dependem de timers.
- Posição inicial é adaptada à altura livre entre Header/texto e ao espaço abaixo do CTA. Escala considera rotação e skew para manter folga. Mobile mantém a narrativa compacta; fonte responsiva do Hero usa 38–48 px e ajuste 36 px em telas baixas, sem mudar a copy.
- No desktop, destino final à direita; em tablet/mobile, destino abaixo do conteúdo. Viewport muito curta ou sem suporte adequado à cena recebe composição estática e fluxo normal.
- Uma única fonte `useScroll().scrollY` alimenta Motion Values compartilhados. Origem e distância são medidas no trilho real; o cálculo considera diferença entre svh e viewport dinâmico. Isso corrigiu uma retenção de progresso após resize/Fast Refresh encontrada durante o QA. Resize do trilho também recalibra a distância, sem mover a posição do visitante.
- Flutuação ambiente via transforms CSS, com amplitudes locais de 2–5 unidades e ritmos de 8,5–12 s, sem loop JavaScript adicional. Funciona somente no início, visível, aba ativa e sem reduced motion. Ao iniciar o scroll, pausa na fase atual e sua intensidade decai até zero em 30% da montagem; voltar ao topo retoma essa fase. Essa flutuação inicial condicionada é uma solicitação explícita deste brief, não promoção de um loop para outras seções.

## Acessibilidade, fallback e performance

SVG decorativo com aria-hidden e pointer-events:none. Conteúdo comercial server renderizado e foco/âncoras preservados. Reduced motion apresenta a pose final e remove o trecho sticky adicional por media query, enquanto o hook existente acompanha mudanças da preferência. Sem suporte ao modo de cena, o fallback é estático. JavaScript desativado recebe regras noscript para fluxo normal; antes da inicialização, o SVG já representa a forma montada.

Teste por proxy temporário somente GET com CSP script-src none confirmou H1, CTA /#contato, os cinco paths na posição canônica e ausência de flutuação/hidratação. **CSP que bloqueia scripts não equivale à preferência real de JavaScript desativado**; o cenário real de noscript e a troca de reduced motion no SO ainda precisam de conferência manual. O proxy não recebeu POST e foi encerrado.

Sem dependências novas, filtros pesados, WebGL, imagens novas ou ferramentas de laboratório. A atualização de poses escreve apenas transforms/variável de intensidade; não lê layout durante scroll. As leituras de layout ocorrem em resize/fontes. Fora de atividade, a assinatura de atualização da arte é removida e animações CSS ficam pausadas. Existe somente RAF coalescido de medição, encerrado no cleanup.

`source-size.json` contém tamanhos fonte e gzip desses arquivos, **não tamanhos de bundle**. Não foi executado build global, para evitar concorrência com FLX-HOME-03. Os budgets não foram ampliados; JS/CSS/transferência finais da homepage integrada precisam ser medidos num build coordenado. Não se reutilizam números de builds anteriores como aceite desta versão. Long tasks, CPU/GPU, LCP/INP/CLS p75 e waterfall fria não foram medidos nesta tarefa.

## Verificações

- `npm run lint`: passou. Lint específico do Hero após os ajustes finais: passou.
- `tsc --noEmit --incremental false`: passou, sem alteração de tsconfig.
- **24/24 testes**: 13 contratos originais de conteúdo + 11 testes de Systema (cinco faces, frame comum, distribuição em quatro quadrantes, busca reversa, valores finitos, encaixe compacto, fallback curto, sustentação, transformação do pivô, recalibração após resize e viewport dinâmico). Comando: `node --import ./content/__tests__/register.mjs --test --test-isolation=none content/__tests__/content.test.ts tests/home/systema-assembly.test.ts`.
- `git diff --check`: passou. Avisos informativos existentes de baseline-browser-mapping e MODULE_TYPELESS_PACKAGE_JSON não foram tratados instalando dependências ou alterando package.
- Navegador real: 1440×900 nos estados **0 / 25 / 50 / 75 / 100%**; y=0/243/486/729/972 px. Volta pelas mesmas coordenadas e transforms exatamente iguais. Em 1044 px, montagem completa, sticky top 0 e seção seguinte em y=936 (>900); em 1134 px, liberação natural, palco em -54 e próxima seção em 846.
- Matrizes da flutuação tornam-se identidade no final; não há deslocamento residual nas arestas. Amostras no topo mostraram movimento ambiente, e fora do Hero as cinco animações ficaram pausadas. Aba oculta é atendida pelo hook existente; troca real de aba/OS não foi instrumentada de novo.
- **320×740, 390×844, 768×1024, 1024×768, 1280×800 e 1920×1080**: CTA dentro da dobra, sem overflow horizontal positivo, cinco faces e próxima seção abaixo da viewport ao completar. 390×600: fallback estático, sem viagem adicional. Capturas usam a saída nativa do navegador, cujas dimensões em pixels podem diferir ligeiramente do viewport solicitado.
- Regressão de resize: 1440×900 (p=0) → 390×600 (fallback p=1) → janela normal 1280×720 (p=0 e ambiente retomado). PageDown produziu p=0,71116 em y=553; PageUp retornou p=0 em y=0. Sem interceptar essas teclas no produto.
- CTA foi seguido até /#contato e o link da marca retornou à raiz. Nenhum formulário foi enviado. Console final da homepage sem erros. Fast Refresh no servidor principal observado; ao finalizar, janela restaurada e rota / marcada como entrega.

## Arquivos e preservação

Modificados por esta tarefa: `components/layout/HeroSection.tsx`, `components/motion/MineralScene.tsx`.

Novos: `components/motion/HeroScrollScene.tsx`, `components/motion/systema-assembly.ts`, `styles/systema-assembly.css`, `tests/home/systema-assembly.test.ts`, este handoff e `docs/evidence/hero-systema-assembly/`.

Seções de empresas/roda/indicadores/soluções/cards, cases, CTA intermediário, depoimentos, processo, FAQ, formulário, Footer, SEO e Resend não foram editados. Alterações concorrentes observadas em estilos/documentos e HorizontalScrollSection foram preservadas, sem atribuir sua autoria a esta tarefa. O manifesto individual separa esses arquivos dos arquivos do Hero. Credenciais não foram lidas, copiadas, hashadas nem modificadas. Package/lock e ativos oficiais foram preservados. Servidor existente no projeto principal mantido ativo.

## Próxima revisão

Aprovar a experiência artística diretamente no localhost; conferir sobretudo distribuição inicial, ritmo da aproximação e fidelidade do símbolo final. Validar preferências reais do SO, leitor de tela, Safari/Firefox e touch físico. Depois da entrega paralela FLX-HOME-03, coordenar um único build integrado e a medição dos budgets/CWV. Não avançar a outras seções por este handoff. SEO final e P0 de produção permanecem abertos e fora deste escopo.
