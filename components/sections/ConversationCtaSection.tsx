import type { ReactNode } from "react";
import LogoOutline from "@/components/brand/LogoOutline";
import SectionShell, { SectionHeader } from "./SectionShell";
import ConversationCtaMediaCluster from "./ConversationCtaMediaCluster";
import "@/styles/conversation-cta.css";

export interface ConversationCtaSectionProps { id: string; title: string; text: string; children: ReactNode }
/** Conversion section: centred message and action over a hairline symbol, surrounded by photographic
 *  fragments of that same symbol. Reuses SectionShell/SectionHeader; the action is injected (Button),
 *  so no transport or routing lives here.
 */
export default function ConversationCtaSection({ id, title, text, children }: ConversationCtaSectionProps) {
  return <SectionShell id={id} tone="dark" className="flow-conversation">
    <div className="flow-conversation__stage">
      <div className="flow-conversation__content">
        <LogoOutline className="flow-conversation__outline" />
        <SectionHeader id={id} title={title} intro={text} />
        <div className="flow-conversation__actions">{children}</div>
      </div>
      <ConversationCtaMediaCluster />
    </div>
  </SectionShell>;
}
