# FLUXO 2.0 — Handoff: FLX-HOME-09 | Contact With Globe (`#contato`)

- **Agente responsável**: Google Gemini / Antigravity
- **Data**: `30/11/2026`
- **Diretório / Branch**: `/home/augusto/landing-page-fluxo` (checkout principal) · `feat/fluxo-2.0-homepage`
- **Preview local**: `http://localhost:3000/#contato`
- **Operações Git / Deploy / Dependências**: Nenhum commit, push, merge, clone, worktree adicional, deploy ou instalação de pacotes npm executados. Todas as alterações existentes de outros agentes (`#parceiros`, `#solucoes`, `#cases`, `#conversa`, `#reviews`, `#processo`, `#faq`, Hero e infraestrutura SEO/contato) foram integralmente preservadas.

---

## 1. Resumo da Entrega

Refatoração exclusiva da seção `#contato` da homepage (`FLX-HOME-09`), adaptando a composição `ContactWithGlobe` / `GlobeWireframe` (ScrollX UI / Ahdeetai) para a identidade visual *Mineral Flow* e linguagem *Mineral Glass* da FLUXO, mantendo continuidade de fundo escuro (`Obsidian` `#0B141B`) desde o CTA de 30 minutos (`#conversa`) até o rodapé e preservando integralmente a integração funcional existente com `POST /api/contact` (Resend).

Durante a revisão em tempo real pelo responsável em `localhost:3000`, o botão de pausa sobre o globo foi removido conforme solicitação direta (*"remova esse botão de pause"*), mantendo o globo limpo e com suspensão automática de ciclo de vida.

---

## 2. Componentes Reutilizados, Modificados e Criados

### 2.1. Componentes e módulos reutilizados
- `SectionShell` (`components/sections/SectionShell.tsx`): landmark `<section id="contato" aria-labelledby="contato-title">` em `tone="dark"`, preservando a âncora `/#contato` usada pelo Header, CTAs e `/quote`.
- `GlassPill` (`components/ui/GlassPill.tsx`): reutilizado em `variant="dark"` para a identificação superior `VAMOS CONVERSAR`.
- `SpotlightCard` (`components/ui/SpotlightCard.tsx` + `styles/spotlight-card.css`): estendido de forma retrocompatível com a variante explícita `variant="form"` (baixa intensidade luminosa `--spotlight-intensity: 0.32` e desativação automática em `:focus-within` para nunca competir com o preenchimento dos campos).
- `Button` (`components/ui/Button.tsx`): preservada a identidade institucional (`tone="mineral"`, `variant="arrow"`, `type="submit"`).
- `WhatsAppIcon` (`components/ui/WhatsAppIcon.tsx`) + `conversationWhatsApp` / `whatsappUrl` (`content/home-sections.ts`): reutilizados sem duplicar o número comercial `(19) 92003-6598`.
- `useMotionActivity` (`components/motion/useMotionActivity.ts`): hook compartilhado de visibilidade (`IntersectionObserver`), aba oculta (`visibilitychange`) e `prefers-reduced-motion`.
- Backend `app/api/contact/route.ts` e `lib/contact/*`: preservados 100% intactos (`0` alterações).

### 2.2. Novos componentes e módulos (com justificativas)
1. `components/motion/globe-projection.ts`: motor puro e testável em Node de decodificação TopoJSON e projeção ortográfica esférica 3D com recorte exato no horizonte ($x_1 = 0$), pré-cálculo em `Float32Array` de coordenadas unitárias na esfera e fallback geográfico estático embutido (`STATIC_GLOBE_FALLBACK`). Elimina a necessidade de instalar `d3` (~95 KiB gzip) e `topojson-client`.
2. `components/ui/GlobeWireframe.tsx` + `styles/globe-wireframe.css`: componente compartilhado e reutilizável para páginas futuras da FLUXO, totalmente desacoplado de formulário, Resend e copy institucional. Suporta `className`, `strokeColor`, `strokeWidth`, `graticuleOpacity`, `initialRotation`, `autoRotate`, `rotationSpeed`, `enableInteraction`, `variant` (`"wireframe"` | `"wireframesolid"`), `scale`, `highlightCountryId` e `dataUrl`.
3. `components/contact/ContactChannels.tsx`: Server Component dedicado à listagem semântica dos canais comerciais confirmados a partir da camada `content/`, usando `WhatsAppIcon` e preparado para `Mail` (`lucide-react`) assim que o e-mail comercial definitivo for aprovado.
4. `components/sections/ContactSection.tsx` + `styles/contact-section.css`: Server Component de composição da seção `#contato` (cabeçalho centralizado com destaque em Flow Mint, grid desktop/tablet ~45%/55% e empilhamento mobile orientado à conversão: Headline → Canais → Formulário → Globo).
5. `tests/home/contact-with-globe.test.ts`: suíte automatizada cobrindo decodificação geográfica local, perspectiva das Américas/Brasil, independência de refresh rate, ausência de travessões, governança de canais/soluções e estados de validação/submissão.

