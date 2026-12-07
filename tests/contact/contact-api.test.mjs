import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { describe, test } from "node:test";
import assert from "node:assert/strict";

const repoRoot = fileURLToPath(new URL("../../", import.meta.url));

// Permite ao Node v25 resolver imports relativos sem extensão (.ts) e alias @/* do Next.js
// sem alterar tsconfig.json nem instalar pacotes extras.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const candidateTs = path.join(repoRoot, `${specifier.slice(2)}.ts`);
      if (existsSync(candidateTs)) {
        return nextResolve(pathToFileURL(candidateTs).href, context);
      }
    }
    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      !path.extname(specifier) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const candidateTs = path.join(parentDir, `${specifier}.ts`);
      if (existsSync(candidateTs)) {
        return nextResolve(pathToFileURL(candidateTs).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const { handleContactPostRequest, handleUnsupportedContactMethod } = await import(
  "../../lib/contact/handler.ts"
);
const { createMemoryRateLimiter } = await import("../../lib/contact/security.ts");
const { CONTACT_LIMITS } = await import("../../lib/contact/types.ts");
const { GET: routeGet } = await import("../../app/api/contact/route.ts");

const TEST_ENV = Object.freeze({
  NODE_ENV: "production",
  RESEND_API_KEY: "re_test_mock_key_never_sent_000",
  CONTACT_FROM_EMAIL: "FLUXO <contato@sejafluxo.com>",
  CONTACT_TO_EMAIL: "comercial@sejafluxo.com",
});

function createMockDependencies(overrides = {}) {
  const sentEmails = [];
  const logs = [];
  const usedApiKeys = [];

  const defaultSenderFactory = (apiKey) => {
    usedApiKeys.push(apiKey);
    return {
      async send(email) {
        sentEmails.push(email);
        return { data: { id: "re_mock_accepted_001" }, error: null };
      },
    };
  };

  return {
    sentEmails,
    logs,
    usedApiKeys,
    deps: {
      env: TEST_ENV,
      rateLimiter: createMemoryRateLimiter({ maxRequests: 50, windowMs: 60_000 }),
      logger: (entry) => logs.push(entry),
      now: () => new Date("2026-11-28T21:00:00.000Z"),
      senderFactory: defaultSenderFactory,
      ...overrides,
    },
  };
}

function buildJsonRequest(body, headerOverrides = {}) {
  const rawBody = typeof body === "string" ? body : JSON.stringify(body);
  return new Request("https://sejafluxo.com/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json; charset=utf-8",
      origin: "https://sejafluxo.com",
      "x-forwarded-for": "203.0.113.10",
      ...headerOverrides,
    },
    body: rawBody,
  });
}

describe("POST /api/contact — Fluxo de aceitação e contratos", () => {
  test("aceita solicitação válida completa, normaliza campos e usa replyTo com e-mail do visitante", async () => {
    const { deps, sentEmails, logs, usedApiKeys } = createMockDependencies();

    const response = await handleContactPostRequest(
      buildJsonRequest({
        name: "  Marina   Almeida  ",
        email: "  Marina.Almeida@EmpresaExemplo.com.br ",
        company: "  Empresa   Exemplo Ltda ",
        phone: " (19) 98234-9298 ",
        service: "software-sob-medida",
        message: "Precisamos centralizar pedidos B2B e integrar nosso faturamento atual.",
        website: "",
      }),
      deps,
    );

    assert.equal(response.status, 200);
    assert.match(response.headers.get("cache-control") ?? "", /no-store/);
    const json = await response.json();

    assert.equal(json.ok, true);
    assert.equal(json.code, "ACCEPTED");
    assert.equal(json.deliveryStatus, "accepted_by_provider");
    assert.equal(usedApiKeys.length, 1);
    assert.equal(usedApiKeys[0], TEST_ENV.RESEND_API_KEY);
    assert.equal(sentEmails.length, 1);

    const dispatched = sentEmails[0];
    assert.equal(dispatched.from, "FLUXO <contato@sejafluxo.com>");
    assert.deepEqual(dispatched.to, ["comercial@sejafluxo.com"]);
    assert.equal(dispatched.replyTo, "marina.almeida@empresaexemplo.com.br");
    assert.equal(dispatched.subject, "[Contato FLUXO] Marina Almeida — Empresa Exemplo Ltda");
    assert.match(dispatched.text, /Desenvolvimento de software sob medida/);
    assert.match(dispatched.text, /Recebido em \(UTC\): 2026-11-28T21:00:00\.000Z/);

    // Logs não podem conter dados pessoais nem credenciais
    const serializedLogs = JSON.stringify(logs);
    assert.ok(!serializedLogs.includes(TEST_ENV.RESEND_API_KEY));
    assert.ok(!serializedLogs.includes("marina.almeida"));
    assert.ok(!serializedLogs.includes("Marina Almeida"));
    assert.ok(!serializedLogs.includes("centralizar pedidos"));
  });

  test("aceita solicitação mínima apenas com campos obrigatórios (name, email, message)", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const response = await handleContactPostRequest(
      buildJsonRequest({
        name: "Carlos Mendes",
        email: "carlos@dominio.com",
        message: "Gostaria de conversar sobre modernização de um sistema interno.",
      }),
      deps,
    );

    assert.equal(response.status, 200);
    const json = await response.json();
    assert.equal(json.ok, true);
    assert.equal(sentEmails.length, 1);
    assert.match(sentEmails[0].text, /Empresa: Não informada/);
    assert.match(sentEmails[0].text, /Telefone: Não informado/);
    assert.match(sentEmails[0].text, /Serviço de interesse: Não especificado/);
  });
});

