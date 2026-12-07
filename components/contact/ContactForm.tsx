"use client";

import type { getContactCopy } from "@/content/localized";
import type { Locale } from "@/i18n/locales";
import type { ContactFormMessages } from "@/lib/contact/messages";

import PrivacyButton from "@/components/privacy/PrivacyButton";
import type { PrivacyCopy } from "@/content/privacy";
import { emitAnalyticsEvent } from "@/lib/analytics/events";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import {
  CONTACT_LIMITS as limits,
  type ContactFieldErrors,
  type ContactFieldName,
  type ContactRequestInput,
} from "@/lib/contact/types";
import type { ContactSolutionOption } from "@/content/home-sections";
import {
  submitContact,
  validateContactFormClient,
  type SubmissionResult,
} from "./submit-contact";

export interface ContactFormProps {
  privacyLabel: PrivacyCopy["trigger"];
  copy: ReturnType<typeof getContactCopy>;
  messages: ContactFormMessages;
  locale: Locale;
  solutions: readonly ContactSolutionOption[];
  whatsappHref: string;
}

const FIELD_ORDER: readonly ContactFieldName[] = [
  "name",
  "company",
  "email",
  "phone",
  "service",
  "message",
];

function subscribeLocation(listener: () => void) {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
}
function readServiceQuery() {return new URLSearchParams(window.location.search).get("service") ?? "";}

