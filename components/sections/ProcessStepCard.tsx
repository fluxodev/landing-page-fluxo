import type { ReactNode } from "react";
import SpotlightCard from "@/components/ui/SpotlightCard";

export interface ProcessStepCardProps {
  id?: string;
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
  active?: boolean;
  className?: string;
}

/** Server presentation of a methodology step reusing the shared SpotlightCard Mineral Glass surface. */
export default function ProcessStepCard({
  id,
  number,
  title,
  description,
  icon,
  active,
  className = "",
}: ProcessStepCardProps) {
  const headingId = id ? `process-step-${id}` : undefined;

  return (
    <SpotlightCard
      variant="obsidian"
      active={active}
      className={`process-step-card${className ? ` ${className}` : ""}`}
    >
      <article className="process-step-card__body" aria-labelledby={headingId}>
        <div className="process-step-card__copy">
          <div className="process-step-card__meta">
            <span className="process-step-card__number">{number}</span>
            <span className="process-step-card__rule" aria-hidden="true" />
          </div>
          <h3 id={headingId} className="process-step-card__title">
            {title}
          </h3>
          <p className="process-step-card__description">{description}</p>
        </div>
        <div className="process-step-card__icon" aria-hidden="true">
          {icon}
        </div>
      </article>
    </SpotlightCard>
  );
}
