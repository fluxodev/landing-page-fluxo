# FLUXO 2.0 — Documentação da Infraestrutura Server-Side de Contato (`CONTACT-INTEGRATION.md`)

> **Classificação documental**: Especificação técnica e operacional implementada (`FLX-013` a `FLX-017`).
> **Estado de integração**: O backend server-side (`POST /api/contact`), a validação, as proteções iniciais e a suíte de testes automatizados com mocks estão **implementados e operacionais**. A interface visual do formulário (`ContactForm`) **ainda não foi reconstruída nem conectada** (responsabilidade reservada ao OpenAI Codex na etapa de Design System / UI). Portanto, **o problema P0 da produção permanece em aberto até a conexão do frontend, homologação do frontend/Reply-To e deploy autorizado; a entrega real local já foi confirmada pelo responsável**.

---

## 1. Visão Geral e Arquitetura

A infraestrutura de contato comercial foi desenhada no App Router do Next.js (runtime Node.js) com separação enxuta de responsabilidades e zero dependências extras além do SDK oficial `resend` (`^6.9.1`) já presente no projeto:

| Arquivo | Responsabilidade |
|---|---|
| `app/api/contact/route.ts` | Route Handler HTTP (`POST /api/contact` e rejeição `405` para métodos não suportados), `runtime = "nodejs"` e `dynamic = "force-dynamic"` |
| `lib/contact/types.ts` | Contratos explícitos TypeScript de entrada (`ContactRequestInput`), saída (`ContactApiResponse`), códigos de erro e limites normativos (`CONTACT_LIMITS`) |
| `lib/contact/validation.ts` | Leitura limitada do stream HTTP (`readBoundedTextBody`), validação de tipos/tamanhos/formato de e-mail/telefone, bloqueio de injeção de cabeçalhos (CRLF/NUL) e escape HTML (`escapeHtml`) |
| `lib/contact/security.ts` | Validação de origem (`Origin` / `Sec-Fetch-Site`), extração segura de IP, rate limiter *best-effort* em memória e logger estruturado sem dados pessoais (PII) |
| `lib/contact/email-service.ts` | Resolução segura de variáveis de ambiente, formatação do e-mail comercial (`text` + `html` escapado) e adaptador do SDK `resend` com injeção de dependência para testes |
| `lib/contact/handler.ts` | Orquestração HTTP previsível (`Request` → `Response`), cabeçalhos `Cache-Control: no-store` e garantia estrita contra sucesso simulado |
| `tests/contact/contact-api.test.mjs` | Suíte automatizada no Node.js Test Runner cobrindo 17 cenários com mocks e zero envio real |

---

## 2. Variáveis de Ambiente Necessárias (Nomes Definitivos)

A implementação utiliza exatamente os três nomes obrigatórios abaixo (mais uma variável opcional de origens):

| Variável | Obrigatória | Escopo | Finalidade e formato aceito |
|---|---|---|---|
| `RESEND_API_KEY` | **Sim** | Server-side apenas | Chave privada da API do Resend (`re_...`). **Jamais** prefixar com `NEXT_PUBLIC_`. |
| `CONTACT_FROM_EMAIL` | **Sim** | Server-side apenas | Remetente verificado na conta Resend. Aceita `"email@dominio.com"` ou `"FLUXO <contato@dominio.com>"`. |
| `CONTACT_TO_EMAIL` | **Sim** | Server-side apenas | Destinatário(s) interno(s) da FLUXO que receberão o lead. Aceita um e-mail único ou múltiplos separados por vírgula (até 10 destinatários). |
| `CONTACT_ALLOWED_ORIGINS` | Não | Server-side apenas | Lista opcional separada por vírgula de origens extras autorizadas (ex.: URL de preview específico). Por padrão, o próprio `Host` da requisição, `https://sejafluxo.com`, `https://www.sejafluxo.com` e `http://localhost:*` (fora de produção) já são aceitos. |

### Onde preencher em desenvolvimento local (`.env.local`)
O responsável já configurou `.env.local` e confirmou a entrega real (registro ao final). O procedimento abaixo é referência histórica para um ambiente novo; não sobrescrever o arquivo existente.

