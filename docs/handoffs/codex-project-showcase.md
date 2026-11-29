# FLX-HOME-04 — Project Showcase

Data: 29/11/2026. Checkout `/home/augusto/landing-page-fluxo`, branch `feat/fluxo-2.0-homepage`. Revisão em **http://localhost:3000/#cases**. Sem commit, push, merge, deploy, dependência, clone ou worktree nova. Servidor original preservado. Não avançar à FLX-HOME-05 sem aprovação visual.

## Resultado e direção vigente

A grade anterior foi substituída por um MacBook estável, com navegador, abas UNE/Korus, texto à esquerda e demonstração à direita **dentro da tela**, conforme a orientação mais recente do responsável. Pílulas acompanham discretamente o scroll. O celular usa moldura de iPhone e interfaces recompostas verticalmente. Tablets e alturas insuficientes recebem navegação natural com todos os projetos.

Refinamentos pedidos durante a revisão: moldura preta reforçada em 5 px; tampa inicialmente totalmente fechada; controles decorativos vermelho/amarelo/verde; logos e nomes das abas alinhados à esquerda. Corrigida a primeira perspectiva: ângulo **+90° → 0°**, com origem da perspectiva e da transformação na mesma dobradiça, em y=362,77/400. A tampa se afasta do observador ao abrir, sem a ampliação para a frente que ocorria com −90°. Sua largura converge de 611,92 unidades quando fechada para as 518,52 originais quando aberta. A borda fechada coincide com a largura da base.

O responsável forneceu novas capturas de UNE e Korus. As demonstrações HTML/SVG foram reconstruídas com essas referências: UNE escura/lima, mapa, Casa Aurora, agenda; Korus com papel mineral, lima/laranja, catálogo, caixa e OS para lojas de celulares. Não são screenshots de produção nem sistemas conectados. Sem APIs, iframes, autenticação, dados de clientes, números de desempenho ou resultados comerciais fabricados. Os exemplos são identificados como demonstrativos.

## Arquivos e rastreabilidade

Arquivos existentes modificados nesta tarefa:

- `components/home/HomeSections.tsx`: troca exclusivamente a composição de cases por ProjectShowcaseSection; demais seções intactas.
- `content/types.ts`: campo opcional `Project.showcase` e contrato de apresentação; contratos anteriores preservados.
- `content/projects.ts`: UNE/Korus propostos, autorização pendente; dados da referência e seletor próprio de revisão/publicação. Alfa Tabelas intacta.
- `docs/THIRD-PARTY-NOTICES.md`: autoria, referência e declaração MIT do MacBook.
- `docs/AGENT-HANDOFF.md`: registro de retomada desta tarefa.

Arquivos novos de implementação:

- `components/ui/macbook-pro.tsx`
- `components/ui/iphone-frame.tsx`
- `components/ui/browser-frame.tsx`
- `components/projects/ProjectShowcaseSection.tsx`
- `components/projects/ScrollProjectShowcase.tsx`
- `components/projects/ProjectDescription.tsx`
- `components/projects/ProjectPreviews.tsx`
- `components/motion/project-showcase.ts`
- `styles/device-frames.css`
- `styles/project-showcase.css`
- `tests/home/project-showcase.test.ts`

Novos arquivos documentais: este handoff e os `.jpg`/`.json`/logs em `docs/evidence/home04/` (lista exata em `change-manifest.json`). Manifesto compara SHA-256 de 129 arquivos iniciais, sem arquivos de ambiente; somente os três arquivos existentes de implementação acima mudaram, e os outros 126 foram preservados. Documentos são registrados separadamente.

Reutilizados: SectionHeader, useMotionActivity, Framer Motion existente, logos locais de UNE/Korus via Next Image, tipos editoriais e estágio local da homepage. CaseHighlightCard foi preservado, mas deixa de ser consumidor da homepage. SectionShell/HorizontalScrollSection foram avaliados: seus layouts não comportam um dispositivo estável com troca de conteúdo; não foram alterados. Novos componentes separam dispositivo genérico, navegador genérico, composição server, navegação client, descrição e demonstrações. Nenhum desses dispositivos conhece projetos.