export default function ContactForm({
  copy, messages, locale, privacyLabel,
  solutions,
  whatsappHref,
}: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef(false);
  const startedRef = useRef(false);

  const requestedService = useSyncExternalStore(subscribeLocation, readServiceQuery, () => "");
  const [serviceOverride, setServiceValue] = useState<string | undefined>();
  const serviceValue = serviceOverride ?? solutions.find(option => option.id === requestedService || requestedService === "digital-products" && option.id === "apps")?.value ?? "";

  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});

  function clearFieldError(fieldName: ContactFieldName) {
    setFieldErrors((prev) => {
      if (!prev[fieldName]) return prev;
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
  }

  function focusFirstErrorOrStatus(errors?: ContactFieldErrors) {
    window.requestAnimationFrame(() => {
      if (errors) {
        for (const name of FIELD_ORDER) {
          if (errors[name]) {
            const el = name === "service" ? formRef.current?.querySelector("#contact-service") : formRef.current?.elements.namedItem(name);
            if (el instanceof HTMLElement) {
              el.focus();
              return;
            }
          }
        }
      }
      statusRef.current?.focus();
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;

    const selected = solutions.find(option => option.value === serviceValue)?.id;
    const serviceId = selected === "erp" ? "custom-software" : selected === "ai" ? "integration-automation" : selected === "apps" ? "digital-products" : selected;
    emitAnalyticsEvent("form_submit", {serviceId, position: "contact"});
    const data = new FormData(event.currentTarget);
    const input: ContactRequestInput = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      phone: String(data.get("phone") ?? ""),
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
    };

    // Only run client-side validation when honeypot is untouched so spam traps still hit API
    if (!input.website) {
      const clientErrors = validateContactFormClient(input, messages);
      if (Object.keys(clientErrors).length > 0) {
        setFieldErrors(clientErrors);
        setResult({
          state: "error",
          kind: "validation",
          message: messages.validation,
          fieldErrors: clientErrors,
        });
        focusFirstErrorOrStatus(clientErrors);
        return;
      }
    }

    pendingRef.current = true;
    setBusy(true);
    setFieldErrors({});
    setResult(null);

    const outcome = await submitContact(input, fetch, messages);

    setBusy(false);
    pendingRef.current = false;
    setResult(outcome);

    if (outcome.state === "success") {
      emitAnalyticsEvent("generate_lead", {serviceId, position: "contact"});
      setFieldErrors({});
      formRef.current?.reset();
      setServiceValue("");
      focusFirstErrorOrStatus();
      return;
    }

    const nextFieldErrors = outcome.fieldErrors ?? {};
    setFieldErrors(nextFieldErrors);
    focusFirstErrorOrStatus(nextFieldErrors);
  }

  const showDirectWhatsAppAction =
    result?.state === "error" && result.kind !== "validation";

  return (
    <form
      ref={formRef}
      method="post"
      action="/api/contact"
      className="mineral-form"
      data-locale={locale}
      onSubmit={handleSubmit}
      onChange={event => {
        const target = event.target;
        const field = target instanceof HTMLInputElement && target.name !== "website" || target instanceof HTMLTextAreaElement;
        if (!startedRef.current && field && target.value.trim()) {
          startedRef.current = true; emitAnalyticsEvent("form_start", {position: "contact"});
        }
      }}
      aria-busy={busy}
      noValidate
    >
      <noscript><p>{copy.noScript} <a href={whatsappHref}>{copy.errorWhatsappLabel}</a></p></noscript>
      <div className="mineral-form__header">
        <h3 className="mineral-form__title">{copy.formTitle}</h3>
        <p className="mineral-form__subtitle">{copy.formDescription}</p>
      </div>

      <div className="mineral-form__dots" aria-hidden="true" />

      <fieldset className="mineral-form__fieldset" disabled={busy}>
        <legend className="flow-visually-hidden">{copy.legend}</legend>

        <div className="mineral-form__row">
          <div className="mineral-field">
            <label htmlFor="contact-name">
              {copy.fields.name} <span className="mineral-field__req" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder={copy.placeholders.name}
              autoComplete="name"
              required
              minLength={limits.NAME_MIN}
              maxLength={limits.NAME_MAX}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
              onChange={() => clearFieldError("name")}
            />
            {fieldErrors.name && (
              <p id="contact-name-error" className="mineral-field__error">
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div className="mineral-field">
            <label htmlFor="contact-company">{copy.fields.company}</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              placeholder={copy.placeholders.company}
              autoComplete="organization"
              maxLength={limits.COMPANY_MAX}
              aria-invalid={Boolean(fieldErrors.company)}
              aria-describedby={fieldErrors.company ? "contact-company-error" : undefined}
              onChange={() => clearFieldError("company")}
            />
            {fieldErrors.company && (
              <p id="contact-company-error" className="mineral-field__error">
                {fieldErrors.company}
              </p>
            )}
          </div>
        </div>

        <div className="mineral-form__row">
          <div className="mineral-field">
            <label htmlFor="contact-email">
              {copy.fields.email} <span className="mineral-field__req" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder={copy.placeholders.email}
              autoComplete="email"
              required
              maxLength={limits.EMAIL_MAX}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
              onChange={() => clearFieldError("email")}
            />
            {fieldErrors.email && (
              <p id="contact-email-error" className="mineral-field__error">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div className="mineral-field">
            <label htmlFor="contact-phone">{copy.fields.phone}</label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              placeholder={copy.placeholders.phone}
              autoComplete="tel"
              maxLength={limits.PHONE_MAX}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "contact-phone-error" : undefined}
              onChange={() => clearFieldError("phone")}
            />
            {fieldErrors.phone && (
              <p id="contact-phone-error" className="mineral-field__error">
                {fieldErrors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="mineral-field">
          <label htmlFor="contact-service">{copy.fields.service}</label>
          <Dropdown
            id="contact-service"
            name="service"
            value={serviceValue}
            aria-invalid={Boolean(fieldErrors.service)}
            aria-describedby={fieldErrors.service ? "contact-service-error" : undefined}
            onValueChange={(value) => {setServiceValue(value); clearFieldError("service"); if (!startedRef.current && value) {startedRef.current = true; emitAnalyticsEvent("form_start", {position: "contact"});}}}
            placeholder={copy.placeholders.service}
            options={solutions}
          />
          {fieldErrors.service && (
            <p id="contact-service-error" className="mineral-field__error">
              {fieldErrors.service}
            </p>
          )}
        </div>

        <div className="mineral-field">
          <label htmlFor="contact-message">
            {copy.fields.message} <span className="mineral-field__req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder={copy.placeholders.message}
            required
            minLength={limits.MESSAGE_MIN}
            maxLength={limits.MESSAGE_MAX}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
            onChange={() => clearFieldError("message")}
          />
          {fieldErrors.message && (
            <p id="contact-message-error" className="mineral-field__error">
              {fieldErrors.message}
            </p>
          )}
        </div>

        {/* Honeypot anti-spam trap preserved */}
        <div className="flow-form__trap" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="mineral-form__footer">
          <p className="mineral-form__privacy">{copy.dataUse} <PrivacyButton label={privacyLabel} /></p>
          <Button
            tone="mineral"
            variant="arrow"
            type="submit"
            disabled={busy}
            className="mineral-form__submit"
          >
            {busy ? copy.sending : copy.submit}
          </Button>
        </div>
      </fieldset>

      <div
        ref={statusRef}
        className={`mineral-form__status${
          busy
            ? " mineral-form__status--sending"
            : result
              ? ` mineral-form__status--${result.state}`
              : ""
        }`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        tabIndex={-1}
      >
        {busy && <span>{copy.sending}</span>}
        {!busy && result && (
          <>
            <div className="mineral-form__status-body">
              {result.state === "success" ? (
                <CheckCircle2
                  size={18}
                  strokeWidth={1.9}
                  className="mineral-form__status-icon"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  size={18}
                  strokeWidth={1.9}
                  className="mineral-form__status-icon"
                  aria-hidden="true"
                />
              )}
              <span>{result.message}</span>
            </div>
            {showDirectWhatsAppAction && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mineral-form__whatsapp-fallback"
              >
                <WhatsAppIcon size={15} />
                <span>{copy.errorWhatsappLabel}</span>
              </a>
            )}
          </>
        )}
      </div>
    </form>
  );
}