1. Em um ambiente novo sem arquivo configurado, o responsável pode criar `.env.local` a partir do template `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
2. Edite `.env.local` localmente com suas credenciais reais da conta Resend (não cole a chave no chat nem em arquivos versionados).
3. **Proteção no Git verificada**: O `.gitignore` possui a regra `.env*` (com exceção explícita `!.env.example` apenas para o modelo de placeholders). Assim, **`.env.local` está protegido pelo `.gitignore` e não será rastreado pelo Git**.

---

## 3. Especificação do Endpoint HTTP

- **URL**: `/api/contact`
- **Método permitido**: `POST`
- **Cabeçalho obrigatório**: `Content-Type: application/json`
- **Tamanho máximo do corpo**: `16.384 bytes` (`16 KiB`), verificado tanto via `Content-Length` quanto durante a leitura real do stream.

### 3.1. Contrato de Entrada (`ContactRequestInput`)

| Campo | Tipo | Obrigatório | Limites e regras de validação |
|---|---|---|---|
| `name` | `string` | **Sim** | `2` a `120` caracteres após `trim` e colapso de espaços internos; sem quebras de linha ou caracteres de controle |
| `email` | `string` | **Sim** | Até `254` caracteres; convertido para minúsculas; sintaxe estrita `local@dominio.tld`; bloqueio de espaços, aspas, `< >`, vírgulas e CRLF; usado exclusivamente em `replyTo` após validação |
| `message` | `string` | **Sim** | `10` a `4.000` caracteres após normalização de quebras (`\r\n` → `\n`) e `trim`; sem caracteres de controle binários |
| `company` | `string` | Não | Até `120` caracteres; linha única sem caracteres de controle (string vazia é ignorada) |
| `phone` | `string` | Não | Até `30` caracteres; aceita dígitos e `+-(). `; exige entre `8` e `15` dígitos numéricos quando preenchido |
| `service` | `string` | Não | Até `80` caracteres; aceita slugs canônicos (`software-sob-medida`, `integracoes-e-automacao`, `produtos-digitais`, `modernizacao-de-sistemas`, `outro` — convertidos automaticamente para rótulos legíveis no e-mail) ou texto curto de linha única |
| `website` | `string` | Não (Honeypot) | Deve ser omitido ou enviado como `""`. Se preenchido com qualquer valor, a requisição é bloqueada como spam sem chamar o Resend |

> **Nota**: Propriedades desconhecidas no objeto JSON (como tentativas de enviar `to`, `from`, `bcc` ou `headers`) são rejeitadas com `422 VALIDATION_ERROR`.

### 3.2. Contrato de Saída (`ContactApiResponse`)

#### Sucesso (`HTTP 200 OK`) — Retornado **somente** quando o Resend confirma aceitação com ID válido:
```json
{
  "ok": true,
  "code": "ACCEPTED",
  "deliveryStatus": "accepted_by_provider",
  "message": "Solicitação recebida com sucesso. Nossa equipe entrará em contato em breve."
}
```

> **Diferença entre aceitação pelo provedor e entrega final**: `deliveryStatus: "accepted_by_provider"` significa que a API do Resend autenticou a requisição, validou o remetente e enfileirou o e-mail para entrega SMTP. A chegada efetiva à caixa de entrada final depende de reputação do domínio, registros SPF/DKIM/DMARC e filtros antispam do destinatário (monitoráveis via painel/webhooks do Resend).

#### Falhas previsíveis (`ok: false`):

| Status HTTP | `code` | Quando ocorre | Campos extras |
|---:|---|---|---|
| `400` | `INVALID_JSON` | JSON malformado, corpo vazio ou falha de leitura do stream | — |
| `400` | `SPAM_DETECTED` | Campo honeypot (`website`) preenchido | — |
| `403` | `FORBIDDEN_ORIGIN` | Cabeçalho `Origin` externo não autorizado ou `Sec-Fetch-Site: cross-site` | — |
| `405` | `METHOD_NOT_ALLOWED` | Método diferente de `POST` (inclui header `Allow: POST`) | — |
| `413` | `PAYLOAD_TOO_LARGE` | Corpo acima de `16 KiB` | — |
| `415` | `INVALID_CONTENT_TYPE` | `Content-Type` ausente ou diferente de `application/json` | — |
| `422` | `VALIDATION_ERROR` | Campos inválidos, tipos errados ou chaves desconhecidas | `fieldErrors?: Record<field, string>` |
| `429` | `RATE_LIMITED` | Excesso de tentativas do mesmo IP na janela da instância | Header `Retry-After` (segundos) |
| `502` | `UPSTREAM_EMAIL_ERROR` | Erro retornado pela API do Resend ou falha de rede com o provedor | — |
| `503` | `SERVICE_UNAVAILABLE` | Variáveis `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` ou `CONTACT_TO_EMAIL` ausentes/inválidas | — |
| `500` | `INTERNAL_ERROR` | Erro interno inesperado (sem exposição de stack trace) | — |

#### Exemplo de resposta `422 VALIDATION_ERROR`:
```json
{
  "ok": false,
  "code": "VALIDATION_ERROR",
  "message": "Verifique os campos destacados e tente novamente.",
  "fieldErrors": {
    "email": "Informe um endereço de e-mail válido.",
    "message": "A descrição deve ter pelo menos 10 caracteres."
  }
}
```

---

## 4. Procedimento de Teste Automatizado e Smoke Test Local

### 4.1. Testes automatizados (com mocks, sem envio real e sem precisar de `.env.local`)
```bash
node --test --test-isolation=none tests/contact/contact-api.test.mjs
```
Nenhum teste automatizado realiza chamadas de rede ao Resend.

### 4.2. Procedimento de referência — novos envios reais somente com autorização

Depois que você criar e preencher `/home/augusto/landing-page-fluxo/.env.local` com `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (de um domínio já verificado na sua conta Resend, ou o endereço de onboarding permitido pela sua conta apenas para o próprio e-mail cadastrado) e `CONTACT_TO_EMAIL`:

