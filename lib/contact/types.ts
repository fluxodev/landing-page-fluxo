export const CONTACT_LIMITS = {
  MAX_BODY_BYTES: 16_384, // 16 KiB
  NAME_MIN: 2,
  NAME_MAX: 120,
  EMAIL_MAX: 254,
  COMPANY_MAX: 120,
  PHONE_MAX: 30,
  PHONE_MIN_DIGITS: 8,
  PHONE_MAX_DIGITS: 15,
  SERVICE_MAX: 80,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 4_000,
  SUBJECT_MAX: 160,
} as const;

export const KNOWN_CONTACT_SERVICES: Record<string, string> = {
  "software-sob-medida": "Desenvolvimento de software sob medida",
  "integracoes-e-automacao": "Integrações e automação de processos",
  "produtos-digitais": "Desenvolvimento de produtos digitais",
  "modernizacao-de-sistemas": "Modernização e evolução de sistemas",
  "institutional-sites": "Criação de sites institucionais",
  "landing-pages": "Criação de landing pages",
  outro: "Outro desafio técnico",
} as const;

export interface ContactRequestInput {
  name: string;
  email: string;
  message: string;
  company?: string;
  phone?: string;
  service?: string;
  /** Campo honeypot invisível para humanos; deve permanecer vazio. */
  website?: string;
}

export interface SanitizedContactSubmission {
  name: string;
  email: string;
  message: string;
  company?: string;
  phone?: string;
  service?: string;
}

export type ContactFieldName =
  | "name"
  | "email"
  | "company"
  | "phone"
  | "service"
  | "message";

export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

export type ContactErrorCode =
  | "METHOD_NOT_ALLOWED"
  | "INVALID_CONTENT_TYPE"
  | "PAYLOAD_TOO_LARGE"
  | "INVALID_JSON"
  | "VALIDATION_ERROR"
  | "SPAM_DETECTED"
  | "FORBIDDEN_ORIGIN"
  | "RATE_LIMITED"
  | "SERVICE_UNAVAILABLE"
  | "UPSTREAM_EMAIL_ERROR"
  | "INTERNAL_ERROR";

export interface ContactSuccessResponse {
  ok: true;
  code: "ACCEPTED";
  /**
   * Indica aceitação da mensagem pela API do provedor (Resend).
   * Não equivale à confirmação de leitura na caixa de entrada final.
   */
  deliveryStatus: "accepted_by_provider";
  message: string;
}

export interface ContactErrorResponse {
  ok: false;
  code: ContactErrorCode;
  message: string;
  fieldErrors?: ContactFieldErrors;
}

export type ContactApiResponse = ContactSuccessResponse | ContactErrorResponse;