### 2.3. Lista exata de arquivos criados e modificados

**Criados:**
- `public/data/geography/countries-110m.json`
- `public/data/geography/README.md`
- `components/motion/globe-projection.ts`
- `components/ui/GlobeWireframe.tsx`
- `components/contact/ContactChannels.tsx`
- `components/sections/ContactSection.tsx`
- `styles/globe-wireframe.css`
- `styles/contact-section.css`
- `tests/home/contact-with-globe.test.ts`
- `docs/handoffs/gemini-contact-with-globe.md`

**Modificados:**
- `components/ui/SpotlightCard.tsx` (adição da variante `form`)
- `styles/spotlight-card.css` (estilos de `.mineral-spotlight--form`)
- `components/contact/submit-contact.ts` (validação client-side espelhada em `CONTACT_LIMITS`, classificação de erros e mensagens humanas definitivas)
- `components/contact/ContactForm.tsx` (composição Mineral Glass com 6 campos, separador pontilhado, honeypot preservado, aviso de privacidade e feedback acessível)
- `content/home-sections.ts` (`contactCopy` definitivo sem travessões, `contactChannels`/`getContactChannels` e `getContactSolutions` sensível a `PublicationStage`)
- `components/home/HomeSections.tsx` (substituição exclusiva do bloco `#contato` por `<ContactSection id="contato" stage={stage} />`)
- `docs/THIRD-PARTY-NOTICES.md` (atribuições e licenças MIT / ISC / Public Domain)
- `docs/AGENT-HANDOFF.md` (registro incremental da seção 21)

---

## 3. Estratégia Técnica do Globo e Dados Geográficos

### 3.1. Otimizações em relação ao componente original
- **Zero novas dependências npm (`0 B` de `d3` / `topojson-client`)**: `package.json` e `package-lock.json` permaneceram intocados. Os `595` arcos costeiros/fronteiriços (`8.246` vértices) são decodificados uma única vez em `Float32Array` de vetores unitários 3D $(X, Y, Z)$, reduzindo cada quadro de rotação a apenas `4` chamadas trigonométricas globais e aritmética linear simples (`< 0,5 ms` por frame, sem qualquer long task `> 50 ms`).
- **Zero `setState` por frame e zero recriação de DOM SVG**: diferentemente do código original (que chamava `setRotation` e `svg.selectAll("*").remove()` recriando `177` `<path>` a cada frame), `GlobeWireframe` mantém elementos `<svg>` e `<path>` persistentes e atualiza diretamente o atributo `d` via `ref` dentro do `requestAnimationFrame`.
- **Perspectiva inicial e estética Mineral Flow**: `initialRotation = [56, 22]` posiciona as Américas (Norte, Central e Sul) e o Brasil (`ISO 076`, com discreto contorno em Flow Mint `#66E2C5`) na cúpula superior iluminada do globo, com traços finos (`0.65px`) em gradiente Flow Mint + Silver Mist, aro ortográfico nítido e fade inferior suave para `Obsidian` (`#0B141B`).
- **Velocidade independente de taxa de atualização e ciclo de vida estrito**: rotação calculada por delta de tempo (`4.2°/s`, com clamp de `100 ms` após retorno de aba em background). O `requestAnimationFrame` é imediatamente cancelado fora da viewport, com aba oculta, sob `prefers-reduced-motion: reduce`, durante arraste horizontal ou no unmount. `touch-action: pan-y` preserva 100% da rolagem vertical nativa no mobile/trackpad.
- **Carregamento sob demanda + fallback estático real**: um `IntersectionObserver` (`rootMargin: "600px 0px"`) carrega `/data/geography/countries-110m.json` apenas ao se aproximar da seção (com cache `Map<string, Promise>` em módulo), evitando transferência na primeira dobra. Antes do fetch, sem JavaScript ou em falha de rede, o SVG já renderiza `STATIC_GLOBE_FALLBACK` com contornos geográficos reais das Américas e do Brasil (nunca um retângulo).

### 3.2. Origem e licença dos dados geográficos
- Arquivo local: `public/data/geography/countries-110m.json` (`107.761 bytes`, `~29 KiB` gzip, `SHA-256: 2516c915867c7baf18ddec727aec46c315541a07cfb3d79a6559b05d5e94eee8`).
- Base cartográfica: **Natural Earth** (`1:110m Admin 0 Countries`) — **Domínio Público**.
- Empacotamento TopoJSON: **`world-atlas@2`** (Michael Bostock) — **Licença ISC**, documentada em `public/data/geography/README.md` e `docs/THIRD-PARTY-NOTICES.md`.

---

## 4. Contrato do Formulário, Soluções e Segurança