1. **Inicie o servidor local de desenvolvimento** em um terminal:
   ```bash
   npm run dev
   ```
   *(Se o Next.js já estiver rodando antes de editar `.env.local`, reinicie o processo `npm run dev` para recarregar as variáveis).*

2. **Dispare uma requisição válida de teste** em outro terminal:
   ```bash
   curl -i -X POST http://localhost:3000/api/contact \
     -H "Content-Type: application/json" \
     -H "Origin: http://localhost:3000" \
     -d '{
       "name": "Teste Smoke FLUXO",
       "email": "seu-email-de-resposta@exemplo.com",
       "company": "FLUXO QA Local",
       "phone": "(19) 98234-9298",
       "service": "software-sob-medida",
       "message": "Validação local de ponta a ponta da integração server-side com Resend.",
       "website": ""
     }'
   ```

3. **Verifique os 4 pontos de aceite do smoke test**:
   - **Resposta HTTP**: Deve retornar `HTTP/1.1 200 OK` com `{"ok":true,"code":"ACCEPTED","deliveryStatus":"accepted_by_provider",...}`.
   - **Painel do Resend (`Emails`)**: O envio deve constar como `Delivered` (ou em trânsito) para `CONTACT_TO_EMAIL`.
   - **Caixa de entrada de `CONTACT_TO_EMAIL`**: Conferir formatação do assunto `[Contato FLUXO] Teste Smoke FLUXO — FLUXO QA Local`, tabela de metadados e texto do projeto.
   - **Teste de `Reply-To`**: Clicar em **Responder** no cliente de e-mail e confirmar que o destinatário preenchido automaticamente é `seu-email-de-resposta@exemplo.com` (e não `CONTACT_FROM_EMAIL`).

4. **(Opcional) Smoke test de bloqueio sem consumo de cota do Resend**:
   ```bash
   curl -i -X POST http://localhost:3000/api/contact \
     -H "Content-Type: application/json" \
     -d '{"name":"Bot","email":"bot@exemplo.com","message":"Mensagem bloqueada pelo honeypot.","website":"https://spam.invalid"}'
   ```
   Resultado esperado: `HTTP/1.1 400 Bad Request` com `{"ok":false,"code":"SPAM_DETECTED",...}` e **nenhum** e-mail registrado no painel do Resend.

---

## 5. Configuração Futura em Produção (Vercel e Resend)

### 5.1. Domínio no Resend
- Verificar no painel do Resend um domínio sob controle da FLUXO (preferencialmente subdomínio dedicado a transacional, como `mail.sejafluxo.com` ou o próprio `sejafluxo.com`, conforme governança de DNS da empresa) com registros **SPF**, **DKIM** e política **DMARC** alinhada.
- Usar em `CONTACT_FROM_EMAIL` apenas um endereço pertencente ao domínio verificado no Resend.

### 5.2. Variáveis na Vercel
- Cadastrar `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` e `CONTACT_TO_EMAIL` em **Project Settings → Environment Variables** na Vercel (marcando `Sensitive` para `RESEND_API_KEY`).
- Em ambientes de `Preview`, apontar `CONTACT_TO_EMAIL` para uma caixa de testes interna para não misturar testes de homologação com leads reais de produção.

---

## 6. Segurança, Antispam e Limitações Conhecidas

### Controles já ativos no código
- Credenciais lidas exclusivamente no servidor Node.js; `from` e `to` fixados por configuração server-side.
- Bloqueio estrito de CRLF/NUL em cabeçalhos, validação de `Origin` / `Sec-Fetch-Site`, exigência de `Content-Type: application/json`, limite de stream em `16 KiB` e escape HTML completo (`& < > " '`).
- Campo honeypot (`website`) rejeitado sem acionar o Resend e **sem simular sucesso**.
- Logs operacionais sem gravação de chave de API, e-mail, nome, telefone ou corpo da mensagem.

