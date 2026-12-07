import { ptContactMessages, type ContactFormMessages } from "../../lib/contact/messages";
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

export const CONTACT_SUCCESS_MESSAGE = ptContactMessages.success;
export const CONTACT_GENERIC_ERROR_MESSAGE = ptContactMessages.generic;

const SIMPLE_EMAIL_PATTERN = /^[^\s@<>",;:()\\]+@[^\s@<>",;:()\\.]+\.[^\s@<>",;:()\\]{2,}$/;
const PHONE_CHARS_PATTERN = /^[0-9+\-().\s]+$/;

/**
 * Mirrors server-side field rules from lib/contact/validation.ts so visitors receive
 * immediate accessible feedback before network dispatch while keeping API parity.
 */
export function validateContactFormClient(input: ContactRequestInput, messages: ContactFormMessages = ptContactMessages): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  const name = (input.name ?? "").trim().replace(/\s+/g, " ");
  if (!name || name.length < CONTACT_LIMITS.NAME_MIN) {
    errors.name = messages.fields.nameMin.replace("{min}", String(CONTACT_LIMITS.NAME_MIN));
  } else if (name.length > CONTACT_LIMITS.NAME_MAX) {
    errors.name = messages.fields.nameMax.replace("{max}", String(CONTACT_LIMITS.NAME_MAX));
  }

  const email = (input.email ?? "").trim().toLowerCase();
  if (!email) {
    errors.email = messages.fields.emailRequired;
  } else if (email.length > CONTACT_LIMITS.EMAIL_MAX || !SIMPLE_EMAIL_PATTERN.test(email)) {
    errors.email = messages.fields.emailInvalid;
  }

  const company = (input.company ?? "").trim().replace(/\s+/g, " ");
  if (company.length > CONTACT_LIMITS.COMPANY_MAX) {
    errors.company = messages.fields.companyMax.replace("{max}", String(CONTACT_LIMITS.COMPANY_MAX));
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
      errors.phone = messages.fields.phoneInvalid;
    }
  }

  const service = (input.service ?? "").trim().replace(/\s+/g, " ");
  if (service.length > CONTACT_LIMITS.SERVICE_MAX) {
    errors.service = messages.fields.serviceMax.replace("{max}", String(CONTACT_LIMITS.SERVICE_MAX));
  }

  const message = (input.message ?? "").replace(/\r\n?/g, "\n").trim();
  if (!message) {
    errors.message = messages.fields.messageRequired;
  } else if (message.length < CONTACT_LIMITS.MESSAGE_MIN) {
    errors.message = messages.fields.messageMin.replace("{min}", String(CONTACT_LIMITS.MESSAGE_MIN));
  } else if (message.length > CONTACT_LIMITS.MESSAGE_MAX) {
    errors.message = messages.fields.messageMax.replace("{max}", String(CONTACT_LIMITS.MESSAGE_MAX));
  }

  return errors;
}

/** Success requires the existing provider-acceptance contract, never merely HTTP 200. */
export async function submitContact(
  input: ContactRequestInput,
  request: typeof fetch = fetch,
  messages: ContactFormMessages = ptContactMessages,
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
        message: messages.success,
      };
    }

    if (data.ok === false) {
      const fieldErrors: ContactFieldErrors = {};
      const local = validateContactFormClient(input, messages);
      for (const field of ["name", "email", "company", "phone", "service", "message"] as const) {
        if (data.fieldErrors?.[field]) fieldErrors[field] = local[field] ?? messages.validation;
      }
      if (data.code === "VALIDATION_ERROR") return {state: "error", kind: "validation", message: messages.validation, fieldErrors};
      if (data.code === "RATE_LIMITED") return {state: "error", kind: "rate_limit", message: messages.rateLimit};
      if (["UPSTREAM_EMAIL_ERROR", "SERVICE_UNAVAILABLE", "INTERNAL_ERROR"].includes(data.code)) return {state: "error", kind: "provider", message: messages.generic};
      return {state: "error", kind: "generic", message: messages.generic};
    }

    return {
      state: "error",
      kind: "generic",
      message: messages.generic,
    };
  } catch {
    return {
      state: "error",
      kind: "network",
      message: messages.generic,
    };
  }
}