Consumidor afetado: somente a seção `/#cases`. Header, Hero/Systema, empresas/indicadores/roda, soluções, CTA, reviews, processo, FAQ, formulário, Footer, SEO e Resend preservados. Package/lock, manual e ativos originais preservados.

## Contratos de propriedades

| Componente | Contrato |
| --- | --- |
| MacbookPro | SVGProps, `width?`, `height?`, `src?`, `children?`. Contêiner HTML com geometria proporcional fixa 650×400; SVG fornecido preservado em tampa/base. `width` determina tamanho responsivo; `height` é metadado SVG, sem deformar a proporção. `src` é opcional; `children` ocupa a tela HTML. ClipPaths usam useId. |
| IphoneFrame | `children`, `className?`; tela HTML independente. No showcase, a composição responsiva evita duplicar conteúdo entre dispositivos. |
| BrowserFrame | `tabs`, `children`, `label?`; navegador sem conhecimento de projetos. |
| ScrollProjectShowcase | `id`, `heading`, `items[{id,name,logo?}]`, `panels[]`, `reduceMotion?`; itens e painéis têm mesma ordem/comprimento. Zero itens retorna null. |
| ProjectShowcaseSection | `stage?`, padrão published. Composição server e gate editorial antes de renderizar a ilha client. |
| ProjectDescription/ProjectPreview | Projeto tipado e apresentação de dados; registro visual separado em ProjectPreviews. |

Uso mínimo reutilizável:

```tsx
import { MacbookPro } from "@/components/ui/macbook-pro";
<MacbookPro width={1300} height={800}>
  <div>Conteúdo React da tela</div>
</MacbookPro>
```

Os dispositivos importam seus próprios estilos. A composição das demonstrações é renderizada pelo servidor e passada como painéis à ilha de movimento.

## Scroll, acessibilidade e lifecycle

`components/motion/project-showcase.ts` centraliza: abertura nos primeiros 22% do progresso; 620 px/projeto desktop e 360 px/projeto mobile; sticky top 12 px. A quantidade de projetos determina a distância, a seleção e as abas. `projectAtProgress`, `progressForProject` e `macbookLidScale` são funções puras testadas.

useScroll/useTransform/Motion Values atualizam transformações e pílulas, sem setState por frame: React só muda no limite entre projetos. ResizeObserver no body e resize reavaliam origem/medidas após mudanças das seções anteriores; cleanup cancela frame, observer e listener. useMotionActivity trata visibilidade, aba oculta e redução externa/SO. Não há wheel hijacking, body lock, autoplay, loop ou WebGL. Somente o painel ativo fica visível no modo sticky; transição finita de entrada usa duração/easing compartilhados.

Desktop com largura ≥1100 e altura ≥700 e mobile com largura ≤700/altura ≥780 recebem sticky. Em outros tamanhos, reduced motion ou sem JS, todos os painéis seguem no fluxo normal e as guias viram âncoras. No fallback os dispositivos cedem espaço a uma apresentação legível; no mobile os previews mantêm moldura vertical.

Abas com tablist/tab/tabpanel, aria-selected, aria-controls, roving tabindex, setas/Home/End e foco visível. Seleção manual move o scroll para o intervalo correspondente, sem animação de seek que atravesse todos os projetos. Links de progresso funcionam mesmo com a tampa fechada. Conteúdo comercial é HTML semântico e não depende de screenshots. Detalhes expandem autoria/desafio/limitações; o painel pode rolar internamente quando expandido ou quando o espaço compacto não comporta todo o conteúdo.

## Adicionar projetos e screenshots

1. Em `content/projects.ts`, cadastrar Project com `showcase`: categoria, headline, descrição, desafio, solução, participação, relação institucional, features, technologies, logo, demo e opcionais desktopImage/mobileImage/url/cta. Não importar React.
2. Adicionar demo em `components/projects/ProjectPreviews.tsx` ao registro, ou assets locais em `public/projects/<slug>/`. Informar imagens desktop/mobile separadas, com autorização. A pasta de screenshots não foi criada vazia.
3. Validar copy, autoria, vínculo e consentimento. Em produção são obrigatórios **status approved**, **authorization authorized com evidência não vazia** e **reviewOnly false**. proposed/pending/conditional não são promovidos automaticamente.

