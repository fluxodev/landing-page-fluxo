import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import SkewGlassCard, { type SkewGlassVariant } from "@/components/ui/SkewGlassCard";

export interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  illustration?: ReactNode;
  variant?: SkewGlassVariant;
  cta?: { label: string; href: string; reloadDocument?: boolean };
}

/** Commercial presentation only; accepts optional future art and a live destination. */
export default function ServiceCard({ id, title, description, illustration, variant, cta }: ServiceCardProps) {
  return <SkewGlassCard variant={variant}>
    <article data-service-id={id} className="flow-service-card" aria-labelledby={`service-${id}`}>
      {illustration && <div className="flow-service-card__illustration" aria-hidden="true">{illustration}</div>}
      <h3 id={`service-${id}`}>{title}</h3>
      <p className="flow-service-card__description">{description}</p>
      {cta && <Button reloadDocument={cta.reloadDocument} href={cta.href} tone="mineral" variant="arrow">{cta.label}</Button>}
    </article>
  </SkewGlassCard>;
}