describe("POST /api/contact — Validação de entrada, limites e tipos", () => {
  test("rejeita campos obrigatórios ausentes ou compostos apenas por espaços", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const response = await handleContactPostRequest(
      buildJsonRequest({
        name: "   ",
        email: "",
        message: "curta",
      }),
      deps,
    );

    assert.equal(response.status, 422);
    const json = await response.json();
    assert.equal(json.ok, false);
    assert.equal(json.code, "VALIDATION_ERROR");
    assert.ok(json.fieldErrors?.name);
    assert.ok(json.fieldErrors?.email);
    assert.ok(json.fieldErrors?.message);
    assert.equal(sentEmails.length, 0);
  });

  test("rejeita endereços de e-mail inválidos", async () => {
    const invalidEmails = [
      "sem-arroba.com",
      "usuario@",
      "@dominio.com",
      "usuario..duplo@dominio.com",
      "usuario@-dominio.com",
      "usuario@dominio.c",
      "Nome <usuario@dominio.com>",
      "usuario@dominio.com, copia@outro.com",
    ];

    for (const invalidEmail of invalidEmails) {
      const { deps, sentEmails } = createMockDependencies();
      const response = await handleContactPostRequest(
        buildJsonRequest({
          name: "Teste Email",
          email: invalidEmail,
          message: "Descrição válida com tamanho suficiente para teste.",
        }),
        deps,
      );

      assert.equal(response.status, 422, `Deveria rejeitar e-mail: ${invalidEmail}`);
      const json = await response.json();
      assert.equal(json.ok, false);
      assert.equal(json.code, "VALIDATION_ERROR");
      assert.ok(json.fieldErrors?.email);
      assert.equal(sentEmails.length, 0);
    }
  });

  test("rejeita mensagem acima do limite máximo permitido", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const response = await handleContactPostRequest(
      buildJsonRequest({
        name: "Ana Costa",
        email: "ana@empresa.com.br",
        message: "a".repeat(CONTACT_LIMITS.MESSAGE_MAX + 1),
      }),
      deps,
    );

    assert.equal(response.status, 422);
    const json = await response.json();
    assert.equal(json.ok, false);
    assert.equal(json.code, "VALIDATION_ERROR");
    assert.ok(json.fieldErrors?.message);
    assert.equal(sentEmails.length, 0);
  });

  test("rejeita dados com tipos incorretos, arrays e campos desconhecidos", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const wrongFieldTypes = await handleContactPostRequest(
      buildJsonRequest({
        name: 12345,
        email: ["a@b.com"],
        company: { nome: "X" },
        phone: 19982349298,
        service: true,
        message: null,
      }),
      deps,
    );

    assert.equal(wrongFieldTypes.status, 422);
    const wrongJson = await wrongFieldTypes.json();
    assert.equal(wrongJson.ok, false);
    assert.equal(wrongJson.code, "VALIDATION_ERROR");
    assert.ok(wrongJson.fieldErrors?.name);
    assert.ok(wrongJson.fieldErrors?.email);
    assert.ok(wrongJson.fieldErrors?.company);
    assert.ok(wrongJson.fieldErrors?.phone);
    assert.ok(wrongJson.fieldErrors?.service);
    assert.ok(wrongJson.fieldErrors?.message);

    const arrayRoot = await handleContactPostRequest(buildJsonRequest([1, 2, 3]), deps);
    assert.equal(arrayRoot.status, 422);

    const unknownProperty = await handleContactPostRequest(
      buildJsonRequest({
        name: "João Silva",
        email: "joao@empresa.com",
        message: "Mensagem válida com mais de dez caracteres.",
        to: "atacante@externo.com",
      }),
      deps,
    );
    assert.equal(unknownProperty.status, 422);
    assert.equal(sentEmails.length, 0);
  });

  test("rejeita JSON malformado, corpo vazio e Content-Type incorreto", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const badJson = await handleContactPostRequest(
      buildJsonRequest('{"name": "Incompleto"'),
      deps,
    );
    assert.equal(badJson.status, 400);
    assert.equal((await badJson.json()).code, "INVALID_JSON");

    const emptyBody = await handleContactPostRequest(buildJsonRequest("   "), deps);
    assert.equal(emptyBody.status, 400);
    assert.equal((await emptyBody.json()).code, "INVALID_JSON");

    const badContentType = await handleContactPostRequest(
      new Request("https://sejafluxo.com/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/x-www-form-urlencoded",
          origin: "https://sejafluxo.com",
        },
        body: "name=Teste",
      }),
      deps,
    );
    assert.equal(badContentType.status, 415);
    assert.equal((await badContentType.json()).code, "INVALID_CONTENT_TYPE");
    assert.equal(sentEmails.length, 0);
  });

  test("rejeita payload excessivo tanto por Content-Length quanto por stream acima do limite", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const oversizedString = JSON.stringify({
      name: "Teste Limite",
      email: "teste@empresa.com",
      message: "x".repeat(CONTACT_LIMITS.MAX_BODY_BYTES + 512),
    });

    const viaHeader = await handleContactPostRequest(
      buildJsonRequest(oversizedString, {
        "content-length": String(Buffer.byteLength(oversizedString)),
      }),
      deps,
    );
    assert.equal(viaHeader.status, 413);
    assert.equal((await viaHeader.json()).code, "PAYLOAD_TOO_LARGE");

    // Simula stream chunked sem Content-Length
    const encoder = new TextEncoder();
    const chunk = encoder.encode("a".repeat(9_000));
    const stream = new ReadableStream({
      start(controller) {
        controller.enqueue(chunk);
        controller.enqueue(chunk); // 18_000 > 16_384
        controller.close();
      },
    });

    const viaStream = await handleContactPostRequest(
      new Request("https://sejafluxo.com/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          origin: "https://sejafluxo.com",
        },
        body: stream,
        duplex: "half",
      }),
      deps,
    );
    assert.equal(viaStream.status, 413);
    assert.equal((await viaStream.json()).code, "PAYLOAD_TOO_LARGE");
    assert.equal(sentEmails.length, 0);
  });
});

