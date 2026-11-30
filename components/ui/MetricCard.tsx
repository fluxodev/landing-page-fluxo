import AnimatedCounter from "./AnimatedCounter";
import SpotlightCard from "./SpotlightCard";
import { isConfirmedMetric, type ImpactMetric } from "@/content/company-experiences";

/** Metric presentation stays server-side; only the optical surface needs pointer events. */
export default function MetricCard({ metric, benefit }: { metric?: ImpactMetric; benefit?: {id: string; title: string; description: string; icon: React.ReactNode; featured?: boolean; value?: number; prefix?: string; suffix?: string} }) {
  if (benefit) return <SpotlightCard variant={benefit.featured ? "deep" : "paper"} className={`case-benefit${benefit.featured ? " case-benefit--featured" : ""}`} intensity={.3}>
    <article aria-labelledby={`${benefit.id}-title`}><span className="case-benefit__icon" aria-hidden="true">{benefit.icon}</span>{benefit.value !== undefined && <p className="case-benefit__value"><AnimatedCounter value={benefit.value} prefix={benefit.prefix} suffix={benefit.suffix} animation="scroll" /></p>}<h3 id={`${benefit.id}-title`}>{benefit.title}</h3><p>{benefit.description}</p></article>
  </SpotlightCard>;
  if (!metric) return null;
  const confirmed = isConfirmedMetric(metric);
  return <SpotlightCard variant={metric.variant} className="flow-metric">
    <article className="flow-metric__body" aria-labelledby={`${metric.id}-title`}>
      <div className="flow-metric__art" aria-hidden="true"><span /><span /><span /></div>
      <p className="flow-metric__value">{confirmed
        ? <AnimatedCounter value={metric.value!} prefix={metric.prefix} suffix={metric.suffix} />
        : <span aria-label="Valor não disponível">—</span>}</p>
      <h3 id={`${metric.id}-title`}>{metric.title}</h3>
    </article>
  </SpotlightCard>;
}
