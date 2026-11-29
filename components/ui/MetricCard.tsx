import AnimatedCounter from "./AnimatedCounter";
import SpotlightCard from "./SpotlightCard";
import { isConfirmedMetric, type ImpactMetric } from "@/content/company-experiences";

/** Metric presentation stays server-side; only the optical surface needs pointer events. */
export default function MetricCard({ metric }: { metric: ImpactMetric }) {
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
