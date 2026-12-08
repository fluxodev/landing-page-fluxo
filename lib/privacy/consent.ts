import { updateAnalyticsConsent } from "../analytics/events";

/** Legacy storage is removed, never promoted into a fresh consent period. */
export const PRIVACY_STORAGE_KEY = "fluxo:privacy:v1";
export const PRIVACY_COOKIE_NAME = "fluxo_privacy";
// Material policy update: controller, providers and contact-retention information.
export const PRIVACY_VERSION = 3;
export const PRIVACY_MAX_AGE = 15_552_000;
export type PrivacyPreference = "unset" | "granted" | "denied";
const listeners = new Set<() => void>();
let fallback: {value: PrivacyPreference; expires: number} | undefined;
function notify() {for (const listener of listeners) listener();}
function removeLegacyPreference() {
  try {window.localStorage.removeItem(PRIVACY_STORAGE_KEY);} catch { /* Storage may be unavailable. */ }
}

/** Cookie expiry is enforced by the browser. Reading never renews its lifetime. */
export function readPrivacyPreference(): PrivacyPreference {
  if (typeof window === "undefined") return "unset";
  let cookies="";
  try {cookies=document.cookie;} catch { /* Browsers may block cookie access entirely. */ }
  const raw = cookies.split(";").map(item => item.trim()).find(item => item.startsWith(`${PRIVACY_COOKIE_NAME}=`))?.slice(PRIVACY_COOKIE_NAME.length + 1);
  if (raw) {
    try {
      const saved = JSON.parse(decodeURIComponent(raw));
      if (saved?.v === PRIVACY_VERSION && typeof saved.analytics === "boolean") return saved.analytics ? "granted" : "denied";
    } catch { /* Malformed or obsolete preferences require a new choice. */ }
    return "unset";
  }
  return fallback && fallback.expires > Date.now() ? fallback.value : "unset";
}
export function subscribePrivacyPreference(listener: () => void) {
  removeLegacyPreference();
  listeners.add(listener);
  const refresh = () => listener();
  window.addEventListener("focus", refresh);
  window.addEventListener("pointerdown", refresh);
  window.addEventListener("keydown", refresh);
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("focus", refresh);
    window.removeEventListener("pointerdown", refresh);
    window.removeEventListener("keydown", refresh);
    window.removeEventListener("pageshow", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}
export function clearAnalyticsCookies(doc: Document = document, hostname: string = window.location.hostname, pathname: string = window.location.pathname) {
  let cookies="";
  try {cookies=doc.cookie;} catch {return 0;}
  const names = cookies.split(";").map(cookie => cookie.trim().split("=")[0]).filter(name => /^(?:_ga(?:_[A-Za-z0-9_]+)?|_gid|_gat(?:_[A-Za-z0-9_]+)?|_gac_[A-Za-z0-9_]+)$/.test(name));
  const parts = hostname.split(".");
  const domains = new Set(["", hostname, `.${hostname}`]);
  for (let index=1; index<parts.length-1; index++) {domains.add(parts.slice(index).join("."));domains.add(`.${parts.slice(index).join(".")}`);}
  const paths = new Set(["/"]);let partial="";
  for (const segment of pathname.split("/").filter(Boolean)) {partial += `/${segment}`;paths.add(partial);paths.add(`${partial}/`);}
  for (const name of names) for (const domain of domains) for (const path of paths) {
    try {doc.cookie = `${name}=; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=${path}; SameSite=Lax${domain ? `; Domain=${domain}` : ""}`;} catch { /* Inaccessible cookies must not prevent transport revocation. */ }
  }
  return names.length;
}
export function setPrivacyPreference(analytics: boolean) {
  removeLegacyPreference();
  fallback = undefined;
  const value: PrivacyPreference = analytics ? "granted" : "denied";
  try {
    document.cookie = `${PRIVACY_COOKIE_NAME}=${encodeURIComponent(JSON.stringify({v:PRIVACY_VERSION,analytics}))}; Max-Age=${PRIVACY_MAX_AGE}; Path=/; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
  } catch { /* A session-only fallback keeps refusal usable when cookies are blocked. */ }
  if (readPrivacyPreference() !== value) fallback = {value, expires:Date.now() + PRIVACY_MAX_AGE * 1000};
  if (!analytics) clearAnalyticsCookies();
  // Existing public contract; transport also reads persisted state at initialization.
  updateAnalyticsConsent(analytics);
  notify();
}
export function openPrivacyPreferences(section: "preferences" | "notice" = "preferences") {
  window.dispatchEvent(new CustomEvent("fluxo:privacy-open", {detail:{section}}));
}
