import {
  CONTACT_LIMITS,
  type ContactApiResponse,
  type ContactFieldErrors,
  type ContactRequestInput,
} from "../../lib/contact/types";

export type SubmissionErrorKind =
  | "validation"
  | "rate_limit"
  | "provider"
  | "network"
  | "generic";

export type SubmissionResult =
  | { state: "success"; message: string }
  | {
      state: "error";
      message: string;
      kind?: SubmissionErrorKind;
      fieldErrors?: ContactFieldErrors;
    };

export const CONTACT_SUCCESS_MESSAGE =
  "Recebemos sua mensagem! Em breve, entraremos em contato para conversar sobre seu projeto.";

export const CONTACT_GENERIC_ERROR_MESSAGE =
  "Não conseguimos enviar sua mensagem agora. Tente novamente ou fale conosco pelo WhatsApp.";

const SIMPLE_EMAIL_PATTERN = /^[^\s@<>",;:()\\]+@[^\s@<>",;:()\\.]+\.[^\s@<>",;:()\\]{2,}$/;
const PHONE_CHARS_PATTERN = /^[0-9+\-().\s]+$/;

/**
 * Mirrors server-side field rules from lib/contact/validation.ts so visitors receive
 * immediate accessible feedback before network dispatch while keeping API parity.
 */
export function validateContactFormClient(input: ContactRequestInput): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  const name = (input.name ?? "").trim().replace(/\s+/g, " ");
  if (!name || name.length < CONTACT_LIMITS.NAME_MIN) {
    errors.name = `Informe seu nome (mínimo de ${CONTACT_LIMITS.NAME_MIN} caracteres).`;
  } else if (name.length > CONTACT_LIMITS.NAME_MAX) {
    errors.name = `O nome deve ter no máximo ${CONTACT_LIMITS.NAME_MAX} caracteres.`;
  }

  const email = (input.email ?? "").trim().toLowerCase();
  if (!email) {
    errors.email = "Informe seu e-mail.";
  } else if (email.length > CONTACT_LIMITS.EMAIL_MAX || !SIMPLE_EMAIL_PATTERN.test(email)) {
    errors.email = "Informe um endereço de e-mail válido.";
  }

  const company = (input.company ?? "").trim().replace(/\s+/g, " ");
  if (company.length > CONTACT_LIMITS.COMPANY_MAX) {
    errors.company = `O nome da empresa deve ter no máximo ${CONTACT_LIMITS.COMPANY_MAX} caracteres.`;
  }

  const phone = (input.phone ?? "").trim().replace(/\s+/g, " ");
  if (phone.length > 0) {
    const digits = phone.replace(/\D/g, "").length;
    if (
      phone.length > CONTACT_LIMITS.PHONE_MAX ||
      !PHONE_CHARS_PATTERN.test(phone) ||
      digits < CONTACT_LIMITS.PHONE_MIN_DIGITS ||
      digits > CONTACT_LIMITS.PHONE_MAX_DIGITS
    ) {
      errors.phone = "Informe um WhatsApp ou telefone válido com DDD.";
    }
  }

  const service = (input.service ?? "").trim().replace(/\s+/g, " ");
  if (service.length > CONTACT_LIMITS.SERVICE_MAX) {
    errors.service = `O serviço deve ter no máximo ${CONTACT_LIMITS.SERVICE_MAX} caracteres.`;
  }

  const message = (input.message ?? "").replace(/\r\n?/g, "\n").trim();
  if (!message) {
    errors.message = "Conte brevemente sobre o seu projeto ou necessidade.";
  } else if (message.length < CONTACT_LIMITS.MESSAGE_MIN) {
    errors.message = `A mensagem deve ter pelo menos ${CONTACT_LIMITS.MESSAGE_MIN} caracteres.`;
  } else if (message.length > CONTACT_LIMITS.MESSAGE_MAX) {
    errors.message = `A mensagem deve ter no máximo ${CONTACT_LIMITS.MESSAGE_MAX} caracteres.`;
  }

  return errors;
}

/** Success requires the existing provider-acceptance contract, never merely HTTP 200. */
export async function submitContact(
  input: ContactRequestInput,
  request: typeof fetch = fetch,
): Promise<SubmissionResult> {
  try {
    const response = await request("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const data: ContactApiResponse = await response.json();

    if (
      response.ok &&
      data.ok === true &&
      data.code === "ACCEPTED" &&
      data.deliveryStatus === "accepted_by_provider"
    ) {
      return {
        state: "success",
        message: CONTACT_SUCCESS_MESSAGE,
      };
    }

    if (data.ok === false) {
      if (data.code === "VALIDATION_ERROR") {
        return {
          state: "error",
          kind: "validation",
          message:
            typeof data.message === "string" && data.message.trim()
              ? data.message
              : "Verifique os campos destacados e tente novamente.",
          fieldErrors: data.fieldErrors,
        };
      }

      if (data.code === "RATE_LIMITED") {
        return {
          state: "error",
          kind: "rate_limit",
          message:
            typeof data.message === "string" && data.message.trim()
              ? data.message
              : CONTACT_GENERIC_ERROR_MESSAGE,
        };
      }

      if (
        data.code === "UPSTREAM_EMAIL_ERROR" ||
        data.code === "SERVICE_UNAVAILABLE" ||
        data.code === "INTERNAL_ERROR"
      ) {
        return {
          state: "error",
          kind: "provider",
          message: CONTACT_GENERIC_ERROR_MESSAGE,
        };
      }

      if (typeof data.message === "string" && data.message.trim()) {
        return {
          state: "error",
          kind: "generic",
          message: data.message,
          fieldErrors: data.fieldErrors,
        };
      }
    }

    return {
      state: "error",
      kind: "generic",
      message: CONTACT_GENERIC_ERROR_MESSAGE,
    };
  } catch {
    return {
      state: "error",
      kind: "network",
      message: CONTACT_GENERIC_ERROR_MESSAGE,
    };
  }
}
