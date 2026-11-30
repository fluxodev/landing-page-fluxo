import {
  CONTACT_LIMITS,
  type ContactApiResponse,
} from "./types";
import {
  readBoundedTextBody,
  validateContactPayload,
} from "./validation";
import {
  createMemoryRateLimiter,
  defaultContactLogger,
  extractClientIdentifier,
  isRequestOriginAllowed,
  type ContactRateLimiter,
  type SafeContactLogEntry,
} from "./security";
import {
  dispatchContactEmail,
  resolveContactConfig,
  type ContactEmailSender,
} from "./email-service";

const defaultSharedRateLimiter = createMemoryRateLimiter();

const BASE_RESPONSE_HEADERS: Record<string, string> = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
};

function jsonResponse(
  body: ContactApiResponse,
  status: number,
  extraHeaders?: Record<string, string>,
): Response {
  return Response.json(body, {
    status,
    headers: {
      ...BASE_RESPONSE_HEADERS,
      ...extraHeaders,
    },
  });
}

export interface ContactHandlerDependencies {
  env?: Record<string, string | undefined>;
  senderFactory?: (apiKey: string) => ContactEmailSender;
  rateLimiter?: ContactRateLimiter;
  logger?: (entry: SafeContactLogEntry) => void;
  now?: () => Date;
  maxBodyBytes?: number;
}

export async function handleContactPostRequest(
  request: Request,
  deps: ContactHandlerDependencies = {},
): Promise<Response> {
  const env = deps.env ?? process.env;
  const rateLimiter = deps.rateLimiter ?? defaultSharedRateLimiter;
  const log = deps.logger ?? defaultContactLogger;
  const nowDate = deps.now ? deps.now() : new Date();

  try {
    if (request.method.toUpperCase() !== "POST") {
      return jsonResponse(
        {
          ok: false,
          code: "METHOD_NOT_ALLOWED",
          message: "Método HTTP não permitido. Utilize POST.",
        },
        405,
        { Allow: "POST" },
      );
    }

    if (!isRequestOriginAllowed(request, env)) {
      log({ level: "warn", event: "forbidden_origin", statusCode: 403 });
      return jsonResponse(
        {
          ok: false,
          code: "FORBIDDEN_ORIGIN",
          message: "Origem da requisição não autorizada.",
        },
        403,
      );
    }

    const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.includes("application/json")) {
      return jsonResponse(
        {
          ok: false,
          code: "INVALID_CONTENT_TYPE",
          message: "O cabeçalho Content-Type deve ser application/json.",
        },
        415,
      );
    }

    const clientId = extractClientIdentifier(request);
    const rateDecision = rateLimiter.check(clientId, nowDate.getTime());
    if (!rateDecision.allowed) {
      log({ level: "warn", event: "rate_limited", statusCode: 429 });
      return jsonResponse(
        {
          ok: false,
          code: "RATE_LIMITED",
          message: "Muitas tentativas em sequência. Aguarde alguns minutos antes de tentar novamente.",
        },
        429,
        { "Retry-After": String(rateDecision.retryAfterSeconds) },
      );
    }

    const bodyRead = await readBoundedTextBody(
      request,
      deps.maxBodyBytes ?? CONTACT_LIMITS.MAX_BODY_BYTES,
    );
    if (!bodyRead.ok) {
      if (bodyRead.reason === "PAYLOAD_TOO_LARGE") {
        log({ level: "warn", event: "payload_too_large", statusCode: 413 });
        return jsonResponse(
          {
            ok: false,
            code: "PAYLOAD_TOO_LARGE",
            message: "A solicitação excede o tamanho máximo permitido.",
          },
          413,
        );
      }

      log({ level: "warn", event: "body_read_error", statusCode: 400 });
      return jsonResponse(
        {
          ok: false,
          code: "INVALID_JSON",
          message: "Não foi possível ler o corpo da requisição.",
        },
        400,
      );
    }

    if (!bodyRead.text.trim()) {
      return jsonResponse(
        {
          ok: false,
          code: "INVALID_JSON",
          message: "O corpo da requisição JSON não pode estar vazio.",
        },
        400,
      );
    }

    let parsedPayload: unknown;
    try {
      parsedPayload = JSON.parse(bodyRead.text);
    } catch {
      return jsonResponse(
        {
          ok: false,
          code: "INVALID_JSON",
          message: "Formato JSON inválido na requisição.",
        },
        400,
      );
    }

    const validation = validateContactPayload(parsedPayload);

    if (validation.kind === "honeypot") {
      // Rejeita sem chamar o Resend e NUNCA simula sucesso (ok: true só ocorre com confirmação do provedor).
      log({ level: "warn", event: "honeypot_triggered", statusCode: 400 });
      return jsonResponse(
        {
          ok: false,
          code: "SPAM_DETECTED",
          message: "Não foi possível processar a solicitação.",
        },
        400,
      );
    }

    if (validation.kind === "invalid") {
      return jsonResponse(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          message: validation.message,
          ...(validation.fieldErrors ? { fieldErrors: validation.fieldErrors } : {}),
        },
        422,
      );
    }

    // Verifica disponibilidade de configuração antes de tentar o despacho.
    const configCheck = resolveContactConfig(env);
    if (!configCheck.ok) {
      log({ level: "error", event: "service_unconfigured", statusCode: 503 });
      return jsonResponse(
        {
          ok: false,
          code: "SERVICE_UNAVAILABLE",
          message:
            "O canal de envio está temporariamente indisponível. Entre em contato diretamente por e-mail ou telefone.",
        },
        503,
      );
    }

    const dispatchResult = await dispatchContactEmail(validation.data, {
      env,
      senderFactory: deps.senderFactory,
      now: () => nowDate,
    });

    if (!dispatchResult.ok) {
      if (dispatchResult.code === "SERVICE_UNAVAILABLE") {
        log({ level: "error", event: "service_unconfigured", statusCode: 503 });
        return jsonResponse(
          {
            ok: false,
            code: "SERVICE_UNAVAILABLE",
            message:
              "O canal de envio está temporariamente indisponível. Entre em contato diretamente por e-mail ou telefone.",
          },
          503,
        );
      }

      log({
        level: "error",
        event: "upstream_email_failed",
        statusCode: 502,
        providerErrorName: dispatchResult.providerErrorName,
        providerStatusCode: dispatchResult.providerStatusCode,
      });

      return jsonResponse(
        {
          ok: false,
          code: "UPSTREAM_EMAIL_ERROR",
          message:
            "Não foi possível concluir o envio neste momento. Tente novamente em instantes ou utilize nosso e-mail direto.",
        },
        502,
      );
    }

    log({ level: "info", event: "contact_email_accepted", statusCode: 200 });
    return jsonResponse(
      {
        ok: true,
        code: "ACCEPTED",
        deliveryStatus: "accepted_by_provider",
        message: "Solicitação recebida com sucesso. Nossa equipe entrará em contato em breve.",
      },
      200,
    );
  } catch {
    log({ level: "error", event: "unexpected_internal_error", statusCode: 500 });
    return jsonResponse(
      {
        ok: false,
        code: "INTERNAL_ERROR",
        message: "Ocorreu um erro inesperado ao processar sua solicitação.",
      },
      500,
    );
  }
}

export function handleUnsupportedContactMethod(): Response {
  return jsonResponse(
    {
      ok: false,
      code: "METHOD_NOT_ALLOWED",
      message: "Método HTTP não permitido. Utilize POST.",
    },
    405,
    { Allow: "POST" },
  );
}
