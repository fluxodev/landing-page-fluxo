import { Resend } from "resend";
import { CONTACT_LIMITS, type SanitizedContactSubmission } from "./types";
import {
  escapeHtml,
  hasHeaderInjection,
  isValidConfiguredSender,
  isValidEmailAddress,
} from "./validation";

export interface ContactServiceConfig {
  apiKey: string;
  fromEmail: string;
  toEmails: string[];
}

export type ConfigResolutionResult =
  | { ok: true; config: ContactServiceConfig }
  | { ok: false; reason: string };

export interface OutboundContactEmail {
  from: string;
  to: string[];
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}

export interface ProviderErrorInfo {
  name?: string;
  message: string;
  statusCode?: number | null;
}

export type ProviderSendResult =
  | { data: { id: string }; error: null }
  | { data: null; error: ProviderErrorInfo };

export interface ContactEmailSender {
  send(email: OutboundContactEmail): Promise<ProviderSendResult>;
}

export type DispatchContactResult =
  | { ok: true; providerMessageId: string }
  | {
      ok: false;
      code: "SERVICE_UNAVAILABLE" | "UPSTREAM_EMAIL_ERROR";
      providerErrorName?: string;
      providerStatusCode?: number | null;
    };

/**
 * Lê e valida rigorosamente as variáveis de ambiente obrigatórias:
 * - RESEND_API_KEY
 * - CONTACT_FROM_EMAIL
 * - CONTACT_TO_EMAIL
 */
export function resolveContactConfig(
  env: Record<string, string | undefined> = process.env,
): ConfigResolutionResult {
  const apiKey = env.RESEND_API_KEY?.trim() ?? "";
  if (!apiKey || /\s/.test(apiKey) || hasHeaderInjection(apiKey)) {
    return { ok: false, reason: "RESEND_API_KEY ausente ou inválida." };
  }

  const fromEmail = env.CONTACT_FROM_EMAIL?.trim() ?? "";
  if (!fromEmail || !isValidConfiguredSender(fromEmail)) {
    return { ok: false, reason: "CONTACT_FROM_EMAIL ausente ou inválido." };
  }

  const rawTo = env.CONTACT_TO_EMAIL?.trim() ?? "";
  if (!rawTo || hasHeaderInjection(rawTo)) {
    return { ok: false, reason: "CONTACT_TO_EMAIL ausente ou inválido." };
  }

  const toEmails = rawTo
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);

  if (
    toEmails.length === 0 ||
    toEmails.length > 10 ||
    toEmails.some((addr) => !isValidEmailAddress(addr))
  ) {
    return { ok: false, reason: "CONTACT_TO_EMAIL contém endereço inválido." };
  }

  return {
    ok: true,
    config: {
      apiKey,
      fromEmail,
      toEmails,
    },
  };
}

export function createResendSender(apiKey: string): ContactEmailSender {
  const resend = new Resend(apiKey);

  return {
    async send(email: OutboundContactEmail): Promise<ProviderSendResult> {
      const response = await resend.emails.send({
        from: email.from,
        to: email.to,
        replyTo: email.replyTo,
        subject: email.subject,
        text: email.text,
        html: email.html,
      });

      if (response.error) {
        return {
          data: null,
          error: {
            name: response.error.name,
            message: response.error.message,
            statusCode: response.error.statusCode,
          },
        };
      }

      if (!response.data || typeof response.data.id !== "string" || !response.data.id.trim()) {
        return {
          data: null,
          error: {
            name: "invalid_provider_response",
            message: "O serviço de envio não retornou identificador de aceitação.",
            statusCode: null,
          },
        };
      }

      return {
        data: { id: response.data.id.trim() },
        error: null,
      };
    },
  };
}

function buildSafeSubject(submission: SanitizedContactSubmission): string {
  const suffix = submission.company
    ? `${submission.name} — ${submission.company}`
    : submission.name;
  const rawSubject = `[Contato FLUXO] ${suffix}`.replace(/[\r\n\0\u2028\u2029]+/g, " ").trim();

  if (rawSubject.length <= CONTACT_LIMITS.SUBJECT_MAX) {
    return rawSubject;
  }

  return `${rawSubject.slice(0, CONTACT_LIMITS.SUBJECT_MAX - 1).trimEnd()}…`;
}

