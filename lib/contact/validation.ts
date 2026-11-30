import {
  CONTACT_LIMITS,
  KNOWN_CONTACT_SERVICES,
  type ContactFieldErrors,
  type SanitizedContactSubmission,
} from "./types";

const ALLOWED_KEYS = new Set([
  "name",
  "email",
  "company",
  "phone",
  "service",
  "message",
  "website",
]);

const HEADER_INJECTION_PATTERN = /[\r\n\0\u2028\u2029]/;
const SINGLE_LINE_CONTROL_PATTERN = /[\x00-\x1F\x7F\u2028\u2029]/;
const MULTILINE_FORBIDDEN_CONTROL_PATTERN = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
const EMAIL_FORBIDDEN_CHARS_PATTERN = /[()<>,;:\\"\s\x00-\x1F\x7F\u2028\u2029]/;
const PHONE_ALLOWED_CHARS_PATTERN = /^[0-9+\-().\s]+$/;

export type ValidationOutcome =
  | { kind: "valid"; data: SanitizedContactSubmission }
  | { kind: "honeypot" }
  | { kind: "invalid"; message: string; fieldErrors?: ContactFieldErrors };

export function hasHeaderInjection(value: string): boolean {
  return HEADER_INJECTION_PATTERN.test(value);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Valida endereço de e-mail simples (sem display name), prevenindo caracteres
 * de controle, aspas, colchetes angulares e injeção em cabeçalhos SMTP/HTTP.
 */
export function isValidEmailAddress(email: string): boolean {
  if (!email || email.length < 3 || email.length > CONTACT_LIMITS.EMAIL_MAX) {
    return false;
  }
  if (EMAIL_FORBIDDEN_CHARS_PATTERN.test(email)) {
    return false;
  }

  const parts = email.split("@");
  if (parts.length !== 2) {
    return false;
  }

  const [local, domain] = parts;
  if (!local || local.length > 64 || !domain || domain.length > 253) {
    return false;
  }
  if (local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return false;
  }
  if (!/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)) {
    return false;
  }
  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) {
    return false;
  }

  const labels = domain.split(".");
  if (labels.length < 2) {
    return false;
  }
  for (const label of labels) {
    if (
      !label ||
      label.length > 63 ||
      label.startsWith("-") ||
      label.endsWith("-") ||
      !/^[a-zA-Z0-9-]+$/.test(label)
    ) {
      return false;
    }
  }

  const tld = labels[labels.length - 1];
  if (tld.length < 2 || !/^(?:[a-zA-Z]{2,63}|xn--[a-zA-Z0-9-]{2,59})$/.test(tld)) {
    return false;
  }

  return true;
}

/**
 * Valida endereço do remetente configurado no servidor:
 * aceita `"email@dominio.com"` ou `"Nome Exibicao <email@dominio.com>"`.
 */
export function isValidConfiguredSender(sender: string): boolean {
  const trimmed = sender.trim();
  if (!trimmed || trimmed.length > 320 || SINGLE_LINE_CONTROL_PATTERN.test(trimmed)) {
    return false;
  }

  if (!trimmed.includes("<") && !trimmed.includes(">")) {
    return isValidEmailAddress(trimmed);
  }

  const match = /^([^<>]+?)<\s*([^<>]+?)\s*>$/.exec(trimmed);
  if (!match) {
    return false;
  }

  const displayName = match[1].trim();
  const address = match[2].trim();
  if (!displayName || displayName.length > 100) {
    return false;
  }

  return isValidEmailAddress(address);
}

