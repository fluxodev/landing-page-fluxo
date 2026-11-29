import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import SkewGlassCard, { type SkewGlassVariant } from "@/components/ui/SkewGlassCard";

export interface ServiceCardProps {
  id: string;
  category: string;
  title: string;
  description: string;
  illustration?: ReactNode;
  variant?: SkewGlassVariant;
  cta?: { label: string; href: string };
}

/** Commercial presentation only; accepts optional future art and a live destination. */
export default function ServiceCard({ id, category, title, description, illustration, variant, cta }: ServiceCardProps) {
  return <SkewGlassCard variant={variant}>
    <article className="flow-service-card" aria-labelledby={`service-${id}`}>
      <p className="flow-eyebrow">{category}</p>
      {illustration && <div className="flow-service-card__illustration" aria-hidden="true">{illustration}</div>}
      <h3 id={`service-${id}`}>{title}</h3>
      <p className="flow-service-card__description">{description}</p>
      {cta && <Button href={cta.href} tone="mineral" variant="arrow">{cta.label}</Button>}
    </article>
  </SkewGlassCard>;
}