UNE/Korus: propostos, vínculo/autoria não confirmados, autorização pendente e reviewOnly true. Visíveis somente no estágio de revisão já limitado a NODE_ENV=development pela homepage. Nenhuma query pública libera preview. O seletor getPublicProjects existente não foi enfraquecido. Alfa permanece bloqueada. Não criar rotas inexistentes para CTAs; os CTAs de projeto são opcionais e não foram inventados.

## Estrutura shadcn/Tailwind/TypeScript

O projeto já tem TypeScript, Tailwind 4 via `app/globals.css`, alias `@/*` e pasta `components/ui`. Os estilos definitivos compartilhados continuam em `styles/design-tokens.css` e `styles/mineral.css`; estilos próprios da seção nos dois arquivos novos. Não houve instalação nem necessidade de criar outro diretório de UI.

Não existe `components.json`: a integração manual é compatível com a organização shadcn, mas a CLI não foi inicializada. Se o responsável quiser habilitar futuramente a CLI, a [documentação oficial](https://ui.shadcn.com/docs/installation/next) orienta executar `npx shadcn@latest init` no projeto existente, preservando `@/components/ui`, CSS `app/globals.css` e o Design System FLUXO. Esse comando instala/configura arquivos e, neste repositório, requer autorização explícita. Não é necessário para utilizar este MacBook. Manter UI reutilizável em components/ui evita componentes duplicados por página e mantém imports previsíveis.

## Tokens e licença

Nenhuma alteração em `styles/design-tokens.css` nem na fundação motion compartilhada. A seção consome cores, superfícies, tipografia, espaçamentos, radius, duração e easing existentes. Aliases de contraste e sombra têm escopo local. Materiais do dispositivo e controles macOS são exceções ilustrativas solicitadas; cores UNE/Korus derivam das capturas fornecidas e ficam restritas às demonstrações. Não são novas cores institucionais FLUXO.

[21st.dev / Ali Imam](https://docs.21st.dev/@designali-in/components/macbook-pro) declara MIT License. Atribuição e texto de licença em THIRD-PARTY-NOTICES. Sem imagem Neon Gradients, logos Apple, software de produção ou código das referências de negócios importado.

## Verificação e pendências

Resultados finais e bytes são registrados nos JSON/logs de `docs/evidence/home04/`. Lint e TypeScript passaram, suíte integrada **117/117**; teste novo também cobre largura fechada e limites da tampa. Coleções zero/um/dois/cinco/vinte testadas nas funções da timeline/seletores; a experiência real de navegador foi validada com UNE/Korus (dois projetos), não com vinte interfaces reais.

Capturas reais: desktop 1440×900, compacto 1280×720, amplo 1920×1080, tablet 768×1024, mobile 390×844, 320×740 e 390×600. Ver browser-checks.json para a ordem dos refinamentos. Testados avanço, retorno, liberação natural, seleção direta, Home/End, resize, fallback com CSP script-src none em proxy GET-only e redução externa temporária via prop (restaurada, sem controles de laboratório). Reduced externo mostrou ambos os painéis, sem transform da tampa. Console final sem erros/avisos na inspeção da seção.

Não houve teste físico de touch/leitor de tela, mudança real da preferência de movimento no SO ou Safari/Firefox. LCP/INP/CLS de campo, waterfall fria e atribuição de long tasks não foram medidos; inventário gzip6 do build não substitui essas medições. Nenhum budget foi ampliado. As demos não adicionam imagens além dos logos existentes, nem executam animações simultâneas em painéis inativos.

Aprovação artística/editorial e autorização de publicação seguem humanas. Aceite visual não encerra os P0 de produção/SEO já registrados. Não avançar para outra seção automaticamente.

Inventário do build final (gzip6): JS **184.98 KiB**, CSS **23.3 KiB**; WOFF2 **59.18 KiB**. Abaixo dos budgets 200/30/80 KiB neste método. Gate de publicação confirmado no HTML de produção: sem demonstrações e sem título proposto. A experiência preview não é uma waterfall de produção e permanece sujeita à revisão editorial.
