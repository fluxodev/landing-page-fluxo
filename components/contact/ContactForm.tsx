"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { CONTACT_LIMITS as limits, KNOWN_CONTACT_SERVICES, type ContactFieldErrors, type ContactRequestInput } from "@/lib/contact/types";
import { contactCopy as copy } from "@/content/home-sections";
import { submitContact, type SubmissionResult } from "./submit-contact";

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const errors: ContactFieldErrors = result?.state === "error" ? result.fieldErrors ?? {} : {};
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true; setBusy(true); setResult(null);
    const data = new FormData(event.currentTarget);
    const input = Object.fromEntries(["name", "email", "company", "phone", "service", "message", "website"].map(key => [key, String(data.get(key) ?? "")])) as unknown as ContactRequestInput;
    const outcome = await submitContact(input);
    setResult(outcome); setBusy(false); pending.current = false;
    if (outcome.state === "success") form.current?.reset();
    // Wait for the error descriptions to exist before moving focus.
    requestAnimationFrame(() => {
      if (outcome.state === "error" && outcome.fieldErrors) {
        const first = Object.keys(outcome.fieldErrors)[0];
        const field = first && form.current?.elements.namedItem(first);
        if (field instanceof HTMLElement) { field.focus(); return; }
      }
      status.current?.focus();
    });
  }
  const fields = [
    { name: "name", type: "text", autoComplete: "name", maxLength: limits.NAME_MAX, minLength: limits.NAME_MIN, required: true },
    { name: "email", type: "email", autoComplete: "email", maxLength: limits.EMAIL_MAX, required: true },
    { name: "company", type: "text", autoComplete: "organization", maxLength: limits.COMPANY_MAX },
    { name: "phone", type: "tel", autoComplete: "tel", maxLength: limits.PHONE_MAX },
  ] as const;
  return <form ref={form} className="flow-form" onSubmit={submit} aria-busy={busy}>
    <p className="flow-form__hint">{copy.required}</p>
    <fieldset disabled={busy}>
      <legend className="flow-visually-hidden">{copy.legend}</legend>
      <div className="flow-form__grid">{fields.map(field => <div className="flow-field" key={field.name}>
        <label htmlFor={`contact-${field.name}`}>{copy.fields[field.name]}{"required" in field && field.required ? " *" : ""}</label>
        <input {...field} id={`contact-${field.name}`} aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined} />
        {errors[field.name] && <p className="flow-field__error" id={`contact-${field.name}-error`}>{errors[field.name]}</p>}
      </div>)}</div>
      <div className="flow-field"><label htmlFor="contact-service">{copy.fields.service}</label>
        <select id="contact-service" name="service" aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "contact-service-error" : undefined}>
          <option value="">{copy.servicePrompt}</option>{Object.entries(KNOWN_CONTACT_SERVICES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>{errors.service && <p className="flow-field__error" id="contact-service-error">{errors.service}</p>}
      </div>
      <div className="flow-field"><label htmlFor="contact-message">{copy.fields.message} *</label>
        <textarea id="contact-message" name="message" rows={5} required minLength={limits.MESSAGE_MIN} maxLength={limits.MESSAGE_MAX} aria-invalid={Boolean(errors.message)} aria-describedby={`contact-message-hint${errors.message ? " contact-message-error" : ""}`} />
        <p id="contact-message-hint" className="flow-form__hint">{copy.messageHint}</p>
        {errors.message && <p className="flow-field__error" id="contact-message-error">{errors.message}</p>}
      </div>
      <div className="flow-form__trap" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      <p className="flow-form__hint">{copy.dataUse}</p>
      <Button tone="mineral" variant="arrow" type="submit" disabled={busy}>{busy ? copy.sending : copy.submit}</Button>
    </fieldset>
    <div ref={status} className={`flow-form__status${result ? ` flow-form__status--${result.state}` : ""}`} role="status" aria-live="polite" aria-atomic="true" tabIndex={-1}>{busy ? copy.sending : result?.message}</div>
    <Link className="flow-form__alternative" href="/quote">{copy.alternative} <span aria-hidden="true">↗</span></Link>
  </form>;
}
