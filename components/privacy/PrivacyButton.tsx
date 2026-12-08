"use client";
import { openPrivacyPreferences } from "@/lib/privacy/consent";
export default function PrivacyButton({label}:{label:string}) {
  return <button type="button" className="fluxo-privacy-trigger" aria-haspopup="dialog" onClick={() => openPrivacyPreferences("notice")}>{label}</button>;
}