export function formatContactEmailContent(
  submission: SanitizedContactSubmission,
  receivedAt: Date = new Date(),
): { subject: string; text: string; html: string } {
  const subject = buildSafeSubject(submission);
  const timestampIso = receivedAt.toISOString();
  const companyLabel = submission.company ?? "Não informada";
  const phoneLabel = submission.phone ?? "Não informado";
  const serviceLabel = submission.service ?? "Não especificado";

  const text = [
    "Nova solicitação comercial recebida pelo site da FLUXO",
    "------------------------------------------------------------",
    `Nome: ${submission.name}`,
    `E-mail (Reply-To): ${submission.email}`,
    `Empresa: ${companyLabel}`,
    `Telefone: ${phoneLabel}`,
    `Serviço de interesse: ${serviceLabel}`,
    `Recebido em (UTC): ${timestampIso}`,
    "",
    "Mensagem / Contexto do projeto:",
    "------------------------------------------------------------",
    submission.message,
  ].join("\n");

  const html = [
    '<!DOCTYPE html><html lang="pt-BR"><body style="margin:0;padding:24px;background-color:#F1F5F2;color:#0B141B;font-family:Inter,system-ui,-apple-system,sans-serif;line-height:1.5;">',
    '<div style="max-width:640px;margin:0 auto;background-color:#FFFFFF;border:1px solid #D8E0E3;border-radius:12px;padding:24px;">',
    '<h1 style="margin:0 0 16px;font-size:18px;color:#0B141B;">Nova solicitação comercial — FLUXO</h1>',
    '<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:20px;">',
    `<tr><td style="padding:6px 0;color:#174F58;font-weight:600;width:170px;">Nome</td><td style="padding:6px 0;color:#0B141B;">${escapeHtml(submission.name)}</td></tr>`,
    `<tr><td style="padding:6px 0;color:#174F58;font-weight:600;">E-mail</td><td style="padding:6px 0;color:#0B141B;">${escapeHtml(submission.email)}</td></tr>`,
    `<tr><td style="padding:6px 0;color:#174F58;font-weight:600;">Empresa</td><td style="padding:6px 0;color:#0B141B;">${escapeHtml(companyLabel)}</td></tr>`,
    `<tr><td style="padding:6px 0;color:#174F58;font-weight:600;">Telefone</td><td style="padding:6px 0;color:#0B141B;">${escapeHtml(phoneLabel)}</td></tr>`,
    `<tr><td style="padding:6px 0;color:#174F58;font-weight:600;">Serviço de interesse</td><td style="padding:6px 0;color:#0B141B;">${escapeHtml(serviceLabel)}</td></tr>`,
    `<tr><td style="padding:6px 0;color:#174F58;font-weight:600;">Recebido em (UTC)</td><td style="padding:6px 0;color:#0B141B;">${escapeHtml(timestampIso)}</td></tr>`,
    "</table>",
    '<div style="border-top:1px solid #E5ECEE;padding-top:16px;">',
    '<p style="margin:0 0 8px;font-size:13px;font-weight:600;color:#174F58;text-transform:uppercase;letter-spacing:0.04em;">Mensagem / Contexto do projeto</p>',
    `<pre style="margin:0;white-space:pre-wrap;word-break:break-word;font-family:Inter,system-ui,-apple-system,sans-serif;font-size:14px;color:#0B141B;background-color:#F7F9F8;padding:14px;border-radius:8px;border:1px solid #E5ECEE;">${escapeHtml(submission.message)}</pre>`,
    "</div>",
    "</div>",
    "</body></html>",
  ].join("");

  return { subject, text, html };
}

export interface DispatchContactDependencies {
  env?: Record<string, string | undefined>;
  senderFactory?: (apiKey: string) => ContactEmailSender;
  now?: () => Date;
}

// Fixed Resend 6.9.1 error codes; arbitrary upstream strings never enter logs.
const SAFE_PROVIDER_ERROR_NAMES = new Set([
  "invalid_idempotency_key", "validation_error", "missing_api_key", "restricted_api_key", "invalid_api_key",
  "not_found", "method_not_allowed", "invalid_idempotent_request", "concurrent_idempotent_requests",
  "invalid_attachment", "invalid_from_address", "invalid_access", "invalid_parameter", "invalid_region",
  "missing_required_field", "monthly_quota_exceeded", "daily_quota_exceeded", "rate_limit_exceeded",
  "security_error", "application_error", "internal_server_error",
]);

export async function dispatchContactEmail(
  submission: SanitizedContactSubmission,
  deps: DispatchContactDependencies = {},
): Promise<DispatchContactResult> {
  const configResult = resolveContactConfig(deps.env ?? process.env);
  if (!configResult.ok) {
    return {
      ok: false,
      code: "SERVICE_UNAVAILABLE",
    };
  }

  const { config } = configResult;
  const { subject, text, html } = formatContactEmailContent(
    submission,
    deps.now ? deps.now() : new Date(),
  );

  const sender = (deps.senderFactory ?? createResendSender)(config.apiKey);

  try {
    const result = await sender.send({
      from: config.fromEmail,
      to: config.toEmails,
      replyTo: submission.email,
      subject,
      text,
      html,
    });

    const acceptedId = result.data?.id?.trim();
    if (result.error !== null || !acceptedId) {
      return {
        ok: false,
        code: "UPSTREAM_EMAIL_ERROR",
        providerErrorName: SAFE_PROVIDER_ERROR_NAMES.has(result.error?.name ?? "") ? result.error!.name : "unknown_provider_error",
        providerStatusCode: typeof result.error?.statusCode === "number" && Number.isInteger(result.error.statusCode) && result.error.statusCode >= 100 && result.error.statusCode <= 599 ? result.error.statusCode : null,
      };
    }

    return {
      ok: true,
      providerMessageId: acceptedId,
    };
  } catch {
    return {
      ok: false,
      code: "UPSTREAM_EMAIL_ERROR",
      providerErrorName: "network_or_sdk_exception",
      providerStatusCode: null,
    };
  }
}
