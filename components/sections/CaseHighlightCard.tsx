import { homeSectionCopy } from "@/content/home-sections";
import Button from "@/components/ui/Button";
export interface CaseHighlightCardProps {
  name: string;
  index: number;
  title: string;
  summary?: string;
  pending?: boolean;
  details?: { context?: string; challenge?: string; solution?: string; value?: string };
  action?: { href: string; label: string };
}
/** Presentation only; publication and authorization are checked by its composition. */
export default function CaseHighlightCard({ name, index, title, summary, action, pending, details }: CaseHighlightCardProps) {
  return <article className="flow-case">
    <div className="flow-case__top"><span>{String(index + 1).padStart(2, "0")}</span><p>{title === name ? "EMPRESA" : name}</p></div>
    <h3>{title}</h3>{summary && <p>{summary}</p>}
    {(pending || details) && <dl className="flow-case__details">{homeSectionCopy.caseFields.map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{details?.[key] ?? (pending ? "Aguardando conteúdo validado" : "—")}</dd></div>)}</dl>}
    {action && <Button href={action.href} tone="mineral" variant="arrow">{action.label}</Button>}
  </article>;
}