describe("POST /api/contact — Segurança, antispam, encoding e cabeçalhos", () => {
  test("bloqueia honeypot preenchido sem acionar o Resend e sem simular sucesso", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const response = await handleContactPostRequest(
      buildJsonRequest({
        name: "Bot Automatizado",
        email: "bot@spam.example",
        message: "Mensagem automática disparada por crawler preenchendo todos os inputs.",
        website: "https://oferta-spam.example",
      }),
      deps,
    );

    assert.equal(response.status, 400);
    const json = await response.json();
    assert.equal(json.ok, false);
    assert.equal(json.code, "SPAM_DETECTED");
    assert.equal(sentEmails.length, 0);
  });

  test("aplica rate limiting em memória por IP e retorna 429 com cabeçalho Retry-After", async () => {
    const limiter = createMemoryRateLimiter({ maxRequests: 2, windowMs: 120_000 });
    const { deps, sentEmails } = createMockDependencies({ rateLimiter: limiter });

    const makeReq = () =>
      buildJsonRequest(
        {
          name: "Visitante",
          email: "visitante@empresa.com",
          message: "Mensagem válida enviada em sequência para teste de limite.",
        },
        { "x-forwarded-for": "198.51.100.77" },
      );

    const r1 = await handleContactPostRequest(makeReq(), deps);
    const r2 = await handleContactPostRequest(makeReq(), deps);
    const r3 = await handleContactPostRequest(makeReq(), deps);

    assert.equal(r1.status, 200);
    assert.equal(r2.status, 200);
    assert.equal(r3.status, 429);
    assert.equal(r3.headers.get("retry-after"), "120");
    const json3 = await r3.json();
    assert.equal(json3.ok, false);
    assert.equal(json3.code, "RATE_LIMITED");
    assert.equal(sentEmails.length, 2);
  });

  test("rejeita submissões cross-site com Origin não autorizado", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const response = await handleContactPostRequest(
      buildJsonRequest(
        {
          name: "Origem Externa",
          email: "teste@empresa.com",
          message: "Tentativa disparada a partir de outro domínio no navegador.",
        },
        { origin: "https://dominio-malicioso.example" },
      ),
      deps,
    );

    assert.equal(response.status, 403);
    const json = await response.json();
    assert.equal(json.ok, false);
    assert.equal(json.code, "FORBIDDEN_ORIGIN");
    assert.equal(sentEmails.length, 0);
  });

  test("preserva caracteres especiais no texto e escapa HTML potencialmente malicioso", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const response = await handleContactPostRequest(
      buildJsonRequest({
        name: `André "D'Ávila" & Cia <script>alert(1)</script>`,
        email: "andre.davila@empresa.com.br",
        company: `Indústria São José <img src=x onerror="alert('xss')">`,
        service: `Integração ERP & CRM <svg onload="evil()">`,
        message:
          'Orçamento estimado: R$ 45.000,00 — operação 24/7.\n<a href="javascript:alert(1)">Clique</a> & verifique <iframe src="https://evil.example"></iframe>',
      }),
      deps,
    );

    assert.equal(response.status, 200);
    assert.equal(sentEmails.length, 1);

    const { text, html } = sentEmails[0];
    // Texto simples preserva acentuação e símbolos legíveis
    assert.ok(text.includes("André \"D'Ávila\" & Cia"));
    assert.ok(text.includes("R$ 45.000,00 — operação 24/7."));

    // HTML escapa todas as tags injetadas pelo visitante
    assert.ok(!html.includes("<script>"));
    assert.ok(!html.includes("<img src=x"));
    assert.ok(!html.includes("<svg onload"));
    assert.ok(!html.includes("<iframe"));
    assert.ok(!html.includes('<a href="javascript:'));
    assert.ok(html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
    assert.ok(html.includes("&lt;img src=x onerror=&quot;alert(&#39;xss&#39;)&quot;&gt;"));
    assert.ok(html.includes("&amp; verifique &lt;iframe"));
  });

  test("bloqueia tentativas de injeção de cabeçalhos (CRLF / NUL / separadores de linha)", async () => {
    const { deps, sentEmails } = createMockDependencies();

    const injectionAttempts = [
      {
        name: "Atacante\r\nBcc: vitima@exemplo.com",
        email: "atacante@empresa.com",
        message: "Tentativa de injetar cabeçalho via campo name.",
      },
      {
        name: "Atacante",
        email: "atacante@empresa.com\r\nBcc: vitima@exemplo.com",
        message: "Tentativa de injetar cabeçalho via campo email.",
      },
      {
        name: "Atacante",
        email: "atacante@empresa.com",
        company: "Empresa\nSubject: Assunto Falso",
        message: "Tentativa de injetar quebra de linha via campo company.",
      },
      {
        name: "Atacante",
        email: "atacante@empresa.com",
        service: "software\0injetado",
        message: "Tentativa com byte nulo em service.",
      },
    ];

    for (const attempt of injectionAttempts) {
      const response = await handleContactPostRequest(buildJsonRequest(attempt), deps);
      assert.equal(response.status, 422);
      const json = await response.json();
      assert.equal(json.ok, false);
      assert.equal(json.code, "VALIDATION_ERROR");
    }

    assert.equal(sentEmails.length, 0);
  });
});