function normalizeSingleLine(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

function normalizeMultiline(value: string): string {
  return value.replace(/\r\n?/g, "\n").trim();
}

export function validateContactPayload(payload: unknown): ValidationOutcome {
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return {
      kind: "invalid",
      message: "O corpo da requisição deve ser um objeto JSON válido.",
    };
  }

  const record = payload as Record<string, unknown>;

  for (const key of Object.keys(record)) {
    if (!ALLOWED_KEYS.has(key)) {
      return {
        kind: "invalid",
        message: "A requisição contém campos não reconhecidos.",
      };
    }
  }

  // Honeypot: tipo inválido é erro de validação; preenchimento por bot é bloqueado como spam.
  if (record.website !== undefined) {
    if (typeof record.website !== "string") {
      return {
        kind: "invalid",
        message: "Dados de formulário inválidos.",
      };
    }
    if (record.website.trim().length > 0) {
      return { kind: "honeypot" };
    }
  }

  const fieldErrors: ContactFieldErrors = {};

  // 1. Nome (obrigatório)
  let name = "";
  if (typeof record.name !== "string") {
    fieldErrors.name = "Informe seu nome.";
  } else if (hasHeaderInjection(record.name) || SINGLE_LINE_CONTROL_PATTERN.test(record.name)) {
    fieldErrors.name = "O nome contém caracteres inválidos.";
  } else {
    name = normalizeSingleLine(record.name);
    if (name.length < CONTACT_LIMITS.NAME_MIN) {
      fieldErrors.name = `Informe seu nome (mínimo de ${CONTACT_LIMITS.NAME_MIN} caracteres).`;
    } else if (name.length > CONTACT_LIMITS.NAME_MAX) {
      fieldErrors.name = `O nome deve ter no máximo ${CONTACT_LIMITS.NAME_MAX} caracteres.`;
    }
  }

  // 2. E-mail (obrigatório)
  let email = "";
  if (typeof record.email !== "string") {
    fieldErrors.email = "Informe seu e-mail.";
  } else if (hasHeaderInjection(record.email)) {
    fieldErrors.email = "Informe um endereço de e-mail válido.";
  } else {
    email = record.email.trim().toLowerCase();
    if (!email) {
      fieldErrors.email = "Informe seu e-mail.";
    } else if (email.length > CONTACT_LIMITS.EMAIL_MAX || !isValidEmailAddress(email)) {
      fieldErrors.email = "Informe um endereço de e-mail válido.";
    }
  }

  // 3. Empresa (opcional)
  let company: string | undefined;
  if (record.company !== undefined) {
    if (typeof record.company !== "string") {
      fieldErrors.company = "O nome da empresa deve ser um texto válido.";
    } else if (
      hasHeaderInjection(record.company) ||
      SINGLE_LINE_CONTROL_PATTERN.test(record.company)
    ) {
      fieldErrors.company = "O nome da empresa contém caracteres inválidos.";
    } else {
      const normalizedCompany = normalizeSingleLine(record.company);
      if (normalizedCompany.length > CONTACT_LIMITS.COMPANY_MAX) {
        fieldErrors.company = `O nome da empresa deve ter no máximo ${CONTACT_LIMITS.COMPANY_MAX} caracteres.`;
      } else if (normalizedCompany.length > 0) {
        company = normalizedCompany;
      }
    }
  }

  // 4. Telefone (opcional)
  let phone: string | undefined;
  if (record.phone !== undefined) {
    if (typeof record.phone !== "string") {
      fieldErrors.phone = "O telefone deve ser um texto válido.";
    } else if (
      hasHeaderInjection(record.phone) ||
      SINGLE_LINE_CONTROL_PATTERN.test(record.phone)
    ) {
      fieldErrors.phone = "Informe um telefone válido.";
    } else {
      const normalizedPhone = normalizeSingleLine(record.phone);
      if (normalizedPhone.length > 0) {
        const digitsCount = normalizedPhone.replace(/\D/g, "").length;
        if (
          normalizedPhone.length > CONTACT_LIMITS.PHONE_MAX ||
          !PHONE_ALLOWED_CHARS_PATTERN.test(normalizedPhone) ||
          digitsCount < CONTACT_LIMITS.PHONE_MIN_DIGITS ||
          digitsCount > CONTACT_LIMITS.PHONE_MAX_DIGITS
        ) {
          fieldErrors.phone = "Informe um telefone válido com DDD.";
        } else {
          phone = normalizedPhone;
        }
      }
    }
  }

  // 5. Serviço de interesse (opcional)
  let service: string | undefined;
  if (record.service !== undefined) {
    if (typeof record.service !== "string") {
      fieldErrors.service = "O serviço selecionado é inválido.";
    } else if (
      hasHeaderInjection(record.service) ||
      SINGLE_LINE_CONTROL_PATTERN.test(record.service)
    ) {
      fieldErrors.service = "O serviço informado contém caracteres inválidos.";
    } else {
      const normalizedService = normalizeSingleLine(record.service);
      if (normalizedService.length > CONTACT_LIMITS.SERVICE_MAX) {
        fieldErrors.service = `O serviço deve ter no máximo ${CONTACT_LIMITS.SERVICE_MAX} caracteres.`;
      } else if (normalizedService.length > 0) {
        const mapped = KNOWN_CONTACT_SERVICES[normalizedService.toLowerCase()];
        service = mapped ?? normalizedService;
      }
    }
  }

  // 6. Mensagem / descrição do projeto (obrigatória)
  let message = "";
  if (typeof record.message !== "string") {
    fieldErrors.message = "Descreva brevemente o seu projeto ou necessidade.";
  } else {
    const normalizedMessage = normalizeMultiline(record.message);
    if (MULTILINE_FORBIDDEN_CONTROL_PATTERN.test(normalizedMessage)) {
      fieldErrors.message = "A mensagem contém caracteres de controle não permitidos.";
    } else if (normalizedMessage.length < CONTACT_LIMITS.MESSAGE_MIN) {
      fieldErrors.message = `A descrição deve ter pelo menos ${CONTACT_LIMITS.MESSAGE_MIN} caracteres.`;
    } else if (normalizedMessage.length > CONTACT_LIMITS.MESSAGE_MAX) {
      fieldErrors.message = `A descrição deve ter no máximo ${CONTACT_LIMITS.MESSAGE_MAX} caracteres.`;
    } else {
      message = normalizedMessage;
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      kind: "invalid",
      message: "Verifique os campos destacados e tente novamente.",
      fieldErrors,
    };
  }

  return {
    kind: "valid",
    data: {
      name,
      email,
      message,
      ...(company ? { company } : {}),
      ...(phone ? { phone } : {}),
      ...(service ? { service } : {}),
    },
  };
}

export type BoundedReadResult =
  | { ok: true; text: string }
  | { ok: false; reason: "PAYLOAD_TOO_LARGE" | "READ_ERROR" };

/**
 * Lê o corpo da requisição impondo limite estrito de bytes tanto via
 * cabeçalho Content-Length quanto durante a leitura real do stream.
 */
export async function readBoundedTextBody(
  request: Request,
  maxBytes: number = CONTACT_LIMITS.MAX_BODY_BYTES,
): Promise<BoundedReadResult> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const parsedLength = Number(contentLengthHeader);
    if (Number.isFinite(parsedLength) && parsedLength > maxBytes) {
      return { ok: false, reason: "PAYLOAD_TOO_LARGE" };
    }
  }

  if (!request.body) {
    return { ok: true, text: "" };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel().catch(() => undefined);
          return { ok: false, reason: "PAYLOAD_TOO_LARGE" };
        }
        chunks.push(value);
      }
    }
  } catch {
    return { ok: false, reason: "READ_ERROR" };
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  const decoder = new TextDecoder("utf-8", { fatal: false });
  return { ok: true, text: decoder.decode(combined) };
}
