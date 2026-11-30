import type { ReactNode } from "react";
import SectionShell, { SectionHeader } from "./SectionShell";

export interface ContactSectionShellProps { id: string; eyebrow: string; title: string; text: string; children: ReactNode }
/** Reusable editorial CTA shell; no transport/API behavior. */
export default function ContactSectionShell({ id, eyebrow, title, text, children }: ContactSectionShellProps) {
  return <SectionShell id={id} tone="deep" className="flow-contact">
    <SectionHeader id={id} eyebrow={eyebrow} title={title} intro={text} />
    <div className="flow-contact__actions">{children}</div>
  </SectionShell>;
}