describe("POST /api/contact — Falhas de configuração, falhas do Resend e proibição de sucesso simulado", () => {
  test("falha de forma controlada (503) quando variáveis obrigatórias estão ausentes ou inválidas", async () => {
    const invalidEnvs = [
      { ...TEST_ENV, RESEND_API_KEY: "" },
      { ...TEST_ENV, CONTACT_FROM_EMAIL: "" },
      { ...TEST_ENV, CONTACT_FROM_EMAIL: "remetente-invalido" },
      { ...TEST_ENV, CONTACT_TO_EMAIL: "" },
      { ...TEST_ENV, CONTACT_TO_EMAIL: "destinatario@invalido" },
    ];

    for (const brokenEnv of invalidEnvs) {
      const { deps, sentEmails } = createMockDependencies({ env: brokenEnv });
      const response = await handleContactPostRequest(
        buildJsonRequest({
          name: "Fernanda Lima",
          email: "fernanda@empresa.com.br",
          message: "Gostaria de discutir um projeto de automação comercial.",
        }),
        deps,
      );

      assert.equal(response.status, 503);
      const json = await response.json();
      assert.equal(json.ok, false);
      assert.equal(json.code, "SERVICE_UNAVAILABLE");
      assert.equal(sentEmails.length, 0);
    }
  });

  test("retorna 502 quando o Resend devolve erro de API, sem vazar detalhes internos", async () => {
    const { deps } = createMockDependencies({
      senderFactory: () => ({
        async send() {
          return {
            data: null,
            error: {
              name: "validation_error",
              message: "The domain example.com is not verified. Internal key detail.",
              statusCode: 403,
            },
          };
        },
      }),
    });

    const response = await handleContactPostRequest(
      buildJsonRequest({
        name: "Rafael Souza",
        email: "rafael@empresa.com.br",
        message: "Solicitação para avaliar integração com nosso sistema atual.",
      }),
      deps,
    );

    assert.equal(response.status, 502);
    const json = await response.json();
    assert.equal(json.ok, false);
    assert.equal(json.code, "UPSTREAM_EMAIL_ERROR");
    assert.ok(!JSON.stringify(json).includes("Internal key detail"));
  });

  test("retorna 502 e NUNCA simula sucesso se o provedor lançar exceção ou não devolver ID", async () => {
    const throwingDeps = createMockDependencies({
      senderFactory: () => ({
        async send() {
          throw new Error("ECONNRESET simulated network failure");
        },
      }),
    });

    const resThrow = await handleContactPostRequest(
      buildJsonRequest({
        name: "Luciana Rocha",
        email: "luciana@empresa.com.br",
        message: "Precisamos estruturar uma plataforma web para clientes.",
      }),
      throwingDeps.deps,
    );
    assert.equal(resThrow.status, 502);
    const bodyThrow = await resThrow.json();
    assert.equal(bodyThrow.ok, false);
    assert.ok(!JSON.stringify(bodyThrow).includes("ECONNRESET"));

    const emptyIdDeps = createMockDependencies({
      senderFactory: () => ({
        async send() {
          return { data: { id: "   " }, error: null };
        },
      }),
    });

    const resEmptyId = await handleContactPostRequest(
      buildJsonRequest({
        name: "Luciana Rocha",
        email: "luciana@empresa.com.br",
        message: "Precisamos estruturar uma plataforma web para clientes.",
      }),
      emptyIdDeps.deps,
    );
    assert.equal(resEmptyId.status, 502);
    assert.equal((await resEmptyId.json()).ok, false);
  });

  test("rejeita métodos HTTP não suportados com 405 e Allow: POST", async () => {
    const resHelper = handleUnsupportedContactMethod();
    assert.equal(resHelper.status, 405);
    assert.equal(resHelper.headers.get("allow"), "POST");
    assert.equal((await resHelper.json()).ok, false);

    const resRouteGet = await routeGet();
    assert.equal(resRouteGet.status, 405);
    assert.equal((await resRouteGet.json()).code, "METHOD_NOT_ALLOWED");
  });
});


test("upstream diagnostic names cannot leak provider text or personal data to application logs", async () => {
  const {dispatchContactEmail} = await import("../../lib/contact/email-service.ts");
  const result = await dispatchContactEmail({name:"Local fixture",email:"local@example.invalid",company:"",phone:"",service:"",message:"Local fixture description."}, {env:TEST_ENV,senderFactory:()=>({send:async()=>({data:null,error:{name:"private@example.invalid\nsecret=value",statusCode:502}})})});
  assert.equal(result.ok,false);
  assert.equal(result.providerErrorName,"unknown_provider_error");
  assert.doesNotMatch(JSON.stringify(result),/private@example|secret=value/);
});


test("upstream arbitrary alphanumeric tokens are not accepted as diagnostic codes", async () => {
  const {dispatchContactEmail} = await import("../../lib/contact/email-service.ts");
  const result = await dispatchContactEmail({name:"Local fixture",email:"local@example.invalid",message:"Local fixture description."}, {env:TEST_ENV,senderFactory:()=>({send:async()=>({data:null,error:{name:"private_token_1234567890",statusCode:"private_status_token"}})})});
  assert.equal(result.providerErrorName,"unknown_provider_error");
  assert.equal(result.providerStatusCode,null);
});
