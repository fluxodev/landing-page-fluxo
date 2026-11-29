import type { ContactApiResponse, ContactFieldErrors, ContactRequestInput } from "../../lib/contact/types";
export type SubmissionResult = { state: "success"; message: string } | { state: "error"; message: string; fieldErrors?: ContactFieldErrors };
/** Success requires the existing provider-acceptance contract, not merely HTTP 200. */
export async function submitContact(input: ContactRequestInput, request: typeof fetch = fetch): Promise<SubmissionResult> {
  try {
    const response = await request("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input) });
    const data: ContactApiResponse = await response.json();
    if (response.ok && data.ok === true && data.code === "ACCEPTED" && data.deliveryStatus === "accepted_by_provider") {
      return { state: "success", message: "Mensagem enviada. Vamos conversar sobre o seu desafio." };
    }
    if (data.ok === false && typeof data.message === "string") return { state: "error", message: data.message, fieldErrors: data.fieldErrors };
    return { state: "error", message: "Não foi possível confirmar o envio. Tente novamente ou utilize outro canal de contato." };
  } catch {
    return { state: "error", message: "Não foi possível enviar a mensagem. Confira sua conexão ou utilize outro canal de contato." };
  }
}
