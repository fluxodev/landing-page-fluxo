# Cases — etapa 01 e refinamentos (30/11/2026)

## Revisão local

Disponível em http://localhost:3000/cases no servidor já existente. Rota canônica aprovada: `/cases`; futuras páginas `/cases/korus` e `/cases/une`, ainda não implementadas. O planejamento SEO e índice documental foram harmonizados de `/projetos` para `/cases`. Sem redirecionamentos, commit, push, merge, deploy, branch, worktree ou instalação de dependências.

Esta entrega substitui a pausa estratégica registrada em `cases-discovery-2026-11-30.md`: o responsável autorizou expressamente implementação e refinamentos locais. Autorizações comerciais e campos editoriais dos projetos permanecem intactos.

## Implementação

- Hero branco editorial, marcas oficiais em planos de vidro assimétricos. Flutuação CSS contínua solicitada pelo responsável, pausada fora da viewport, em aba oculta ou reduced motion por `useMotionActivity` existente. A expressão “oportunidades reais.” recebe marcador da esquerda para a direita ao carregar (1100 ms, atraso 250 ms); reduced motion mostra o grifo final.
- BrowserFrame existente com variante `case`, uma aba e controles decorativos. Sem dispositivo físico. Conteúdo em `content/cases-stage01.ts`; página e apresentadores server, interatividade isolada.
- Korus com narrativa aprovada, dashboard real sanitizado e quatro indicadores na mesma janela. Refinamentos: removidos “Projeto desenvolvido em equipe”, laboratório e legenda de avaliação local. Dashboard ampliado: proporção editorial 40/60 e margens internas menores; largura observada de 698 px em viewport 1440.
- A identificação da equipe foi removida da interface por solicitação, sem adicionar afirmação de autoria exclusiva. O dado histórico permanece no conteúdo para rastreabilidade.
- Indicadores −60%, −40%, +35%, −50% aprovados para avaliação visual integrada pelo responsável. Mantidos sob o título “Metas de referência”, pois não foi fornecida medição de resultado real. Não alteram métricas confirmadas da homepage.
- AnimatedCounter conserva entrada da homepage e acrescenta modo `scroll`, reversível, sinais, percentuais e decimais. DOM é atualizado somente quando muda o texto formatado; sem setState por frame. Valor final acessível separado do número visual.
- ScrollHighlight usa Motion Values e marcador inline com fragmentos de fundo para quebras de linha. Scroll nativo, reversível, fallback final em reduced motion/sem JS.

## Componentes e arquivos

Reutilizados: Header, MobileNavigation, BrandLogo, Button, BrowserFrame, MetricCard, SpotlightCard, AnimatedCounter, GlassPill, tokens e useMotionActivity. SkewGlassCard/Tool Wheel/SectionShell foram avaliados; não promovidos por terem composição/custo desnecessários para esta seção.

Estendidos, preservando contratos anteriores:

- `components/layout/Header.tsx`: activePath e aria-current.
- `components/layout/MobileNavigation.tsx`: activePath.
- `lib/navigation.ts`: Cases no ambiente development; Início mantém `/#inicio`. Produção não aponta para preview indisponível. Footer deriva os mesmos links e mantém seu comportamento de produção.
- `components/ui/browser-frame.tsx`: variant/className opcionais.
- `components/ui/MetricCard.tsx`: modo de benefício, descrição, ícone e contador opcional.
- `components/ui/AnimatedCounter.tsx`: modo scroll e precisão.
- `components/ui/SpotlightCard.tsx`, `styles/spotlight-card.css`: variante paper; white anterior preservada.

Novos:

- `app/cases/page.tsx`
- `app/cases/preview-image/route.ts`
- `components/cases/CasesHero.tsx`
- `components/cases/BrandMotion.tsx`
- `components/cases/KorusCase.tsx`
- `components/ui/ScrollHighlight.tsx`
- `components/motion/counter-format.ts`
- `content/cases-stage01.ts`
- `styles/cases.css`
- `tests/home/cases.test.ts`
- `assets/cases/korus-dashboard.webp`

Documentação: este handoff, descoberta inicial, `docs/AGENT-HANDOFF.md`, `docs/SEO-AEO-STRATEGY.md`, `docs/README.md`; capturas e logs em `docs/evidence/cases-stage01/`. CounterPreview temporário foi removido no refinamento; não é parte da entrega.

## Proteção e imagem

Página retorna notFound fora de development; metadata noindex/nofollow; imagem responde 404 fora de development e usa private/no-store na prévia. Nenhum screenshot foi colocado em public ou cache do otimizador. Originais anexados intocados. Derivado WebP de 13.458 bytes é recorte exato x178/y72/800×333 da captura fornecida: remove identificação da conta, usuário, barra lateral e movimentos recentes; preserva cartões e gráficos sem alterar valores. Logos oficiais preservados.

## Verificação

- Suíte content/home/SEO: **134/134 passaram**, incluindo gates de preview/produção e formato/progresso numérico. Suíte de contato adicional falha por `resend` ausente, condição já documentada antes desta tarefa.
- Lint inicial completo passou; o lint completo ao fechar encontrou 14 erros e 1 aviso em marketing/instagram, arquivos de outra frente surgidos durante a sessão. Lint direcionado aos arquivos desta entrega passou. Revisão 21st final: 8 arquivos, 0 findings. Busca 21st de referência falhou por conexão; implementação fundamentada nos componentes locais e imagens do responsável.
- Typecheck: único erro `TS2307` em `lib/contact/email-service.ts`, pacote resend ausente. Não instalado sem autorização.
- Build webpack tentado: falhou em `mkdir .next/types/app/api` com EPERM. Build de produção completo e orçamento gzip não homologados; não declarar aceite de produção.
- Gate da rota de imagem executado com NODE_ENV=production: HTTP 404.
- Browser real: 1440, 768, 390 e 320 px, sem overflow horizontal. Menu abre e Escape fecha/devolve foco. Imagens carregadas. Movimento das marcas observado running; contadores chegaram aos quatro valores finais e retornaram a zero ao subir. Grifo do título observado em 17,56% durante entrada, duração 1,1s. Sem wheel hijacking.
- Houve erro transitório de CSS HMR durante alterações; reload carregou página corretamente. Aviso Framer sobre container static foi corrigido com posição relativa no scroll root apenas quando a página Cases existe. Logs finais consultados ainda incluíam avisos históricos anteriores à correção; não declarar console historicamente vazio.
- Capturas desktop/mobile em evidence/cases-stage01. Capturas integrais podem mostrar contador em zero quando feitas no topo, pois ele é realmente dirigido pelo scroll; arquivos desktop-case e mobile-indicators registram o trecho dos indicadores.
- Reduced motion/sem JS têm fallback implementado; não houve teste físico de leitor de tela, Safari/Firefox ou preferência do SO. CWV, long tasks e waterfall fria não medidos.

## Retomada

Revisar visualmente `/cases`. Implementar UNE/páginas individuais apenas em etapa posterior autorizada. Publicação depende de confirmação editorial/comercial e resolução das pendências de produção existentes. Preservar todas as alterações locais de outras frentes.
