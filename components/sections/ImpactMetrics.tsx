import { experienceCopy as copy, type ImpactMetric } from "@/content/company-experiences";
import MetricCard from "@/components/ui/MetricCard";

/** Section layout consumes shared metric presentation and optical surface. */
export default function ImpactMetrics({ items }: { items: readonly ImpactMetric[] }) {
  if (!items.length) return null;
  return <div className="flow-impact" role="group" aria-label={copy.impactTitle}>
    <div className="flow-impact__grid">{items.map((item) => <MetricCard key={item.id} metric={item} />)}</div>
  </div>;
}