- **Endpoint preservado**: `POST /api/contact` (`Content-Type: application/json`), sem qualquer alteração em `app/api/contact/` ou `lib/contact/`, e sem leitura ou exposição de `.env` / `.env.local`.
- **Payload enviado**: `{ name, email, company, phone, service, message, website }` (preservando honeypot `website` oculto com `aria-hidden="true"`, `tabIndex={-1}`, `autoComplete="off"`).
- **Soluções de interesse orientadas por `PublicationStage` (`getContactSolutions`)**:
  - Em `preview` (`NODE_ENV=development` em `localhost:3000`): apresenta as `7` opções comerciais (incluindo `ERP sob medida`, `Aplicativos e plataformas digitais` e `Inteligência artificial e agentes de IA`), todas validadas contra `validateContactPayload`.
  - Em `published` (build de produção): publica apenas os `4` pilares `offering: "approved"` de `content/services.ts` + `Ainda não sei qual solução preciso` (`outro`), impedindo publicação automática de capacidades pendentes.
- **Estados reais e proibição de sucesso simulado**:
  - Confirmação (`"Recebemos sua mensagem! Em breve, entraremos em contato para conversar sobre seu projeto."`) exibida **somente** quando `response.ok && data.ok === true && data.code === "ACCEPTED" && data.deliveryStatus === "accepted_by_provider"`.
  - Bloqueio de duplo envio (`pendingRef` + `fieldset disabled`), preservação integral dos dados preenchidos em qualquer erro, associação acessível de erros por campo (`aria-invalid` + `aria-describedby` + foco automático no primeiro campo inválido) e link direto de contingência para o WhatsApp comercial em falhas de rede/provedor/rate-limit.

---

## 5. Verificações Executadas

| Verificação | Comando / Método | Resultado |
|---|---|---|
| **Testes automatizados** | `node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./content/__tests__/register.mjs --test --test-isolation=none content/__tests__/*.test.ts tests/home/*.test.ts lib/seo/__tests__/*.test.ts` | **`125/125` testes passando** (`0` falhas, incluindo `6` novos testes de `contact-with-globe.test.ts` e `12` de `home.test.ts`) |
| **ESLint global** | `npm.cmd run lint` | **Sucesso (`exit code 0`)** — `0` erros, `0` warnings |
| **TypeScript** | `npx.cmd tsc --noEmit --incremental false` | `0` erros nos arquivos criados/alterados (única mensagem no repositório é o pré-existente `TS2307: Cannot find module 'resend'` em `lib/contact/email-service.ts`, pois `npm install` permanece vedado sem autorização) |
| **Integridade Git** | `git diff --check` | Limpo (`0` erros de formatação/whitespace) |
| **Validação visual e responsiva (`localhost:3000/#contato`)** | `1440×900` (desktop), `768×1024` (tablet), `390×844` e `320×800` (mobile) | `0` erros de console, `0` overflow horizontal em todas as larguras, Header adaptativo mantido em `data-surface="dark"`, duas colunas preservadas em desktop/tablet, empilhamento mobile `info → form → globe` confirmado (`349.56 < 573.69 < 1473.56`), rotação viva do globo confirmada, botão de pausa ausente, seletor com indicador único e validação de formulário vazio sem chamada de rede |

> **Nota sobre testes de submissão**: Conforme instrução expressa, **nenhum envio real foi disparado ao Resend**. Os cenários HTTP `200 ACCEPTED`, `422 VALIDATION_ERROR`, `429 RATE_LIMITED`, `502 UPSTREAM_EMAIL_ERROR`, falha de rede e JSON inválido foram verificados com `fetch` injetado/simulado na suíte automatizada (`tests/home/home.test.ts` e `tests/home/contact-with-globe.test.ts`). No `webview_browser` sandboxed, `page.route()` e `page.emulateMedia()` não são expostos pela ferramenta; portanto, o teste completo ponta a ponta pelo navegador fica pronto para execução manual pelo responsável em `http://localhost:3000/#contato`.

---

## 6. Pendências Registradas

1. **E-mail comercial definitivo**: mantido oculto (`status: "conditional"` em `content/home-sections.ts` e `content/site.ts`) até confirmação humana do endereço comercial definitivo (ex.: `contato@sejafluxo.com` vs `contatoagenciafluxo@sejafluxo.com`), sem expor o remetente `noreply` do Resend.
2. **Página `/privacidade`**: texto discreto `"Utilizaremos seus dados para entrar em contato sobre sua solicitação."` aplicado junto ao botão; link para a política de privacidade deverá ser conectado apenas quando `/privacidade` estiver aprovada e publicada.
3. **Promoção editorial de capacidades (`ERP`, `Aplicativos`, `IA`)**: visíveis no seletor em `preview` (`localhost:3000`), aguardando aprovação editorial para exibição no build `published`.
4. **Teste real manual pelo responsável e fechamento do P0 de produção**: aguardando o teste completo pessoal anunciado pelo responsável em `localhost:3000/#contato`, além de configuração/WAF na Vercel e estratégia final de SEO/AEO/GEO antes do deploy.