### Limitações importantes (Por que o antispam ainda NÃO é considerado fechado para alto volume em produção)
1. **Rate limiting em memória em ambiente Serverless (Vercel)**: `createMemoryRateLimiter` (padrão: `5` requisições a cada `10 minutos` por IP por instância) contém rajadas que atinjam a **mesma instância aquecida**, mas **não é compartilhado entre múltiplas instâncias paralelas nem sobrevive a *cold starts***.
2. **Recomendação para produção**: Antes de campanhas de tráfego pago ou alto volume, configurar **Vercel WAF Rate Limiting** na rota `/api/contact` (ou injetar um `ContactRateLimiter` respaldado por Redis/Upstash) e avaliar desafio invisível compatível com privacidade caso haja abuso automatizado que contorne o honeypot.

---

## 7. Guia de Integração Futura para o Frontend (`ContactForm`)

Quando o Codex reconstruir o componente visual de formulário na direção *Mineral Glass*:

1. **Envio HTTP**:
   ```ts
   const response = await fetch("/api/contact", {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify({
       name,
       email,
       company,
       phone,
       service,
       message,
       website, // valor do input honeypot oculto
     }),
   });
   const result: ContactApiResponse = await response.json();
   ```
2. **Proibição de sucesso simulado**: Somente exibir o estado visual de confirmação quando `response.ok && result.ok === true && result.code === "ACCEPTED"`. Em qualquer outro caso (`400`, `422`, `429`, `502`, `503`, erro de rede), preservar o texto digitado pelo usuário, exibir a mensagem retornada em `result.message` (e `result.fieldErrors` por campo quando `422`) e oferecer link alternativo direto (`mailto:` / telefone) para que o lead comercial nunca seja perdido.
3. **Implementação acessível do Honeypot no JSX**:
   - Incluir um campo controlado `name="website"` posicionado fora do fluxo visual (CSS `sr-only` / offscreen, **não** `type="hidden"` puro para manter eficácia contra bots simples), com `tabIndex={-1}`, `autoComplete="off"` e `aria-hidden="true"`, impedindo que usuários de teclado ou leitores de tela o preencham acidentalmente.

---

## 8. Critérios para Considerar a Funcionalidade Pronta para Produção (Fechamento do P0)

- [x] Endpoint `POST /api/contact` tipado, validado e sem sucesso simulado.
- [x] Testes automatizados cobrindo validação, segurança, injeção e falhas do provedor.
- [ ] Domínio remetente verificado no Resend (SPF/DKIM/DMARC) e variáveis configuradas em `.env.local` / Vercel.
- [x] Smoke test real local e recebimento confirmados pelo responsável (28/11/2026; evidência ao final).
- [ ] Verificação manual específica de `Reply-To`.
- [ ] Novo `ContactForm` visual conectado ao endpoint `POST /api/contact` e homologado nas 5 resoluções.
- [ ] Página `/privacidade` publicada e referenciada junto ao formulário (LGPD).
- [ ] Regra de proteção distribuída (ex.: Vercel WAF Rate Limiting em `/api/contact`) revisada antes do lançamento em produção.


## Validação local confirmada pelo responsável — 28/11/2026

Evidência informada pelo responsável da FLUXO nesta retomada: smoke test real de `POST /api/contact` retornou HTTP 200 OK, `ok: true`, `code: ACCEPTED`, `deliveryStatus: accepted_by_provider`. O e-mail foi efetivamente recebido na caixa de entrada, com remetente **FLUXO <noreply@sejafluxo.com>**, template HTML renderizado corretamente e dados do formulário exibidos corretamente. A integração server-side com Resend está validada localmente para esse cenário. Esta evidência não foi reproduzida pelo Codex.

O responsável já configurou `.env.local`. Não ler, copiar, expor ou modificar suas credenciais; manter a proteção `.env*` no `.gitignore`. Novos envios reais exigem autorização. Não refazer a integração. Permanecem pendentes: Reply-To manual, formulário visual, antispam distribuído, variáveis/configuração na Vercel e homologação em produção. **P0 de produção continua aberto.**


## Interface integrada localmente — 28/11/2026

ContactForm está em /#contato e consome o contrato existente, sem alteração da API. A página /quote mantém contato direto e inclui retorno ao formulário. Estados de loading, 422, 429, 502 e sucesso foram verificados em fixture HTTP temporária que nunca encaminha POST; testes unitários usam fetch injetado. Nenhum novo e-mail real foi enviado e nenhuma credencial acessada. A evidência real do responsável registrada anteriormente permanece válida para o cenário testado. Reply-To manual, proteção distribuída, Vercel, homologação e publicação continuam pendentes. P0 de produção aberto. Detalhes em HOME-IMPLEMENTATION.md, etapa 2.
